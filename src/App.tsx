import {useEffect, useRef, useState} from 'react';
import {onAuthStateChanged, signInWithPopup, signOut, User} from 'firebase/auth';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Loader2} from 'lucide-react';
import {AiStudyLab} from './components/AiStudyLab';
import {AppShell, getTabDirection} from './components/AppShell';
import {AuthOnboarding} from './components/AuthOnboarding';
import {ExamRoomView} from './components/ExamRoomView';
import {LessonPlayer} from './components/LessonPlayer';
import {MistakeReviewModal} from './components/MistakeReviewModal';
import {NotesView} from './components/NotesView';
import {NotificationPromptBanner} from './components/NotificationPromptBanner';
import {OwnerStudioModal} from './components/OwnerStudioModal';
import {PlusView} from './components/PlusView';
import {ProfileView} from './components/ProfileView';
import {PublicProfileModal} from './components/PublicProfileModal';
import {QuestsView} from './components/QuestsView';
import {RoadmapView} from './components/RoadmapView';
import {SocialView} from './components/SocialView';
import {StreakCelebration, StreakCelebrationMode} from './components/StreakCelebration';
import {COURSES, getCourseById} from './data/curriculum';
import {DEMO_CLASSMATES, DEMO_PEER_MAP} from './data/communitySeeds';
import {
  fetchCustomCourses,
  fetchCustomExams,
  fetchLiveFeedPosts,
  subscribeLatestFeedPost,
} from './lib/communitySync';
import {ADMIN_EMAIL, auth, clearDriveAccessToken, googleProvider} from './lib/firebase';
import {
  extractSyncableFields,
  loadOrCreateUserProfile,
  SyncableUserFields,
  syncUserProgress,
} from './lib/firestoreSync';
import {
  ensureUniqueUsernameForUser,
  fetchDiscoverableStudents,
  fetchMyFollows,
  fetchStudyGroups,
  followUser,
  heartbeatPresence,
  PublicProfile,
  publishPublicProfile,
  subscribeLatestGroupMessage,
  subscribeUserConversations,
  unfollowUser,
} from './lib/socialSync';
import {
  AppIconMood,
  AppState,
  Course,
  CurriculumUnit,
  ExamAttempt,
  ExamSet,
  FeedPost,
  Lesson,
  Quest,
  TabId,
} from './types';
import {applyAppIcon, loadIconPreference, resolveMoodIcon} from './utils/appIcon';
import {mergeCoursesById} from './utils/merge';
import {
  getMessageNotificationPermission,
  isNotifyPromptDismissed,
  loadNotificationPrefs,
  requestMessageNotificationPermission,
  setNotifyPromptDismissed,
  showFriendMessageNotification,
  showNimoNotification,
} from './utils/notifications';
import {playFeedbackSound} from './utils/sounds';
import {
  applyDailyRollover,
  createInitialState,
  CustomProfileMedia,
  getSubscriptionStatus,
  getTodayIso,
  loadAppState,
  loadCustomMedia,
  sanitizeUsername,
  saveAppState,
  saveCustomMedia,
} from './utils/storage';

interface ActiveSession {
  lesson: Lesson;
  unit: CurriculumUnit;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabId>('learn');
  const [tabDirection, setTabDirection] = useState<1 | -1>(1);
  const reduceMotion = useReducedMotion();
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [showNotifyPrompt, setShowNotifyPrompt] = useState(false);
  const [liveAlertBanner, setLiveAlertBanner] = useState<{
    title: string;
    body: string;
    subTab: 'feed' | 'chat' | 'groups';
  } | null>(null);
  const [customMedia, setCustomMedia] = useState<CustomProfileMedia>(() =>
    loadCustomMedia(null),
  );
  const [customCourses, setCustomCourses] = useState<Course[]>([]);
  const [customExams, setCustomExams] = useState<ExamSet[]>([]);
  const [liveFeedPosts, setLiveFeedPosts] = useState<FeedPost[]>([]);
  const [socialUnreadCount, setSocialUnreadCount] = useState(0);
  const [discoverablePeers, setDiscoverablePeers] = useState<PublicProfile[]>([]);
  const [myFollowingIds, setMyFollowingIds] = useState<string[]>([]);
  const [myFollowerIds, setMyFollowerIds] = useState<string[]>([]);
  const [viewedProfile, setViewedProfile] = useState<PublicProfile | null>(null);
  const [socialSubTab, setSocialSubTab] = useState<'feed' | 'chat' | 'groups'>('feed');
  const [chatJumpPeer, setChatJumpPeer] = useState<PublicProfile | null>(null);
  const [iconPref, setIconPref] = useState<AppIconMood | 'auto'>(() =>
    loadIconPreference(null),
  );
  const [mistakeReviewOpen, setMistakeReviewOpen] = useState(false);
  const [ownerStudioOpen, setOwnerStudioOpen] = useState(false);
  const [studyLabOpen, setStudyLabOpen] = useState(false);
  const [streakCelebration, setStreakCelebration] = useState<{
    oldStreak: number;
    newStreak: number;
    mode: StreakCelebrationMode;
  } | null>(null);
  const seenConvMessagesRef = useRef<Map<string, string>>(new Map());
  const convInitDoneRef = useRef(false);
  const peersRef = useRef<PublicProfile[]>([]);
  peersRef.current = discoverablePeers;

  const pendingOnboardingRef = useRef<{
    name: string;
    username: string;
    avatarId: string;
    courseId: string;
    dailyGoalMin: 5 | 10 | 15;
    pace: AppState['profile']['pace'];
    school: string;
  } | null>(null);

  const syncTimerRef = useRef<number | null>(null);
  const skipNextSyncRef = useRef(true);
  const lastSyncedRef = useRef<SyncableUserFields | null>(null);
  const remoteHydratedRef = useRef(false);

  // Apply light/dark theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.profile.theme === 'dark');
  }, [state.profile.theme]);

  // Persist local mirror
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Auth readiness listener — renders immediately from local cache, hydrates Firestore in background
  useEffect(() => {
    let active = true;
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        const pending = pendingOnboardingRef.current;
        const base = loadAppState();
        const mergedSeed: AppState = {
          ...base,
          isAuthenticated: true,
          uid: user.uid,
          activeCourseId: pending?.courseId ?? base.activeCourseId,
          profile: {
            ...base.profile,
            name:
              pending?.name && pending.name !== 'Student'
                ? pending.name
                : user.displayName || base.profile.name,
            username: pending?.username || sanitizeUsername(user.displayName || base.profile.username),
            email: user.email || base.profile.email,
            avatarId: pending?.avatarId || base.profile.avatarId,
            dailyGoalMin: pending?.dailyGoalMin ?? base.profile.dailyGoalMin,
            pace: pending?.pace ?? base.profile.pace,
            school: pending?.school ?? base.profile.school,
          },
        };
        pendingOnboardingRef.current = null;
        remoteHydratedRef.current = false;
        skipNextSyncRef.current = true;
        setCustomMedia(loadCustomMedia(user.uid));
        setIconPref(loadIconPreference(user.uid));
        setState(mergedSeed);
        setAuthReady(true);

        // Hydrate from Firestore without blocking the UI
        void loadOrCreateUserProfile(user.uid, mergedSeed)
          .then((remote) => {
            if (!active) return;
            const mergedRemote: AppState = {
              ...mergedSeed,
              ...remote,
              isAuthenticated: true,
              uid: user.uid,
              profile: {
                ...mergedSeed.profile,
                ...(remote.profile ?? {}),
                email: user.email || remote.profile?.email || mergedSeed.profile.email,
              },
            };
            const {next: nextState, freezeUsed} = applyDailyRollover(mergedRemote);
            lastSyncedRef.current = extractSyncableFields(user.uid, mergedRemote);
            remoteHydratedRef.current = true;
            skipNextSyncRef.current =
              !freezeUsed &&
              nextState.lastStudyDate === mergedRemote.lastStudyDate &&
              nextState.xpToday === mergedRemote.xpToday &&
              nextState.streak === mergedRemote.streak &&
              Boolean(nextState.streakFrozen) === Boolean(mergedRemote.streakFrozen);
            void (async () => {
              let finalState = nextState;
              try {
                const {username: uniqueName, changed} = await ensureUniqueUsernameForUser(
                  user.uid,
                  nextState.profile.username,
                  nextState.profile.name,
                  user.email || nextState.profile.email,
                );
                if (changed && active) {
                  finalState = {
                    ...nextState,
                    profile: {...nextState.profile, username: uniqueName},
                  };
                  setState((prev) => ({
                    ...prev,
                    profile: {...prev.profile, username: uniqueName},
                  }));
                  void syncUserProgress(user.uid, finalState, lastSyncedRef.current)
                    .then(({nextSnapshot}) => {
                      lastSyncedRef.current = nextSnapshot;
                    })
                    .catch(() => {});
                }
              } catch {
                // Keep local state safe if offline
              }
              const mediaSnapshot = loadCustomMedia(user.uid);
              void publishPublicProfile(user.uid, finalState, undefined, mediaSnapshot).catch(() => {});
            })();
            setState(nextState);
          })
          .catch(() => {
            if (!active) return;
            remoteHydratedRef.current = true;
          });
      } else {
        clearDriveAccessToken();
        remoteHydratedRef.current = false;
        lastSyncedRef.current = null;
        skipNextSyncRef.current = true;
        convInitDoneRef.current = false;
        seenConvMessagesRef.current.clear();
        setDiscoverablePeers([]);
        setMyFollowingIds([]);
        setMyFollowerIds([]);
        setViewedProfile(null);
        setState((prev) => ({...prev, isAuthenticated: false, uid: null}));
        setAuthReady(true);
      }
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  // Debounced diff-only cloud sync to Firestore when authenticated state changes
  useEffect(() => {
    if (!authReady || !firebaseUser || !state.uid || !remoteHydratedRef.current) return;
    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    const uid = state.uid;
    const currentSnapshot = state;
    syncTimerRef.current = window.setTimeout(() => {
      void syncUserProgress(uid, currentSnapshot, lastSyncedRef.current)
        .then(({nextSnapshot}) => {
          lastSyncedRef.current = nextSnapshot;
        })
        .catch(() => {
          // Keep local copy safe if offline
        });
      void publishPublicProfile(
        uid,
        currentSnapshot,
        {
          followerCount: myFollowerIds.length,
          followingCount: myFollowingIds.length,
        },
        customMedia,
      ).catch(() => {});
    }, 1500);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [
    authReady,
    firebaseUser,
    state.uid,
    state.activeCourseId,
    state.completedLessonIds,
    state.xp,
    state.weeklyXp,
    state.xpToday,
    state.gems,
    state.hearts,
    state.streak,
    state.streakFrozen,
    state.streakFreezes,
    state.lessonsToday,
    state.cheersToday,
    state.perfectLessons,
    state.claimedQuestIds,
    state.cheeredPostIds,
    state.bookmarkedPostIds,
    state.cheeredPeerIds,
    state.profile,
    myFollowerIds.length,
    myFollowingIds.length,
  ]);

  const loadStudioContent = async () => {
    const [cc, ce, fp] = await Promise.all([
      fetchCustomCourses().catch(() => []),
      fetchCustomExams().catch(() => []),
      fetchLiveFeedPosts().catch(() => []),
    ]);
    setCustomCourses(cc);
    setCustomExams(ce);
    setLiveFeedPosts(fp);
  };

  const loadSocialDirectory = async (uid: string) => {
    const [peers, follows] = await Promise.all([
      fetchDiscoverableStudents().catch(() => []),
      fetchMyFollows(uid).catch(() => ({followingIds: [], followerIds: []})),
    ]);
    setDiscoverablePeers(peers);
    setMyFollowingIds(follows.followingIds);
    setMyFollowerIds(follows.followerIds);
  };

  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    void loadStudioContent();
    void loadSocialDirectory(firebaseUser.uid);
  }, [authReady, firebaseUser]);

  useEffect(() => {
    if (!authReady || !firebaseUser || (activeTab !== 'profile' && activeTab !== 'quests')) return;
    void fetchLiveFeedPosts()
      .then((fp) => setLiveFeedPosts(fp))
      .catch(() => {});
    void loadSocialDirectory(firebaseUser.uid);
  }, [authReady, firebaseUser, activeTab]);

  const activeTabRef = useRef(activeTab);
  const socialSubTabRef = useRef(socialSubTab);
  const lastFeedPostIdRef = useRef<string | null>(null);
  const feedInitDoneRef = useRef(false);
  const groupLastMsgMapRef = useRef<Map<string, string>>(new Map());
  const alertTimerRef = useRef<number | null>(null);

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    socialSubTabRef.current = socialSubTab;
  }, [socialSubTab]);

  const showInAppAlert = (title: string, body: string, subTab: 'feed' | 'chat' | 'groups') => {
    setLiveAlertBanner({title, body, subTab});
    if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current);
    alertTimerRef.current = window.setTimeout(() => setLiveAlertBanner(null), 5000);
  };

  // Gently prompt signed-in users for phone notifications once on entering the app
  useEffect(() => {
    if (!authReady || !firebaseUser) {
      setShowNotifyPrompt(false);
      return;
    }
    const perm = getMessageNotificationPermission();
    if (perm === 'default' && !isNotifyPromptDismissed(firebaseUser.uid)) {
      const t = window.setTimeout(() => setShowNotifyPrompt(true), 1200);
      return () => window.clearTimeout(t);
    }
    setShowNotifyPrompt(false);
  }, [authReady, firebaseUser]);

  // Real phone / OS notification bar alerts for incoming friend DMs (stale-closure fixed via refs)
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    const uid = firebaseUser.uid;
    convInitDoneRef.current = false;
    seenConvMessagesRef.current.clear();
    const unsub = subscribeUserConversations(uid, (convs) => {
      if (!convInitDoneRef.current) {
        for (const c of convs) {
          seenConvMessagesRef.current.set(c.convId, c.lastMessage || '');
        }
        convInitDoneRef.current = true;
        return;
      }
      const prefs = loadNotificationPrefs(uid);
      let unread = 0;
      for (const c of convs) {
        const prevMsg = seenConvMessagesRef.current.get(c.convId) ?? '';
        const currMsg = c.lastMessage || '';
        seenConvMessagesRef.current.set(c.convId, currMsg);
        if (currMsg && currMsg !== prevMsg && c.lastSenderId && c.lastSenderId !== uid) {
          unread += 1;
          const sender = peersRef.current.find((p) => p.uid === c.lastSenderId);
          const senderName = sender?.name || 'Your friend';
          if (prefs.dm) {
            void showFriendMessageNotification({
              senderName,
              body: currMsg,
              tag: c.convId,
            });
          }
          if (!(activeTabRef.current === 'social' && socialSubTabRef.current === 'chat')) {
            showInAppAlert(`${senderName} messaged you`, currMsg, 'chat');
          }
        }
      }
      if (
        unread > 0 &&
        !(activeTabRef.current === 'social' && socialSubTabRef.current === 'chat')
      ) {
        setSocialUnreadCount((prev) => prev + unread);
      }
    });
    return () => unsub();
  }, [authReady, firebaseUser]);

  // Real phone / OS notifications for new Community Feed posts & Official Updates
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    const uid = firebaseUser.uid;
    feedInitDoneRef.current = false;
    lastFeedPostIdRef.current = null;
    const unsub = subscribeLatestFeedPost((post) => {
      if (!feedInitDoneRef.current) {
        lastFeedPostIdRef.current = post?.id ?? null;
        feedInitDoneRef.current = true;
        return;
      }
      if (!post || post.id === lastFeedPostIdRef.current) return;
      lastFeedPostIdRef.current = post.id;
      if (post.authorId === uid) return;

      const prefs = loadNotificationPrefs(uid);
      const isNews = post.category === 'news';
      const title = isNews ? 'New Nimo Update' : `New post from ${post.author}`;
      const body = post.title || post.content || 'Tap to view in the Community Feed.';
      if ((isNews && prefs.updates) || (!isNews && prefs.feed)) {
        void showNimoNotification({
          title,
          body,
          tag: `feed-${post.id}`,
          url: '/?tab=social&sub=feed',
        });
      }
      if (!(activeTabRef.current === 'social' && socialSubTabRef.current === 'feed')) {
        showInAppAlert(title, body, 'feed');
        setSocialUnreadCount((prev) => prev + 1);
      }
    });
    return () => unsub();
  }, [authReady, firebaseUser]);

  // Real phone / OS notifications for new messages in up to 5 joined study groups
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    const uid = firebaseUser.uid;
    let cancelled = false;
    const unsubs: (() => void)[] = [];
    groupLastMsgMapRef.current.clear();

    void fetchStudyGroups(uid)
      .then((allGroups) => {
        if (cancelled) return;
        const joined = allGroups
          .filter((g) => g.memberIds.includes(uid) && !g.groupId.startsWith('demo-grp-'))
          .slice(0, 5);
        for (const grp of joined) {
          let initialized = false;
          const unsub = subscribeLatestGroupMessage(grp.groupId, (msg) => {
            if (!initialized) {
              groupLastMsgMapRef.current.set(grp.groupId, msg?.messageId ?? '');
              initialized = true;
              return;
            }
            if (!msg) return;
            const prevId = groupLastMsgMapRef.current.get(grp.groupId) ?? '';
            if (msg.messageId === prevId) return;
            groupLastMsgMapRef.current.set(grp.groupId, msg.messageId);
            if (msg.senderId === uid) return;

            const prefs = loadNotificationPrefs(uid);
            const title = `${grp.name}`;
            const body = `${msg.senderName}: ${msg.text}`;
            if (prefs.groups) {
              void showNimoNotification({
                title,
                body,
                tag: `grp-${grp.groupId}`,
                url: '/?tab=social&sub=groups',
              });
            }
            if (!(activeTabRef.current === 'social' && socialSubTabRef.current === 'groups')) {
              showInAppAlert(title, body, 'groups');
              setSocialUnreadCount((prev) => prev + 1);
            }
          });
          unsubs.push(unsub);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      for (const u of unsubs) u();
    };
  }, [authReady, firebaseUser]);

  const isAdmin =
    Boolean(firebaseUser?.email) &&
    firebaseUser!.email!.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const activeCourse =
    mergeCoursesById(COURSES, customCourses).find((c) => c.id === state.activeCourseId) ??
    getCourseById(state.activeCourseId);
  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);

  // Dynamic Duolingo-style mood-based Nimo app icon switcher
  useEffect(() => {
    const mood = resolveMoodIcon(iconPref, {
      streak: state.streak,
      streakFrozen: state.streakFrozen,
      isPlus: subStatus.active,
    });
    applyAppIcon(mood);
  }, [iconPref, state.streak, state.streakFrozen, subStatus.active]);

  const handleGoogleAuth = async (onboarding: {
    name: string;
    username: string;
    avatarId: string;
    courseId: string;
    dailyGoalMin: 5 | 10 | 15;
    pace: AppState['profile']['pace'];
    school: string;
  }) => {
    setAuthError('');
    setAuthBusy(true);
    pendingOnboardingRef.current = onboarding;
    try {
      await signInWithPopup(auth, googleProvider);
      playFeedbackSound('reward', state.profile.soundEnabled);
      navigateToTab('learn');
    } catch (err) {
      pendingOnboardingRef.current = null;
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      setAuthError(
        msg.includes('popup-closed')
          ? 'Sign-in window closed before finishing. Try again anytime.'
          : 'Could not sign in with Google. Please check popup blockers and try again.',
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRefreshAccount = async () => {
    if (!firebaseUser) return;
    try {
      const remote = await loadOrCreateUserProfile(firebaseUser.uid, state);
      skipNextSyncRef.current = true;
      setState((prev) => ({
        ...prev,
        ...remote,
        profile: {
          ...prev.profile,
          ...(remote.profile ?? {}),
        },
      }));
    } catch {
      // Ignore refresh errors
    }
  };

  const navigateToTab = (nextTab: TabId, withSound = false) => {
    if (withSound) playFeedbackSound('tap', state.profile.soundEnabled);
    if (nextTab === 'social') setSocialUnreadCount(0);
    if (nextTab !== activeTab) {
      setTabDirection(getTabDirection(activeTab, nextTab));
    }
    setActiveTab(nextTab);
  };

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        theme: prev.profile.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  };

  const handleSelectCourse = (courseId: string) => {
    playFeedbackSound('tap', state.profile.soundEnabled);
    setState((prev) => ({...prev, activeCourseId: courseId}));
  };

  const handleRefillHearts = () => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    setState((prev) => {
      if (prev.gems < 50) return prev;
      return {...prev, gems: prev.gems - 50, hearts: prev.maxHearts};
    });
  };

  const handleFinishLesson = (result: {
    xpEarned: number;
    accuracy: number;
    perfect: boolean;
  }) => {
    if (!activeSession) return;
    const lessonId = activeSession.lesson.id;
    const today = getTodayIso();
    const prevStreak = state.streak;
    const extendsStreakToday = state.lastStudyDate !== today || state.streak === 0;
    const nextStreakValue = extendsStreakToday ? prevStreak + 1 : prevStreak;

    setState((prev) => {
      const alreadyCompleted = prev.completedLessonIds.includes(lessonId);
      const updatedCompleted = alreadyCompleted
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId];
      const nextWeekly = prev.weeklyActivity.map((item, idx) =>
        idx === prev.weeklyActivity.length - 1
          ? {...item, xp: item.xp + result.xpEarned}
          : item,
      );
      const shouldExtend = prev.lastStudyDate !== today || prev.streak === 0;
      return {
        ...prev,
        completedLessonIds: updatedCompleted,
        xp: prev.xp + result.xpEarned,
        weeklyXp: prev.weeklyXp + result.xpEarned,
        xpToday: prev.xpToday + result.xpEarned,
        gems: prev.gems + (result.perfect ? 15 : 10),
        lessonsToday: prev.lessonsToday + 1,
        perfectLessons: prev.perfectLessons + (result.perfect ? 1 : 0),
        streak: shouldExtend ? prev.streak + 1 : prev.streak,
        streakFrozen: false,
        lastStudyDate: today,
        weeklyActivity: nextWeekly,
      };
    });
    setActiveSession(null);

    if (extendsStreakToday) {
      setStreakCelebration({
        oldStreak: prevStreak,
        newStreak: nextStreakValue,
        mode: prevStreak === 0 ? 'restored' : 'extended',
      });
    }
  };

  const handleRecordMistake = (prompt: string, explanation: string) => {
    if (!activeSession) return;
    setState((prev) => ({
      ...prev,
      mistakeLog: [
        {
          lessonTitle: activeSession.lesson.title,
          courseTitle: activeCourse.shortTitle,
          prompt,
          explanation,
        },
        ...prev.mistakeLog.slice(0, 14),
      ],
    }));
  };

  const handleToggleCheerPost = (postId: string) => {
    playFeedbackSound('tap', state.profile.soundEnabled);
    setState((prev) => {
      const exists = prev.cheeredPostIds.includes(postId);
      return {
        ...prev,
        cheeredPostIds: exists
          ? prev.cheeredPostIds.filter((id) => id !== postId)
          : [...prev.cheeredPostIds, postId],
        cheersToday: exists ? prev.cheersToday : prev.cheersToday + 1,
      };
    });
  };

  const handleToggleBookmarkPost = (postId: string) => {
    playFeedbackSound('tap', state.profile.soundEnabled);
    setState((prev) => {
      const exists = prev.bookmarkedPostIds.includes(postId);
      return {
        ...prev,
        bookmarkedPostIds: exists
          ? prev.bookmarkedPostIds.filter((id) => id !== postId)
          : [...prev.bookmarkedPostIds, postId],
      };
    });
  };

  const handleCreateFeedPost = (
    post: Omit<FeedPost, 'id' | 'timeAgo' | 'cheers' | 'isUserPost'>,
  ) => {
    const newPost: FeedPost = {
      ...post,
      id: `local-${Date.now()}`,
      timeAgo: 'Just now',
      cheers: 0,
      isUserPost: true,
    };
    setState((prev) => ({
      ...prev,
      customFeedPosts: [newPost, ...prev.customFeedPosts].slice(0, 30),
    }));
  };

  const handleToggleFollow = async (targetUid: string) => {
    if (!state.uid || targetUid === state.uid) return;
    playFeedbackSound('tap', state.profile.soundEnabled);
    const isFollowing = myFollowingIds.includes(targetUid);
    if (isFollowing) {
      setMyFollowingIds((prev) => prev.filter((id) => id !== targetUid));
      await unfollowUser(state.uid, targetUid).catch(() => {});
    } else {
      setMyFollowingIds((prev) => (prev.includes(targetUid) ? prev : [...prev, targetUid]));
      await followUser(state.uid, targetUid).catch(() => {});
    }
  };

  const handleClaimQuest = (quest: Quest) => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    setState((prev) => {
      if (prev.claimedQuestIds.includes(quest.id)) return prev;
      return {
        ...prev,
        gems: prev.gems + quest.rewardGems,
        claimedQuestIds: [...prev.claimedQuestIds, quest.id],
      };
    });
  };

  const handleCheerPeer = (peerId: string) => {
    playFeedbackSound('tap', state.profile.soundEnabled);
    setState((prev) => {
      const exists = prev.cheeredPeerIds.includes(peerId);
      return {
        ...prev,
        cheeredPeerIds: exists
          ? prev.cheeredPeerIds.filter((id) => id !== peerId)
          : [...prev.cheeredPeerIds, peerId],
        cheersToday: exists ? prev.cheersToday : prev.cheersToday + 1,
      };
    });
  };

  const handleBuyStreakFreeze = () => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    setState((prev) => {
      if (prev.gems < 120) return prev;
      return {
        ...prev,
        gems: prev.gems - 120,
        streakFreezes: prev.streakFreezes + 1,
      };
    });
  };

  // Conservative online presence heartbeat (every 2 minutes + when returning to tab)
  useEffect(() => {
    if (!authReady || !firebaseUser || !state.uid) return;
    const uid = state.uid;
    void heartbeatPresence(uid);
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void heartbeatPresence(uid);
      }
    }, 2 * 60 * 1000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        void heartbeatPresence(uid);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [authReady, firebaseUser, state.uid]);

  const handleUpdateMedia = (patch: Partial<CustomProfileMedia>) => {
    setCustomMedia((prev) => {
      const next = {...prev, ...patch};
      saveCustomMedia(state.uid, next);
      if (state.uid && firebaseUser) {
        void publishPublicProfile(
          state.uid,
          state,
          {
            followerCount: myFollowerIds.length,
            followingCount: myFollowingIds.length,
          },
          next,
        ).catch(() => {});
      }
      return next;
    });
  };

  const handleClaimChest = (
    chestId: string,
    xpBonus: number,
    gemBonus: number,
  ) => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    setState((prev) => {
      if (prev.openedChestIds.includes(chestId)) return prev;
      return {
        ...prev,
        openedChestIds: [...prev.openedChestIds, chestId],
        xp: prev.xp + xpBonus,
        weeklyXp: prev.weeklyXp + xpBonus,
        xpToday: prev.xpToday + xpBonus,
        gems: prev.gems + gemBonus,
      };
    });
  };

  const handleCompleteExam = (attempt: ExamAttempt, xpBonus: number) => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    setState((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 20),
      xp: prev.xp + xpBonus,
      weeklyXp: prev.weeklyXp + xpBonus,
      xpToday: prev.xpToday + xpBonus,
    }));
  };

  const handleEarnGameXp = (xpBonus: number, score: number) => {
    playFeedbackSound('reward', state.profile.soundEnabled);
    const gemBonus = score >= 40 ? 5 : 0;
    setState((prev) => ({
      ...prev,
      xp: prev.xp + xpBonus,
      weeklyXp: prev.weeklyXp + xpBonus,
      xpToday: prev.xpToday + xpBonus,
      gems: prev.gems + gemBonus,
    }));
  };

  const handleResetProgress = () => {
    const fresh = createInitialState();
    setState((prev) => ({
      ...fresh,
      isAuthenticated: true,
      uid: prev.uid,
      isPlus: prev.isPlus,
      plusPlan: prev.plusPlan,
      plusExpiresAt: prev.plusExpiresAt,
      profile: {
        ...fresh.profile,
        name: prev.profile.name,
        username: prev.profile.username,
        email: prev.profile.email,
        avatarId: prev.profile.avatarId,
        theme: prev.profile.theme,
      },
    }));
    navigateToTab('learn');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#131F24] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#58CC02]" />
      </div>
    );
  }

  if (!state.isAuthenticated) {
    return (
      <AuthOnboarding
        initialCourseId={state.activeCourseId}
        initialGoal={state.profile.dailyGoalMin}
        initialPace={state.profile.pace}
        initialAvatarId={state.profile.avatarId}
        initialUsername={state.profile.username}
        theme={state.profile.theme}
        onToggleTheme={handleToggleTheme}
        authBusy={authBusy}
        authError={authError}
        onGoogleAuth={handleGoogleAuth}
      />
    );
  }

  return (
    <>
      <AppShell
        state={state}
        activeTab={activeTab}
        tabDirection={tabDirection}
        customCourses={customCourses}
        socialUnreadCount={socialUnreadCount}
        onSelectTab={(tab) => navigateToTab(tab, true)}
        onSelectCourse={handleSelectCourse}
        onRefillHearts={handleRefillHearts}
        onGoPlus={() => navigateToTab('plus')}
        onToggleTheme={handleToggleTheme}
      >
        <AnimatePresence mode="wait" custom={tabDirection}>
          <motion.div
            key={activeTab}
            custom={tabDirection}
            variants={{
              enter: (dir: 1 | -1) =>
                reduceMotion ? {opacity: 0} : {opacity: 0, x: dir * 36, scale: 0.988},
              center: {opacity: 1, x: 0, scale: 1},
              exit: (dir: 1 | -1) =>
                reduceMotion ? {opacity: 0} : {opacity: 0, x: dir * -28, scale: 0.988},
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              reduceMotion
                ? {duration: 0.14}
                : {type: 'spring', stiffness: 360, damping: 32, mass: 0.85}
            }
          >
            {activeTab === 'learn' && (
              <RoadmapView
                state={state}
                customCourses={customCourses}
                onStartLesson={(lesson, unit) => {
                  playFeedbackSound('tap', state.profile.soundEnabled);
                  setActiveSession({lesson, unit});
                }}
                onNavigateTab={(tab) => navigateToTab(tab)}
                onClaimChest={handleClaimChest}
                onOpenStudyLab={() => {
                  playFeedbackSound('tap', state.profile.soundEnabled);
                  setStudyLabOpen(true);
                }}
              />
            )}
            {activeTab === 'notes' && (
              <NotesView
                state={state}
                customCourses={customCourses}
                onGoPlus={() => navigateToTab('plus')}
                onOpenPublicProfile={(profile) => setViewedProfile(profile)}
                onPracticeLesson={(courseId, lesson, unit) => {
                  playFeedbackSound('tap', state.profile.soundEnabled);
                  setState((prev) => ({...prev, activeCourseId: courseId}));
                  navigateToTab('learn');
                  setActiveSession({lesson, unit});
                }}
              />
            )}
            {activeTab === 'exam' && (
              <ExamRoomView
                state={state}
                customExams={customExams}
                onGoPlus={() => navigateToTab('plus')}
                onCompleteExam={handleCompleteExam}
                onOpenMistakeReview={() => setMistakeReviewOpen(true)}
              />
            )}
            {activeTab === 'social' && (
              <SocialView
                state={state}
                isAdmin={isAdmin}
                onCheerPost={handleToggleCheerPost}
                onBookmarkPost={handleToggleBookmarkPost}
                onCreatePost={handleCreateFeedPost}
                onEarnXp={(xp) => handleEarnGameXp(xp, 10)}
                onOpenPublicProfile={(profile) => setViewedProfile(profile)}
                initialSubTab={socialSubTab}
                initialChatPeer={chatJumpPeer}
                onClearInitialChatPeer={() => setChatJumpPeer(null)}
                onSocialDataRefresh={(peers, following, followers) => {
                  setDiscoverablePeers(peers);
                  setMyFollowingIds(following);
                  setMyFollowerIds(followers);
                }}
              />
            )}
            {activeTab === 'quests' && (
              <QuestsView
                state={state}
                discoverablePeers={discoverablePeers}
                onClaimQuest={handleClaimQuest}
                onCheerPeer={handleCheerPeer}
                onBuyFreeze={handleBuyStreakFreeze}
                onBuyRefill={handleRefillHearts}
                onOpenPublicProfile={(uid) => {
                  if (uid === state.uid || uid === 'me') {
                    navigateToTab('profile');
                    return;
                  }
                  const found =
                    discoverablePeers.find((p) => p.uid === uid) ?? DEMO_PEER_MAP.get(uid);
                  if (found) setViewedProfile(found);
                }}
              />
            )}
            {activeTab === 'plus' && (
              <PlusView
                state={state}
                userEmail={firebaseUser?.email ?? null}
                onRefreshAccount={handleRefreshAccount}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileView
                state={state}
                customMedia={customMedia}
                liveFeedPosts={liveFeedPosts}
                isAdmin={isAdmin}
                followerIds={myFollowerIds}
                followingIds={myFollowingIds}
                discoverablePeers={discoverablePeers}
                onOpenPublicProfile={(profile) => setViewedProfile(profile)}
                onIconPreferenceChange={(pref) => setIconPref(pref)}
                onUpdateMedia={handleUpdateMedia}
                onUpdateProfile={(patch) =>
                  setState((prev) => ({
                    ...prev,
                    profile: {...prev.profile, ...patch},
                  }))
                }
                onToggleBookmarkPost={handleToggleBookmarkPost}
                onBuyStreakFreeze={handleBuyStreakFreeze}
                onResetProgress={handleResetProgress}
                onGoPlus={() => navigateToTab('plus')}
                onOpenMistakeReview={() => setMistakeReviewOpen(true)}
                onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
                onSignOut={() => {
                  clearDriveAccessToken();
                  void signOut(auth);
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </AppShell>

      <AnimatePresence>
        {activeSession && (
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 30}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
          >
            <LessonPlayer
              uid={state.uid}
              lesson={activeSession.lesson}
              unit={activeSession.unit}
              courseTitle={activeCourse.shortTitle}
              courseSubject={activeCourse.subject}
              hearts={state.hearts}
              maxHearts={state.maxHearts}
              isPlus={subStatus.active}
              gems={state.gems}
              currentStreak={state.streak}
              willExtendStreak={state.lastStudyDate !== getTodayIso() || state.streak === 0}
              soundEnabled={state.profile.soundEnabled}
              onToggleSound={() =>
                setState((prev) => ({
                  ...prev,
                  profile: {
                    ...prev.profile,
                    soundEnabled: !prev.profile.soundEnabled,
                  },
                }))
              }
              onLoseHeart={() =>
                setState((prev) => ({
                  ...prev,
                  hearts: Math.max(0, prev.hearts - 1),
                }))
              }
              onRefillHearts={handleRefillHearts}
              onRecordMistake={handleRecordMistake}
              onGoPlus={() => {
                setActiveSession(null);
                navigateToTab('plus');
              }}
              onFinishLesson={handleFinishLesson}
              onClose={() => setActiveSession(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mistakeReviewOpen && (
          <MistakeReviewModal
            mistakes={state.mistakeLog}
            isPlus={subStatus.active}
            onMasterMistake={(prompt) =>
              setState((prev) => ({
                ...prev,
                mistakeLog: prev.mistakeLog.filter((m) => m.prompt !== prompt),
              }))
            }
            onEarnXp={(xp) => handleEarnGameXp(xp, 10)}
            onGoPlus={() => navigateToTab('plus')}
            onClose={() => setMistakeReviewOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {ownerStudioOpen && isAdmin && state.uid && (
          <OwnerStudioModal
            ownerUid={state.uid}
            customCourses={customCourses}
            customExams={customExams}
            onRefreshStudio={loadStudioContent}
            onClose={() => setOwnerStudioOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {studyLabOpen && (
          <AiStudyLab
            uid={state.uid}
            isAdmin={isAdmin}
            isPlus={subStatus.active}
            customCourses={customCourses}
            customExams={customExams}
            onCoursePublished={loadStudioContent}
            onGoPlus={() => {
              setStudyLabOpen(false);
              navigateToTab('plus');
            }}
            onJumpToLesson={(courseId, lesson, unit) => {
              setStudyLabOpen(false);
              setState((prev) => ({...prev, activeCourseId: courseId}));
              navigateToTab('learn');
              setActiveSession({lesson, unit});
            }}
            onJumpToExam={() => {
              setStudyLabOpen(false);
              navigateToTab('exam');
            }}
            onClose={() => setStudyLabOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Duolingo-Style Streak Restored / Extended Celebration */}
      <AnimatePresence>
        {streakCelebration && (
          <StreakCelebration
            oldStreak={streakCelebration.oldStreak}
            newStreak={streakCelebration.newStreak}
            mode={streakCelebration.mode}
            weeklyActivity={state.weeklyActivity}
            soundEnabled={state.profile.soundEnabled}
            onContinue={() => setStreakCelebration(null)}
          />
        )}
      </AnimatePresence>

      {/* TikTok-style Public Profile & Progress Modal */}
      <PublicProfileModal
        profile={viewedProfile}
        myUid={state.uid}
        allProfiles={Array.from(
          new Map(
            [...DEMO_CLASSMATES, ...discoverablePeers].map((p) => [p.uid, p]),
          ).values(),
        )}
        myFollowingIds={myFollowingIds}
        onClose={() => setViewedProfile(null)}
        onToggleFollow={(targetUid) => void handleToggleFollow(targetUid)}
        onMessageUser={(profile) => {
          setViewedProfile(null);
          setSocialSubTab('chat');
          setChatJumpPeer(profile);
          setSocialUnreadCount(0);
          navigateToTab('social');
        }}
        onSelectProfile={(profile) => setViewedProfile(profile)}
      />

      {/* Entry Phone Notification Permission Prompt */}
      <NotificationPromptBanner
        open={showNotifyPrompt}
        onAllow={async () => {
          setShowNotifyPrompt(false);
          setNotifyPromptDismissed(state.uid, true);
          const perm = await requestMessageNotificationPermission();
          if (perm === 'granted') {
            void showNimoNotification({
              title: 'Phone alerts enabled!',
              body: 'You will get alerts for chats, group messages, feed posts, and updates.',
              tag: 'welcome-alerts',
            });
          }
        }}
        onDismiss={() => {
          setShowNotifyPrompt(false);
          setNotifyPromptDismissed(state.uid, true);
        }}
      />

      {/* Live In-App Alert Banner for incoming DMs, Group Messages, Feed & Updates */}
      <AnimatePresence>
        {liveAlertBanner && (
          <motion.button
            type="button"
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            onClick={() => {
              const targetSub = liveAlertBanner.subTab;
              setLiveAlertBanner(null);
              setSocialSubTab(targetSub);
              setSocialUnreadCount(0);
              navigateToTab('social');
            }}
            className="fixed top-4 right-4 left-4 sm:left-auto sm:w-80 z-[65] rounded-2xl border-2 border-[#1CB0F6] bg-white dark:bg-[#1B2B32] shadow-xl p-3.5 text-left cursor-pointer"
          >
            <div className="text-xs font-extrabold text-[#1899D6] dark:text-[#5FD0FF] truncate">
              {liveAlertBanner.title}
            </div>
            <div className="text-xs font-semibold text-[#3C3C3C] dark:text-slate-200 line-clamp-2 mt-0.5">
              {liveAlertBanner.body}
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

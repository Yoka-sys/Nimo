import {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowLeft,
  BellRing,
  Bookmark,
  Check,
  CheckCheck,
  Heart,
  ImagePlus,
  Loader2,
  Lock,
  Megaphone,
  MessageCircle,
  Pin,
  Plus,
  Search,
  Send,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {INITIAL_FEED_POSTS} from '../data/community';
import {
  DEMO_CLASSMATES,
  DEMO_COMMENTS_BY_POST,
  DEMO_FEED_POSTS,
  DEMO_GROUP_MESSAGES_BY_GROUP,
  DEMO_GROUP_NOTES_BY_GROUP,
  DEMO_STUDY_GROUPS,
} from '../data/communitySeeds';
import {
  FeedComment,
  GroupNote,
  addFeedComment,
  createGroupNote,
  createLiveFeedPost,
  deleteFeedComment,
  deleteGroupNote,
  deleteLiveFeedPost,
  fetchLiveFeedPosts,
  subscribeFeedComments,
  subscribeGroupNotes,
  toggleLiveFeedCheer,
} from '../lib/communitySync';
import {
  ChatMessage,
  ConversationMeta,
  PublicProfile,
  ReadReceipt,
  StudyGroup,
  addMemberToGroup,
  countUnreadMessagesForConv,
  createStudyGroup,
  ensureConversation,
  fetchDiscoverableStudents,
  fetchMyConversations,
  fetchMyFollows,
  fetchStudyGroups,
  followUser,
  formatLastSeen,
  formatUnreadBadge,
  getGradeFromCourseId,
  getMessageTimeMs,
  isProfileOnline,
  joinGroupById,
  joinPrivateGroupByCode,
  leaveStudyGroup,
  lookupUserByUsername,
  markRoomRead,
  sendChatMessage,
  subscribeMessages,
  subscribeRoomReceipts,
  unfollowUser,
} from '../lib/socialSync';
import {AppState, FeedPost, GradeLevel} from '../types';
import {
  getMessageNotificationPermission,
  loadDmNotifyEnabled,
  requestMessageNotificationPermission,
  saveDmNotifyEnabled,
} from '../utils/notifications';
import {compressImageFile} from '../utils/security';
import {getSubscriptionStatus, sanitizeUsername} from '../utils/storage';
import {AvatarBadge} from './AvatarBadge';
import {PlusBadge} from './PlusBadge';

interface SocialViewProps {
  state: AppState;
  isAdmin?: boolean;
  onCheerPost: (postId: string) => void;
  onBookmarkPost: (postId: string) => void;
  onCreatePost: (post: Omit<FeedPost, 'id' | 'timeAgo' | 'cheers' | 'isUserPost'>) => void;
  onEarnXp?: (xpAmount: number) => void;
  onOpenPublicProfile?: (profile: PublicProfile) => void;
  initialSubTab?: 'feed' | 'chat' | 'groups';
  initialChatPeer?: PublicProfile | null;
  onClearInitialChatPeer?: () => void;
  onSocialDataRefresh?: (peers: PublicProfile[], followingIds: string[], followerIds: string[]) => void;
}

type EnrichedPost = FeedPost & {
  authorId?: string;
  avatarId?: string;
  authorIsPlus?: boolean;
  isLive?: boolean;
};

interface LocalSeedActivity {
  commentsByPost: Record<string, FeedComment[]>;
  joinedGroupIds: string[];
  groupMessagesByGroup: Record<string, ChatMessage[]>;
  groupNotesByGroup: Record<string, GroupNote[]>;
  dmMessagesByPeer: Record<string, ChatMessage[]>;
}

const EMPTY_SEED_ACTIVITY: LocalSeedActivity = {
  commentsByPost: {},
  joinedGroupIds: ['demo-grp-nimo-club'],
  groupMessagesByGroup: {},
  groupNotesByGroup: {},
  dmMessagesByPeer: {},
};

function loadLocalSeedActivity(uid: string | null): LocalSeedActivity {
  try {
    const raw = window.localStorage.getItem(`nimo_social_seed_${uid ?? 'guest'}`);
    if (!raw) return EMPTY_SEED_ACTIVITY;
    const parsed = JSON.parse(raw) as Partial<LocalSeedActivity>;
    return {
      commentsByPost: parsed.commentsByPost ?? {},
      joinedGroupIds: Array.isArray(parsed.joinedGroupIds)
        ? parsed.joinedGroupIds
        : EMPTY_SEED_ACTIVITY.joinedGroupIds,
      groupMessagesByGroup: parsed.groupMessagesByGroup ?? {},
      groupNotesByGroup: parsed.groupNotesByGroup ?? {},
      dmMessagesByPeer: parsed.dmMessagesByPeer ?? {},
    };
  } catch {
    return EMPTY_SEED_ACTIVITY;
  }
}

function saveLocalSeedActivity(uid: string | null, data: LocalSeedActivity): void {
  try {
    window.localStorage.setItem(`nimo_social_seed_${uid ?? 'guest'}`, JSON.stringify(data));
  } catch {
    // ignore storage limits
  }
}

function mergePeersWithSeeds(realPeers: PublicProfile[]): PublicProfile[] {
  const map = new Map<string, PublicProfile>();
  for (const s of DEMO_CLASSMATES) map.set(s.uid, s);
  for (const p of realPeers) map.set(p.uid, p);
  return Array.from(map.values()).sort((a, b) => b.xp - a.xp);
}

export function SocialView({
  state,
  isAdmin = false,
  onCheerPost,
  onBookmarkPost,
  onCreatePost,
  onOpenPublicProfile,
  initialSubTab = 'feed',
  initialChatPeer = null,
  onClearInitialChatPeer,
  onSocialDataRefresh,
}: SocialViewProps) {
  const [subTab, setSubTab] = useState<'feed' | 'chat' | 'groups'>(initialSubTab);

  // Shared live social directory
  const [students, setStudents] = useState<PublicProfile[]>([]);
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const [followerIds, setFollowerIds] = useState<string[]>([]);
  const [loadingSocial, setLoadingSocial] = useState(false);

  // Feed state
  const [feedFilter, setFeedFilter] = useState<'all' | 'news' | 'saved'>('all');
  const [livePosts, setLivePosts] = useState<EnrichedPost[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draftCategory, setDraftCategory] = useState<'tip' | 'flashcard' | 'milestone' | 'news'>('tip');
  const [draftTag, setDraftTag] = useState('Physics');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftBack, setDraftBack] = useState('');
  const [draftImageDataUrl, setDraftImageDataUrl] = useState<string>('');
  const [draftImageError, setDraftImageError] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  // Comments drawer state
  const [activeCommentPost, setActiveCommentPost] = useState<EnrichedPost | null>(null);
  const [comments, setComments] = useState<FeedComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [sendingComment, setSendingComment] = useState(false);

  // Chat (DM) state
  const [conversations, setConversations] = useState<ConversationMeta[]>([]);
  const [chatSearch, setChatSearch] = useState('');
  const [chatSearchResult, setChatSearchResult] = useState<PublicProfile | null>(null);
  const [chatSearchError, setChatSearchError] = useState<string | null>(null);
  const [activePeer, setActivePeer] = useState<PublicProfile | null>(null);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [dmMessages, setDmMessages] = useState<ChatMessage[]>([]);
  const [dmError, setDmError] = useState<string | null>(null);
  const [dmLoading, setDmLoading] = useState(false);
  const [dmText, setDmText] = useState('');
  const [sendingDm, setSendingDm] = useState(false);
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    getMessageNotificationPermission(),
  );
  const [dmNotifyOn, setDmNotifyOn] = useState(() => loadDmNotifyEnabled(state.uid));
  const [dmReceipts, setDmReceipts] = useState<Record<string, ReadReceipt>>({});
  const [unreadByPeer, setUnreadByPeer] = useState<Record<string, number>>({});
  const dmEndRef = useRef<HTMLDivElement | null>(null);

  // Groups state
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [activeGroup, setActiveGroup] = useState<StudyGroup | null>(null);
  const [groupPanel, setGroupPanel] = useState<'chat' | 'notes'>('chat');
  const [groupMessages, setGroupMessages] = useState<ChatMessage[]>([]);
  const [groupReceipts, setGroupReceipts] = useState<Record<string, ReadReceipt>>({});
  const [groupMsgText, setGroupMsgText] = useState('');
  const [groupNotes, setGroupNotes] = useState<GroupNote[]>([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [grpName, setGrpName] = useState('');
  const [grpDesc, setGrpDesc] = useState('');
  const [grpSubject, setGrpSubject] = useState('All Subjects');
  const [grpGrade, setGrpGrade] = useState<GradeLevel>(() =>
    getGradeFromCourseId(state.activeCourseId),
  );
  const [grpPrivate, setGrpPrivate] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [groupActionError, setGroupActionError] = useState<string | null>(null);

  // Add Member modal state
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [addMemberInput, setAddMemberInput] = useState('');
  const [addMemberStatus, setAddMemberStatus] = useState<{ok: boolean; msg: string} | null>(null);
  const [addingMemberUid, setAddingMemberUid] = useState<string | null>(null);

  const userIsPlus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt).active;
  const [seedActivity, setSeedActivity] = useState<LocalSeedActivity>(() =>
    loadLocalSeedActivity(state.uid),
  );

  useEffect(() => {
    setSeedActivity(loadLocalSeedActivity(state.uid));
  }, [state.uid]);

  const updateSeedActivity = (updater: (prev: LocalSeedActivity) => LocalSeedActivity) => {
    setSeedActivity((prev) => {
      const next = updater(prev);
      saveLocalSeedActivity(state.uid, next);
      return next;
    });
  };

  const loadAll = async () => {
    setLoadingSocial(true);
    try {
      const feedPromise = state.uid ? fetchLiveFeedPosts().catch(() => []) : Promise.resolve([]);
      if (!state.uid) {
        setStudents(DEMO_CLASSMATES);
        setGroups(DEMO_STUDY_GROUPS);
        setLoadingSocial(false);
        return;
      }
      const [peers, follows, convs, grps, posts] = await Promise.all([
        fetchDiscoverableStudents().catch(() => []),
        fetchMyFollows(state.uid).catch(() => ({followingIds: [], followerIds: []})),
        fetchMyConversations(state.uid).catch(() => []),
        fetchStudyGroups(state.uid).catch(() => []),
        feedPromise,
      ]);
      const mergedPeers = mergePeersWithSeeds(peers);
      setStudents(mergedPeers);
      setFollowingIds(follows.followingIds);
      setFollowerIds(follows.followerIds);
      setConversations(convs);
      setGroups(grps);
      setLivePosts(posts);
      onSocialDataRefresh?.(mergedPeers, follows.followingIds, follows.followerIds);
    } finally {
      setLoadingSocial(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [state.uid]);

  // Compute real per-sender unread counts (1, 2, 3, or +3) for DM inbox rows
  useEffect(() => {
    if (!state.uid || conversations.length === 0) {
      setUnreadByPeer({});
      return;
    }
    let cancelled = false;
    const myUid = state.uid;
    const incomingConvs = conversations.filter(
      (c) => c.lastSenderId && c.lastSenderId !== myUid,
    );
    if (incomingConvs.length === 0) {
      setUnreadByPeer({});
      return;
    }
    Promise.all(
      incomingConvs.map(async (c) => {
        const peerId = c.participantIds.find((id) => id !== myUid);
        if (!peerId || (activePeer && activePeer.uid === peerId)) return [peerId || '', 0] as const;
        const count = await countUnreadMessagesForConv(c.convId, myUid);
        return [peerId, count] as const;
      }),
    )
      .then((pairs) => {
        if (cancelled) return;
        const next: Record<string, number> = {};
        for (const [peerId, count] of pairs) {
          if (peerId && count > 0) next[peerId] = count;
        }
        setUnreadByPeer(next);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [state.uid, conversations, activePeer?.uid]);

  // Handle deep-link from Public Profile "Message" button
  useEffect(() => {
    if (initialChatPeer && state.uid) {
      setSubTab('chat');
      openDmWith(initialChatPeer);
      onClearInitialChatPeer?.();
    }
  }, [initialChatPeer, state.uid]);

  // Subscribe to comments when a post comment drawer is open
  useEffect(() => {
    if (!activeCommentPost) {
      setComments([]);
      return;
    }
    if (activeCommentPost.isLive && state.uid) {
      const unsub = subscribeFeedComments(activeCommentPost.id, setComments);
      return () => unsub();
    }
    const baseSeed = DEMO_COMMENTS_BY_POST[activeCommentPost.id] ?? [];
    const localAdded = seedActivity.commentsByPost[activeCommentPost.id] ?? [];
    setComments([...baseSeed, ...localAdded]);
  }, [activeCommentPost?.id, activeCommentPost?.isLive, state.uid, seedActivity.commentsByPost]);

  // Subscribe to active DM messages (live Firestore or local seeded classmate thread)
  useEffect(() => {
    if (!activeConvId) {
      setDmMessages([]);
      return;
    }
    if (activeConvId.startsWith('seed_dm_') && activePeer) {
      const customMsgs = seedActivity.dmMessagesByPeer[activePeer.uid] ?? [];
      if (customMsgs.length === 0) {
        setDmMessages([
          {
            messageId: `seed-intro-${activePeer.uid}`,
            senderId: activePeer.uid,
            senderName: activePeer.name,
            senderUsername: activePeer.username,
            senderAvatarId: activePeer.avatarId,
            type: 'text',
            text: `Selam! I'm studying Grade ${activePeer.grade} on Nimo (${activePeer.school}). Ask me anytime about notes, formulas, or Exam Room challenges!`,
            gameKind: '',
            gameGrade: activePeer.grade,
            gameSubject: 'All Subjects',
            gameScore: 0,
          },
        ]);
      } else {
        setDmMessages(customMsgs);
      }
      return;
    }
    setDmError(null);
    const unsub = subscribeMessages(
      'dm',
      activeConvId,
      (msgs) => {
        setDmMessages(msgs);
        if (state.uid && activeConvId) {
          void markRoomRead('dm', activeConvId, state.uid, Date.now());
        }
        setTimeout(() => dmEndRef.current?.scrollIntoView({behavior: 'smooth'}), 60);
      },
      (err) => setDmError(err),
    );
    const unsubReceipts = subscribeRoomReceipts('dm', activeConvId, setDmReceipts);
    if (state.uid) {
      void markRoomRead('dm', activeConvId, state.uid, Date.now());
    }
    return () => {
      unsub();
      unsubReceipts();
    };
  }, [activeConvId, activePeer?.uid, seedActivity.dmMessagesByPeer, state.uid]);

  // Subscribe to active group messages & notes (live Firestore or seeded public circles)
  useEffect(() => {
    if (!activeGroup) {
      setGroupMessages([]);
      setGroupNotes([]);
      setGroupReceipts({});
      return;
    }
    if (activeGroup.groupId.startsWith('demo-grp-')) {
      const baseMsgs = DEMO_GROUP_MESSAGES_BY_GROUP[activeGroup.groupId] ?? [];
      const extraMsgs = seedActivity.groupMessagesByGroup[activeGroup.groupId] ?? [];
      const baseNotes = DEMO_GROUP_NOTES_BY_GROUP[activeGroup.groupId] ?? [];
      const extraNotes = seedActivity.groupNotesByGroup[activeGroup.groupId] ?? [];
      setGroupMessages([...baseMsgs, ...extraMsgs]);
      setGroupNotes([...extraNotes, ...baseNotes]);
      setGroupReceipts({});
      return;
    }
    const unsubMsgs = subscribeMessages('group', activeGroup.groupId, (msgs) => {
      setGroupMessages(msgs);
      if (state.uid) {
        void markRoomRead('group', activeGroup.groupId, state.uid, Date.now());
      }
    });
    const unsubNotes = subscribeGroupNotes(activeGroup.groupId, setGroupNotes);
    const unsubReceipts = subscribeRoomReceipts('group', activeGroup.groupId, setGroupReceipts);
    if (state.uid) {
      void markRoomRead('group', activeGroup.groupId, state.uid, Date.now());
    }
    return () => {
      unsubMsgs();
      unsubNotes();
      unsubReceipts();
    };
  }, [
    activeGroup?.groupId,
    seedActivity.groupMessagesByGroup,
    seedActivity.groupNotesByGroup,
    state.uid,
  ]);

  const studentsById = useMemo(() => {
    const map = new Map<string, PublicProfile>();
    for (const s of DEMO_CLASSMATES) map.set(s.uid, s);
    for (const s of students) map.set(s.uid, s);
    return map;
  }, [students]);

  const mergedGroups = useMemo<StudyGroup[]>(() => {
    const myUid = state.uid ?? 'guest';
    const seededWithJoin = DEMO_STUDY_GROUPS.map((g) => {
      const isJoined = seedActivity.joinedGroupIds.includes(g.groupId);
      const hasMe = g.memberIds.includes(myUid);
      if (isJoined && !hasMe) {
        return {
          ...g,
          memberIds: [...g.memberIds, myUid],
          memberCount: g.memberCount + 1,
        };
      }
      if (!isJoined && hasMe) {
        return {
          ...g,
          memberIds: g.memberIds.filter((id) => id !== myUid),
          memberCount: Math.max(1, g.memberCount - 1),
        };
      }
      return g;
    });
    const seen = new Set<string>();
    const out: StudyGroup[] = [];
    for (const g of [...groups, ...seededWithJoin]) {
      if (seen.has(g.groupId)) continue;
      seen.add(g.groupId);
      out.push(g);
    }
    return out;
  }, [groups, seedActivity.joinedGroupIds, state.uid]);

  const mergedPosts = useMemo<EnrichedPost[]>(() => {
    const pool: EnrichedPost[] = [
      ...livePosts,
      ...state.customFeedPosts,
      ...DEMO_FEED_POSTS,
      ...INITIAL_FEED_POSTS.map((p) => ({
        ...p,
        authorId: p.id === 'feed-1' ? 'peer-s01' : p.id === 'feed-2' ? 'peer-s04' : 'peer-s05',
        avatarId: p.id === 'feed-1' ? 'crown' : p.id === 'feed-2' ? 'rocket' : 'spark',
        authorIsPlus: true,
      })),
    ];
    const seen = new Set<string>();
    const deduped = pool.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
    if (feedFilter === 'news') return deduped.filter((p) => p.category === 'news');
    if (feedFilter === 'saved') return deduped.filter((p) => state.bookmarkedPostIds.includes(p.id));
    return deduped;
  }, [livePosts, state.customFeedPosts, feedFilter, state.bookmarkedPostIds]);

  const handleToggleFollow = async (targetUid: string) => {
    if (!state.uid || targetUid === state.uid) return;
    const isFollowing = followingIds.includes(targetUid);
    if (isFollowing) {
      setFollowingIds((prev) => prev.filter((id) => id !== targetUid));
      try {
        await unfollowUser(state.uid, targetUid);
      } catch {
        setFollowingIds((prev) => [...prev, targetUid]);
      }
    } else {
      setFollowingIds((prev) => [...prev, targetUid]);
      try {
        await followUser(state.uid, targetUid);
      } catch {
        setFollowingIds((prev) => prev.filter((id) => id !== targetUid));
      }
    }
  };

  const openProfileByMeta = (meta: {
    uid: string;
    name: string;
    username: string;
    avatarId?: string;
  }) => {
    if (!onOpenPublicProfile) return;
    const known = studentsById.get(meta.uid);
    if (known) {
      onOpenPublicProfile(known);
      return;
    }
    onOpenPublicProfile({
      uid: meta.uid,
      name: meta.name,
      username: meta.username.replace(/^@+/, ''),
      school: 'Ethiopian Scholar',
      avatarId: meta.avatarId || 'owl',
      grade: getGradeFromCourseId(state.activeCourseId),
      xp: 0,
      streak: 0,
    });
  };

  const handleSelectFeedPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setDraftImageError(null);
    try {
      const compressed = await compressImageFile(file, 960, 0.78);
      setDraftImageDataUrl(compressed);
    } catch (err) {
      setDraftImageError(err instanceof Error ? err.message : 'Could not attach photo.');
    }
  };

  const handlePublishPost = async () => {
    if (!draftContent.trim() && !draftImageDataUrl) return;
    setPosting(true);
    setDraftImageError(null);
    try {
      if (state.uid) {
        const created = await createLiveFeedPost(state.uid, state, {
          category: draftCategory,
          subjectTag: draftTag,
          title: draftTitle,
          content: draftContent.trim() || 'Shared a photo!',
          flashcardBack: draftCategory === 'flashcard' ? draftBack : '',
          imageDataUrl: draftImageDataUrl || undefined,
        });
        setLivePosts((prev) => [created, ...prev]);
      } else {
        onCreatePost({
          author: state.profile.name,
          handle: `@${state.profile.username}`,
          school: state.profile.school,
          grade: getGradeFromCourseId(state.activeCourseId),
          avatarColor: '#1CB0F6',
          avatarInitials: state.profile.name.slice(0, 2).toUpperCase(),
          category: draftCategory,
          subjectTag: draftTag,
          title: draftTitle || undefined,
          content: draftContent.trim() || 'Shared a photo!',
          flashcardBack: draftCategory === 'flashcard' ? draftBack : undefined,
          imageDataUrl: draftImageDataUrl || undefined,
        });
      }
      setDraftTitle('');
      setDraftContent('');
      setDraftBack('');
      setDraftImageDataUrl('');
      setComposerOpen(false);
    } catch (err) {
      setDraftImageError(err instanceof Error ? err.message : 'Could not publish post.');
    } finally {
      setPosting(false);
    }
  };

  const handleCheer = async (post: EnrichedPost) => {
    const already = state.cheeredPostIds.includes(post.id);
    onCheerPost(post.id);
    if (post.isLive && state.uid) {
      setLivePosts((prev) =>
        prev.map((p) =>
          p.id === post.id ? {...p, cheers: Math.max(0, p.cheers + (already ? -1 : 1))} : p,
        ),
      );
      try {
        await toggleLiveFeedCheer(post.id, post.cheers, !already);
      } catch {
        // revert silently on network failure
      }
    }
  };

  const handleAddComment = async () => {
    if (!activeCommentPost || !commentText.trim()) return;
    const cleanText = commentText.trim().slice(0, 400);
    if (!cleanText) return;
    setSendingComment(true);
    try {
      if (activeCommentPost.isLive && state.uid) {
        await addFeedComment(activeCommentPost.id, state.uid, state, cleanText);
      } else {
        const newComment: FeedComment = {
          commentId: `local_cmt_${Date.now()}`,
          postId: activeCommentPost.id,
          authorId: state.uid ?? 'me',
          authorName: state.profile.name,
          authorUsername: sanitizeUsername(state.profile.username),
          authorAvatarId: state.profile.avatarId || 'fox',
          text: cleanText,
        };
        updateSeedActivity((prev) => ({
          ...prev,
          commentsByPost: {
            ...prev.commentsByPost,
            [activeCommentPost.id]: [
              ...(prev.commentsByPost[activeCommentPost.id] ?? []),
              newComment,
            ],
          },
        }));
      }
      setCommentText('');
    } finally {
      setSendingComment(false);
    }
  };

  const openDmWith = async (peer: PublicProfile) => {
    if (!state.uid || peer.uid === state.uid) return;
    setActivePeer(peer);
    setDmError(null);
    if (peer.uid.startsWith('peer-s')) {
      setActiveConvId(`seed_dm_${peer.uid}`);
      return;
    }
    setDmLoading(true);
    setActiveConvId(null);
    try {
      const convId = await ensureConversation(state.uid, peer.uid);
      setActiveConvId(convId);
      setConversations((prev) => {
        if (prev.some((c) => c.convId === convId)) return prev;
        return [
          {convId, participantIds: [state.uid!, peer.uid].sort(), lastMessage: '', lastSenderId: ''},
          ...prev,
        ];
      });
    } catch (err) {
      setDmError(err instanceof Error ? err.message : 'Unable to start chat right now.');
    } finally {
      setDmLoading(false);
    }
  };

  const handleSearchChatUser = async () => {
    setChatSearchError(null);
    setChatSearchResult(null);
    const raw = chatSearch.trim();
    if (!raw) return;
    const found = await lookupUserByUsername(raw);
    if (found && found.uid !== state.uid) {
      setChatSearchResult(found);
      return;
    }
    const lower = raw.replace(/^@+/, '').toLowerCase();
    const localMatch = students.find(
      (s) =>
        s.uid !== state.uid &&
        (s.username.toLowerCase().includes(lower) || s.name.toLowerCase().includes(lower)),
    );
    if (localMatch) {
      setChatSearchResult(localMatch);
    } else {
      setChatSearchError(`No student found matching "${raw}".`);
    }
  };

  const handleSendDm = async () => {
    if (!activeConvId || !state.uid || !dmText.trim()) return;
    const text = dmText.trim();
    setDmText('');
    if (activeConvId.startsWith('seed_dm_') && activePeer) {
      const myMsg: ChatMessage = {
        messageId: `sdm_${Date.now()}_me`,
        senderId: state.uid,
        senderName: state.profile.name,
        senderUsername: sanitizeUsername(state.profile.username),
        senderAvatarId: state.profile.avatarId || 'fox',
        type: 'text',
        text,
        gameKind: '',
        gameGrade: getGradeFromCourseId(state.activeCourseId),
        gameSubject: '',
        gameScore: 0,
      };
      const replyTemplates = [
        `That makes total sense! Nimo's Notes + Exam Room helped me lock down Grade ${activePeer.grade} units fast too.`,
        `Nice! Try reviewing that in Notes → Public Notes first—then hit a quick 5-minute drill to keep your streak alive.`,
        `Awesome progress! Good luck on your next unit—let us climb the League leaderboard together!`,
      ];
      const autoReply: ChatMessage = {
        messageId: `sdm_${Date.now() + 1}_peer`,
        senderId: activePeer.uid,
        senderName: activePeer.name,
        senderUsername: activePeer.username,
        senderAvatarId: activePeer.avatarId,
        type: 'text',
        text: replyTemplates[Math.abs(text.length) % replyTemplates.length],
        gameKind: '',
        gameGrade: activePeer.grade,
        gameSubject: 'All Subjects',
        gameScore: 0,
      };
      updateSeedActivity((prev) => {
        const existing = prev.dmMessagesByPeer[activePeer.uid] ?? dmMessages;
        return {
          ...prev,
          dmMessagesByPeer: {
            ...prev.dmMessagesByPeer,
            [activePeer.uid]: [...existing, myMsg, autoReply],
          },
        };
      });
      setTimeout(() => dmEndRef.current?.scrollIntoView({behavior: 'smooth'}), 60);
      return;
    }
    setSendingDm(true);
    setDmError(null);
    try {
      await sendChatMessage('dm', activeConvId, state.uid, state, {type: 'text', text});
      setConversations((prev) =>
        prev.map((c) =>
          c.convId === activeConvId ? {...c, lastMessage: text, lastSenderId: state.uid!} : c,
        ),
      );
    } catch (err) {
      setDmError(err instanceof Error ? err.message : 'Message failed to send.');
      setDmText(text);
    } finally {
      setSendingDm(false);
    }
  };

  const handleTogglePhoneAlerts = async () => {
    if (notifPerm !== 'granted') {
      const res = await requestMessageNotificationPermission();
      setNotifPerm(res);
      if (res === 'granted') {
        setDmNotifyOn(true);
        saveDmNotifyEnabled(state.uid, true);
      }
      return;
    }
    const next = !dmNotifyOn;
    setDmNotifyOn(next);
    saveDmNotifyEnabled(state.uid, next);
  };

  const handleCreateGroup = async () => {
    if (!state.uid || grpName.trim().length < 2) return;
    setGroupActionError(null);
    try {
      const created = await createStudyGroup(state.uid, {
        name: grpName,
        description: grpDesc,
        grade: grpGrade,
        subject: grpSubject,
        isPrivate: grpPrivate,
      });
      setGroups((prev) => [created, ...prev]);
      setActiveGroup(created);
      setCreateGroupOpen(false);
      setGrpName('');
      setGrpDesc('');
    } catch (err) {
      setGroupActionError(err instanceof Error ? err.message : 'Could not create group.');
    }
  };

  const handleJoinByCode = async () => {
    if (!state.uid || !joinCode.trim()) return;
    setGroupActionError(null);
    try {
      const joined = await joinPrivateGroupByCode(joinCode, state.uid);
      setGroups((prev) => {
        const filtered = prev.filter((g) => g.groupId !== joined.groupId);
        return [joined, ...filtered];
      });
      setActiveGroup(joined);
      setJoinCode('');
    } catch (err) {
      setGroupActionError(err instanceof Error ? err.message : 'Invalid invite code.');
    }
  };

  const handleAddMemberByUsername = async () => {
    if (!activeGroup || !addMemberInput.trim()) return;
    setAddMemberStatus(null);
    const target = await lookupUserByUsername(addMemberInput);
    if (!target) {
      setAddMemberStatus({ok: false, msg: `No student found for @${addMemberInput.replace(/^@+/, '')}.`});
      return;
    }
    await handleAddMemberProfile(target);
  };

  const handleAddMemberProfile = async (target: PublicProfile) => {
    if (!activeGroup) return;
    if (activeGroup.memberIds.includes(target.uid)) {
      setAddMemberStatus({ok: false, msg: `${target.name} is already in this group.`});
      return;
    }
    setAddingMemberUid(target.uid);
    setAddMemberStatus(null);
    try {
      const updated = await addMemberToGroup(activeGroup, target.uid);
      setActiveGroup(updated);
      setGroups((prev) => prev.map((g) => (g.groupId === updated.groupId ? updated : g)));
      setAddMemberInput('');
      setAddMemberStatus({ok: true, msg: `Added @${target.username} to ${updated.name}!`});
    } catch (err) {
      setAddMemberStatus({
        ok: false,
        msg: err instanceof Error ? err.message : 'Could not add member.',
      });
    } finally {
      setAddingMemberUid(null);
    }
  };

  const handleSendGroupMessage = async () => {
    if (!activeGroup || !state.uid || !groupMsgText.trim()) return;
    const text = groupMsgText.trim();
    setGroupMsgText('');
    if (activeGroup.groupId.startsWith('demo-grp-')) {
      const msg: ChatMessage = {
        messageId: `dgm_local_${Date.now()}`,
        senderId: state.uid,
        senderName: state.profile.name,
        senderUsername: sanitizeUsername(state.profile.username),
        senderAvatarId: state.profile.avatarId || 'fox',
        type: 'text',
        text,
        gameKind: '',
        gameGrade: activeGroup.grade,
        gameSubject: activeGroup.subject,
        gameScore: 0,
      };
      updateSeedActivity((prev) => ({
        ...prev,
        groupMessagesByGroup: {
          ...prev.groupMessagesByGroup,
          [activeGroup.groupId]: [
            ...(prev.groupMessagesByGroup[activeGroup.groupId] ?? []),
            msg,
          ],
        },
      }));
      return;
    }
    await sendChatMessage('group', activeGroup.groupId, state.uid, state, {type: 'text', text});
  };

  const handleCreateGroupNote = async () => {
    if (!activeGroup || !state.uid || !noteTitle.trim() || !noteBody.trim()) return;
    if (activeGroup.groupId.startsWith('demo-grp-')) {
      const newNote: GroupNote = {
        noteId: `dgn_local_${Date.now()}`,
        groupId: activeGroup.groupId,
        authorId: state.uid,
        authorName: state.profile.name,
        authorUsername: sanitizeUsername(state.profile.username),
        title: noteTitle.trim().slice(0, 80),
        body: noteBody.trim().slice(0, 800),
      };
      updateSeedActivity((prev) => ({
        ...prev,
        groupNotesByGroup: {
          ...prev.groupNotesByGroup,
          [activeGroup.groupId]: [
            newNote,
            ...(prev.groupNotesByGroup[activeGroup.groupId] ?? []),
          ],
        },
      }));
      setNoteTitle('');
      setNoteBody('');
      return;
    }
    await createGroupNote(activeGroup.groupId, state.uid, state, {
      title: noteTitle,
      body: noteBody,
    });
    setNoteTitle('');
    setNoteBody('');
  };

  const friendPeers = useMemo(() => {
    const ids = new Set([...followingIds, ...followerIds]);
    return students.filter((s) => s.uid !== state.uid && ids.has(s.uid));
  }, [students, followingIds, followerIds, state.uid]);

  const chatListPeers = useMemo(() => {
    const map = new Map<string, {peer: PublicProfile; lastMessage: string}>();
    for (const conv of conversations) {
      const peerId = conv.participantIds.find((id) => id !== state.uid);
      if (!peerId) continue;
      const peer = studentsById.get(peerId);
      if (peer) map.set(peerId, {peer, lastMessage: conv.lastMessage});
    }
    for (const f of friendPeers) {
      if (!map.has(f.uid)) map.set(f.uid, {peer: f, lastMessage: ''});
    }
    return Array.from(map.values());
  }, [conversations, studentsById, friendPeers, state.uid]);

  const openAuthorProfile = (post: EnrichedPost) => {
    if (!onOpenPublicProfile) return;
    if (post.authorId && studentsById.has(post.authorId)) {
      onOpenPublicProfile(studentsById.get(post.authorId)!);
      return;
    }
    onOpenPublicProfile({
      uid: post.authorId || post.id,
      name: post.author,
      username: post.handle.replace(/^@/, ''),
      school: post.school,
      avatarId: post.avatarId || 'owl',
      grade: post.grade,
      xp: 0,
      streak: 0,
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-16">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white">
            Community
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#777777] dark:text-slate-400">
            Student news, posts, live DMs, and study groups.
          </p>
        </div>
        {subTab === 'feed' && (
          <button
            type="button"
            onClick={() => setComposerOpen(true)}
            className="btn-3d btn-3d-blue px-4 h-10 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>New Post</span>
          </button>
        )}
      </div>

      {/* EXACTLY 3 INSTAGRAM-STYLE TABS: Feed, Chat, Groups */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] mb-5">
        {(
          [
            {id: 'feed', label: 'Feed', icon: Megaphone},
            {id: 'chat', label: 'Chat', icon: MessageCircle},
            {id: 'groups', label: 'Groups', icon: Users},
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                active
                  ? 'bg-white dark:bg-[#24363F] text-[#0F766E] dark:text-[#5EEAD4] shadow-sm'
                  : 'text-[#777777] dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: FEED ==================== */}
      {subTab === 'feed' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {(
              [
                {id: 'all', label: 'All Posts'},
                {id: 'news', label: 'News'},
                {id: 'saved', label: 'Saved'},
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFeedFilter(f.id)}
                className={`px-3.5 h-8 rounded-full text-xs font-bold cursor-pointer border transition-colors ${
                  feedFilter === f.id
                    ? 'bg-[#3C3C3C] dark:bg-white text-white dark:text-[#131F24] border-transparent'
                    : 'bg-white dark:bg-[#1B2B32] text-[#777777] dark:text-slate-300 border-[#E5E5E5] dark:border-[#2F4651]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loadingSocial && livePosts.length === 0 ? (
            <div className="py-14 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#1CB0F6]" />
            </div>
          ) : mergedPosts.length === 0 ? (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-10 text-center">
              <Megaphone className="w-9 h-9 text-[#AFAFAF] mx-auto mb-2" />
              <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                {feedFilter === 'saved' ? 'No saved posts yet' : 'Be the first to post!'}
              </div>
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                Share a study tip, news update, or flashcard with Ethiopian scholars.
              </p>
            </div>
          ) : (
            mergedPosts.map((post) => {
              const cheered = state.cheeredPostIds.includes(post.id);
              const saved = state.bookmarkedPostIds.includes(post.id);
              const isNews = post.category === 'news';
              const isOwn = Boolean(state.uid && post.authorId === state.uid);
              const isFollowingAuthor = Boolean(post.authorId && followingIds.includes(post.authorId));
              const isFlipped = flippedIds.includes(post.id);
              const authorProfile = post.authorId ? studentsById.get(post.authorId) : undefined;
              const authorIsPlus = Boolean(
                post.authorIsPlus ||
                  authorProfile?.isPlus ||
                  (isOwn && userIsPlus),
              );
              const displayCheers = post.isLive ? post.cheers : post.cheers + (cheered ? 1 : 0);
              const postCommentCount = post.isLive
                ? 0
                : (DEMO_COMMENTS_BY_POST[post.id]?.length ?? 0) +
                  (seedActivity.commentsByPost[post.id]?.length ?? 0);

              return (
                <article
                  key={post.id}
                  className={`rounded-3xl border-2 p-4 sm:p-5 bg-white dark:bg-[#1B2B32] ${
                    isNews
                      ? 'border-[#1CB0F6] bg-gradient-to-br from-[#F0F9FF] to-white dark:from-[#132934] dark:to-[#1B2B32]'
                      : 'border-[#E5E5E5] dark:border-[#2F4651]'
                  }`}
                >
                  {/* Author Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => openAuthorProfile(post)}
                      className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                    >
                      <AvatarBadge
                        uid={post.authorId}
                        name={post.author}
                        avatarId={post.avatarId}
                        photoUrl={post.authorId ? studentsById.get(post.authorId)?.photoDataUrl : undefined}
                        size={42}
                        showOnline={Boolean(post.authorId)}
                        isOnline={
                          post.authorId
                            ? isProfileOnline(studentsById.get(post.authorId) ?? {uid: post.authorId})
                            : false
                        }
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                            {post.author}
                          </span>
                          {authorIsPlus && <PlusBadge compact />}
                          {isNews && (
                            <span className="text-[10px] font-extrabold text-[#1CB0F6] uppercase">
                              · Official News
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                          {post.handle} · G{post.grade} · {post.timeAgo}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!isOwn && post.authorId && state.uid && !post.authorId.startsWith('peer-s') && (
                        <button
                          type="button"
                          onClick={() => handleToggleFollow(post.authorId!)}
                          className={`px-3 h-8 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                            isFollowingAuthor
                              ? 'bg-[#F7F7F7] dark:bg-[#24363F] text-[#777777] dark:text-slate-300'
                              : 'bg-[#1CB0F6] text-white'
                          }`}
                        >
                          {isFollowingAuthor ? 'Following' : 'Follow'}
                        </button>
                      )}
                      {(isOwn || isAdmin) && post.isLive && (
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteLiveFeedPost(post.id);
                            setLivePosts((prev) => prev.filter((p) => p.id !== post.id));
                          }}
                          className="w-8 h-8 rounded-xl hover:bg-[#FFDFE0] dark:hover:bg-[#3A191B] text-[#AFAFAF] hover:text-[#FF4B4B] flex items-center justify-center cursor-pointer"
                          aria-label="Delete post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  {post.title && (
                    <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mb-1">
                      {post.title}
                    </h3>
                  )}
                  <p className="text-sm font-semibold text-[#3C3C3C] dark:text-slate-200 leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>

                  {post.imageDataUrl && (
                    <button
                      type="button"
                      onClick={() => setLightboxImage(post.imageDataUrl!)}
                      className="mt-3 block w-full overflow-hidden rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651] bg-[#F8FAFC] dark:bg-[#131F24] cursor-zoom-in"
                    >
                      <img
                        src={post.imageDataUrl}
                        alt={post.title || 'Shared study photo'}
                        className="w-full max-h-[360px] object-cover"
                        loading="lazy"
                      />
                    </button>
                  )}

                  {post.flashcardBack && (
                    <button
                      type="button"
                      onClick={() =>
                        setFlippedIds((prev) =>
                          prev.includes(post.id)
                            ? prev.filter((id) => id !== post.id)
                            : [...prev, post.id],
                        )
                      }
                      className="mt-3 w-full p-3.5 rounded-2xl border-2 border-dashed border-[#84D8FF] bg-[#EEF9FF] dark:bg-[#132934] text-left cursor-pointer"
                    >
                      <div className="text-[10px] font-extrabold uppercase text-[#1899D6] dark:text-[#5FD0FF] mb-0.5">
                        {isFlipped ? 'Answer' : 'Tap to reveal flashcard answer'}
                      </div>
                      <div className="text-sm font-bold text-[#3C3C3C] dark:text-white">
                        {isFlipped ? post.flashcardBack : '••••••••'}
                      </div>
                    </button>
                  )}

                  {/* Instagram-style Action Row: Cheer, Comment, Save */}
                  <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#24363F] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleCheer(post)}
                        className={`inline-flex items-center gap-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                          cheered ? 'text-[#FF4B4B]' : 'text-[#777777] dark:text-slate-400 hover:text-[#FF4B4B]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${cheered ? 'fill-current' : ''}`} />
                        <span className="tabular-nums">{displayCheers}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveCommentPost(post)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#777777] dark:text-slate-400 hover:text-[#1CB0F6] cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          Comment{postCommentCount > 0 ? ` (${postCommentCount})` : ''}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookmarkPost(post.id)}
                      className={`inline-flex items-center gap-1 text-xs font-extrabold cursor-pointer ${
                        saved ? 'text-[#7B5CFF]' : 'text-[#777777] dark:text-slate-400 hover:text-[#7B5CFF]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* ==================== TAB 2: CHAT (Direct Messages) ==================== */}
      {subTab === 'chat' && (
        <div className="space-y-4">
          {!state.uid ? (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-8 text-center">
              <MessageCircle className="w-9 h-9 text-[#1CB0F6] mx-auto mb-2" />
              <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                Sign in to chat with friends
              </div>
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                Direct messages sync securely with your Nimo account.
              </p>
            </div>
          ) : activePeer ? (
            /* Active 1-on-1 Chat Thread */
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden flex flex-col h-[540px]">
              <div className="px-4 py-3 border-b-2 border-[#E5E5E5] dark:border-[#24363F] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePeer(null);
                    setActiveConvId(null);
                  }}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center cursor-pointer"
                  aria-label="Back to chats"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPublicProfile?.(activePeer)}
                  className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                >
                  <AvatarBadge
                    uid={activePeer.uid}
                    name={activePeer.name}
                    avatarId={activePeer.avatarId}
                    photoUrl={activePeer.photoDataUrl}
                    size={38}
                    showOnline
                    isOnline={isProfileOnline(activePeer)}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                        {activePeer.name}
                      </span>
                      {activePeer.isPlus && <PlusBadge compact />}
                    </div>
                    <div className="text-[11px] font-semibold truncate flex items-center gap-1">
                      <span
                        className={
                          isProfileOnline(activePeer)
                            ? 'text-[#16A34A] dark:text-[#4ADE80] font-bold'
                            : 'text-[#777777] dark:text-slate-400'
                        }
                      >
                        {formatLastSeen(activePeer)}
                      </span>
                      <span className="text-[#94A3B8]">· @{activePeer.username}</span>
                    </div>
                  </div>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-[#FAFAFA] dark:bg-[#131F24]">
                {dmLoading && (
                  <div className="py-10 flex justify-center">
                    <Loader2 className="w-5 h-5 animate-spin text-[#1CB0F6]" />
                  </div>
                )}
                {dmError && (
                  <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] text-[#B91C1C] dark:text-[#FF9E9E] text-xs font-bold">
                    {dmError}
                  </div>
                )}
                {!dmLoading && dmMessages.length === 0 && !dmError && (
                  <div className="py-14 text-center text-xs font-semibold text-[#777777] dark:text-slate-400">
                    Say hello to {activePeer.name}!
                  </div>
                )}
                {(() => {
                  const peerReadMs = activePeer ? dmReceipts[activePeer.uid]?.lastReadAtMs ?? 0 : 0;
                  const lastMyMsgId = [...dmMessages]
                    .reverse()
                    .find((m) => m.senderId === state.uid)?.messageId;
                  return dmMessages.map((msg) => {
                    const mine = msg.senderId === state.uid;
                    const msgMs = getMessageTimeMs(msg);
                    const isSeen = mine && peerReadMs > 0 && msgMs > 0 && peerReadMs >= msgMs;
                    const showSeenCaption = mine && msg.messageId === lastMyMsgId;
                    const timeStr =
                      msgMs > 0
                        ? new Date(msgMs).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : '';
                    return (
                      <div
                        key={msg.messageId}
                        className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm font-semibold leading-snug ${
                            mine
                              ? 'bg-[#1CB0F6] text-white rounded-br-sm'
                              : 'bg-white dark:bg-[#1B2B32] text-[#3C3C3C] dark:text-white border border-[#E5E5E5] dark:border-[#2F4651] rounded-bl-sm'
                          }`}
                        >
                          <div>{msg.text}</div>
                          <div
                            className={`mt-1 flex items-center justify-end gap-1 text-[10px] font-bold ${
                              mine ? 'text-white/85' : 'text-[#94A3B8]'
                            }`}
                          >
                            {timeStr && <span className="tabular-nums">{timeStr}</span>}
                            {mine && (
                              <span
                                title={isSeen ? 'Seen' : 'Sent'}
                                className="inline-flex items-center"
                              >
                                {isSeen ? (
                                  <CheckCheck className="w-3.5 h-3.5 text-[#E0F2FE] stroke-[2.7]" />
                                ) : (
                                  <Check className="w-3.5 h-3.5 text-white/75 stroke-[2.4]" />
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                        {showSeenCaption && (
                          <span
                            className={`mt-0.5 px-1 text-[10px] font-bold ${
                              isSeen
                                ? 'text-[#0284C7] dark:text-[#38BDF8]'
                                : 'text-[#94A3B8] dark:text-slate-500'
                            }`}
                          >
                            {isSeen ? 'Seen' : 'Sent'}
                          </span>
                        )}
                      </div>
                    );
                  });
                })()}
                <div ref={dmEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendDm();
                }}
                className="p-3 border-t-2 border-[#E5E5E5] dark:border-[#24363F] flex items-center gap-2 bg-white dark:bg-[#1B2B32]"
              >
                <input
                  type="text"
                  value={dmText}
                  onChange={(e) => setDmText(e.target.value)}
                  placeholder={`Message @${activePeer.username}...`}
                  className="flex-1 h-11 px-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                />
                <button
                  type="submit"
                  disabled={!activeConvId || !dmText.trim() || sendingDm}
                  className="btn-3d btn-3d-blue w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer disabled:opacity-45 shrink-0"
                  aria-label="Send message"
                >
                  {sendingDm ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>
          ) : (
            /* Chat Inbox + Username Search */
            <>
              <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-[#3C3C3C] dark:text-white">
                    Find friend by @username
                  </div>
                  {notifPerm !== 'unsupported' && (
                    <button
                      type="button"
                      onClick={handleTogglePhoneAlerts}
                      className={`inline-flex items-center gap-1.5 px-2.5 h-7 rounded-full text-[11px] font-bold cursor-pointer ${
                        notifPerm === 'granted' && dmNotifyOn
                          ? 'bg-[#EFFFE2] dark:bg-[#1A3312] text-[#2F7D00] dark:text-[#89E219]'
                          : 'bg-[#EEF9FF] dark:bg-[#132934] text-[#1899D6] dark:text-[#5FD0FF]'
                      }`}
                    >
                      <BellRing className="w-3 h-3" />
                      <span>
                        {notifPerm === 'granted' && dmNotifyOn
                          ? 'Phone Alerts On'
                          : 'Enable Phone Alerts'}
                      </span>
                    </button>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSearchChatUser();
                  }}
                  className="flex items-center gap-2"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#AFAFAF] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={chatSearch}
                      onChange={(e) => setChatSearch(e.target.value)}
                      placeholder="Search @username..."
                      className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-3d btn-3d-blue px-4 h-10 rounded-xl font-display font-bold text-xs cursor-pointer"
                  >
                    Find
                  </button>
                </form>

                {chatSearchError && (
                  <p className="text-xs font-bold text-[#FF4B4B]">{chatSearchError}</p>
                )}

                {chatSearchResult && (
                  <div className="p-3 rounded-2xl bg-[#EEF9FF] dark:bg-[#132934] border border-[#84D8FF] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPublicProfile?.(chatSearchResult)}
                      className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                    >
                      <AvatarBadge
                        uid={chatSearchResult.uid}
                        name={chatSearchResult.name}
                        avatarId={chatSearchResult.avatarId}
                        photoUrl={chatSearchResult.photoDataUrl}
                        size={40}
                        showOnline
                        isOnline={isProfileOnline(chatSearchResult)}
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                          {chatSearchResult.name}
                        </div>
                        <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-300 truncate">
                          @{chatSearchResult.username} · G{chatSearchResult.grade}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDmWith(chatSearchResult)}
                      className="btn-3d btn-3d-green px-3.5 h-9 rounded-xl font-display font-bold text-xs cursor-pointer shrink-0"
                    >
                      Chat
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden divide-y divide-[#E5E5E5] dark:divide-[#24363F]">
                {chatListPeers.length > 0 &&
                  chatListPeers.map(({peer, lastMessage}) => {
                    const unreadCount = unreadByPeer[peer.uid] ?? 0;
                    const unreadLabel = formatUnreadBadge(unreadCount);
                    const peerOnline = isProfileOnline(peer);
                    return (
                      <div
                        key={peer.uid}
                        className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-[#FAFAFA] dark:hover:bg-[#24363F] transition-colors text-left"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenPublicProfile?.(peer)}
                          className="shrink-0 cursor-pointer"
                          aria-label={`View ${peer.name}'s profile`}
                          title={`View ${peer.name}'s profile`}
                        >
                          <AvatarBadge
                            uid={peer.uid}
                            name={peer.name}
                            avatarId={peer.avatarId}
                            photoUrl={peer.photoDataUrl}
                            size={46}
                            showOnline
                            isOnline={peerOnline}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUnreadByPeer((prev) => {
                              if (!prev[peer.uid]) return prev;
                              const next = {...prev};
                              delete next[peer.uid];
                              return next;
                            });
                            openDmWith(peer);
                          }}
                          className="flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 min-w-0">
                              <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                                {peer.name}
                              </span>
                              {peer.isPlus && <PlusBadge compact />}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {unreadLabel ? (
                                <span
                                  aria-label={`${unreadCount} unread messages from ${peer.name}`}
                                  className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF4B4B] text-white text-[11px] font-extrabold inline-flex items-center justify-center tabular-nums"
                                >
                                  {unreadLabel}
                                </span>
                              ) : (
                                <span
                                  className={`text-[10px] font-bold ${
                                    peerOnline ? 'text-[#16A34A] dark:text-[#4ADE80]' : 'text-[#94A3B8]'
                                  }`}
                                >
                                  {peerOnline ? 'Online' : 'Offline'}
                                </span>
                              )}
                            </div>
                          </div>
                          <p
                            className={`text-xs truncate mt-0.5 ${
                              unreadLabel
                                ? 'font-bold text-[#1F2937] dark:text-white'
                                : 'font-semibold text-[#777777] dark:text-slate-400'
                            }`}
                          >
                            {lastMessage || 'Tap to start a conversation'}
                          </p>
                        </button>
                      </div>
                    );
                  })}

                <div className="p-4 bg-[#FAFAFA] dark:bg-[#131F24]/60">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#777777] dark:text-slate-400 mb-2.5">
                    Ethiopian Scholars ·{' '}
                    <span className="text-[#16A34A] dark:text-[#4ADE80]">
                      {students.filter((s) => s.uid !== state.uid && isProfileOnline(s)).length} online
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                    {students
                      .filter((s) => s.uid !== state.uid)
                      .slice(0, 50)
                      .map((peer) => {
                        const peerOnline = isProfileOnline(peer);
                        return (
                          <button
                            key={peer.uid}
                            type="button"
                            onClick={() => openDmWith(peer)}
                            className="p-2.5 rounded-2xl bg-white dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] hover:border-[#1CB0F6] flex items-center gap-2.5 text-left cursor-pointer transition-colors"
                          >
                            <AvatarBadge
                              uid={peer.uid}
                              name={peer.name}
                              avatarId={peer.avatarId}
                              photoUrl={peer.photoDataUrl}
                              size={36}
                              showOnline
                              isOnline={peerOnline}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1 min-w-0">
                                <span className="font-bold text-xs text-[#3C3C3C] dark:text-white truncate">
                                  {peer.name}
                                </span>
                                {peer.isPlus && <PlusBadge compact />}
                              </div>
                              <div className="text-[10px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                                {peerOnline ? 'Online' : 'Offline'} · @{peer.username} · G{peer.grade}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ==================== TAB 3: GROUPS ==================== */}
      {subTab === 'groups' && (
        <div className="space-y-4">
          {!state.uid ? (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-8 text-center">
              <Users className="w-9 h-9 text-[#0D9488] mx-auto mb-2" />
              <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                Sign in to join study groups
              </div>
            </div>
          ) : activeGroup ? (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden">
              <div className="px-4 py-3.5 border-b-2 border-[#E5E5E5] dark:border-[#24363F] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setActiveGroup(null)}
                    className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center cursor-pointer shrink-0"
                    aria-label="Back to groups"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white truncate">
                      {activeGroup.name}
                    </div>
                    <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                      Grade {activeGroup.grade} · {activeGroup.memberCount} members
                      {activeGroup.inviteCode ? ` · Code ${activeGroup.inviteCode}` : ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!activeGroup.groupId.startsWith('demo-grp-') && (
                    <button
                      type="button"
                      onClick={() => {
                        setAddMemberStatus(null);
                        setAddMemberOpen(true);
                      }}
                      className="btn-3d btn-3d-blue px-3 h-9 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  )}
                  {activeGroup.ownerId !== state.uid && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (activeGroup.groupId.startsWith('demo-grp-')) {
                          updateSeedActivity((prev) => ({
                            ...prev,
                            joinedGroupIds: prev.joinedGroupIds.filter(
                              (id) => id !== activeGroup.groupId,
                            ),
                          }));
                          setActiveGroup(null);
                          return;
                        }
                        await leaveStudyGroup(activeGroup, state.uid!);
                        setGroups((prev) => prev.filter((g) => g.groupId !== activeGroup.groupId));
                        setActiveGroup(null);
                      }}
                      className="px-2.5 h-9 rounded-xl text-xs font-bold text-[#FF4B4B] hover:bg-[#FFDFE0] dark:hover:bg-[#3A191B] cursor-pointer"
                    >
                      Leave
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 border-b border-[#E5E5E5] dark:border-[#24363F]">
                <button
                  type="button"
                  onClick={() => setGroupPanel('chat')}
                  className={`h-10 text-xs font-extrabold cursor-pointer ${
                    groupPanel === 'chat'
                      ? 'text-[#0F766E] dark:text-[#5EEAD4] border-b-2 border-[#0D9488]'
                      : 'text-[#777777]'
                  }`}
                >
                  Group Chat
                </button>
                <button
                  type="button"
                  onClick={() => setGroupPanel('notes')}
                  className={`h-10 text-xs font-extrabold cursor-pointer ${
                    groupPanel === 'notes'
                      ? 'text-[#0F766E] dark:text-[#5EEAD4] border-b-2 border-[#0D9488]'
                      : 'text-[#777777]'
                  }`}
                >
                  Pinned Notes ({groupNotes.length})
                </button>
              </div>

              {groupPanel === 'chat' ? (
                <div className="flex flex-col h-[400px]">
                  <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-[#FAFAFA] dark:bg-[#131F24]">
                    {groupMessages.map((msg) => {
                      const mine = msg.senderId === state.uid;
                      const msgMs = getMessageTimeMs(msg);
                      const seenByCount = mine
                        ? Object.values(groupReceipts).filter(
                            (r) => r.userId !== state.uid && msgMs > 0 && r.lastReadAtMs >= msgMs,
                          ).length
                        : 0;
                      const senderPlus = Boolean(
                        studentsById.get(msg.senderId)?.isPlus || (mine && userIsPlus),
                      );
                      return (
                        <div
                          key={msg.messageId}
                          className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[78%] px-3.5 py-2 rounded-2xl text-sm font-semibold ${
                              mine
                                ? 'bg-[#0D9488] text-white rounded-br-sm'
                                : 'bg-white dark:bg-[#1B2B32] text-[#3C3C3C] dark:text-white border border-[#E5E5E5] dark:border-[#2F4651] rounded-bl-sm'
                            }`}
                          >
                            {!mine && (
                              <button
                                type="button"
                                onClick={() =>
                                  openProfileByMeta({
                                    uid: msg.senderId,
                                    name: msg.senderName,
                                    username: msg.senderUsername,
                                    avatarId: msg.senderAvatarId,
                                  })
                                }
                                className="flex items-center gap-1 text-[10px] font-extrabold text-[#1899D6] hover:underline mb-0.5 cursor-pointer"
                              >
                                <span>
                                  {msg.senderName} (@{msg.senderUsername})
                                </span>
                                {senderPlus && <PlusBadge compact />}
                              </button>
                            )}
                            <div>{msg.text}</div>
                            {mine && (
                              <div className="mt-0.5 flex items-center justify-end gap-1 text-[10px] font-bold text-white/80">
                                {seenByCount > 0 ? (
                                  <>
                                    <CheckCheck className="w-3.5 h-3.5 text-[#CCFBF1]" />
                                    <span>Seen by {seenByCount}</span>
                                  </>
                                ) : (
                                  <Check className="w-3 h-3 text-white/70" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendGroupMessage();
                    }}
                    className="p-3 border-t border-[#E5E5E5] dark:border-[#24363F] flex gap-2"
                  >
                    <input
                      type="text"
                      value={groupMsgText}
                      onChange={(e) => setGroupMsgText(e.target.value)}
                      placeholder="Write a message to the group..."
                      className="flex-1 h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#0D9488]"
                    />
                    <button
                      type="submit"
                      className="btn-3d btn-3d-green w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="Note title..."
                      className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
                    />
                    <textarea
                      value={noteBody}
                      onChange={(e) => setNoteBody(e.target.value)}
                      placeholder="Key formula, summary, or exam hint..."
                      rows={2}
                      className="w-full p-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white resize-none"
                    />
                    <button
                      type="button"
                      onClick={handleCreateGroupNote}
                      className="btn-3d btn-3d-green px-4 h-9 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Pin className="w-3.5 h-3.5" />
                      <span>Pin Note</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {groupNotes.map((note) => {
                      const noteAuthorPlus = Boolean(
                        studentsById.get(note.authorId)?.isPlus ||
                          (note.authorId === state.uid && userIsPlus),
                      );
                      return (
                        <div
                          key={note.noteId}
                          className="p-3.5 rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white">
                                {note.title}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  openProfileByMeta({
                                    uid: note.authorId,
                                    name: note.authorName,
                                    username: note.authorUsername,
                                  })
                                }
                                className="flex items-center gap-1 text-[10px] font-bold text-[#1899D6] hover:underline mt-0.5 cursor-pointer"
                              >
                                <span>
                                  {note.authorName} (@{note.authorUsername})
                                </span>
                                {noteAuthorPlus && <PlusBadge compact />}
                              </button>
                            </div>
                            {(note.authorId === state.uid || activeGroup.ownerId === state.uid) && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (note.noteId.startsWith('dgn_local_')) {
                                    updateSeedActivity((prev) => ({
                                      ...prev,
                                      groupNotesByGroup: {
                                        ...prev.groupNotesByGroup,
                                        [activeGroup.groupId]: (
                                          prev.groupNotesByGroup[activeGroup.groupId] ?? []
                                        ).filter((x) => x.noteId !== note.noteId),
                                      },
                                    }));
                                    return;
                                  }
                                  void deleteGroupNote(activeGroup.groupId, note.noteId);
                                }}
                                className="text-[#AFAFAF] hover:text-[#FF4B4B] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1.5 whitespace-pre-line">
                            {note.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setCreateGroupOpen(true)}
                  className="btn-3d btn-3d-green px-5 h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Group</span>
                </button>
                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder="Private code (e.g. NIM-4829)"
                    className="flex-1 h-11 px-3.5 rounded-2xl bg-white dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={handleJoinByCode}
                    className="btn-3d btn-3d-blue px-4 h-11 rounded-2xl font-display font-bold text-xs cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </div>
              </div>

              {groupActionError && (
                <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] text-[#B91C1C] dark:text-[#FF9E9E] text-xs font-bold">
                  {groupActionError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {mergedGroups.map((grp) => {
                  const joined = grp.memberIds.includes(state.uid ?? 'guest');
                  return (
                    <div
                      key={grp.groupId}
                      className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-[#0F766E] dark:text-[#5EEAD4]">
                            Grade {grp.grade} · {grp.subject}
                          </span>
                          {grp.isPrivate && <Lock className="w-3.5 h-3.5 text-[#777777]" />}
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mt-0.5">
                          {grp.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 line-clamp-2">
                          {grp.description || 'Collaborative Ethiopian study circle.'}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#777777] dark:text-slate-400">
                          {grp.memberCount} member{grp.memberCount === 1 ? '' : 's'}
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            if (grp.groupId.startsWith('demo-grp-')) {
                              if (!joined) {
                                updateSeedActivity((prev) => ({
                                  ...prev,
                                  joinedGroupIds: Array.from(
                                    new Set([...prev.joinedGroupIds, grp.groupId]),
                                  ),
                                }));
                              }
                              setActiveGroup(grp);
                              return;
                            }
                            if (joined) {
                              setActiveGroup(grp);
                            } else {
                              const updated = await joinGroupById(grp, state.uid!);
                              setGroups((prev) =>
                                prev.map((g) => (g.groupId === updated.groupId ? updated : g)),
                              );
                              setActiveGroup(updated);
                            }
                          }}
                          className={`btn-3d px-4 h-9 rounded-xl font-display font-bold text-xs cursor-pointer ${
                            joined ? 'btn-3d-blue' : 'btn-3d-green'
                          }`}
                        >
                          {joined ? 'Open' : 'Join'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* ==================== MODAL: NEW POST ==================== */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setComposerOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                  Create Post
                </h2>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['tip', 'flashcard', 'milestone', ...(isAdmin ? ['news'] : [])] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDraftCategory(cat as 'tip' | 'flashcard' | 'milestone' | 'news')}
                    className={`px-3 h-8 rounded-full text-xs font-bold capitalize cursor-pointer border ${
                      draftCategory === cat
                        ? 'bg-[#1CB0F6] text-white border-[#1CB0F6]'
                        : 'border-[#E5E5E5] dark:border-[#2F4651] text-[#777777]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Headline (optional)"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
              />
              <textarea
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                placeholder="Share news, a study tip, or ask a question..."
                rows={4}
                className="w-full p-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white resize-none"
              />
              {draftCategory === 'flashcard' && (
                <input
                  type="text"
                  value={draftBack}
                  onChange={(e) => setDraftBack(e.target.value)}
                  placeholder="Flashcard answer (hidden until tapped)"
                  className="w-full h-10 px-3.5 rounded-xl bg-[#EEF9FF] dark:bg-[#132934] border border-[#84D8FF] text-sm font-semibold text-[#3C3C3C] dark:text-white"
                />
              )}

              {/* Photo Upload for Feed Posts */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xl bg-[#F0F9FF] dark:bg-[#132934] border border-[#84D8FF] dark:border-[#1CB0F6]/50 text-xs font-bold text-[#0B5D86] dark:text-[#7DD3FC] cursor-pointer hover:bg-[#E0F2FE]">
                    <ImagePlus className="w-4 h-4" />
                    <span>{draftImageDataUrl ? 'Change Photo' : 'Add Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleSelectFeedPhoto}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[10px] font-semibold text-[#94A3B8]">
                    JPG, PNG, or WebP
                  </span>
                </div>
                {draftImageDataUrl && (
                  <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651]">
                    <img
                      src={draftImageDataUrl}
                      alt="Selected preview"
                      className="w-full max-h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setDraftImageDataUrl('')}
                      aria-label="Remove photo"
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {draftImageError && (
                  <p className="text-xs font-bold text-[#FF4B4B]">{draftImageError}</p>
                )}
              </div>

              <button
                type="button"
                disabled={posting || (!draftContent.trim() && !draftImageDataUrl)}
                onClick={handlePublishPost}
                className="btn-3d btn-3d-blue w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {posting ? 'Posting...' : 'Publish Post'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: COMMENTS DRAWER ==================== */}
      <AnimatePresence>
        {activeCommentPost && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setActiveCommentPost(null)}
          >
            <motion.div
              initial={{y: 44, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 44, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 flex flex-col max-h-[80vh]"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                  Comments
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveCommentPost(null)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 py-2">
                {comments.length === 0 ? (
                  <p className="text-center text-xs font-semibold text-[#777777] dark:text-slate-400 py-8">
                    No comments yet. Start the conversation!
                  </p>
                ) : (
                  comments.map((c) => {
                    const cPlus = Boolean(
                      studentsById.get(c.authorId)?.isPlus ||
                        (c.authorId === state.uid && userIsPlus),
                    );
                    const canDeleteLocal = c.commentId.startsWith('local_cmt_');
                    return (
                      <div key={c.commentId} className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            openProfileByMeta({
                              uid: c.authorId,
                              name: c.authorName,
                              username: c.authorUsername,
                              avatarId: c.authorAvatarId,
                            })
                          }
                          className="shrink-0 cursor-pointer"
                          aria-label={`View ${c.authorName}'s profile`}
                        >
                          <AvatarBadge
                            uid={c.authorId}
                            name={c.authorName}
                            avatarId={c.authorAvatarId}
                            photoUrl={studentsById.get(c.authorId)?.photoDataUrl}
                            size={32}
                          />
                        </button>
                        <div className="flex-1 min-w-0 bg-[#F7F7F7] dark:bg-[#131F24] rounded-2xl px-3 py-2">
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                openProfileByMeta({
                                  uid: c.authorId,
                                  name: c.authorName,
                                  username: c.authorUsername,
                                  avatarId: c.authorAvatarId,
                                })
                              }
                              className="inline-flex items-center gap-1 flex-wrap font-bold text-xs text-[#3C3C3C] dark:text-white hover:underline cursor-pointer"
                            >
                              <span>{c.authorName}</span>
                              {cPlus && <PlusBadge compact />}
                              <span className="text-[#1899D6]">@{c.authorUsername}</span>
                            </button>
                            {(c.authorId === state.uid || isAdmin) && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (canDeleteLocal) {
                                    updateSeedActivity((prev) => ({
                                      ...prev,
                                      commentsByPost: {
                                        ...prev.commentsByPost,
                                        [activeCommentPost.id]: (
                                          prev.commentsByPost[activeCommentPost.id] ?? []
                                        ).filter((x) => x.commentId !== c.commentId),
                                      },
                                    }));
                                    return;
                                  }
                                  void deleteFeedComment(activeCommentPost.id, c.commentId);
                                }}
                                className="text-[#AFAFAF] hover:text-[#FF4B4B] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-[#3C3C3C] dark:text-slate-200 mt-0.5">
                            {c.text}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {(state.uid || !activeCommentPost.isLive) && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddComment();
                  }}
                  className="pt-3 border-t border-[#E5E5E5] dark:border-[#24363F] flex gap-2"
                >
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white"
                  />
                  <button
                    type="submit"
                    disabled={!commentText.trim() || sendingComment}
                    className="btn-3d btn-3d-blue px-4 h-10 rounded-xl font-display font-bold text-xs cursor-pointer disabled:opacity-50"
                  >
                    Post
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: CREATE GROUP ==================== */}
      <AnimatePresence>
        {createGroupOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setCreateGroupOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                  Create Study Group
                </h2>
                <button
                  type="button"
                  onClick={() => setCreateGroupOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <input
                type="text"
                value={grpName}
                onChange={(e) => setGrpName(e.target.value)}
                placeholder="Group name (e.g. Grade 12 Physics Squad)"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
              />
              <textarea
                value={grpDesc}
                onChange={(e) => setGrpDesc(e.target.value)}
                placeholder="What are you studying together?"
                rows={2}
                className="w-full p-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white resize-none"
              />
              <div className="grid grid-cols-4 gap-1 p-1 bg-[#F7F7F7] dark:bg-[#131F24] rounded-xl">
                {([9, 10, 11, 12] as GradeLevel[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrpGrade(g)}
                    className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                      grpGrade === g ? 'bg-white dark:bg-[#24363F] text-[#0D9488] shadow-xs' : 'text-[#777777]'
                    }`}
                  >
                    G{g}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={grpSubject}
                onChange={(e) => setGrpSubject(e.target.value)}
                placeholder="Subject (e.g. Physics, Math, All Subjects)"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white"
              />
              <label className="flex items-center gap-2 text-xs font-bold text-[#3C3C3C] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={grpPrivate}
                  onChange={(e) => setGrpPrivate(e.target.checked)}
                />
                <span>Private group (invite code required)</span>
              </label>
              <button
                type="button"
                disabled={grpName.trim().length < 2}
                onClick={handleCreateGroup}
                className="btn-3d btn-3d-green w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                Create Group
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: ADD GROUP MEMBERS BY @USERNAME OR FOLLOWERS ==================== */}
      <AnimatePresence>
        {addMemberOpen && activeGroup && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setAddMemberOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 space-y-4 max-h-[82vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                    Add Members
                  </h2>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    Add by @username or pick from your followers & following.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddMemberOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddMemberByUsername();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={addMemberInput}
                  onChange={(e) => setAddMemberInput(e.target.value)}
                  placeholder="Enter @username..."
                  className="flex-1 h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white"
                />
                <button
                  type="submit"
                  className="btn-3d btn-3d-blue px-4 h-10 rounded-xl font-display font-bold text-xs cursor-pointer"
                >
                  Add
                </button>
              </form>

              {addMemberStatus && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-bold ${
                    addMemberStatus.ok
                      ? 'bg-[#EFFFE2] text-[#2F7D00]'
                      : 'bg-[#FFDFE0] text-[#B91C1C]'
                  }`}
                >
                  {addMemberStatus.msg}
                </div>
              )}

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#777777] dark:text-slate-400 mb-2">
                  From Your Followers & Following
                </h3>
                {friendPeers.length === 0 ? (
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 py-4 text-center">
                    No followers or following yet. Use @username above to add anyone!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {friendPeers.map((fp) => {
                      const alreadyIn = activeGroup.memberIds.includes(fp.uid);
                      return (
                        <div
                          key={fp.uid}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#131F24]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <AvatarBadge
                              uid={fp.uid}
                              name={fp.name}
                              avatarId={fp.avatarId}
                              photoUrl={fp.photoDataUrl}
                              size={38}
                              showOnline
                              isOnline={isProfileOnline(fp)}
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                                {fp.name}
                              </div>
                              <div className="text-[11px] font-semibold text-[#777777] truncate">
                                @{fp.username} · G{fp.grade}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={alreadyIn || addingMemberUid === fp.uid}
                            onClick={() => handleAddMemberProfile(fp)}
                            className={`px-3 h-8 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 inline-flex items-center gap-1 ${
                              alreadyIn
                                ? 'bg-[#D7FFB8] text-[#2F7D00]'
                                : 'bg-[#1CB0F6] text-white'
                            }`}
                          >
                            {alreadyIn ? (
                              <>
                                <Check className="w-3 h-3" /> Added
                              </>
                            ) : addingMemberUid === fp.uid ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              'Add'
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== LIGHTBOX: ZOOM FEED PHOTO ==================== */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxImage}
              alt="Full size post photo"
              className="max-w-full max-h-[88vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

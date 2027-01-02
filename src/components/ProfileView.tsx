import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  Award,
  BellRing,
  Bookmark,
  Camera,
  Check,
  Crown,
  Flame,
  Gem,
  ImagePlus,
  Loader2,
  LogOut,
  Moon,
  RotateCcw,
  Shield,
  Snowflake,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {ACHIEVEMENTS, INITIAL_FEED_POSTS} from '../data/community';
import {claimUniqueUsername, isUsernameAvailable, PublicProfile} from '../lib/socialSync';
import {AppIconMood, AppState, FeedPost} from '../types';
import {
  MOOD_ICONS,
  loadIconPreference,
  saveIconPreference,
} from '../utils/appIcon';
import {
  NotificationChannel,
  getMessageNotificationPermission,
  loadDmNotifyEnabled,
  loadNotificationPrefs,
  requestMessageNotificationPermission,
  saveDmNotifyEnabled,
  saveNotificationPrefs,
} from '../utils/notifications';
import {
  compressImageFile,
  CustomProfileMedia,
  getSubscriptionStatus,
  sanitizeUsername,
} from '../utils/storage';
import {AvatarBadge} from './AvatarBadge';
import {PipMascot} from './PipMascot';
import {PlusBadge} from './PlusBadge';
import {PWAInstallButton} from './PWAInstallButton';

interface ProfileViewProps {
  state: AppState;
  customMedia: CustomProfileMedia;
  liveFeedPosts?: FeedPost[];
  isAdmin?: boolean;
  followerIds?: string[];
  followingIds?: string[];
  discoverablePeers?: PublicProfile[];
  onOpenPublicProfile?: (profile: PublicProfile) => void;
  onIconPreferenceChange?: (pref: AppIconMood | 'auto') => void;
  onUpdateMedia: (patch: Partial<CustomProfileMedia>) => void;
  onUpdateProfile: (patch: Partial<AppState['profile']>) => void;
  onToggleBookmarkPost?: (postId: string) => void;
  onBuyStreakFreeze: () => void;
  onResetProgress: () => void;
  onGoPlus: () => void;
  onOpenMistakeReview?: () => void;
  onOpenOwnerStudio?: () => void;
  onSignOut: () => void;
}

export function ProfileView({
  state,
  customMedia,
  liveFeedPosts = [],
  isAdmin = false,
  followerIds = [],
  followingIds = [],
  discoverablePeers = [],
  onOpenPublicProfile,
  onIconPreferenceChange,
  onUpdateMedia,
  onUpdateProfile,
  onToggleBookmarkPost,
  onBuyStreakFreeze,
  onResetProgress,
  onGoPlus,
  onOpenMistakeReview,
  onOpenOwnerStudio,
  onSignOut,
}: ProfileViewProps) {
  const [editing, setEditing] = useState(false);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(state.profile.name);
  const [draftUsername, setDraftUsername] = useState(state.profile.username);
  const [draftSchool, setDraftSchool] = useState(state.profile.school);
  const [savingProfile, setSavingProfile] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [followModal, setFollowModal] = useState<'none' | 'followers' | 'following'>('none');
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [iconPref, setIconPref] = useState<AppIconMood | 'auto'>(() =>
    loadIconPreference(state.uid),
  );
  const [dmPerm, setDmPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    getMessageNotificationPermission(),
  );
  const [dmNotifyOn, setDmNotifyOn] = useState(() => loadDmNotifyEnabled(state.uid));
  const [notifyPrefs, setNotifyPrefs] = useState(() => loadNotificationPrefs(state.uid));

  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');

  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const bannerInputRef = useRef<HTMLInputElement | null>(null);

  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);
  const isFrozen = Boolean(state.streakFrozen && state.streak > 0);
  const maxWeeklyXp = Math.max(40, ...state.weeklyActivity.map((d) => d.xp));
  const savedTipPool = [...liveFeedPosts, ...state.customFeedPosts, ...INITIAL_FEED_POSTS];
  const seenTipIds = new Set<string>();
  const savedTips = savedTipPool.filter((p) => {
    if (!state.bookmarkedPostIds.includes(p.id) || seenTipIds.has(p.id)) return false;
    seenTipIds.add(p.id);
    return true;
  });

  // Live uniqueness check while editing username
  useEffect(() => {
    if (!editing) {
      setUsernameStatus('idle');
      return;
    }
    const clean = sanitizeUsername(draftUsername || '').toLowerCase();
    if (!draftUsername || clean.length < 3) {
      setUsernameStatus('idle');
      return;
    }
    if (clean === state.profile.username.toLowerCase()) {
      setUsernameStatus('idle');
      setUsernameError('');
      return;
    }
    let cancelled = false;
    setUsernameStatus('checking');
    setUsernameError('');
    const t = window.setTimeout(() => {
      void isUsernameAvailable(clean, state.uid)
        .then((free) => {
          if (cancelled) return;
          if (free) {
            setUsernameStatus('available');
            setUsernameError('');
          } else {
            setUsernameStatus('taken');
            setUsernameError(`@${clean} is already taken by another student. Please choose a different username.`);
          }
        })
        .catch(() => {
          if (!cancelled) setUsernameStatus('idle');
        });
    }, 350);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [draftUsername, editing, state.profile.username, state.uid]);

  const followListUsers = (followModal === 'followers' ? followerIds : followingIds)
    .map((id) => discoverablePeers.find((p) => p.uid === id))
    .filter((p): p is PublicProfile => Boolean(p));

  const handleSave = async () => {
    setUsernameError('');
    const cleanNext = sanitizeUsername(draftUsername || state.profile.username);
    if (cleanNext.length < 3) {
      setUsernameError('Username must be at least 3 characters (letters, numbers, or _).');
      return;
    }
    if (usernameStatus === 'taken') {
      setUsernameError(
        `This username (@${cleanNext}) already exists — please change your username and pick a unique one.`,
      );
      return;
    }
    setSavingProfile(true);
    try {
      let finalUsername = cleanNext;
      if (state.uid) {
        finalUsername = await claimUniqueUsername(state.uid, state.profile.username, cleanNext);
      }
      onUpdateProfile({
        name: draftName.trim() || state.profile.name,
        username: finalUsername,
        school: draftSchool.trim() || state.profile.school,
      });
      setEditing(false);
    } catch (err) {
      setUsernameError(
        err instanceof Error ? err.message : 'Could not update username. Please try another.',
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSelectIconPref = (pref: AppIconMood | 'auto') => {
    setIconPref(pref);
    saveIconPreference(state.uid, pref);
    onIconPreferenceChange?.(pref);
  };

  const handleTogglePhoneNotif = async () => {
    if (dmPerm !== 'granted') {
      const res = await requestMessageNotificationPermission();
      setDmPerm(res);
      if (res === 'granted') {
        setDmNotifyOn(true);
        saveDmNotifyEnabled(state.uid, true);
        setNotifyPrefs(saveNotificationPrefs(state.uid, {dm: true, groups: true, feed: true, updates: true}));
      }
      return;
    }
    const next = !dmNotifyOn;
    setDmNotifyOn(next);
    saveDmNotifyEnabled(state.uid, next);
    setNotifyPrefs(saveNotificationPrefs(state.uid, {dm: next}));
  };

  const handleToggleNotifyChannel = async (channel: NotificationChannel) => {
    if (dmPerm !== 'granted') {
      const res = await requestMessageNotificationPermission();
      setDmPerm(res);
      if (res !== 'granted') return;
    }
    const next = saveNotificationPrefs(state.uid, {[channel]: !notifyPrefs[channel]});
    setNotifyPrefs(next);
    if (channel === 'dm') setDmNotifyOn(next.dm);
  };

  const handlePickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      let dataUrl = await compressImageFile(file, 240, 240, 0.78);
      if (dataUrl.length > 115000) {
        dataUrl = await compressImageFile(file, 160, 160, 0.68);
      }
      onUpdateMedia({photoDataUrl: dataUrl});
    } catch {
      setUploadError('Could not load that image. Try a smaller photo.');
    }
  };

  const handlePickBanner = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      let dataUrl = await compressImageFile(file, 800, 300, 0.72);
      if (dataUrl.length > 210000) {
        dataUrl = await compressImageFile(file, 640, 240, 0.62);
      }
      onUpdateMedia({bannerDataUrl: dataUrl});
    } catch {
      setUploadError('Could not load that banner image. Try another photo.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-12">
      {/* Hidden file pickers for custom photo & banner uploads */}
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePickPhoto}
        className="hidden"
      />
      <input
        ref={bannerInputRef}
        type="file"
        accept="image/*"
        onChange={handlePickBanner}
        className="hidden"
      />

      {/* Profile Hero Card with Custom Uploadable Background Banner */}
      <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden">
        {/* Banner Area */}
        <div
          className={`relative h-36 sm:h-44 w-full ${
            customMedia.bannerDataUrl
              ? 'bg-[#1B2B32]'
              : 'bg-gradient-to-r from-[#1CB0F6] via-[#58CC02] to-[#FFC800]'
          }`}
        >
          {customMedia.bannerDataUrl && (
            <img
              src={customMedia.bannerDataUrl}
              alt="Profile background banner"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black/15" />

          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-black/50 hover:bg-black/65 text-white text-xs font-bold backdrop-blur-xs cursor-pointer transition-colors"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>{customMedia.bannerDataUrl ? 'Change Banner' : 'Upload Banner'}</span>
            </button>
            {customMedia.bannerDataUrl && (
              <button
                type="button"
                onClick={() => onUpdateMedia({bannerDataUrl: null})}
                className="w-9 h-9 rounded-xl bg-black/50 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                title="Remove banner"
                aria-label="Remove banner"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Avatar & Info Row */}
        <div className="px-5 sm:px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 relative z-10">
            <div className="flex items-end gap-4">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setAvatarModalOpen(true)}
                  className="relative group cursor-pointer block"
                  title="Upload profile photo"
                >
                  <AvatarBadge
                    name={state.profile.name}
                    avatarId={state.profile.avatarId}
                    photoUrl={customMedia.photoDataUrl}
                    size={96}
                    className="ring-4 ring-white dark:ring-[#1B2B32] shadow-md group-hover:ring-[#1CB0F6] transition-all"
                  />
                  <span className="absolute bottom-1 right-1 w-7 h-7 rounded-full bg-[#1CB0F6] text-white flex items-center justify-center shadow-sm ring-2 ring-white dark:ring-[#1B2B32]">
                    <Camera className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              <div className="min-w-0 pb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#3C3C3C] dark:text-white truncate">
                    {state.profile.name}
                  </h1>
                  {subStatus.active && <PlusBadge />}
                </div>
                <div className="text-sm font-extrabold text-[#1899D6] dark:text-[#38BDF8] truncate">
                  @{state.profile.username}
                </div>
                <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5 truncate">
                  {state.profile.school} · {state.profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={() =>
                  onUpdateProfile({
                    theme: state.profile.theme === 'dark' ? 'light' : 'dark',
                  })
                }
                className="btn-3d btn-3d-white w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer text-[#777777] dark:text-slate-200"
                title={state.profile.theme === 'dark' ? 'Light mode' : 'Dark mode'}
                aria-label="Toggle theme"
              >
                {state.profile.theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-[#FFC800]" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateProfile({soundEnabled: !state.profile.soundEnabled})
                }
                className="btn-3d btn-3d-white w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer text-[#777777] dark:text-slate-200"
                title={state.profile.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                aria-label="Toggle sound effects"
              >
                {state.profile.soundEnabled ? (
                  <Volume2 className="w-5 h-5" />
                ) : (
                  <VolumeX className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftName(state.profile.name);
                  setDraftUsername(state.profile.username);
                  setDraftSchool(state.profile.school);
                  setEditing((v) => !v);
                }}
                className="btn-3d btn-3d-blue px-5 h-11 rounded-2xl font-display font-bold text-sm cursor-pointer whitespace-nowrap"
              >
                {editing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
          </div>

          {uploadError && (
            <p className="mt-3 text-xs font-bold text-[#D93636] dark:text-[#FF8A8A]">
              {uploadError}
            </p>
          )}

          {/* TikTok-style Followers & Following Row */}
          <div className="mt-5 pt-4 border-t border-[#E5E5E5] dark:border-[#2F4651] grid grid-cols-3 gap-2 text-center">
            <button
              type="button"
              onClick={() => setFollowModal('followers')}
              className="rounded-2xl py-2 hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] cursor-pointer transition-colors"
            >
              <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white tabular-nums">
                {followerIds.length}
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Followers
              </div>
            </button>
            <button
              type="button"
              onClick={() => setFollowModal('following')}
              className="rounded-2xl py-2 hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] cursor-pointer transition-colors"
            >
              <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white tabular-nums">
                {followingIds.length}
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Following
              </div>
            </button>
            <div className="rounded-2xl py-2">
              <div className="font-display font-bold text-xl text-[#58CC02] tabular-nums">
                {state.xp.toLocaleString()}
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Total XP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Edit Drawer */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-3xl border-2 border-[#84D8FF] dark:border-[#1CB0F6]/50 bg-[#F3FBFF] dark:bg-[#1B2B32] p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div>
                <label className="block text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8] mb-1">
                  Display name
                </label>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-bold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8] mb-1">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-[#1899D6]">
                    @
                  </span>
                  <input
                    type="text"
                    value={draftUsername}
                    onChange={(e) =>
                      setDraftUsername(
                        e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24),
                      )
                    }
                    className="w-full h-11 pl-7 pr-3.5 rounded-xl bg-white dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-bold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8] mb-1">
                  School & grade
                </label>
                <input
                  type="text"
                  value={draftSchool}
                  onChange={(e) => setDraftSchool(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-bold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                />
              </div>
              <div className="sm:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                {usernameError ? (
                  <p className="text-xs font-bold text-[#D93636] dark:text-[#FF8585]">
                    {usernameError}
                  </p>
                ) : usernameStatus === 'checking' ? (
                  <p className="text-xs font-bold text-[#1899D6] dark:text-[#38BDF8] inline-flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Checking availability…</span>
                  </p>
                ) : usernameStatus === 'available' ? (
                  <p className="text-xs font-bold text-[#46A302] dark:text-[#89E219]">
                    ✓ @{sanitizeUsername(draftUsername)} is available!
                  </p>
                ) : (
                  <p className="text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                    Every user gets a strictly unique @username across Nimo.
                  </p>
                )}
                <button
                  type="button"
                  disabled={savingProfile || usernameStatus === 'taken' || usernameStatus === 'checking'}
                  onClick={handleSave}
                  className="btn-3d btn-3d-green px-7 h-11 rounded-xl font-display font-bold text-sm cursor-pointer inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
                >
                  {savingProfile && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subscription Status Card */}
      <div
        className={`mt-5 rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          subStatus.expiringSoon || subStatus.expired
            ? 'border-[#FFC800] bg-[#FFFBEB] dark:bg-[#3A2E10]'
            : subStatus.active
              ? 'border-[#7B5CFF]/60 bg-[#EFEAFF] dark:bg-[#7B5CFF]/15'
              : 'border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#1B2B32]'
        }`}
      >
        <div className="flex items-center gap-3">
          {subStatus.expiringSoon || subStatus.expired ? (
            <BellRing className="w-5 h-5 text-[#D97706] dark:text-[#FFC800] shrink-0" />
          ) : (
            <Crown className={`w-5 h-5 shrink-0 ${subStatus.active ? 'text-[#7B5CFF]' : 'text-[#777777]'}`} />
          )}
          <div className="text-sm font-bold text-[#3C3C3C] dark:text-white">
            {subStatus.active
              ? `Nimo Plus (${state.plusPlan}) · Expires ${subStatus.formattedExpiry} (${subStatus.daysRemaining} days left)`
              : subStatus.expired
                ? 'Nimo Plus expired — renew via Telebirr or CBE'
                : 'Free Plan · Upgrade via Telebirr or CBE for Exam Room & unlimited hearts'}
          </div>
        </div>
        <button
          type="button"
          onClick={onGoPlus}
          className="btn-3d btn-3d-purple px-4 h-10 rounded-xl font-display font-bold text-xs cursor-pointer whitespace-nowrap self-start sm:self-center"
        >
          {subStatus.active ? 'Manage / Renew' : 'Upgrade'}
        </button>
      </div>

      {/* 4 Stats Overview (Blue Ice Streak Freeze aware!) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6">
        <div
          className={`rounded-2xl border-2 p-4 ${
            isFrozen
              ? 'border-[#1CB0F6] bg-[#E0F5FF] dark:bg-[#1CB0F6]/15'
              : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32]'
          }`}
        >
          {isFrozen ? (
            <Snowflake className="w-6 h-6 text-[#1CB0F6] mb-1.5" />
          ) : (
            <Flame className="w-6 h-6 text-[#FF9600] fill-[#FF9600] mb-1.5" />
          )}
          <div
            className={`font-display font-bold text-2xl tabular-nums ${
              isFrozen ? 'text-[#0284C7] dark:text-[#38BDF8]' : 'text-[#3C3C3C] dark:text-white'
            }`}
          >
            {state.streak}
          </div>
          <div className="text-xs font-bold text-[#777777] dark:text-slate-400">
            {isFrozen ? 'Ice Freeze Active' : 'Day Streak'}
          </div>
        </div>
        <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4">
          <Zap className="w-6 h-6 text-[#FFC800] fill-[#FFC800] mb-1.5" />
          <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
            {state.xp}
          </div>
          <div className="text-xs font-bold text-[#777777] dark:text-slate-400">Total XP</div>
        </div>
        <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4">
          <Check className="w-6 h-6 text-[#58CC02] stroke-[3] mb-1.5" />
          <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
            {state.completedLessonIds.length}
          </div>
          <div className="text-xs font-bold text-[#777777] dark:text-slate-400">Lessons Done</div>
        </div>
        <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4">
          <Gem className="w-6 h-6 text-[#1CB0F6] fill-[#1CB0F6]/20 mb-1.5" />
          <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
            {state.gems}
          </div>
          <div className="text-xs font-bold text-[#777777] dark:text-slate-400">Gems</div>
        </div>
      </div>

      {/* Quick Study & Owner Studio Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
        {onOpenMistakeReview && (
          <button
            type="button"
            onClick={onOpenMistakeReview}
            className="btn-3d btn-3d-purple h-12 px-5 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mistake Review Lab ({state.mistakeLog.length})</span>
          </button>
        )}
        {isAdmin && onOpenOwnerStudio && (
          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="btn-3d btn-3d-gold h-12 px-5 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Shield className="w-4 h-4" />
            <span>Owner Lesson & Exam Studio</span>
          </button>
        )}
      </div>

      {/* Weekly XP Chart + Streak Freeze Shop */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px] gap-4 mt-6">
        <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
              Weekly Study Activity
            </h2>
            <span className="text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8] tabular-nums">
              Goal: {state.profile.dailyGoalMin} min/day
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 sm:gap-4 h-36 pt-4">
            {state.weeklyActivity.map((day) => {
              const heightPct = Math.max(10, Math.round((day.xp / maxWeeklyXp) * 100));
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center h-full justify-end">
                  <span className="text-[10px] font-bold text-[#777777] dark:text-slate-400 tabular-nums mb-1">
                    {day.xp}
                  </span>
                  <div className="w-full max-w-[36px] bg-[#F7F7F7] dark:bg-[#131F24] rounded-xl h-full flex items-end overflow-hidden">
                    <div
                      className="w-full bg-[#58CC02] rounded-xl transition-all duration-300"
                      style={{height: `${heightPct}%`}}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#777777] dark:text-slate-400 mt-2">
                    {day.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#84D8FF] dark:border-[#1CB0F6]/50 bg-[#F3FBFF] dark:bg-[#1B2B32] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#1899D6] dark:text-[#38BDF8] font-display font-bold text-lg">
              <Shield className="w-5 h-5" />
              <span>Streak Freeze</span>
            </div>
            <p className="text-xs font-semibold text-[#555555] dark:text-slate-400 mt-2 leading-relaxed">
              Automatically saves your streak if you miss one day of studying.
            </p>
            <div className="mt-3 font-display font-bold text-sm text-[#3C3C3C] dark:text-white tabular-nums">
              Equipped: {state.streakFreezes} {state.streakFreezes === 1 ? 'freeze' : 'freezes'}
            </div>
          </div>
          <button
            type="button"
            disabled={state.gems < 120}
            onClick={onBuyStreakFreeze}
            className="btn-3d btn-3d-blue w-full h-11 rounded-2xl font-display font-bold text-sm mt-4 cursor-pointer tabular-nums"
          >
            Buy Freeze · 120 Gems
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-6 rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
        <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mb-4">
          Achievements
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = ach.check(state);
            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 ${
                  unlocked
                    ? 'bg-[#FFFBEB] dark:bg-[#3A2E10] border-[#FFC800]'
                    : 'bg-[#F7F7F7] dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] opacity-70'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-[#FFC800] text-white' : 'bg-[#E5E5E5] dark:bg-[#24363F] text-[#AFAFAF]'
                  }`}
                >
                  <Award className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                    {ach.title}
                  </div>
                  <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                    {ach.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mistake Review & Saved Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
          <div className="flex items-center gap-2 mb-3">
            <PipMascot mood="thinking" size={44} className="shrink-0" />
            <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
              Mistake Review ({state.mistakeLog.length})
            </h2>
          </div>
          {state.mistakeLog.length === 0 ? (
            <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
              Clean slate! Any question you miss shows up here for quick review.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {state.mistakeLog.slice(0, 3).map((item, i) => (
                <div
                  key={`${item.prompt}-${i}`}
                  className="p-3 rounded-2xl bg-[#FFF5F5] dark:bg-[#FF4B4B]/12 border border-[#FFD1D1] dark:border-[#FF4B4B]/30"
                >
                  <div className="text-[11px] font-extrabold text-[#D93636] dark:text-[#FF8585]">
                    {item.courseTitle} · {item.lessonTitle}
                  </div>
                  <div className="text-xs font-bold text-[#3C3C3C] dark:text-white mt-1">
                    {item.prompt}
                  </div>
                  <div className="text-xs font-semibold text-[#777777] dark:text-slate-300 mt-1">
                    {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="w-5 h-5 text-[#1899D6] fill-[#1899D6]" />
            <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
              Saved Tips ({savedTips.length})
            </h2>
          </div>
          {savedTips.length === 0 ? (
            <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
              Tap Save on any tip in Social → Feeds to keep it handy before exams.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {savedTips.slice(0, 5).map((tip) => (
                <div
                  key={tip.id}
                  className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-[#1899D6] dark:text-[#38BDF8]">
                      {tip.subjectTag}
                    </div>
                    <div className="text-xs font-bold text-[#3C3C3C] dark:text-white mt-1 truncate">
                      {tip.title || tip.author}
                    </div>
                    <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 line-clamp-2">
                      {tip.content}
                    </div>
                  </div>
                  {onToggleBookmarkPost && (
                    <button
                      type="button"
                      onClick={() => onToggleBookmarkPost(tip.id)}
                      className="w-8 h-8 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[#1899D6] dark:text-[#38BDF8] shrink-0 cursor-pointer"
                      title="Remove saved tip"
                      aria-label="Remove saved tip"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Android / Home Screen App Install Card */}
      {/* Dynamic Nimo Mood App Icon Picker + Phone Message Alerts */}
      <div className="mt-6 rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
              Nimo App Icon & Alerts
            </h2>
            <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
              Let Nimo automatically change emotion with your streak, or pick your favorite icon.
            </p>
          </div>
          {dmPerm !== 'unsupported' && (
            <button
              type="button"
              onClick={handleTogglePhoneNotif}
              className={`btn-3d px-4 h-10 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0 ${
                dmPerm === 'granted' && dmNotifyOn ? 'btn-3d-green' : 'btn-3d-blue'
              }`}
            >
              <BellRing className="w-4 h-4" />
              <span>
                {dmPerm === 'granted' && dmNotifyOn
                  ? 'Phone Alerts: ON'
                  : 'Enable Phone Alerts'}
              </span>
            </button>
          )}
        </div>

        {/* Per-channel Phone Alert Preferences */}
        {dmPerm !== 'unsupported' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                {id: 'dm', label: 'Direct Chats'},
                {id: 'groups', label: 'Group Messages'},
                {id: 'feed', label: 'Feed Posts'},
                {id: 'updates', label: 'App Updates'},
              ] as const
            ).map((ch) => {
              const active = dmPerm === 'granted' && notifyPrefs[ch.id];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => void handleToggleNotifyChannel(ch.id)}
                  className={`h-9 px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#EFFFE2] dark:bg-[#1A3312] border-[#58CC02] text-[#2F7D00] dark:text-[#89E219]'
                      : 'bg-[#F7F7F7] dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#777777] dark:text-slate-400'
                  }`}
                >
                  <span className="truncate">{ch.label}</span>
                  <span className="text-[10px] font-extrabold">{active ? 'ON' : 'OFF'}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          <button
            type="button"
            onClick={() => handleSelectIconPref('auto')}
            className={`rounded-2xl p-2 border-2 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
              iconPref === 'auto'
                ? 'border-[#1CB0F6] bg-[#EEF9FF] dark:bg-[#1CB0F6]/15'
                : 'border-[#E5E5E5] dark:border-[#2F4651]'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#58CC02] via-[#1CB0F6] to-[#FF9600] text-white font-display font-bold text-xs flex items-center justify-center">
              AUTO
            </div>
            <span className="text-[11px] font-bold text-[#3C3C3C] dark:text-white">Auto Mood</span>
          </button>

          {MOOD_ICONS.map((icon) => {
            const selected = iconPref === icon.id;
            return (
              <button
                key={icon.id}
                type="button"
                onClick={() => handleSelectIconPref(icon.id)}
                className={`rounded-2xl p-2 border-2 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                  selected
                    ? 'border-[#1CB0F6] bg-[#EEF9FF] dark:bg-[#1CB0F6]/15 scale-[1.03]'
                    : 'border-[#E5E5E5] dark:border-[#2F4651]'
                }`}
              >
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="w-12 h-12 rounded-xl object-cover shadow-xs"
                />
                <span className="text-[11px] font-bold text-[#3C3C3C] dark:text-white truncate w-full text-center">
                  {icon.label.replace(' Nimo', '')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <PWAInstallButton variant="card" />
      </div>

      {/* Footer Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-6 border-t-2 border-[#E5E5E5] dark:border-[#24363F]">
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#D93636]">Reset study progress?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="btn-3d btn-3d-red px-4 h-10 rounded-xl font-bold text-xs cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 h-10 rounded-xl text-xs font-bold text-[#777777] dark:text-slate-400 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#777777] dark:text-slate-400 hover:text-[#FF4B4B] cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Progress</span>
          </button>
        )}

        <button
          type="button"
          onClick={onSignOut}
          className="btn-3d btn-3d-white px-5 h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Clean Profile Photo Upload Modal (initials shown until a photo is uploaded) */}
      <AnimatePresence>
        {avatarModalOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setAvatarModalOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                    Profile Photo
                  </h2>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    Upload your photo or show your initials
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAvatarModalOpen(false)}
                  className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center py-4">
                <AvatarBadge
                  name={state.profile.name}
                  avatarId={state.profile.avatarId}
                  photoUrl={customMedia.photoDataUrl}
                  size={104}
                  className="ring-4 ring-[#1CB0F6]/40 shadow-md"
                />
              </div>

              <div className="flex flex-col gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    photoInputRef.current?.click();
                    setAvatarModalOpen(false);
                  }}
                  className="btn-3d btn-3d-blue w-full h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>{customMedia.photoDataUrl ? 'Change Photo' : 'Upload My Photo'}</span>
                </button>
                {customMedia.photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateMedia({photoDataUrl: null});
                      setAvatarModalOpen(false);
                    }}
                    className="btn-3d btn-3d-white w-full h-11 rounded-2xl font-bold text-xs text-[#FF4B4B] cursor-pointer"
                  >
                    Remove Photo (Show Initials)
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Followers / Following List Modal */}
      <AnimatePresence>
        {followModal !== 'none' && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setFollowModal('none')}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white capitalize">
                  {followModal} ({followModal === 'followers' ? followerIds.length : followingIds.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setFollowModal('none')}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {followListUsers.length === 0 ? (
                <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 text-center py-8">
                  No {followModal} yet. Follow students in the Community feed!
                </p>
              ) : (
                <div className="space-y-2">
                  {followListUsers.map((u) => (
                    <button
                      key={u.uid}
                      type="button"
                      onClick={() => {
                        setFollowModal('none');
                        onOpenPublicProfile?.(u);
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] transition-colors text-left cursor-pointer"
                    >
                      <AvatarBadge
                        uid={u.uid}
                        name={u.name}
                        avatarId={u.avatarId}
                        photoUrl={u.photoDataUrl}
                        size={42}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                            {u.name}
                          </span>
                          {u.isPlus && <PlusBadge compact />}
                        </div>
                        <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                          @{u.username} · Grade {u.grade} · {u.xp.toLocaleString()} XP
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

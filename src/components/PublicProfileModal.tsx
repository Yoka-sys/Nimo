import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  BookOpen,
  Flame,
  GraduationCap,
  Loader2,
  MessageCircle,
  Snowflake,
  UserCheck,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import {
  PublicProfile,
  fetchUserFollowLists,
  formatLastSeen,
  isProfileOnline,
} from '../lib/socialSync';
import {getBotBannerStyle, isBotId} from '../utils/botAvatars';
import {AvatarBadge} from './AvatarBadge';
import {PlusBadge} from './PlusBadge';

interface PublicProfileModalProps {
  profile: PublicProfile | null;
  myUid: string | null;
  allProfiles: PublicProfile[];
  myFollowingIds: string[];
  onClose: () => void;
  onToggleFollow: (targetUid: string) => void;
  onMessageUser: (profile: PublicProfile) => void;
  onSelectProfile: (profile: PublicProfile) => void;
}

export function PublicProfileModal({
  profile,
  myUid,
  allProfiles,
  myFollowingIds,
  onClose,
  onToggleFollow,
  onMessageUser,
  onSelectProfile,
}: PublicProfileModalProps) {
  const [followView, setFollowView] = useState<'none' | 'followers' | 'following'>('none');
  const [loadingLists, setLoadingLists] = useState(false);
  const [followerIds, setFollowerIds] = useState<string[]>([]);
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  useEffect(() => {
    setFollowView('none');
    if (!profile?.uid) return;
    if (profile.uid.startsWith('peer-s')) {
      const others = allProfiles
        .filter((p) => p.uid !== profile.uid)
        .map((p) => p.uid);
      const offset = Number(profile.uid.replace(/\D+/g, '')) || 1;
      setFollowerIds(others.slice(offset % 10, (offset % 10) + 6));
      setFollowingIds(others.slice((offset + 3) % 10, ((offset + 3) % 10) + 5));
      setLoadingLists(false);
      return;
    }
    let cancelled = false;
    setLoadingLists(true);
    fetchUserFollowLists(profile.uid)
      .then((res) => {
        if (cancelled) return;
        setFollowerIds(res.followerIds);
        setFollowingIds(res.followingIds);
      })
      .catch(() => {
        if (!cancelled) {
          setFollowerIds([]);
          setFollowingIds([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingLists(false);
      });
    return () => {
      cancelled = true;
    };
  }, [profile?.uid, allProfiles]);

  const listUsers = useMemo(() => {
    const ids = followView === 'followers' ? followerIds : followingIds;
    const byId = new Map(allProfiles.map((p) => [p.uid, p]));
    return ids
      .map((id) => byId.get(id))
      .filter((p): p is PublicProfile => Boolean(p));
  }, [followView, followerIds, followingIds, allProfiles]);

  const isMe = Boolean(profile && myUid && profile.uid === myUid);
  const isFollowing = Boolean(profile && myFollowingIds.includes(profile.uid));
  const isFrozen = Boolean(profile?.streakFrozen && (profile?.streak ?? 0) > 0);

  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{y: 48, opacity: 0, scale: 0.98}}
            animate={{y: 0, opacity: 1, scale: 1}}
            exit={{y: 48, opacity: 0}}
            transition={{type: 'spring', stiffness: 330, damping: 28}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            {/* Profile Banner (real uploaded banner or unique bot banner) */}
            <div
              className="relative h-28 bg-gradient-to-r from-[#1CB0F6] via-[#3B82F6] to-[#7B5CFF] px-4 pt-3 flex justify-between items-start overflow-hidden"
              style={
                !profile.bannerDataUrl && isBotId(profile.uid)
                  ? {background: getBotBannerStyle(profile.uid).background}
                  : undefined
              }
            >
              {profile.bannerDataUrl && (
                <img
                  src={profile.bannerDataUrl}
                  alt={`${profile.name}'s banner`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none" />
              <span
                className={`relative z-10 inline-flex items-center gap-1.5 px-2.5 h-6 rounded-full text-[11px] font-bold backdrop-blur-xs ${
                  isProfileOnline(profile)
                    ? 'bg-[#14532D]/75 text-[#86EFAC]'
                    : 'bg-black/45 text-white/90'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isProfileOnline(profile) ? 'bg-[#22C55E]' : 'bg-[#CBD5E1]'
                  }`}
                />
                <span>{formatLastSeen(profile)}</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                className="relative z-10 w-9 h-9 rounded-full bg-black/35 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer"
                aria-label="Close profile"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 pb-6 -mt-12 overflow-y-auto relative z-10">
              <div className="flex flex-col items-center text-center">
                <AvatarBadge
                  uid={profile.uid}
                  name={profile.name}
                  avatarId={profile.avatarId}
                  photoUrl={profile.photoDataUrl}
                  size={88}
                  ringColor="#FFFFFF"
                  showOnline
                  isOnline={isProfileOnline(profile)}
                  className="shadow-lg"
                />
                <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                    {profile.name}
                  </h2>
                  {profile.isPlus && <PlusBadge />}
                </div>
                <div className="text-sm font-bold text-[#1899D6] dark:text-[#5FD0FF]">
                  @{profile.username}
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#777777] dark:text-slate-400">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>
                    Grade {profile.grade} · {profile.school || 'Ethiopian Scholar'}
                  </span>
                </div>

                {/* TikTok-style Followers / Following / XP Row */}
                <div className="grid grid-cols-3 gap-2 w-full mt-5 pt-4 border-t border-[#E5E5E5] dark:border-[#2F4651]">
                  <button
                    type="button"
                    onClick={() => setFollowView(followView === 'followers' ? 'none' : 'followers')}
                    className={`rounded-2xl py-2.5 px-2 cursor-pointer transition-colors ${
                      followView === 'followers'
                        ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20'
                        : 'hover:bg-[#F7F7F7] dark:hover:bg-[#24363F]'
                    }`}
                  >
                    <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white tabular-nums">
                      {loadingLists ? '–' : followerIds.length || profile.followerCount || 0}
                    </div>
                    <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                      Followers
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFollowView(followView === 'following' ? 'none' : 'following')}
                    className={`rounded-2xl py-2.5 px-2 cursor-pointer transition-colors ${
                      followView === 'following'
                        ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20'
                        : 'hover:bg-[#F7F7F7] dark:hover:bg-[#24363F]'
                    }`}
                  >
                    <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white tabular-nums">
                      {loadingLists ? '–' : followingIds.length || profile.followingCount || 0}
                    </div>
                    <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                      Following
                    </div>
                  </button>

                  <div className="rounded-2xl py-2.5 px-2">
                    <div className="font-display font-bold text-xl text-[#58CC02] tabular-nums">
                      {profile.xp.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                      Total XP
                    </div>
                  </div>
                </div>

                {/* Progress Stats Cards */}
                <div className="grid grid-cols-3 gap-2.5 w-full mt-4">
                  <div
                    className={`rounded-2xl border-2 p-3 text-center ${
                      isFrozen
                        ? 'border-[#84D8FF] bg-[#E0F5FF] dark:bg-[#1CB0F6]/15'
                        : 'border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24]'
                    }`}
                  >
                    {isFrozen ? (
                      <Snowflake className="w-5 h-5 text-[#1CB0F6] mx-auto mb-1" />
                    ) : (
                      <Flame className="w-5 h-5 text-[#FF9600] fill-[#FF9600] mx-auto mb-1" />
                    )}
                    <div
                      className={`font-display font-bold text-lg tabular-nums ${
                        isFrozen ? 'text-[#0284C7] dark:text-[#38BDF8]' : 'text-[#3C3C3C] dark:text-white'
                      }`}
                    >
                      {profile.streak}
                    </div>
                    <div className="text-[10px] font-bold text-[#777777] dark:text-slate-400">
                      {isFrozen ? 'Ice Freeze' : 'Day Streak'}
                    </div>
                  </div>

                  <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24] p-3 text-center">
                    <BookOpen className="w-5 h-5 text-[#1CB0F6] mx-auto mb-1" />
                    <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white tabular-nums">
                      {profile.completedLessonsCount ?? '—'}
                    </div>
                    <div className="text-[10px] font-bold text-[#777777] dark:text-slate-400">
                      Lessons
                    </div>
                  </div>

                  <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24] p-3 text-center">
                    <Zap className="w-5 h-5 text-[#FFC800] fill-[#FFC800] mx-auto mb-1" />
                    <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white tabular-nums">
                      G{profile.grade}
                    </div>
                    <div className="text-[10px] font-bold text-[#777777] dark:text-slate-400">
                      Grade
                    </div>
                  </div>
                </div>

                {/* Action buttons for other students */}
                {!isMe && myUid && (
                  <div className="grid grid-cols-2 gap-3 w-full mt-5">
                    <button
                      type="button"
                      onClick={() => onToggleFollow(profile.uid)}
                      className={`btn-3d h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        isFollowing ? 'btn-3d-white' : 'btn-3d-blue'
                      }`}
                    >
                      {isFollowing ? (
                        <>
                          <UserCheck className="w-4 h-4 text-[#58CC02]" />
                          <span>Following</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          <span>Follow</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onMessageUser(profile);
                        onClose();
                      }}
                      className="btn-3d btn-3d-green h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Message</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Expandable Followers / Following list */}
              {followView !== 'none' && (
                <div className="mt-5 pt-4 border-t border-[#E5E5E5] dark:border-[#2F4651]">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white capitalize">
                      {followView}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setFollowView('none')}
                      className="text-xs font-bold text-[#1899D6] cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>

                  {loadingLists ? (
                    <div className="py-6 flex justify-center">
                      <Loader2 className="w-5 h-5 animate-spin text-[#1CB0F6]" />
                    </div>
                  ) : listUsers.length === 0 ? (
                    <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 text-center py-4">
                      No {followView} yet.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                      {listUsers.map((u) => (
                        <button
                          key={u.uid}
                          type="button"
                          onClick={() => onSelectProfile(u)}
                          className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] transition-colors text-left cursor-pointer"
                        >
                          <AvatarBadge
                            uid={u.uid}
                            name={u.name}
                            avatarId={u.avatarId}
                            photoUrl={u.photoDataUrl}
                            size={38}
                            showOnline
                            isOnline={isProfileOnline(u)}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                                {u.name}
                              </span>
                              {u.isPlus && <PlusBadge compact />}
                            </div>
                            <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                              @{u.username} · G{u.grade} · {u.xp} XP
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

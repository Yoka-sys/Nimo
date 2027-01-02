import {useMemo, useState} from 'react';
import {motion} from 'framer-motion';
import {
  Check,
  Crown,
  Flame,
  Gem,
  Heart,
  Shield,
  Snowflake,
  Sparkles,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import {DAILY_QUESTS} from '../data/community';
import {DEMO_CLASSMATES} from '../data/communitySeeds';
import {PublicProfile} from '../lib/socialSync';
import {AppState, Quest} from '../types';
import {getSubscriptionStatus} from '../utils/storage';
import {AvatarBadge} from './AvatarBadge';
import {PlusBadge} from './PlusBadge';

interface QuestsViewProps {
  state: AppState;
  discoverablePeers?: PublicProfile[];
  onClaimQuest: (quest: Quest) => void;
  onCheerPeer: (peerId: string) => void;
  onBuyFreeze: () => void;
  onBuyRefill: () => void;
  onOpenPublicProfile?: (uid: string) => void;
}

const LEAGUE_TIERS = [
  {name: 'Bronze League', min: 0, color: '#CD7F32', bg: 'from-[#FFF1E6] to-[#FDE2CE]'},
  {name: 'Silver League', min: 300, color: '#64748B', bg: 'from-[#F1F5F9] to-[#E2E8F0]'},
  {name: 'Gold League', min: 700, color: '#D97706', bg: 'from-[#FFFBEB] to-[#FEF3C7]'},
  {name: 'Sapphire League', min: 1300, color: '#1CB0F6', bg: 'from-[#E0F2FE] to-[#BAE6FD]'},
  {name: 'Diamond League', min: 2200, color: '#7B5CFF', bg: 'from-[#F5F3FF] to-[#DDD6FE]'},
];

export function QuestsView({
  state,
  discoverablePeers = [],
  onClaimQuest,
  onCheerPeer,
  onBuyFreeze,
  onBuyRefill,
  onOpenPublicProfile,
}: QuestsViewProps) {
  const [subTab, setSubTab] = useState<'leaderboard' | 'quests' | 'shop'>('leaderboard');

  const getMetricValue = (metric: Quest['metric']) => {
    switch (metric) {
      case 'xpToday':
        return state.xpToday;
      case 'lessonsToday':
        return state.lessonsToday;
      case 'cheersToday':
        return state.cheersToday;
      case 'perfectLessons':
        return state.perfectLessons;
    }
  };

  const userSubActive = getSubscriptionStatus(state.isPlus, state.plusExpiresAt).active;

  // Build competitive leaderboard combining 50 active scholars (small daily XP) + real students + current user
  const leaderboard = useMemo(() => {
    const map = new Map<
      string,
      {
        uid: string;
        name: string;
        username: string;
        school: string;
        avatarId: string;
        xp: number;
        streak: number;
        streakFrozen: boolean;
        isPlus: boolean;
        isCurrentUser: boolean;
      }
    >();

    for (const seed of DEMO_CLASSMATES) {
      map.set(seed.uid, {
        uid: seed.uid,
        name: seed.name,
        username: seed.username,
        school: seed.school,
        avatarId: seed.avatarId,
        xp: seed.xp,
        streak: seed.streak,
        streakFrozen: Boolean(seed.streakFrozen),
        isPlus: Boolean(seed.isPlus),
        isCurrentUser: false,
      });
    }

    for (const p of discoverablePeers) {
      map.set(p.uid, {
        uid: p.uid,
        name: p.name,
        username: p.username,
        school: p.school,
        avatarId: p.avatarId,
        xp: p.xp,
        streak: p.streak,
        streakFrozen: Boolean(p.streakFrozen),
        isPlus: Boolean(p.isPlus),
        isCurrentUser: p.uid === state.uid,
      });
    }

    const meKey = state.uid ?? 'me';
    map.set(meKey, {
      uid: meKey,
      name: state.profile.name,
      username: state.profile.username,
      school: state.profile.school,
      avatarId: state.profile.avatarId,
      xp: state.xp,
      streak: state.streak,
      streakFrozen: Boolean(state.streakFrozen && state.streak > 0),
      isPlus: userSubActive,
      isCurrentUser: true,
    });

    return Array.from(map.values()).sort((a, b) => b.xp - a.xp);
  }, [discoverablePeers, state, userSubActive]);

  const myIndex = leaderboard.findIndex((e) => e.isCurrentUser);
  const myRank = myIndex >= 0 ? myIndex + 1 : 1;
  const aboveEntry = myIndex > 0 ? leaderboard[myIndex - 1] : null;
  const xpGap = aboveEntry ? Math.max(1, aboveEntry.xp - state.xp) : 0;

  const currentLeague = [...LEAGUE_TIERS].reverse().find((t) => state.xp >= t.min) ?? LEAGUE_TIERS[0];
  const podium = [leaderboard[1], leaderboard[0], leaderboard[2]].filter(Boolean);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white">
            Arena & Quests
          </h1>
          <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
            Climb the {currentLeague.name} and earn gems every day.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-2xl bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-2 border-[#84D8FF] dark:border-[#1CB0F6]/50 text-[#1899D6] dark:text-[#5FD0FF] font-display font-bold text-sm shrink-0">
          <Gem className="w-4 h-4 fill-current" />
          <span className="tabular-nums">{state.gems} Gems</span>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] mb-6">
        {(
          [
            {id: 'leaderboard', label: 'Leaderboard', icon: Trophy},
            {id: 'quests', label: 'Daily Quests', icon: Zap},
            {id: 'shop', label: 'Item Shop', icon: Shield},
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`h-10 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? 'bg-white dark:bg-[#24363F] text-[#D97706] dark:text-[#FFC800] shadow-sm'
                  : 'text-[#777777] dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== LEADERBOARD ==================== */}
      {subTab === 'leaderboard' && (
        <div className="space-y-5">
          {/* League Status + Gap Callout Banner */}
          <div className={`rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-gradient-to-br ${currentLeague.bg} dark:from-[#1B2436] dark:to-[#1B2B32] p-5`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-[0_3px_0_rgba(0,0,0,0.18)] shrink-0"
                  style={{backgroundColor: currentLeague.color}}
                >
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                    {currentLeague.name}
                  </div>
                  <div className="text-xs font-bold text-[#555555] dark:text-slate-300">
                    Rank #{myRank} of {leaderboard.length} active scholars
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
                  {state.xp.toLocaleString()}
                </div>
                <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                  TOTAL XP
                </div>
              </div>
            </div>

            {aboveEntry ? (
              <div className="mt-4 px-3.5 py-2.5 rounded-2xl bg-white/80 dark:bg-[#131F24]/70 border border-black/5 dark:border-white/10 flex items-center gap-2 text-xs font-extrabold text-[#3C3C3C] dark:text-slate-200">
                <TrendingUp className="w-4 h-4 text-[#58CC02] shrink-0" />
                <span>
                  Earn <span className="text-[#58CC02] tabular-nums">{xpGap} more XP</span> to pass{' '}
                  <span className="underline decoration-[#FFC800]">{aboveEntry.name}</span> for #{myRank - 1}!
                </span>
              </div>
            ) : (
              <div className="mt-4 px-3.5 py-2.5 rounded-2xl bg-white/80 dark:bg-[#131F24]/70 border border-black/5 dark:border-white/10 flex items-center gap-2 text-xs font-extrabold text-[#D97706] dark:text-[#FFC800]">
                <Crown className="w-4 h-4 shrink-0 fill-current" />
                <span>You are #1 in the league! Defend your crown today.</span>
              </div>
            )}
          </div>

          {/* Top-3 Podium Showcase */}
          {podium.length > 0 && (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] px-3 pt-6 pb-4">
              <div className="flex items-end justify-center gap-2 sm:gap-5">
                {podium.map((entry) => {
                  const actualRank = leaderboard.findIndex((x) => x.uid === entry.uid) + 1;
                  const isFirst = actualRank === 1;
                  const isSecond = actualRank === 2;
                  const pedestalH = isFirst ? 'h-24' : isSecond ? 'h-16' : 'h-12';
                  const pedestalColor = isFirst
                    ? 'bg-gradient-to-t from-[#F59E0B] to-[#FCD34D] text-[#78350F]'
                    : isSecond
                      ? 'bg-gradient-to-t from-[#94A3B8] to-[#CBD5E1] text-[#1E293B]'
                      : 'bg-gradient-to-t from-[#B45309] to-[#FDBA74] text-[#451A03]';

                  return (
                    <motion.button
                      key={entry.uid}
                      type="button"
                      onClick={() => onOpenPublicProfile?.(entry.uid)}
                      initial={{y: 20, opacity: 0}}
                      animate={{y: 0, opacity: 1}}
                      className="flex flex-col items-center flex-1 max-w-[130px] cursor-pointer group"
                    >
                      {isFirst && (
                        <Crown className="w-6 h-6 text-[#FFC800] fill-[#FFC800] mb-1 animate-bounce" />
                      )}
                      <div className="relative">
                        <AvatarBadge
                          uid={entry.uid}
                          name={entry.name}
                          avatarId={entry.avatarId}
                          size={isFirst ? 66 : 54}
                          ringColor={isFirst ? '#FFC800' : isSecond ? '#94A3B8' : '#CD7F32'}
                          className="group-hover:scale-105 transition-transform shadow-md"
                        />
                        {entry.streak > 0 && (
                          <span
                            className={`absolute -bottom-1 -right-1 px-1.5 h-5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-0.5 text-white shadow-sm ${
                              entry.streakFrozen ? 'bg-[#1CB0F6]' : 'bg-[#FF9600]'
                            }`}
                          >
                            {entry.streakFrozen ? (
                              <Snowflake className="w-2.5 h-2.5" />
                            ) : (
                              <Flame className="w-2.5 h-2.5 fill-current" />
                            )}
                            {entry.streak}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 inline-flex items-center justify-center gap-1 font-display font-bold text-xs sm:text-sm text-[#3C3C3C] dark:text-white max-w-full">
                        <span className="truncate">
                          {entry.isCurrentUser ? 'You' : entry.name.split(' ')[0]}
                        </span>
                        {entry.isPlus && <PlusBadge compact />}
                      </div>
                      <div className="text-[11px] font-extrabold text-[#1899D6] dark:text-[#5FD0FF] tabular-nums mb-1.5">
                        {entry.xp.toLocaleString()} XP
                      </div>
                      <div
                        className={`w-full ${pedestalH} rounded-t-2xl ${pedestalColor} font-display font-bold text-xl flex items-start justify-center pt-2 shadow-inner`}
                      >
                        {actualRank}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Full Standings */}
          <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden">
            {leaderboard.map((entry, idx) => {
              const rank = idx + 1;
              const cheered = state.cheeredPeerIds.includes(entry.uid);
              const showPromoLine = rank === 5 && leaderboard.length > 5;

              return (
                <div key={entry.uid}>
                  <div
                    className={`px-4 py-3 flex items-center gap-3 transition-colors border-b border-[#E5E5E5] dark:border-[#24363F] last:border-b-0 ${
                      entry.isCurrentUser
                        ? 'bg-[#EEF9FF] dark:bg-[#1CB0F6]/15'
                        : 'hover:bg-[#FAFAFA] dark:hover:bg-[#24363F]/60'
                    }`}
                  >
                    <span
                      className={`w-7 text-center font-display font-bold text-sm tabular-nums shrink-0 ${
                        rank === 1
                          ? 'text-[#D97706]'
                          : rank === 2
                            ? 'text-[#64748B]'
                            : rank === 3
                              ? 'text-[#B45309]'
                              : rank <= 5
                                ? 'text-[#58CC02]'
                                : 'text-[#AFAFAF]'
                      }`}
                    >
                      {rank}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenPublicProfile?.(entry.uid)}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <AvatarBadge uid={entry.uid} name={entry.name} avatarId={entry.avatarId} size={42} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                            {entry.name}
                          </span>
                          {entry.isPlus && <PlusBadge compact />}
                          {entry.isCurrentUser && (
                            <span className="text-[10px] font-extrabold text-[#1CB0F6]">YOU</span>
                          )}
                        </div>
                        <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 truncate">
                          @{entry.username} · {entry.school || 'Ethiopian Scholar'}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-extrabold tabular-nums ${
                          entry.streakFrozen
                            ? 'text-[#1CB0F6]'
                            : entry.streak > 0
                              ? 'text-[#FF9600]'
                              : 'text-[#AFAFAF]'
                        }`}
                      >
                        {entry.streakFrozen ? (
                          <Snowflake className="w-3.5 h-3.5" />
                        ) : (
                          <Flame className={`w-3.5 h-3.5 ${entry.streak > 0 ? 'fill-current' : ''}`} />
                        )}
                        {entry.streak}
                      </span>

                      <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white tabular-nums min-w-[60px] text-right">
                        {entry.xp.toLocaleString()} XP
                      </span>

                      {!entry.isCurrentUser && (
                        <button
                          type="button"
                          onClick={() => onCheerPeer(entry.uid)}
                          disabled={cheered}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                            cheered
                              ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 text-[#46A302]'
                              : 'bg-[#F7F7F7] dark:bg-[#24363F] text-[#777777] hover:text-[#FF9600]'
                          }`}
                          title={cheered ? 'Cheered!' : 'Send cheer'}
                        >
                          {cheered ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>
                  </div>

                  {showPromoLine && (
                    <div className="bg-[#EFFFE2] dark:bg-[#1A3312] px-4 py-1.5 text-center text-[11px] font-extrabold text-[#46A302] dark:text-[#89E219] border-b border-[#89E219]/40">
                      ▲ PROMOTION ZONE — Top 5 advance next week ▲
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== DAILY QUESTS ==================== */}
      {subTab === 'quests' && (
        <div className="space-y-3.5">
          {DAILY_QUESTS.map((quest) => {
            const current = Math.min(quest.target, getMetricValue(quest.metric));
            const pct = Math.round((current / quest.target) * 100);
            const claimed = state.claimedQuestIds.includes(quest.id);
            const ready = current >= quest.target && !claimed;

            return (
              <div
                key={quest.id}
                className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFF4D6] dark:bg-[#FFC800]/20 text-[#D97706] dark:text-[#FFC800] flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 fill-current" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white truncate">
                      {quest.title}
                    </div>
                    <span className="text-xs font-extrabold text-[#1CB0F6] tabular-nums whitespace-nowrap">
                      +{quest.rewardGems} Gems
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    {quest.description}
                  </p>
                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="flex-1 h-3 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#FFC800] rounded-full"
                        initial={false}
                        animate={{width: `${pct}%`}}
                      />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400 tabular-nums">
                      {current}/{quest.target}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!ready}
                  onClick={() => onClaimQuest(quest)}
                  className={`btn-3d px-4 h-10 rounded-xl font-display font-bold text-xs shrink-0 cursor-pointer disabled:cursor-default ${
                    claimed
                      ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 text-[#46A302] border-2 border-[#89E219]'
                      : ready
                        ? 'btn-3d-green'
                        : 'bg-[#E5E5E5] dark:bg-[#24363F] text-[#AFAFAF]'
                  }`}
                >
                  {claimed ? 'Claimed' : 'Claim'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== ITEM SHOP ==================== */}
      {subTab === 'shop' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl border-2 border-[#84D8FF] dark:border-[#1CB0F6]/50 bg-[#EEF9FF] dark:bg-[#132934] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1CB0F6] text-white flex items-center justify-center shadow-[0_3px_0_#1899D6] mb-3">
                <Snowflake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                Ice Streak Freeze
              </h3>
              <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1">
                Miss a day without losing your streak! Turns your flame icy blue until you study again. Owned: {state.streakFreezes}
              </p>
            </div>
            <button
              type="button"
              disabled={state.gems < 120}
              onClick={onBuyFreeze}
              className="btn-3d btn-3d-blue w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50"
            >
              Buy · 120 Gems
            </button>
          </div>

          <div className="rounded-3xl border-2 border-[#FF9E9E] dark:border-[#FF4B4B]/50 bg-[#FFF5F5] dark:bg-[#3A191B] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FF4B4B] text-white flex items-center justify-center shadow-[0_3px_0_#D93636] mb-3">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                Heart Refill
              </h3>
              <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1">
                Restore all 5 hearts immediately so you can keep learning without waiting.
              </p>
            </div>
            <button
              type="button"
              disabled={state.gems < 50 || state.hearts >= state.maxHearts}
              onClick={onBuyRefill}
              className="btn-3d btn-3d-green w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50"
            >
              Refill · 50 Gems
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

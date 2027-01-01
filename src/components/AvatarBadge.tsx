export interface AvatarStyle {
  bg: string;
  fg: string;
  ring: string;
}

const AVATAR_PALETTES: AvatarStyle[] = [
  {bg: 'linear-gradient(135deg, #1CB0F6 0%, #0284C7 100%)', fg: '#FFFFFF', ring: '#38BDF8'},
  {bg: 'linear-gradient(135deg, #58CC02 0%, #3B9900 100%)', fg: '#FFFFFF', ring: '#89E219'},
  {bg: 'linear-gradient(135deg, #7B5CFF 0%, #5E3FE0 100%)', fg: '#FFFFFF', ring: '#B6A4FF'},
  {bg: 'linear-gradient(135deg, #FF9600 0%, #EA580C 100%)', fg: '#FFFFFF', ring: '#FDBA74'},
  {bg: 'linear-gradient(135deg, #0D9488 0%, #0F766E 100%)', fg: '#FFFFFF', ring: '#5EEAD4'},
  {bg: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)', fg: '#FFFFFF', ring: '#F9A8D4'},
  {bg: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', fg: '#FFFFFF', ring: '#93C5FD'},
  {bg: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)', fg: '#FFFFFF', ring: '#7DD3FC'},
];

export function getInitials(rawName?: string | null): string {
  const cleaned = (rawName || '').trim().replace(/^@+/, '');
  if (!cleaned) return 'N';
  const words = cleaned.split(/[\s._-]+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0] || ''}${words[1][0] || ''}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export function getAvatarStyle(seed?: string | null): AvatarStyle {
  const key = (seed || 'nimo').toLowerCase();
  let sum = 0;
  for (let i = 0; i < key.length; i++) {
    sum = (sum + key.charCodeAt(i) * (i + 1)) % AVATAR_PALETTES.length;
  }
  return AVATAR_PALETTES[Math.abs(sum) % AVATAR_PALETTES.length];
}

interface AvatarBadgeProps {
  name?: string | null;
  avatarId?: string;
  photoUrl?: string | null;
  size?: number;
  className?: string;
  ringColor?: string;
}

/**
 * Clean photo-or-initials avatar badge. No animal/owl placeholder avatars —
 * displays the student's initials on a cohesive gradient until they upload a photo.
 */
export function AvatarBadge({
  name,
  avatarId,
  photoUrl,
  size = 44,
  className = '',
  ringColor,
}: AvatarBadgeProps) {
  const seed = name || avatarId || 'nimo';
  const style = getAvatarStyle(seed);
  const label = (name || '').trim() || 'Student';
  const initials = getInitials(name || (avatarId && avatarId !== 'owl' ? avatarId : 'N'));
  const fontSize = Math.max(11, Math.round(size * (initials.length > 1 ? 0.37 : 0.44)));

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 select-none flex items-center justify-center border-2 ${className}`}
      style={{
        width: size,
        height: size,
        background: photoUrl ? undefined : style.bg,
        borderColor: ringColor || 'rgba(255,255,255,0.85)',
      }}
      aria-label={label}
      title={label}
    >
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={label}
          draggable={false}
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          className="font-display font-bold tracking-tight leading-none text-white"
          style={{fontSize}}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

import {Crown} from 'lucide-react';

interface PlusBadgeProps {
  compact?: boolean;
  className?: string;
}

export function PlusBadge({compact = false, className = ''}: PlusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-[#7B5CFF] to-[#5E3FE0] text-white font-display font-extrabold uppercase tracking-wider shadow-[0_2px_0_#4328B8] shrink-0 select-none ${
        compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-0.5 text-[10px]'
      } ${className}`}
      title="Nimo Plus Member"
    >
      <Crown className={`${compact ? 'w-2.5 h-2.5' : 'w-3 h-3'} fill-current`} />
      <span>PLUS</span>
    </span>
  );
}

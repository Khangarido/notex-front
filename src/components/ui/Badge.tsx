import { clsx } from 'clsx';

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'muted' | 'accent';

const variants: Record<Variant, string> = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800/40',
  warning: 'bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800/40',
  danger:  'bg-red-50 text-red-700 border border-red-100 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800/40',
  info:    'bg-blue-50 text-blue-700 border border-blue-100 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800/40',
  muted:   'bg-gray-50 text-gray-500 border border-[var(--color-border)] dark:bg-[#252836] dark:text-gray-400',
  accent:  'bg-accent-light text-accent border border-accent-border',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={clsx('badge', variants[variant], className)}>
      {children}
    </span>
  );
}

export function gradeBadge(letter: string) {
  const map: Record<string, Variant> = {
    A: 'success', B: 'info', C: 'warning', D: 'warning', F: 'danger',
  };
  return map[letter?.toUpperCase()] ?? 'muted';
}

export function seasonLabel(season: string) {
  return season === 'WINTER' ? 'Өвөл' : season === 'SPRING' ? 'Хавар' : season;
}

import { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  accent?: boolean;
  trend?: { value: string; up: boolean };
}

export default function StatCard({ label, value, sub, icon: Icon, accent, trend }: StatCardProps) {
  return (
    <div className={clsx(
      'card p-5 flex flex-col gap-3 hover:shadow-card-hover transition-shadow duration-200',
      accent && 'bg-gradient-to-br from-accent to-purple-600 border-0'
    )}>
      <div className="flex items-start justify-between">
        <p className={clsx(
          'text-xs font-semibold uppercase tracking-wider',
          accent ? 'text-indigo-200' : 'text-gray-400 dark:text-gray-500'
        )}>
          {label}
        </p>
        <div className={clsx(
          'w-9 h-9 rounded-xl flex items-center justify-center',
          accent ? 'bg-white/20' : 'bg-accent-light'
        )}>
          <Icon
            className={clsx('w-[18px] h-[18px]', accent ? 'text-white' : 'text-accent')}
            strokeWidth={2}
          />
        </div>
      </div>
      <div>
        <p className={clsx(
          'text-3xl font-bold leading-none',
          accent ? 'text-white' : 'text-gray-900 dark:text-gray-50'
        )}>
          {value}
        </p>
        {sub && (
          <p className={clsx(
            'text-xs mt-1.5',
            accent ? 'text-indigo-200' : 'text-gray-400 dark:text-gray-500'
          )}>
            {sub}
          </p>
        )}
        {trend && (
          <p className={clsx('text-xs mt-1.5 font-medium', trend.up ? 'text-emerald-500' : 'text-red-400')}>
            {trend.up ? '↑' : '↓'} {trend.value}
          </p>
        )}
      </div>
    </div>
  );
}

'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTheme } from '@/lib/useTheme';

const COLORS: Record<string, string> = {
  A: '#10B981', B: '#6366F1', C: '#F59E0B', D: '#F97316', F: '#EF4444',
};

interface Props { distribution: Record<string, number> }

export default function GradeDistributionChart({ distribution }: Props) {
  const isDark = useTheme();
  const data = Object.entries(distribution)
    .map(([name, value]) => ({ name, value }))
    .filter(d => d.value > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
  const total = data.reduce((s, d) => s + d.value, 0);

  const tooltipStyle = {
    borderRadius: 12,
    border: `1px solid ${isDark ? '#2C3045' : '#E5E7EF'}`,
    backgroundColor: isDark ? '#1A1D27' : '#FFFFFF',
    color: isDark ? '#F1F5F9' : '#111827',
    boxShadow: isDark ? '0 4px 12px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
    fontSize: 12, padding: '8px 12px',
  };

  return (
    <div className="relative h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={64} outerRadius={96}
            paddingAngle={3} dataKey="value" strokeWidth={0}>
            {data.map(entry => (
              <Cell key={entry.name} fill={COLORS[entry.name] ?? '#9CA3AF'} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle}
            formatter={(val: number) => [`${val} (${((val / total) * 100).toFixed(1)}%)`, 'Оюутан']} />
          <Legend iconType="circle" iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: 12, color: isDark ? '#94A3B8' : '#6B7280', fontWeight: 500 }}>
                Үнэлгээ {value}
              </span>
            )} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ top: -20 }}>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-50">{total}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500">Оюутан</p>
      </div>
    </div>
  );
}

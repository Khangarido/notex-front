'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { TeacherStrictnessStats } from '@/types';
import { useTheme } from '@/lib/useTheme';

interface Props { data: TeacherStrictnessStats[] }

export default function TeacherRankingChart({ data }: Props) {
  const isDark = useTheme();
  const sorted = [...data].sort((a, b) => a.avgDeviation - b.avgDeviation);

  const tickColor  = isDark ? '#64748B' : '#9CA3AF';
  const gridColor  = isDark ? '#252836' : '#F0F0F5';
  const labelColor = isDark ? '#94A3B8' : '#374151';
  const tooltipStyle = {
    borderRadius: 12,
    border: `1px solid ${isDark ? '#2C3045' : '#E5E7EF'}`,
    backgroundColor: isDark ? '#1A1D27' : '#FFFFFF',
    color: isDark ? '#F1F5F9' : '#111827',
    boxShadow: isDark ? '0 4px 12px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
    fontSize: 12,
  };

  return (
    <ResponsiveContainer width="100%" height={Math.max(240, sorted.length * 36)}>
      <BarChart data={sorted} layout="vertical"
        margin={{ top: 4, right: 48, left: 8, bottom: 4 }} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 10, fill: tickColor }}
          tickLine={false} axisLine={false} tickFormatter={v => v.toFixed(1)} />
        <YAxis type="category" dataKey="teacherName" width={140}
          tick={{ fontSize: 11, fill: labelColor }} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle}
          formatter={(val: number) => [val.toFixed(3), 'Хазайлт']}
          labelStyle={{ fontWeight: 600 }} />
        <ReferenceLine x={0} stroke={isDark ? '#4B5563' : '#6B7280'} strokeWidth={1.5} />
        <Bar dataKey="avgDeviation" radius={[0, 4, 4, 0]}>
          {sorted.map(entry => (
            <Cell key={entry.teacherId}
              fill={entry.avgDeviation < 0 ? '#EF4444' : '#10B981'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

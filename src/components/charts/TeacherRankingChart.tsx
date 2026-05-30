'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { TeacherStrictnessStats } from '@/types';

interface Props {
  data: TeacherStrictnessStats[];
}

export default function TeacherRankingChart({ data }: Props) {
  const sorted = [...data].sort((a, b) => a.avgDeviation - b.avgDeviation);

  return (
    <ResponsiveContainer width="100%" height={Math.max(240, sorted.length * 36)}>
      <BarChart
        data={sorted}
        layout="vertical"
        margin={{ top: 4, right: 48, left: 8, bottom: 4 }}
        barSize={20}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 10, fill: '#9CA3AF' }}
          tickLine={false}
          axisLine={false}
          tickFormatter={v => v.toFixed(1)}
        />
        <YAxis
          type="category"
          dataKey="teacherName"
          width={140}
          tick={{ fontSize: 11, fill: '#374151' }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 12, border: '1px solid #E5E7EF',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12,
          }}
          formatter={(val: number) => [val.toFixed(3), 'Deviation']}
          labelStyle={{ fontWeight: 600 }}
        />
        <ReferenceLine x={0} stroke="#6B7280" strokeWidth={1.5} />
        <Bar dataKey="avgDeviation" radius={[0, 4, 4, 0]}>
          {sorted.map(entry => (
            <Cell
              key={entry.teacherId}
              fill={entry.avgDeviation < 0 ? '#EF4444' : '#10B981'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

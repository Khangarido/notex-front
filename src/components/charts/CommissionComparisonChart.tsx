'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { CommissionStats } from '@/types';

interface Props {
  data: CommissionStats[];
}

export default function CommissionComparisonChart({ data }: Props) {
  const sorted = [...data].sort((a, b) => b.averageTotalScore - a.averageTotalScore);
  const avg = data.length
    ? data.reduce((s, d) => s + d.averageTotalScore, 0) / data.length
    : 0;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={sorted} margin={{ top: 8, right: 16, left: -8, bottom: 40 }} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" vertical={false} />
        <XAxis
          dataKey="commissionName"
          tick={{ fontSize: 10, fill: '#9CA3AF' }}
          angle={-35}
          textAnchor="end"
          interval={0}
          height={56}
        />
        <YAxis
          domain={[50, 100]}
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 12, border: '1px solid #E5E7EF',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12, padding: '8px 12px',
          }}
          formatter={(val: number) => [val.toFixed(2), 'Avg Score']}
          labelStyle={{ fontWeight: 600, marginBottom: 4 }}
        />
        <ReferenceLine y={avg} stroke="#6366F1" strokeDasharray="4 4" strokeWidth={1.5} />
        <Bar dataKey="averageTotalScore" radius={[6, 6, 0, 0]}>
          {sorted.map((entry, i) => (
            <Cell
              key={entry.commissionId}
              fill={i === 0 ? '#6366F1' : i === sorted.length - 1 ? '#C7D2FE' : '#818CF8'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

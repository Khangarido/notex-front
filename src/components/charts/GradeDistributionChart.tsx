'use client';

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const COLORS: Record<string, string> = {
  A: '#10B981',
  B: '#6366F1',
  C: '#F59E0B',
  D: '#F97316',
  F: '#EF4444',
};

interface Props {
  distribution: Record<string, number>;
}

export default function GradeDistributionChart({ distribution }: Props) {
  const data = Object.entries(distribution)
    .map(([name, value]) => ({ name, value }))
    .filter(d => d.value > 0)
    .sort((a, b) => a.name.localeCompare(b.name));

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="relative h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={64}
            outerRadius={96}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map(entry => (
              <Cell key={entry.name} fill={COLORS[entry.name] ?? '#9CA3AF'} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 12, border: '1px solid #E5E7EF',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12, padding: '8px 12px',
            }}
            formatter={(val: number) => [`${val} (${((val / total) * 100).toFixed(1)}%)`, 'Students']}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>
                Grade {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
           style={{ top: -20 }}>
        <p className="text-2xl font-bold text-gray-900">{total}</p>
        <p className="text-xs text-gray-400">Students</p>
      </div>
    </div>
  );
}

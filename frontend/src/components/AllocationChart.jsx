import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Equity Funds', value: 35 },
  { name: 'Small Cap', value: 25 },
  { name: 'Large Cap', value: 20 },
  { name: 'Mid Cap', value: 15 },
  { name: 'Debt', value: 5 },
];

const COLORS = ['#1e3a8a', '#2563eb', '#3b82f6', '#93c5fd', '#dbeafe'];

export default function AllocationChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={45}
          outerRadius={85}
          paddingAngle={2}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '8px 12px' }}
          itemStyle={{ color: '#0f172a', fontWeight: '600', fontSize: '14px' }}
          formatter={(value) => [`${value}%`, 'Allocation']}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

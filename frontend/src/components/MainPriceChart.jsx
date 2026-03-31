import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceDot } from 'recharts';

const data = [
  { name: '6/08', value: 2000 },
  { name: '6/10', value: 8000 },
  { name: '6/12', value: 4000 },
  { name: '6/14', value: 16000 }, // Peak Point
  { name: '6/16', value: 10000 },
  { name: '6/18', value: 12000 },
  { name: '6/20', value: 6000 },
  { name: '6/22', value: 9000 },
  { name: '6/24', value: 14000 },
  { name: '6/26', value: 11000 },
  { name: '6/28', value: 15000 },
  { name: '6/30', value: 10000 },
  { name: '7/02', value: 13000 },
  { name: '7/04', value: 17000 },
  { name: '7/05', value: 15500 },
];

export default function MainPriceChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="mainColorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.5}/>
            <stop offset="95%" stopColor="#93c5fd" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#64748b', fontWeight: 500 }} 
          dy={10} 
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#64748b', fontWeight: 500 }} 
          tickFormatter={(val) => `${val/1000}%`} // Formatting to match the image style roughly
        />
        <Tooltip 
          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
          itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
        />
        
        {/* Draw a subtle reference line and dot for a specific point, matching UI */}
        <ReferenceLine x="6/14" stroke="#e2e8f0" strokeDasharray="3 3" />
        <ReferenceDot x="6/14" y={16000} r={5} fill="#3b82f6" stroke="#fff" strokeWidth={2} />
        
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke="#3b82f6" 
          strokeWidth={3} 
          fillOpacity={1} 
          fill="url(#mainColorValue)" 
          activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

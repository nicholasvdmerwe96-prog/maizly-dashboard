import React from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { fmtMonth, BRAND } from '../lib/constants.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs min-w-[160px]">
      <p className="font-bold text-[#251174] mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-3 py-0.5">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: p.color }} />
            {p.name}
          </span>
          <span className="font-semibold">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function NewVsReturningChart({ monthly, cumulativeReturning }) {
  const cumMap = {};
  (cumulativeReturning || []).forEach((r) => { cumMap[r.month] = r.total; });

  const chartData = (monthly || []).map((m) => ({
    month: fmtMonth(m.month),
    'New Customers': m.newCust,
    'Repeat Orders': m.repeatOrders,
    'Cumulative Returning': cumMap[m.month] ?? null,
  }));

  return (
    <div className="card">
      <h2 className="card-title">New vs Returning Customers — Monthly</h2>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={chartData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
          <Bar yAxisId="left" dataKey="New Customers" fill={BRAND.gold} radius={[3, 3, 0, 0]} maxBarSize={40} />
          <Bar yAxisId="left" dataKey="Repeat Orders" fill="#e53935" radius={[3, 3, 0, 0]} maxBarSize={40} />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="Cumulative Returning"
            stroke={BRAND.purple}
            strokeWidth={2}
            dot={{ r: 3, fill: BRAND.purple }}
            activeDot={{ r: 5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

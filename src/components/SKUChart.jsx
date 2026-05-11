import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { fmtMonth, SKU_LABELS, SKU_COLORS, SKU_ORDER } from '../lib/constants.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs min-w-[160px]">
      <p className="font-bold text-[#251174] mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-3 py-0.5">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: p.fill }} />
            {p.name}
          </span>
          <span className="font-semibold">{p.value?.toLocaleString()} units</span>
        </div>
      ))}
    </div>
  );
};

const SKU_OPTIONS = [
  { value: 'all', label: 'All Products' },
  ...SKU_ORDER.map((sku) => ({ value: sku, label: SKU_LABELS[sku] })),
];

export default function SKUChart({ skuMonthly, skuMonths }) {
  const [filter, setFilter] = useState('all');

  const months = skuMonths || [];
  const labels = months.map(fmtMonth);

  // Build chart data: one row per month
  const chartData = months.map((m, i) => {
    const row = { month: labels[i] };
    (skuMonthly || []).forEach((s) => {
      row[s.sku] = s.data[i] || 0;
    });
    return row;
  });

  const visibleSKUs = filter === 'all' ? SKU_ORDER : [filter];

  return (
    <div className="card">
      <div className="flex items-center justify-between border-b-2 border-[#fbae17] pb-2 mb-4">
        <h2 className="text-base font-bold text-[#251174]">Units Sold by Product — Monthly</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border-2 border-[#251174] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#251174] bg-white cursor-pointer outline-none focus:ring-2 focus:ring-[#fbae17]"
        >
          {SKU_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={chartData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          {filter === 'all' && (
            <Legend
              iconSize={10}
              wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
              formatter={(value) => SKU_LABELS[value] || value}
            />
          )}
          {visibleSKUs.map((sku) => (
            <Bar
              key={sku}
              dataKey={sku}
              name={SKU_LABELS[sku] || sku}
              fill={SKU_COLORS[sku] || '#ccc'}
              radius={[3, 3, 0, 0]}
              maxBarSize={filter === 'all' ? 28 : 44}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* SKU legend swatches */}
      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
        {SKU_ORDER.map((sku) => (
          <div key={sku} className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
            <span
              className="inline-block w-3 h-3 rounded-full flex-shrink-0"
              style={{ background: SKU_COLORS[sku] }}
            />
            {SKU_LABELS[sku]}
          </div>
        ))}
      </div>
    </div>
  );
}

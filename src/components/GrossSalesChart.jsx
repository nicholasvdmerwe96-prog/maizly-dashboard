import React from 'react';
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
import { fmtMonth, fmtUSD, BRAND } from '../lib/constants.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const m = payload[0]?.payload;
  if (!m) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs min-w-[200px]">
      <p className="font-bold text-[#251174] mb-2">{label}</p>
      <div className="flex justify-between gap-3 py-0.5">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#251174]" />
          Gross Sales
        </span>
        <span className="font-semibold">{fmtUSD(m.productSales)}</span>
      </div>
      <div className="flex justify-between gap-3 py-0.5">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#fbae17]" />
          Net Payout
        </span>
        <span className="font-semibold">{fmtUSD(m.net)}</span>
      </div>
      <div className="border-t border-gray-100 mt-2 pt-2 space-y-0.5">
        <p className="text-gray-500 font-semibold mb-1">Fee Breakdown</p>
        <div className="flex justify-between gap-3">
          <span className="text-gray-400">Selling Fees</span>
          <span className="text-red-500 font-semibold">{fmtUSD(Math.abs(m.sellingFees))}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-gray-400">FBA Fees</span>
          <span className="text-red-500 font-semibold">{fmtUSD(Math.abs(m.fbaFees))}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-gray-400">Promo Rebates</span>
          <span className="text-red-500 font-semibold">{fmtUSD(Math.abs(m.promoRebates))}</span>
        </div>
        {m.otherFees !== 0 && (
          <div className="flex justify-between gap-3">
            <span className="text-gray-400">Other Fees</span>
            <span className="text-red-500 font-semibold">{fmtUSD(Math.abs(m.otherFees))}</span>
          </div>
        )}
        <div className="flex justify-between gap-3 border-t border-gray-100 pt-1 mt-1">
          <span className="text-gray-600 font-semibold">Total Fees</span>
          <span className="text-red-600 font-bold">{fmtUSD(Math.abs(m.totalFees))}</span>
        </div>
      </div>
    </div>
  );
};

export default function GrossSalesChart({ monthlySales }) {
  const chartData = (monthlySales || []).map((m) => ({
    ...m,
    month: fmtMonth(m.month),
  }));

  return (
    <div className="card">
      <h2 className="card-title">Monthly Revenue — Gross Sales vs Net Payout</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11, fill: '#888' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="productSales" name="Gross Sales" fill={BRAND.purple} radius={[4, 4, 0, 0]} maxBarSize={44} />
          <Bar dataKey="net" name="Net Payout" fill={BRAND.gold} radius={[4, 4, 0, 0]} maxBarSize={44} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

import React from 'react';
import { fmtUSD, fmtNum } from '../lib/constants.js';

function KPICard({ label, value, sub }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-t-4 border-t-[#fbae17] flex flex-col gap-1">
      <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">{label}</span>
      <span className="text-3xl font-extrabold text-[#251174] leading-tight mt-1">{value}</span>
      {sub && <span className="text-xs text-gray-400 mt-0.5">{sub}</span>}
    </div>
  );
}

export default function KPICards({ data }) {
  const {
    totalGrossSales,
    totalOrders,
    totalCustomers,
    returningCount,
    returnRate,
    avgRepeatOrders,
  } = data;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      <KPICard label="Gross Revenue" value={fmtUSD(totalGrossSales)} />
      <KPICard label="Total Orders" value={fmtNum(totalOrders)} />
      <KPICard label="Total Customers" value={fmtNum(totalCustomers)} />
      <KPICard label="Returning Customers" value={fmtNum(returningCount)} />
      <KPICard label="Return Rate" value={`${returnRate}%`} />
      <KPICard label="Avg Orders (Returning)" value={`${avgRepeatOrders}×`} />
    </div>
  );
}

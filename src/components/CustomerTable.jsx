import React, { useState, useMemo } from 'react';
import { fmtUSD, fmtMonth, BRAND } from '../lib/constants.js';

function Sparkline({ purchaseMonths, allMonths }) {
  const total = allMonths.length;
  if (total < 1) return null;
  const set = new Set(purchaseMonths || []);
  const W = 120, H = 24, R_active = 4, R_idle = 2, pad = 6;

  return (
    <svg width={W} height={H} style={{ display: 'block' }}>
      <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="#e5e7eb" strokeWidth={1} />
      {allMonths.map((m, idx) => {
        const x = total > 1 ? Math.round(pad + (idx / (total - 1)) * (W - pad * 2)) : W / 2;
        const y = H / 2;
        return set.has(m) ? (
          <circle key={m} cx={x} cy={y} r={R_active} fill={BRAND.gold} stroke="#e8960a" strokeWidth={1}>
            <title>{fmtMonth(m)}</title>
          </circle>
        ) : (
          <circle key={m} cx={x} cy={y} r={R_idle} fill="#e5e7eb" />
        );
      })}
    </svg>
  );
}

const COLS_SPEND = ['Buyer Email', 'Type', 'Purchase Days', 'Total Spend', 'Avg Order Value', 'First Order', 'Last Order', 'Pattern'];
const COLS_RETURNING = ['Buyer Email', 'Type', 'Purchase Days', 'Total Spend', 'Avg Order Value', 'First Order', 'Last Order', 'Pattern'];

export default function CustomerTable({ customers, allMonths }) {
  const [tab, setTab] = useState('spend');

  const sorted = useMemo(() => {
    if (tab === 'spend') {
      return [...(customers || [])].sort((a, b) => b.spend - a.spend).slice(0, 50);
    }
    return [...(customers || [])]
      .filter((c) => c.type === 'Returning')
      .sort((a, b) => b.days - a.days)
      .slice(0, 50);
  }, [customers, tab]);

  return (
    <div className="card">
      <h2 className="card-title">Customer Details</h2>
      <div className="flex gap-2 mb-4">
        <button
          className={`tab-btn ${tab === 'spend' ? 'active' : ''}`}
          onClick={() => setTab('spend')}
        >
          Top by Spend
        </button>
        <button
          className={`tab-btn ${tab === 'returning' ? 'active' : ''}`}
          onClick={() => setTab('returning')}
        >
          Most Returning
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {COLS_SPEND.map((c) => <th key={c}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {sorted.map((c, i) => (
              <tr key={i}>
                <td>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}&su=${encodeURIComponent('Thank you for your Maizly order!')}&body=${encodeURIComponent('Hi,\n\nThank you for your order!\n\nWarm regards,\nThe Maizly Team')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#251174] font-medium hover:text-[#fbae17] transition-colors underline-offset-2 hover:underline text-xs"
                  >
                    {c.email}
                  </a>
                </td>
                <td>
                  <span className={c.type === 'Returning' ? 'badge-returning' : 'badge-new'}>
                    {c.type}
                  </span>
                </td>
                <td className="text-center font-semibold">{c.days}</td>
                <td className="font-semibold text-[#251174]">{fmtUSD(c.spend)}</td>
                <td className="text-gray-600">{fmtUSD(c.aov)}</td>
                <td className="text-gray-500 text-xs">{c.first}</td>
                <td className="text-gray-500 text-xs">{c.last}</td>
                <td>
                  <Sparkline purchaseMonths={c.purchaseMonths} allMonths={allMonths} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sorted.length === 0 && (
        <p className="text-center text-gray-400 text-sm py-8">No customers to display.</p>
      )}
    </div>
  );
}

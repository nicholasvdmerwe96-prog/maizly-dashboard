import React from 'react';
import { fmtMonth } from '../lib/constants.js';

function RetentionCell({ pct }) {
  if (pct === null || pct === undefined) return <td className="px-3 py-2.5 text-gray-300">—</td>;
  const color = pct >= 50 ? 'text-emerald-600' : pct >= 25 ? 'text-orange-500' : 'text-red-600';
  return (
    <td className={`px-3 py-2.5 font-bold ${color}`}>{pct}%</td>
  );
}

export default function OverlapTable({ overlap }) {
  return (
    <div className="card">
      <h2 className="card-title">Month-over-Month Customer Overlap</h2>
      <p className="text-xs text-gray-400 mb-4">
        Of customers who bought in each month, how many also bought the previous and following month?
      </p>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Unique Buyers</th>
              <th>Also Bought Prev Month</th>
              <th>% Overlap w/ Prev</th>
              <th>Came Back Next Month</th>
              <th>Retention to Next %</th>
            </tr>
          </thead>
          <tbody>
            {(overlap || []).map((o) => (
              <tr key={o.month}>
                <td className="font-medium">{fmtMonth(o.month)}</td>
                <td>{o.total?.toLocaleString()}</td>
                <td>{o.fromPrev > 0 ? o.fromPrev : <span className="text-gray-300">—</span>}</td>
                <td>{o.overlapPct !== null ? `${o.overlapPct}%` : <span className="text-gray-300">—</span>}</td>
                <td>{o.backNext > 0 ? o.backNext : <span className="text-gray-300">—</span>}</td>
                <RetentionCell pct={o.retainPct} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React from 'react';

export default function FrequencyTable({ frequency, totalCustomers }) {
  return (
    <div className="card">
      <h2 className="card-title">Order Frequency</h2>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Orders Placed</th>
              <th>No. of Customers</th>
              <th>% of All Customers</th>
            </tr>
          </thead>
          <tbody>
            {(frequency || []).map((f) => {
              const pct = totalCustomers > 0
                ? ((f.count / totalCustomers) * 100).toFixed(1)
                : '0.0';
              return (
                <tr key={f.label}>
                  <td className="font-medium">{f.label}</td>
                  <td>{f.count.toLocaleString()}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5 max-w-[80px]">
                        <div
                          className="bg-[#251174] h-1.5 rounded-full"
                          style={{ width: `${Math.min(parseFloat(pct), 100)}%` }}
                        />
                      </div>
                      <span>{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

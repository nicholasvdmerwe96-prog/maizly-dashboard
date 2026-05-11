import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import KPICards from './components/KPICards.jsx';
import NewVsReturningChart from './components/NewVsReturningChart.jsx';
import GrossSalesChart from './components/GrossSalesChart.jsx';
import SKUChart from './components/SKUChart.jsx';
import OverlapTable from './components/OverlapTable.jsx';
import FrequencyTable from './components/FrequencyTable.jsx';
import CustomerTable from './components/CustomerTable.jsx';
import USMap from './components/USMap.jsx';

const DATA_URL = import.meta.env.VITE_DATA_URL || '';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (!DATA_URL) throw new Error('VITE_DATA_URL is not configured. Set it in your .env file.');
      const res = await fetch(DATA_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const json = await res.json();
      setData(json);
      setLastUpdated(new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onRefresh={fetchData} loading={loading} lastUpdated={lastUpdated} />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        {loading && !data && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-[#251174] border-t-[#fbae17] animate-spin" />
            <p className="text-gray-500 text-sm font-medium">Loading dashboard data…</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6 text-center">
            <p className="text-red-700 font-semibold text-sm mb-1">Failed to load data</p>
            <p className="text-red-500 text-xs">{error}</p>
            <button
              onClick={fetchData}
              className="mt-4 px-5 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {data && (
          <>
            <KPICards data={data} />
            <NewVsReturningChart monthly={data.monthly} cumulativeReturning={data.cumulativeReturning} />
            <GrossSalesChart monthlySales={data.monthlySales} />
            <SKUChart skuMonthly={data.skuMonthly} skuMonths={data.skuMonths} />
            <OverlapTable overlap={data.overlap} />
            <FrequencyTable frequency={data.frequency} totalCustomers={data.totalCustomers} />
            <CustomerTable customers={data.customers} allMonths={data.monthly?.map(m => m.month) || []} />
            <USMap geoData={data.geoData} />
          </>
        )}
      </div>

      <footer className="text-center text-xs text-gray-400 py-6">
        Maizly Amazon Dashboard — Powered by CleverProfits
      </footer>
    </div>
  );
}

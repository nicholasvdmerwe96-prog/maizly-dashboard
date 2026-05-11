import React from 'react';

export default function Header({ onRefresh, loading, lastUpdated }) {
  return (
    <header className="bg-[#251174] shadow-lg sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="https://www.maizly.com/cdn/shop/files/maizly_logo.png?v=1734120432&width=300"
            alt="Maizly"
            className="h-9 object-contain"
          />
          <div>
            <h1 className="text-[#fbae17] font-bold text-lg leading-tight tracking-wide">
              Amazon Sales Dashboard
            </h1>
            {lastUpdated && (
              <p className="text-purple-200 text-xs mt-0.5">
                Updated {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-[#fbae17] text-[#251174] text-sm font-bold rounded-xl hover:bg-amber-300 disabled:opacity-60 transition-all shadow-sm"
        >
          <svg
            className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
    </header>
  );
}

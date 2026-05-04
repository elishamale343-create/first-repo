import React from 'react';

export default function ExploreHero({ searchQuery, setSearchQuery }) {
  return (
    <div className="py-10 px-4">
      <div className="flex flex-col gap-6 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-[3rem] font-bold text-coinbase-dark tracking-tight leading-tight">
          Explore the cryptoeconomy
        </h1>
        <div className="relative max-w-xl w-full group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg 
              className="h-5 w-5 text-gray-400 group-focus-within:text-coinbase-blue transition-colors" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-4 py-3 bg-white border border-coinbase-border rounded-full text-base focus:outline-none focus:ring-2 focus:ring-coinbase-blue focus:border-transparent shadow-[0_2px_4px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
            placeholder="Search crypto"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}


import React from 'react';

export default function ExploreTabs({ activeTab, setActiveTab }) {
  const tabs = ['All assets', 'Tradable', 'Gainers', 'Losers'];

  return (
    <div className="flex items-center gap-1 border-b border-coinbase-border mb-6">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-3 text-[15px] font-medium transition-colors relative ${
            activeTab === tab
              ? 'text-coinbase-blue'
              : 'text-coinbase-gray hover:text-coinbase-dark'
          }`}
        >
          {tab}
          {activeTab === tab && (
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-coinbase-blue rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
}

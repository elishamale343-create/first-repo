import React from 'react';

export default function CryptoTable({ data }) {
  const createMockChartLines = (isPositive, chartColor) => {
    const color = chartColor || (isPositive ? '#098551' : '#CF2030');
    return (
      <svg width="60" height="24" viewBox="0 0 100 36" className="overflow-visible">
        <path
          d={isPositive ? "M0,30 Q10,10 20,25 T40,15 T60,20 T80,5 T100,10" : "M0,10 Q10,30 20,15 T40,25 T60,20 T80,35 T100,30"}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="w-full text-left border-collapse min-w-[900px]">
        {/* Table Header */}
        <div className="grid grid-cols-[48px_minmax(180px,2fr)_minmax(120px,1fr)_minmax(100px,1fr)_minmax(100px,1fr)_minmax(120px,1fr)_minmax(120px,1fr)_auto] gap-4 text-[13px] font-medium text-coinbase-gray px-4 py-3 items-center bg-white sticky top-0 z-10">
          <div></div> {/* Star column */}
          
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-black transition-colors group">
            Asset 
            <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          </div>

          <div className="flex items-center justify-end gap-1.5 cursor-pointer hover:text-black transition-colors group">
            Market price 
            <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          </div>

          <div className="flex items-center justify-center">
            Chart
          </div>

          <div className="flex items-center justify-end gap-1.5 cursor-pointer hover:text-black transition-colors group">
            Change 
            <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          </div>

          <div className="flex items-center justify-end gap-1.5 cursor-pointer text-coinbase-blue font-bold group">
            Mkt cap 
            <svg className="w-3.5 h-3.5 text-coinbase-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          </div>

          <div className="flex items-center justify-end gap-1.5 cursor-pointer hover:text-black transition-colors group">
            Volume 
            <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
            </svg>
          </div>

          <div className="text-right pr-4">Actions</div>
        </div>
        
        {/* Table Body */}
        <div className="">
          {data.map((asset) => (
            <div 
              key={asset.id} 
              className="grid grid-cols-[48px_minmax(180px,2fr)_minmax(120px,1fr)_minmax(100px,1fr)_minmax(100px,1fr)_minmax(120px,1fr)_minmax(120px,1fr)_auto] gap-4 items-center px-4 py-4 hover:bg-[#F3F5F7] transition-all cursor-pointer group"
            >
              {/* Star */}
              <div className="flex items-center justify-center text-gray-300 hover:text-yellow-400 transition-colors">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              
              {/* Asset */}
              <div className="flex items-center gap-3">
                <img src={asset.iconUrl || `https://ui-avatars.com/api/?name=${asset.symbol}&background=random&rounded=true`} alt={asset.name} className="w-8 h-8 rounded-full border border-gray-100 shadow-sm" />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-coinbase-dark text-[15px] truncate">{asset.name}</span>
                  <div className="flex items-center gap-1.5 text-[13px] text-coinbase-gray font-medium">
                     <span>{asset.symbol}</span>
                     {asset.earn && <span className="text-[#098551] flex items-center gap-1"> <div className="w-1 h-1 rounded-full bg-[#098551] opacity-40"/> {asset.earn}</span>}
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="text-right font-medium text-coinbase-dark text-[15px]">
                GHS {asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>

              {/* Chart */}
              <div className="flex justify-center w-full">
                {asset.chartUrl ? (
                  <img 
                    src={asset.chartUrl} 
                    alt={`${asset.name} Chart`} 
                    className="h-10 w-full max-w-[120px] object-contain opacity-90 group-hover:opacity-100" 
                  />
                ) : (
                  createMockChartLines(asset.change > 0, asset.chartColor)
                )}
              </div>

              {/* Change */}
              <div className={`text-right font-bold text-[15px] flex items-center justify-end gap-1 ${asset.change > 0 ? 'text-[#098551]' : 'text-[#CF2030]'}`}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className={asset.change > 0 ? 'rotate-[-45deg]' : 'rotate-[45deg]'}>
                  <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>
                </svg>
                {Math.abs(asset.change).toFixed(2)}%
              </div>

              {/* Mkt Cap */}
              <div className="text-right font-medium text-coinbase-dark text-[15px]">
                GHS {asset.marketCap.toFixed(1)}T
              </div>

              {/* Volume */}
              <div className="text-right font-medium text-coinbase-gray text-[15px]">
                GHS {asset.volume.toFixed(1)}B
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end">
                <button className="bg-[#0052FF] text-white px-5 py-2 rounded-full text-[14px] font-bold hover:bg-[#0045D8] transition-colors shadow-sm">
                  Trade
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

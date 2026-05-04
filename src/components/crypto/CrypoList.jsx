import { useState } from "react";
import { cryptoData } from "../../data/cryptoData";

export default function CryptoList() {
  const [activeTab, setActiveTab] = useState("tradable");

  const getDisplayData = () => {
    if (activeTab === "tradable") return cryptoData.tradable;
    if (activeTab === "top-gainers") return cryptoData.topGainers;
    if (activeTab === "new-on-coinbase") return cryptoData.newOnCoinbase;
    return cryptoData.tradable;
  };

  const list = getDisplayData();

  return (
    <div className="bg-[#0A0B0D] rounded-[32px] px-6 py-8 md:px-10 md:py-10 w-full shadow-2xl">
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        {[
          { id: "tradable", label: "Tradable" },
          { id: "top-gainers", label: "Top gainers" },
          { id: "new-on-coinbase", label: "New on Coinbase" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap rounded-full ${
              activeTab === tab.id
                ? "bg-[#1E1F25] text-white"
                : "text-gray-400 hover:text-white px-2"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Crypto List */}
      <div className="flex flex-col gap-6">
        {list.map((crypto, index) => (
          <div
            key={index}
            className="flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-full">
                {typeof crypto.logo === 'string' && crypto.logo.length > 2 ? (
                  <img src={crypto.logo} alt={crypto.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="text-2xl text-white">{crypto.logo}</span>
                )}
              </div>
              <div className="text-[20px] md:text-[22px] text-white font-normal whitespace-nowrap relative top-0.5">
                {crypto.name}
              </div>
            </div>

            <div className="text-right flex flex-col items-end">
              <div className="text-[19px] md:text-[21px] text-white font-normal tracking-wide">
                GHS {crypto.price}
              </div>
              <div className={`text-sm md:text-[15px] font-medium mt-0.5 flex items-center gap-1 ${crypto.changeColor}`}>
                {crypto.change > 0 && crypto.changeColor.includes('green') && <span>↗</span>}
                {crypto.change < 0 && crypto.changeColor.includes('red') && <span>↘</span>}
                {crypto.change === "0.00" || crypto.change === "+0.00" ? "-" : `${Math.abs(parseFloat(crypto.change))}%`}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
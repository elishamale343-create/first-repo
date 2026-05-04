import React from 'react';
import coin1 from "../../assets/c.png";
import phone from "../../assets/zero_fees_us.avif";
import Button from '../common/Button';

export default function CoinbaseOne() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          {/* Left: Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left justify-center lg:justify-end">
            <p className="border border-gray-200 inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold text-gray-700 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <img 
                src={coin1} 
                alt="Coinbase One" 
                className="w-4 h-4 object-contain" 
              />
              COINBASE ONE
            </p>

            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 leading-tight tracking-tight max-w-[400px]">
              Zero trading fees, more rewards.
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 max-w-[400px]">
              Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.
            </p>
            
            <Button variant="secondary" className="px-8 py-4 text-base font-bold rounded-full">
              Claim free trial
            </Button>
          </div>

          {/* Right: Mobile Mockup */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="w-full max-w-[400px] rounded-[36px] bg-gray-50 flex items-center justify-center p-8 border border-gray-100 shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
              <img src={phone} alt="Coinbase One" className="w-full h-auto max-w-[280px] drop-shadow-2xl object-cover rounded-[36px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

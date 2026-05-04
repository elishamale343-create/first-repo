import React from 'react';
import hero2 from "../../assets/Advanced.avif";
import Button from '../common/Button';

export default function AdvancedTrading() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* LEFT: Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-2 lg:order-1">
            <img
              src={hero2}
              alt="Trading platform"
              className="w-full max-w-[480px] rounded-3xl object-contain shadow-lg border border-gray-100"
            />
          </div>

          {/* RIGHT: Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left order-1 lg:order-2 flex flex-col items-center lg:items-start">
            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight tracking-tight mb-6 max-w-[400px]">
              Powerful tools, designed for the advanced trader.
            </h2>

            <p className="text-lg text-gray-600 mb-8 max-w-[400px]">
              Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.
            </p>

            <Button variant="secondary" className="px-8 py-4 text-base font-bold rounded-full">
              Start trading
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

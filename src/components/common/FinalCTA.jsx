import React, { useState } from 'react';
import bit from "../../assets/image 2.avif";
import Input from './Input';
import Button from './Button';

export default function FinalCTA() {
  const [email, setEmail] = useState('satoshi@nakamoto.com');

  return (
    <div className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 text-center lg:text-left">
          {/* Left: Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight tracking-tight mb-6 max-w-sm">
              Take control of your money.
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 max-w-sm">
              Start your portfolio today and discover crypto
            </p>
            
            {/* Input + Button */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md mx-auto lg:mx-0">
              <Input
                type="email"
                placeholder="satoshi@nakamoto.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full flex-1 px-5 py-4 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <Button variant="primary" className="px-8 py-4 w-full sm:w-auto text-base font-bold rounded-full whitespace-nowrap">
                Sign up
              </Button>
            </div>
          </div>

          {/* Right: Mobile Mockup */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs lg:max-w-[400px]">
              <img src={bit} alt="Final CTA app interface" className="w-full h-auto object-contain drop-shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

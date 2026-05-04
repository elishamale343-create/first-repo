import React from 'react';
import Hero from '../components/common/Hero';
import CryptoList from '../components/crypto/CryptoList';
import AdvancedTrading from '../components/crypto/AdvancedTrading';
import CoinbaseOne from '../components/crypto/CoinbaseOne';
import BaseApp from '../components/crypto/BaseApp';
import LearnBasics from '../components/crypto/LearnBasics';
import FinalCTA from '../components/common/FinalCTA';
import Button from '../components/common/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-center justify-center">
      {/* Hero Section */}
      <Hero />

      <div className="w-full bg-white border-none">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            {/* Left Column */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 leading-tight tracking-tight max-w-md mx-auto lg:mx-0">
                Explore crypto like Bitcoin, Ethereum, and Dogecoin.
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-sm mx-auto lg:mx-0">
                Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
              </p>
              
              <div className="flex justify-center lg:justify-start">
                <Button variant="secondary" className="px-8 py-4 font-bold rounded-full">
                  See more assets
                </Button>
              </div>
            </div>

            {/* Right Column - Crypto Prices */}
            <div className="w-full lg:w-1/2">
              <CryptoList />
            </div>
          </div>
        </div>
      </div>

      {/* 3rd section - Advanced Trading */}
      <AdvancedTrading />

      {/* 4th section - Coinbase One */}
      <CoinbaseOne />

      {/* 5th section - Base App */}
      <BaseApp />

      {/* 6th section - Learn Basics */}
      <LearnBasics />

      {/* 7th section - Final CTA */}
      <FinalCTA />
    </div>
  );
}


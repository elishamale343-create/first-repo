import React from 'react';
import LearnHeader from '../components/learn/LearnHeader';
import FeaturedArticle from '../components/learn/FeaturedArticle';
import PopularArticles from '../components/learn/PopularArticles';
import LearnCategories from '../components/learn/LearnCategories';
import CryptoBasics from '../components/learn/CryptoBasics';
import WhatIsGrid from '../components/learn/WhatIsGrid';
import TipsAndTutorials from '../components/learn/TipsAndTutorials';
import AdvancedTrading from '../components/learn/AdvancedTrading';
import FuturesSection from '../components/learn/FuturesSection';
import AllThingsWallet from '../components/learn/AllThingsWallet';

export default function Learn() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <LearnHeader />

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Featured Section */}
          <div className="lg:w-2/3">
            <FeaturedArticle />
          </div>

          {/* Popular Section */}
          <div className="lg:w-1/3">
            <PopularArticles />
          </div>
        </div>

        {/* Categories Section */}
        <LearnCategories />

        {/* Full-width border line */}
        <div className="w-full border-t border-gray-200 my-16"></div>

        {/* Crypto Basics Section */}
        <CryptoBasics />

        {/* What is... Section */}
        <WhatIsGrid />

        {/* Tips and Tutorials Section */}
        <TipsAndTutorials />

        {/* Advanced Trading Section */}
        <AdvancedTrading />

        {/* Futures Section */}
        <FuturesSection />

        {/* All Things Wallet Section */}
        <AllThingsWallet />
      </div>
    </div>
  );
}

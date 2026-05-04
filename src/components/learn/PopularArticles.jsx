import React from 'react';
import { Link } from 'react-router-dom';

export default function PopularArticles() {
  const popularArticles = [
    {
      to: '/learn/crypto',
      category: "BEGINNER'S GUIDE",
      title: 'What is cryptocurrency?'
    },
    {
      to: '/learn/rewards',
      category: 'GETTING STARTED',
      title: 'How to earn crypto rewards'
    },
    {
      to: '/learn/wallet',
      category: 'GETTING STARTED',
      title: 'How to add crypto to your Coinbase Wallet'
    },
    {
      to: '/learn/wallet-guide',
      category: 'YOUR CRYPTO',
      title: 'How to add crypto to your Coinbase Wallet'
    },
    {
      to: '/learn/dapps',
      category: 'GETTING STARTED',
      title: 'Beginner\'s guide to dapps'
    },
    {
      to: '/learn/bitcoin-etf',
      category: 'MARKET UPDATE',
      title: 'Everything you need to know about the first-ever U.S. Bitcoin ETF'
    }
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">Popular</h2>

      <div className="space-y-4">
        {popularArticles.map((article, index) => (
          <Link key={index} to={article.to} className="group block">
            <span className="text-xs font-semibold">
              {article.category}
            </span>
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">
              {article.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

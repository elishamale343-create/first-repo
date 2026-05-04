import React from 'react';
import { Link } from 'react-router-dom';

export default function WhatIsGrid() {
  const cryptoTerms = [
    { to: '/learn/bitcoin', term: 'Bitcoin' },
    { to: '/learn/ethereum', term: 'Ethereum' },
    { to: '/learn/blockchain', term: 'Blockchain' },
    { to: '/learn/cardano', term: 'Cardano' },
    { to: '/learn/wallet', term: 'Crypto Wallet' },
    { to: '/learn/defi', term: 'DeFi' },
    { to: '/learn/ethereum-network', term: 'Ethereum' },
    { to: '/learn/fork', term: 'Fork' },
    { to: '/learn/inflation', term: 'Inflation' },
    { to: '/learn/mining', term: 'Mining' },
    { to: '/learn/nft', term: 'NFT' },
    { to: '/learn/staking', term: 'Staking' },
    { to: '/learn/token', term: 'Token' },
    { to: '/learn/web3', term: 'Web3' },
    { to: '/learn/dex', term: 'DEX' },
    { to: '/learn/cex', term: 'CEX' }
  ];

  return (
    <div className="bg-gray-200 text-center h-100" >
      <h2 className="text-4xl md:text-6xl font-bold text-gray-900 p-6 mb-6">What is...</h2>

      {/* Grid of links */}
      <div className="flex justify-center px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {cryptoTerms.map((item, index) => (
            <Link 
              key={index} 
              to={item.to} 
              className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
            >
              <span className="text-gray-900 hover:text-blue-800 font-medium whitespace-nowrap">
                {item.term}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

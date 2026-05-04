import React from 'react';
import { Link } from 'react-router-dom';
import coinbase from "../../assets/How_to_Coinbase_Wallet_Op1-B.png";
import wall from "../../assets/Video_02.png";
import wallet from "../../assets/how_to_fund_coinbase_wallet (1).png";
import send from "../../assets/Learn_Illustration_How_to_Send_Crypto.png";
import Button from '../common/Button';

export default function AllThingsWallet() {
  const walletContent = [
    {
      to: '/learn/coinbase-vs-wallet',
      image: coinbase,
      title: 'What\'s the difference between Coinbase and Coinbase Wallet?',
      description: 'And how can a wallet help me access NFTs or DeFi? Your self-custody wallet questions, answered'
    },
    {
      to: '/learn/crypto-wallet-setup',
      image: wall,
      title: 'How to set up a crypto wallet',
      description: 'And how can a wallet help me access NFTs or DeFi? Your self-custody wallet questions, answered'
    },
    {
      to: '/learn/add-crypto-wallet',
      image: wallet,
      title: 'How to add crypto to your Coinbase Wallet',
      description: 'And how can a wallet help me access NFTs or DeFi? Your self-custody wallet questions, answered'
    },
    {
      to: '/learn/send-receive-crypto',
      image: send,
      title: 'How to send or receive crypto using Coinbase Wallet.',
      description: 'And how can a wallet help me access NFTs or DeFi? Your self-custody wallet questions, answered.'
    }
  ];

  return (
    <div>
      <div className="w-full border-t border-gray-200 my-16"></div>
      
      <div className="text-center justify-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">All Things Wallet</h2>
        <p className="text-lg md:text-2xl text-gray-600 mb-8 py-6">Earn yield, dive into crypto apps, control your holdings, and much more</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
          {walletContent.map((item, index) => (
            <Link key={index} to={item.to} className="group block h-full">
              <div className="cursor-pointer h-full flex flex-col">
                <div className="w-full h-64 bg-gray-200 relative overflow-hidden shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-4 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-lg mt-auto">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-15">
          <Button variant="primary" className="bg-blue-600 text-3xl text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
            See more wallet articles
          </Button>
        </div>
      </div>
    </div>
  );
}

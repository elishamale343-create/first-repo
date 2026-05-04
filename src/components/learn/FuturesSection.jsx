import React from 'react';
import { Link } from 'react-router-dom';
import origin from "../../assets/Article_1_-_Visual_-_1.png";
import futurefund from "../../assets/Article_2_-_Visual_-_1.png";
import hold from "../../assets/Article_3_-_Visual_-_1.png";
import trade from "../../assets/Article_4_-_Visual_-_1.png";
import Button from '../common/Button';

export default function FuturesSection() {
  const futuresContent = [
    {
      to: '/learn/futures-origins',
      image: origin,
      title: 'Futures: Introductions and origins'
    },
    {
      to: '/learn/crypto-wallet-setup',
      image: futurefund,
      title: 'How to set up a crypto wallet'
    },
    {
      to: '/learn/futures-positions',
      image: hold,
      title: 'Opening, holding, and closing a position in the futures market'
    },
    {
      to: '/learn/futures-strategies',
      image: trade,
      title: 'Trading strategies: Speculating, hedging, and spreading in the futures market'
    }
  ];

  return (
    <div>
      <div className="w-full border-t border-gray-200 my-16"></div>
      
      <div className="text-center justify-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 uppercase">Key Term</h2>
        <p className="text-lg md:text-2xl text-gray-600 mb-12">What is technical analysis?</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
          {futuresContent.map((item, index) => (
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition p-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-15">
          <Button variant="primary" className="bg-blue-600 text-3xl text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
            See more about future
          </Button>
        </div>
      </div>
    </div>
  );
}

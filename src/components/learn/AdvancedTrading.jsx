import React from 'react';
import { Link } from 'react-router-dom';
import technical from "../../assets/Learn_Illustration_How_to_Send_Crypto (1).png";
import cfuture from "../../assets/charting-indicators.png";
import charts from "../../assets/advance-trading (1).png";
import order from "../../assets/order-book__1_.png";
import Button from '../common/Button';

export default function AdvancedTrading() {
  const tradingContent = [
    {
      to: '/learn/technical-analysis',
      image: technical,
      category: 'Key term',
      title: 'What is technical analysis?',
      description: ''
    },
    {
      to: '/learn/futures-data',
      image: cfuture,
      category: 'Advanced guide',
      title: 'How can I use crypto futures market data for spot trading?',
      description: ''
    },
    {
      to: '/learn/advanced-charts',
      image: charts,
      category: 'Advanced guide',
      title: 'How to read advanced trading charts',
      description: ''
    },
    {
      to: '/learn/order-book',
      image: order,
      category: 'Key Term',
      title: 'What is an order book?',
      description: ''
    }
  ];

  return (
    <div>
      <div className="w-full border-t border-gray-200 my-16"></div>
      
      <div className="text-center justify-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Advanced trading</h2>
        <p className="text-lg md:text-2xl text-gray-600 mb-12">Ready to advance? Learn the tools and terminology you need to take control of your trades.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
          {tradingContent.map((item, index) => (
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
                  <span className="text-sm font-bold uppercase rounded text-gray-500 mb-2">{item.category}</span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                    {item.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-15">
          <Button variant="primary" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-3xl hover:bg-blue-700">
            See more advanced training
          </Button>
        </div>
      </div>
    </div>
  );
}

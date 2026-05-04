import React from 'react';
import head from "../../assets/3.png";
import file from "../../assets/4.png";
import atrain from "../../assets/AdvancedTrading_ChartsIndicatorsCandlesEtc.png";
import future from "../../assets/futures_anchor.png";

export default function LearnCategories() {
  const categories = [
    {
      icon: head,
      title: 'Crypto basics',
      description: 'See more'
    },
    {
      icon: file,
      title: 'Tips and tutorials',
      description: 'See more'
    },
    {
      icon: atrain,
      title: 'Advanced trading',
      description: 'See more'
    },
    {
      icon: future,
      title: 'Futures',
      description: 'See more'
    }
  ];

  return (
    <div className="mt-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category, index) => (
          <div key={index} className="flex items-center space-x-2 p-4 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img 
                src={category.icon} 
                alt={category.title} 
                className="w-7 h-7 text-blue-600" 
              />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{category.title}</h3>
              <p className="text-sm text-gray-900 flex items-center">
                {category.description} <span className="ml-1">→</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

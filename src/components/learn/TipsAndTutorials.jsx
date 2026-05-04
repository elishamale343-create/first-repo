import React from 'react';
import { Link } from 'react-router-dom';
import crypto from "../../assets/Donating-Crypto.png";
import vid2 from "../../assets/Video_02.png";
import invest from "../../assets/Dollar-Cost_avg.webp";
import coin from "../../assets/Crypto___Retirement_Op2-D.png";
import Button from '../common/Button';

export default function TipsAndTutorials() {
  const tutorials = [
    {
      to: '/learn/donate-crypto',
      image: crypto,
      category: 'GETTING STARTED',
      title: 'How to donate crypto',
      description: 'Learn how to make charitable donations using cryptocurrency and support causes you care about.'
    },
    {
      to: '/learn/crypto-wallet',
      image: vid2,
      category: 'VIDEO TUTORIAL',
      title: 'How to set up a crypto wallet',
      description: 'Step-by-step guide to creating and securing your first cryptocurrency wallet for safe storage.'
    },
    {
      to: '/learn/invest-timing',
      image: invest,
      category: 'VIDEO TUTORIAL',
      title: 'When is the best time to invest in crypto?',
      description: 'Understand market timing and strategies for making informed investment decisions in cryptocurrency.'
    },
    {
      to: '/learn/retirement-crypto',
      image: coin,
      category: 'YOUR CRYPTO',
      title: 'How to invest in crypto via your retirement account',
      description: 'Explore options for including cryptocurrency in your retirement portfolio and long-term investment strategy.'
    }
  ];

  return (
    <div className="text-center justify-center">
      <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2">Tips and tutorials</h2>
      <p className="text-lg text-gray-600 mb-8">Get practical, step-by-step answers to all things crypto.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
        {tutorials.map((tutorial, index) => (
          <Link key={index} to={tutorial.to} className="group block h-full">
            <div className="cursor-pointer h-full flex flex-col">
              <div className="w-full h-64 bg-gray-200 relative overflow-hidden shrink-0">
                <img 
                  src={tutorial.image} 
                  alt={tutorial.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="pt-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold rounded uppercase text-gray-500 mb-2">{tutorial.category}</span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {tutorial.title}
                </h3>
                <p className="text-gray-600 text-sm mt-auto">{tutorial.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="p-15">
        <Button variant="primary" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
          See more tips and tutorials
        </Button>
      </div>
    </div>
  );
}

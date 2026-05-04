import React from 'react';
import ArticleCard from './ArticleCard';
import Button from '../common/Button';
import bitcoin from "../../assets/Learn_Illustration_Ultimate_Guide_Bitcoin.png";
import circles from "../../assets/Alt-Coin.png";
import ethereum from "../../assets/what-is-ethereum.png";
import defi from "../../assets/Learn_Illustration_What_is_DeFi.png";
import stablecoin from "../../assets/Learn_Illustration_What_is_a_stablecoin.png";
import fud from "../../assets/Group_31612615.webp";

export default function CryptoBasics() {
  const articles = [
    {
      image: bitcoin,
      category: "BEGINNER'S GUIDE",
      title: 'What is Bitcoin?',
      description: 'Bitcoin is the world\'s first widely adopted cryptocurrency-it allows for secure and seamless peer-to-peer transactions on the internet.',
      className: 'flex-1 min-w-[300px]'
    },
    {
      image: circles,
      category: "BEGINNER'S GUIDE",
      title: 'Guide to DeFi tokens and altcoins',
      description: 'From Aave to Zcash, decide what to trade with our beginners guide .',
      className: ''
    },
    {
      image: ethereum,
      category: "BEGINNER'S GUIDE",
      title: 'What is Ethereum',
      description: '',
      className: ''
    },
    {
      image: defi,
      category: 'KEY TERM',
      title: 'What is DeFi?',
      description: '',
      className: ''
    },
    {
      image: stablecoin,
      category: "BEGINNER'S GUIDE",
      title: 'What is stablecoin?',
      description: '',
      className: ''
    },
    {
      image: fud,
      category: 'GLOSSARY',
      title: 'Don\'t let FUD give you FOMO or you\'ll end up REKT – crypto slang explained',
      description: '',
      className: ''
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Crypto basics</h2>
      <p className="text-lg text-gray-600 mb-8">New to crypto? Not for long—start with these guides and explainers</p>
      
      {/* Row 1 - Large cards */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <ArticleCard {...articles[0]} />
        <ArticleCard {...articles[1]} />
      </div>

      {/* Row 2 - Grid of smaller cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {articles.slice(2).map((article, index) => (
          <ArticleCard key={index} {...article} />
        ))}
      </div>

      {/* See more button */}
      <div className="text-center">
        <Button variant="primary" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
          See more crypto basics
        </Button>
      </div>
    </div>
  );
}

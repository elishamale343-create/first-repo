import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import Button from '../common/Button';
import card1 from "../../assets/0_4mVyVaU6yLa--GR_.png";
import card2 from "../../assets/Learn_Illustration_Ultimate_Guide_Bitcoin.png";
import card3 from "../../assets/Replace_Bank.avif";

export default function LearnBasics() {
  return (
    <div className="bg-gray-50 py-16 lg:py-24 border-t border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-24 text-center lg:text-left">
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight tracking-tight mb-6">
              New to crypto? <br className="hidden lg:block"/> Learn some crypto basics
            </h2>
          </div>
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start px-0">
            <p className="text-lg text-gray-600 mb-8 max-w-[400px] mx-auto lg:mx-0 font-normal">
              Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
            </p>
            <Link to="/learn">
              <Button variant="secondary" className="px-8 py-4 text-base font-bold rounded-full">
                Read More
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          <Card
            image={card1}
            title="USDC: The digital dollar for the global crypto economy"
            description="Coinbase believes USDC will be part of the solution..."
            to="/learn/usdc"
          />

          <Card
            image={card2}
            title="Can crypto really replace your bank account?"
            description="If you're a big enough fan of crypto..."
            to="/learn/bankless"
          />

          <Card
            image={card3}
            title="When is the best time to invest in crypto?"
            description="Crypto assets like Bitcoin can experience..."
            to="/learn/investing"
          />
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import hero1 from "../../assets/Hero__4_.avif";

export default function Hero() {
  const [email, setEmail] = useState('satoshi@nakamoto.com');

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="flex flex-col items-center max-w-lg w-full">
              <img 
                src={hero1} 
                alt="Coinbase Mobile App" 
                className="w-full h-auto drop-shadow-2xl rounded-3xl"
              />
              <p className="text-gray-400 text-[10px] mt-4 text-center">
                Stocks and prediction markets not available in your jurisdiction.
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-semibold text-gray-900 mb-6 leading-tight tracking-tight">
              The future of <br className="hidden lg:block"/> finance is here.
            </h1>
            <p className="text-lg lg:text-xl text-gray-700 mb-8 max-w-md mx-auto lg:mx-0">
              Trade crypto and more on a platform you can trust.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 max-w-md mx-auto lg:mx-0 w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-64 px-5 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="satoshi@nakamoto.com"
              />
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold transition whitespace-nowrap">
                Sign up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

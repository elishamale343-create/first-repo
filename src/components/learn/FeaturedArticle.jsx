import React from 'react';
import { Link } from 'react-router-dom';
import video1 from "../../assets/Dollar-Cost_avg.webp";

export default function FeaturedArticle() {
  return (
    <div className="lg:col-span-2">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Featured</h2>

      <Link to="/learn/investing" className="group block rounded-lg overflow-hidden">
        
        <div className="relative w-full h-96 bg-gray-300">
          <img
            src={video1}
            alt="Video Thumbnail"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold text-gray-500">
              VIDEO TUTORIAL
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
            When is the best time to invest in crypto?
          </h3>

          <p className="text-gray-600">
            Crypto assets like Bitcoin can experience really big swings in value. 
            As with any kind of investment, volatility may cause uncertainty for 
            potential investors. Here's what you need to know.
          </p>
        </div>

      </Link>
    </div>
  );
}

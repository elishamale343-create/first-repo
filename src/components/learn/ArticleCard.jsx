import React from 'react';

export default function ArticleCard({ 
  image, 
  category, 
  title, 
  description, 
  className = '' 
}) {
  return (
    <div className={`cursor-pointer ${className}`}>
      <div className="w-full h-48 bg-gray-200">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold hover:text-blue-900">
            {category}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-900 mb-2">
          {title}
        </h3>
        {description && (
          <p className="text-gray-600">{description}</p>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';

export default function Card({ 
  image, 
  title, 
  description, 
  to, 
  className = '',
  ...props 
}) {
  const CardContent = (
    <div className={`p-6 text-left block hover:shadow-lg transition rounded-xl ${className}`} {...props}>
      {image && (
        <img 
          src={image} 
          alt={title} 
          className="w-full h-40 object-cover rounded-md mb-4" 
        />
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 text-sm">
        {description}
      </p>
    </div>
  );

  if (to) {
    return <Link to={to}>{CardContent}</Link>;
  }

  return CardContent;
}

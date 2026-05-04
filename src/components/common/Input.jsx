import React from 'react';

export default function Input({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  className = '', 
  ...props 
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`px-4 py-3 bg-white/20 border border-black/30 rounded-lg text-grey placeholder-black/70 focus:outline-none focus:ring-2 focus:ring-white/50 ${className}`}
      {...props}
    />
  );
}

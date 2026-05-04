import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-4 py-2 font-medium rounded-full transition-all duration-200 flex items-center justify-center';
  
  const variants = {
    primary: 'bg-coinbase-blue text-white hover:bg-coinbase-blueHover',
    secondary: 'bg-black text-white hover:bg-gray-800',
    outline: 'border border-gray-300 text-black hover:bg-gray-50',
    ghost: 'text-gray-600 hover:text-black hover:bg-gray-100',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

import React from 'react';

const Button = ({ children, className = '', ...props }) => {
  return (
    <button
      {...props}
      className={`
        px-5 py-3 rounded-2xl font-semibold
        bg-gradient-to-r from-teal-600 to-emerald-600
        dark:from-teal-500 dark:to-emerald-500
        text-white shadow-lg
        hover:shadow-xl hover:scale-[1.02]
        active:scale-[0.97]
        transition-all duration-200
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;

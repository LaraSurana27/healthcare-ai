import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      {...props}
      className={`
        bg-white/80 dark:bg-slate-900/80
        backdrop-blur-xl
        border border-white/40 dark:border-slate-700
        rounded-3xl
        shadow-[0_20px_40px_rgba(0,0,0,0.12)]
        p-8
        animate-fade-slide
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children?: React.ReactNode;
}

export default function Button({ variant = 'primary', children, ...props }: ButtonProps) {
  return (
    <button 
      className={`px-4 py-2 rounded-lg font-bold transition-all ${
        variant === 'primary' ? 'bg-primary text-white' : 'bg-surface-container text-on-surface'
      }`}
      {...props}
    >
      {children}
    </button>
  );
}

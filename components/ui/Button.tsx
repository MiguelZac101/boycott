import React from 'react';

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-sans uppercase tracking-wider transition-all duration-300 cursor-pointer';

  const variants = {
    primary: 'bg-cheddar text-obsidian font-extrabold hover:brightness-110 hover:scale-105',
    outline: 'border border-bone/60 text-bone font-bold hover:bg-bone hover:text-obsidian',
  };

  const sizes = {
    sm: 'text-xs px-5 py-2.5',
    md: 'text-xs px-7 py-3.5',
  };

  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </a>
  );
}

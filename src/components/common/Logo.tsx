import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
}) => {
  const sizeStyles = {
    sm: 'w-11 h-11 rounded-full',
    md: 'w-12 h-12 rounded-full',
    lg: 'w-14 h-14 rounded-full',
  };

  return (
    <div className={`flex items-center gap-2.5 group ${className}`}>
      {/* B-I-Z Emblem */}
      <div
        className={`${sizeStyles[size]} bg-[#292d30] border-2 border-neutral-900 dark:border-white/25 overflow-hidden flex items-center justify-center shadow-md dark:shadow-black/60 ring-2 ring-neutral-900/10 dark:ring-white/10 group-hover:border-indigo-500 dark:group-hover:border-indigo-400 group-hover:scale-105 transition-all duration-300`}
      >
        <img
          src="/newlogo.jpeg"
          alt="Benson Isaiah Emblem"
          className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
          loading="eager"
          decoding="async"
        />
      </div>

      {showText && (
        <span className="font-heading font-semibold text-lg sm:text-xl tracking-tight text-neutral-950 dark:text-white">
          Benson Isaiah
        </span>
      )}
    </div>
  );
};

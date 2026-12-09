import React from 'react';
import officeLogoGold from '../assets/images/optimized/logo_nicolau_gold.webp';

interface LogoProps {
  variant?: 'light' | 'dark' | 'gold';
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-12 sm:h-14',
    md: 'h-16 sm:h-20',
    lg: 'h-28 sm:h-32 lg:h-36 xl:h-40',
    xl: 'h-32 sm:h-40',
  }[size];

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src={officeLogoGold}
        alt="Advocacia Nicolau — Escritório de Advocacia em Guarapuava PR desde 1978"
        width={520}
        height={514}
        className={`${heightClasses} w-auto object-contain`}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />
    </div>
  );
};


import React from 'react';
import { cn } from '@/lib/utils';

interface LogoItem {
  name: string;
  logo: React.ReactNode;
  website?: string;
}

interface LogoCloudProps {
  logos: LogoItem[];
  className?: string;
}

const LogoCloud: React.FC<LogoCloudProps> = ({ logos, className }) => {
  return (
    <div className={cn('w-full', className)}>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
        {logos.map((item, index) => (
          <div
            key={index}
            className="group relative flex items-center justify-center p-4 transition-all duration-300 hover:scale-105"
          >
            <div 
              className="opacity-60 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
              role="img"
              aria-label={`Logo ${item.name}`}
            >
              {item.logo}
            </div>
            
            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-popover border border-border rounded text-xs text-popover-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
              {item.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoCloud;
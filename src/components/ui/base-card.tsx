import React from 'react';
import { cn } from '@/lib/utils';

interface BaseCardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}

const BaseCard: React.FC<BaseCardProps> = ({ 
  className, 
  children, 
  hover = true 
}) => {
  return (
    <div 
      className={cn(
        'card-premium',
        hover && 'hover:transform hover:scale-105',
        className
      )}
    >
      {children}
    </div>
  );
};

export default BaseCard;
import React from 'react';
import { cn } from '@/lib/utils';

interface KpiBadgeProps {
  value: string;
  label: string;
  className?: string;
  variant?: 'default' | 'accent' | 'success';
}

const KpiBadge: React.FC<KpiBadgeProps> = ({
  value,
  label,
  className,
  variant = 'default'
}) => {
  const variants = {
    default: 'text-foreground',
    accent: 'text-accent',
    success: 'text-success'
  };

  return (
    <div className={cn('text-center', className)}>
      <div className={cn(
        'text-4xl lg:text-5xl font-montserrat font-bold mb-2',
        variants[variant]
      )}>
        {value}
      </div>
      <div className="text-muted-foreground font-medium">
        {label}
      </div>
    </div>
  );
};

export default KpiBadge;
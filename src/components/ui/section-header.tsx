import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  description,
  className,
  centered = true
}) => {
  return (
    <div className={cn(
      'mb-16 max-w-4xl',
      centered && 'mx-auto text-center',
      className
    )}>
      {subtitle && (
        <span className="inline-block mb-4 text-accent font-semibold text-sm uppercase tracking-wider">
          {subtitle}
        </span>
      )}
      <h2 className="mb-6 text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
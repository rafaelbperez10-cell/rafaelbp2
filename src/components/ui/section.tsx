import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
  fullWidth?: boolean;
}

const Section: React.FC<SectionProps> = ({ 
  className, 
  children, 
  id,
  fullWidth = false 
}) => {
  return (
    <section 
      id={id}
      className={cn(
        'section-padding',
        !fullWidth && 'container mx-auto px-4',
        className
      )}
    >
      {children}
    </section>
  );
};

export default Section;
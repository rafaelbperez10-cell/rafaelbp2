import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
  fullWidth?: boolean;
  style?: React.CSSProperties;
  as?: 'section' | 'div';
  role?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

const Section: React.FC<SectionProps> = ({ 
  className, 
  children, 
  id,
  fullWidth = false,
  style,
  as: Component = 'section',
  role,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  ...props
}) => {
  return (
    <Component 
      id={id}
      role={role}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      className={cn(
        'section-padding',
        !fullWidth && 'container mx-auto px-4',
        className
      )}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Section;
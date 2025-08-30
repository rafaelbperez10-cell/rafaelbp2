import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
  return (
    <nav 
      aria-label="Breadcrumb"
      className={cn('flex items-center space-x-2 text-sm', className)}
    >
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index === 0 && (
              <Home size={16} className="text-muted-foreground mr-2" aria-hidden="true" />
            )}
            
            {item.href && !item.current ? (
              <Link
                to={item.href}
                className="text-muted-foreground hover:text-accent transition-colors focus:outline-none focus:text-accent focus:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span 
                className={cn(
                  item.current 
                    ? 'text-foreground font-medium' 
                    : 'text-muted-foreground'
                )}
                aria-current={item.current ? 'page' : undefined}
              >
                {item.label}
              </span>
            )}
            
            {index < items.length - 1 && (
              <ChevronRight 
                size={16} 
                className="text-muted-foreground mx-2" 
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
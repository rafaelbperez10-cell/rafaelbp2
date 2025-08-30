import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { List } from 'lucide-react';

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ items, className }) => {
  const [activeId, setActiveId] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0% -35% 0%',
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 100;
      const targetPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Mobile TOC Toggle */}
      <div className="lg:hidden mb-8">
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg text-foreground hover:bg-muted/30 transition-colors w-full"
        >
          <List size={18} />
          <span>Índice da Política</span>
        </button>
        
        {isVisible && (
          <div className="mt-4 p-4 bg-card border border-border rounded-lg">
            <nav className="space-y-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsVisible(false);
                  }}
                  className={cn(
                    'block w-full text-left px-3 py-2 rounded text-sm transition-colors',
                    item.level === 2 && 'pl-6',
                    activeId === item.id
                      ? 'bg-accent/10 text-accent font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                  )}
                >
                  {item.title}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Desktop TOC - Fixed */}
      <div className={cn('hidden lg:block', className)}>
        <div className="sticky top-24">
          <div className="bg-card border border-border rounded-xl p-6 shadow-premium">
            <h3 className="font-montserrat font-semibold text-foreground mb-4 flex items-center">
              <List size={18} className="mr-2 text-accent" />
              Índice
            </h3>
            <nav className="space-y-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'block w-full text-left px-3 py-2 rounded text-sm transition-colors',
                    item.level === 2 && 'pl-6',
                    activeId === item.id
                      ? 'bg-accent/10 text-accent font-medium border-l-2 border-accent'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                  )}
                >
                  {item.title}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableOfContents;
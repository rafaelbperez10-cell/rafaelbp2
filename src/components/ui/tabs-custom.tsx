import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsCustomProps {
  tabs: TabItem[];
  defaultTab?: string;
  className?: string;
}

const TabsCustom: React.FC<TabsCustomProps> = ({ 
  tabs, 
  defaultTab = tabs[0]?.id,
  className 
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [focusedTab, setFocusedTab] = useState<string | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent, tabId: string) => {
    const currentIndex = tabs.findIndex(tab => tab.id === tabId);
    
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % tabs.length;
        const nextTab = tabs[nextIndex];
        setActiveTab(nextTab.id);
        setFocusedTab(nextTab.id);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        const prevIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
        const prevTab = tabs[prevIndex];
        setActiveTab(prevTab.id);
        setFocusedTab(prevTab.id);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        setActiveTab(tabId);
        break;
    }
  };

  useEffect(() => {
    if (focusedTab && tabsRef.current) {
      const focusedElement = tabsRef.current.querySelector(`[data-tab="${focusedTab}"]`) as HTMLElement;
      if (focusedElement) {
        focusedElement.focus();
      }
    }
  }, [focusedTab]);

  return (
    <div className={cn('w-full', className)}>
      {/* Tab Navigation */}
      <div className="relative mb-8">
        <div 
          ref={tabsRef}
          className="flex space-x-8 overflow-x-auto scrollbar-hide pb-4"
          role="tablist"
          aria-label="Serviços"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              data-tab={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={cn(
                'relative flex-shrink-0 py-3 px-1 text-sm font-semibold uppercase tracking-wider transition-all duration-200 whitespace-nowrap',
                'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded-sm',
                activeTab === tab.id
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, tab.id)}
              onFocus={() => setFocusedTab(tab.id)}
              onBlur={() => setFocusedTab(null)}
            >
              {tab.label}
              
              {/* Active Indicator */}
              {activeTab === tab.id && (
                <div 
                  className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300"
                  style={{ backgroundColor: '#F5B400' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="relative">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={tab.id}
            className={cn(
              'transition-all duration-300',
              activeTab === tab.id 
                ? 'opacity-100 visible' 
                : 'opacity-0 invisible absolute inset-0'
            )}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TabsCustom;
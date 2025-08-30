import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Check, X, Info } from 'lucide-react';

interface ComparisonItem {
  criteria: string;
  prestador: boolean | string;
  agencia: boolean | string;
  map: boolean | string;
  tooltip?: string;
}

interface ComparisonTableProps {
  data: ComparisonItem[];
  className?: string;
}

const ComparisonTable: React.FC<ComparisonTableProps> = ({ data, className }) => {
  const [hoveredTooltip, setHoveredTooltip] = useState<string | null>(null);

  const renderCell = (value: boolean | string, isMapColumn = false) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check 
          size={20} 
          className={cn(
            'mx-auto',
            isMapColumn ? 'text-success' : 'text-accent'
          )} 
          aria-label="Sim"
        />
      ) : (
        <X 
          size={20} 
          className="text-destructive mx-auto" 
          aria-label="Não"
        />
      );
    }
    return (
      <span className={cn(
        'text-sm font-medium',
        isMapColumn ? 'text-success' : 'text-muted-foreground'
      )}>
        {value}
      </span>
    );
  };

  return (
    <div className={cn('relative', className)}>
      <div className="overflow-x-auto scrollbar-hide">
        <table 
          className="w-full min-w-[640px] border-collapse"
          role="table"
          aria-label="Comparação de serviços"
        >
          {/* Table Header */}
          <thead className="sticky top-0 z-10">
            <tr>
              <th 
                className="bg-card border border-border p-6 text-left font-montserrat font-semibold text-foreground"
                scope="col"
              >
                <div className="min-w-[200px]">Critérios</div>
              </th>
              <th 
                className="bg-card border border-border p-6 text-center font-montserrat font-semibold text-foreground"
                scope="col"
              >
                <div className="min-w-[140px]">Prestador de Serviço</div>
              </th>
              <th 
                className="bg-card border border-border p-6 text-center font-montserrat font-semibold text-foreground"
                scope="col"
              >
                <div className="min-w-[140px]">Agência</div>
              </th>
              <th 
                className="bg-card border p-6 text-center font-montserrat font-bold relative"
                style={{ 
                  borderColor: '#F5B400',
                  backgroundColor: 'hsl(var(--card))',
                  boxShadow: '0 4px 12px -4px rgba(245, 180, 0, 0.25)'
                }}
                scope="col"
              >
                <div className="min-w-[140px] text-accent">MAP</div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-xs text-accent-foreground">✓</span>
                </div>
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {data.map((item, index) => (
              <tr 
                key={index}
                className="hover:bg-muted/30 transition-colors"
              >
                <td 
                  className="border border-border p-6 font-medium text-foreground"
                  scope="row"
                >
                  <div className="flex items-center space-x-2">
                    <span>{item.criteria}</span>
                    {item.tooltip && (
                      <div className="relative">
                        <button
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          onMouseEnter={() => setHoveredTooltip(`${index}-tooltip`)}
                          onMouseLeave={() => setHoveredTooltip(null)}
                          onFocus={() => setHoveredTooltip(`${index}-tooltip`)}
                          onBlur={() => setHoveredTooltip(null)}
                          aria-label={`Mais informações: ${item.tooltip}`}
                        >
                          <Info size={16} />
                        </button>
                        {hoveredTooltip === `${index}-tooltip` && (
                          <div className="absolute left-6 top-0 z-20 bg-popover border border-border rounded-lg p-3 shadow-lg min-w-[200px] text-sm text-popover-foreground">
                            {item.tooltip}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </td>
                <td className="border border-border p-6 text-center">
                  {renderCell(item.prestador)}
                </td>
                <td className="border border-border p-6 text-center">
                  {renderCell(item.agencia)}
                </td>
                <td 
                  className="border p-6 text-center relative"
                  style={{ 
                    borderColor: '#F5B400',
                    backgroundColor: 'hsl(var(--card))',
                  }}
                >
                  {renderCell(item.map, true)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile scroll hint */}
      <div className="md:hidden text-center mt-4">
        <p className="text-xs text-muted-foreground">
          ← Deslize para ver mais colunas →
        </p>
      </div>
    </div>
  );
};

export default ComparisonTable;
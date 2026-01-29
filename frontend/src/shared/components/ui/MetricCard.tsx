/**
 * Reusable Metric Card Component
 * For displaying KPIs and metrics across the entire application
 */
import * as React from 'react';
import { Card, CardContent } from './card';
import { TrendingUp, TrendingDown, Minus, Info, LucideIcon } from 'lucide-react';
import { SimpleTooltip } from './tooltip';

export type MetricFormatType = 'currency' | 'percentage' | 'number' | 'days';
export type MetricColorType = 'ocean' | 'green' | 'blue' | 'purple' | 'orange' | 'red';

export interface MetricCardProps {
  title: string;
  value: number | string | null | undefined;
  type?: MetricFormatType;
  format?: MetricFormatType;
  trend?: number | null;
  inverseTrend?: boolean;
  icon?: LucideIcon | React.ReactNode;
  subtitle?: string;
  tooltip?: string;
  tooltipDescription?: string;
  color?: MetricColorType;
  className?: string;
  valueClassName?: string;
}

export interface MetricGridProps {
  metrics: MetricCardProps[];
  columns?: number;
}

/**
 * Format number with exact values (no abbreviations)
 */
const formatNumber = (value: number | string | null | undefined, type: MetricFormatType = 'number'): string => {
  if (value === null || value === undefined) return 'N/A';
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(numValue)) return value.toString();
  
  switch (type) {
    case 'currency':
      // Show exact currency value with commas, 2 decimal places
      return `$${numValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    case 'percentage':
      return `${numValue.toFixed(1)}%`;
    
    case 'number':
      // Show exact number with commas, no decimals for whole numbers
      if (numValue % 1 === 0) {
        return numValue.toLocaleString('en-US', { maximumFractionDigits: 0 });
      }
      return numValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    case 'days':
      return `${numValue} days`;
    
    default:
      return numValue.toLocaleString('en-US');
  }
};

/**
 * Trend Indicator Component
 */
const TrendIndicator: React.FC<{ value: number | null | undefined; inverse?: boolean }> = ({ 
  value, 
  inverse = false 
}) => {
  if (value === null || value === undefined || value === 0) {
    return (
      <span className="flex items-center text-xs text-gray-500">
        <Minus className="h-3 w-3 mr-1" />
        No change
      </span>
    );
  }

  const isPositive = inverse ? value < 0 : value > 0;
  const Icon = value > 0 ? TrendingUp : TrendingDown;
  const trendColor = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <span className={`flex items-center text-xs font-medium ${trendColor}`}>
      <Icon className="h-3 w-3 mr-1" />
      {Math.abs(value).toFixed(1)}%
    </span>
  );
};

/**
 * Main Metric Card Component
 * 
 * @example
 * ```tsx
 * <MetricCard
 *   title="Total Revenue"
 *   value={125000}
 *   format="currency"
 *   trend={15.3}
 *   icon={DollarSign}
 *   color="green"
 *   tooltipDescription="Total revenue from all sales"
 * />
 * ```
 */
export const MetricCard: React.FC<MetricCardProps> = React.memo(({
  title,
  value,
  type = 'number',
  format,
  trend,
  inverseTrend = false,
  icon: Icon,
  subtitle,
  tooltip,
  tooltipDescription,
  color = 'ocean',
  className = '',
  valueClassName = ''
}) => {
  // Support 'format' as an alias for 'type'
  const displayType = format || type;
  
  const colorStyles: Record<MetricColorType, { 
    iconColor: string;
    valueColor: string;
  }> = {
    ocean: {
      iconColor: 'text-ocean-600',
      valueColor: 'text-ocean-600'
    },
    green: {
      iconColor: 'text-green-600',
      valueColor: 'text-green-600'
    },
    blue: {
      iconColor: 'text-blue-600',
      valueColor: 'text-blue-600'
    },
    purple: {
      iconColor: 'text-purple-600',
      valueColor: 'text-purple-600'
    },
    orange: {
      iconColor: 'text-orange-600',
      valueColor: 'text-orange-600'
    },
    red: {
      iconColor: 'text-red-600',
      valueColor: 'text-red-600'
    }
  };

  const currentColorStyle = colorStyles[color as MetricColorType] || colorStyles.ocean;

  // Render icon whether it's a component type or a pre-rendered element
  const renderIcon = () => {
    if (!Icon) return null;
    if (typeof Icon === 'function') {
      const Cmp = Icon as LucideIcon;
      return <Cmp className={`h-6 w-6 ${currentColorStyle.iconColor}`} />;
    }
    if (React.isValidElement(Icon)) {
      return React.cloneElement(Icon as React.ReactElement<any>, {
        className: `h-6 w-6 ${currentColorStyle.iconColor}`
      });
    }
    return null;
  };

  return (
    <Card 
      className={`border border-gray-200 bg-white rounded-lg ${className}`}
    >
      <CardContent className="p-6 relative">
        {/* Tooltip Icon - Top Right Corner */}
        {tooltipDescription && (
          <SimpleTooltip
            content={tooltipDescription}
            align="center"
            className="min-w-[140px] max-w-[14rem] p-3 leading-relaxed text-xs font-normal"
          >
            <span className="absolute top-2 right-2 inline-flex">
              <Info
                className="h-4 w-4 cursor-pointer text-gray-400 hover:text-ocean-600 transition-colors"
                aria-hidden="true"
              />
            </span>
          </SimpleTooltip>
        )}
        
        <div className="flex flex-col">
          {/* Title at top - Left aligned */}
          <div className="mb-3">
            <span className="text-sm font-medium text-gray-900">
              {title}
            </span>
          </div>
            
          {/* Value - Large, bold, colored, center aligned */}
          <div 
            className={`text-3xl font-bold mb-2 text-center ${currentColorStyle.valueColor} ${valueClassName}`}
            style={{ 
              lineHeight: '1.2',
              minHeight: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {formatNumber(value, displayType)}
          </div>
            
          {/* Description/Subtitle - Below value, center aligned */}
          {subtitle && (
            <div className="text-center">
              <span className="text-xs text-gray-600">
                {subtitle}
              </span>
            </div>
          )}
          
          {/* Trend indicator - Below description if no subtitle */}
          {!subtitle && trend !== undefined && (
            <div className="flex items-center justify-center gap-2 mt-2">
              <TrendIndicator value={trend} inverse={inverseTrend} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
});

MetricCard.displayName = 'MetricCard';

/**
 * Metric Grid - For displaying multiple metrics in a responsive grid
 * 
 * @example
 * ```tsx
 * <MetricGrid
 *   columns={6}
 *   metrics={[
 *     { title: "Revenue", value: 125000, format: "currency", icon: DollarSign },
 *     { title: "Deals", value: 42, trend: 15.2, icon: Target }
 *   ]}
 * />
 * ```
 */
export const MetricGrid: React.FC<MetricGridProps> = ({ metrics, columns = 6 }) => (
  <div 
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, minmax(160px, 1fr))`,
      gap: '1rem',
      justifyItems: 'stretch',
      marginBottom: '1.5rem',
      overflowX: 'auto'
    }}
  >
    {metrics.map((metric, index) => (
      <MetricCard key={index} {...metric} />
    ))}
  </div>
);

export default MetricCard;
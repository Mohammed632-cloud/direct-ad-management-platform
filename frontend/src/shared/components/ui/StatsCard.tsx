import React from 'react';
import {
    DollarSign,
    Target,
    CheckCircle,
    XCircle,
    Clock,
    BarChart3,
    FileText,
    Send,
    TrendingUp,
    Users,
    Phone,
    Mail,
    Calendar,
    Building,
    Briefcase,
    Star,
    Award,
    Activity,
    TrendingDown,
    AlertCircle,
    Info,
    LucideIcon
} from 'lucide-react';
import { Card, CardContent, CardTitle } from './card';

// Comprehensive icon mapping for dynamic icon resolution
const iconMap: Record<string, LucideIcon> = {
    DollarSign,
    Target,
    CheckCircle,
    XCircle,
    Clock,
    BarChart3,
    FileText,
    Send,
    TrendingUp,
    TrendingDown,
    Users,
    Phone,
    Mail,
    Calendar,
    Building,
    Briefcase,
    Star,
    Award,
    Activity,
    AlertCircle,
    Info,
};

// Generic type definitions
export interface StatsData {
    [key: string]: number | string;
}

export interface CardConfig {
    title: string;
    valueKey: string;
    description: string;
    icon: string;
    numberColor: string;
    bgColor: string;
}

interface StatsCardProps {
    /** The data object containing all the stat values */
    stats: StatsData;
    /** Array of card configurations defining how to display each stat */
    cardConfigs: CardConfig[];
    /** Number of columns in the grid (default: 6) */
    columns?: number;
    /** Custom CSS classes for the container */
    className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
    stats,
    cardConfigs,
    columns = 6,
    className = ""
}) => {
    // Map columns to Tailwind grid classes
    const gridColsMap: Record<number, string> = {
        1: 'grid-cols-1',
        2: 'grid-cols-2',
        3: 'grid-cols-3',
        4: 'grid-cols-4',
        5: 'grid-cols-5',
        6: 'grid-cols-6',
        7: 'grid-cols-7',
        8: 'grid-cols-8',
    };

    const gridColsClass = gridColsMap[columns] || 'grid-cols-6';
    const gridClass = `grid ${gridColsClass} gap-2 w-full ${className}`;

    return (
        <div className={gridClass}>
            {cardConfigs.map((config) => {
                const IconComponent = iconMap[config.icon];
                const value = stats[config.valueKey] || 0;
                // Normalize display value: remove '$' if present since icon indicates currency
                const displayValue = (() => {
                    if (typeof value === 'number') return value.toLocaleString();
                    if (typeof value === 'string') return value.replace(/\$/g, '').trim();
                    return String(value ?? '');
                })();

                return (
                    <Card
                        key={config.title}
                        className="bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200 flex flex-col h-full"
                    >
                        <CardContent className="p-2 text-center flex flex-col h-full">
                            {/* Title centered, icon fully right */}
                            <div className="relative h-6 mb-1 flex items-center justify-center">
                                <CardTitle
                                    className="font-semibold leading-tight text-center px-1"
                                    style={{
                                        fontSize: '14px',
                                        fontFamily: '"Open Sans", sans-serif',
                                        color: '#282828'
                                    }}
                                >
                                    {config.title}
                                </CardTitle>
                                {IconComponent && (
                                    <span className={`absolute right-1 inline-flex items-center justify-center p-1 rounded-full ${config.bgColor}`}>
                                        <IconComponent className="h-3 w-3 text-gray-600" />
                                    </span>
                                )}
                            </div>

                            {/* Number Section - Compact */}
                            <div className="h-6 flex items-center justify-center mb-1">
                                <div className={`text-lg font-bold ${config.numberColor}`}>
                                    {displayValue}
                                </div>
                            </div>

                            {/* Description Section - Compact */}
                            <div className="h-6 flex items-center justify-center">
                                <p className="text-xs text-gray-500 text-center leading-tight px-1 line-clamp-2">
                                    {config.description}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};

export default StatsCard;
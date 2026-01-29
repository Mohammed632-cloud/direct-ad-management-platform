import React from 'react';
import StatsCard, { CardConfig, StatsData } from './StatsCard';
import { StatsConfigLoader } from '../../utils/statsConfigLoader';

/**
 * Example usage of the generic StatsCard component
 * This file demonstrates various ways to use the StatsCard component
 */

// Example 1: Using programmatic configuration
export const SalesStatsExample: React.FC = () => {
  const salesData: StatsData = {
    totalSales: 150000,
    newCustomers: 45,
    conversionRate: 12.5,
    avgDealSize: 3333
  };

  const salesConfigs = StatsConfigLoader.createMultipleConfigs([
    {
      title: 'Total Sales',
      valueKey: 'totalSales',
      description: 'Revenue generated this month',
      icon: 'DollarSign',
      numberColor: 'text-green-400',
      bgColor: 'bg-green-50'
    },
    {
      title: 'New Customers',
      valueKey: 'newCustomers',
      description: 'Customers acquired this month',
      icon: 'Users',
      numberColor: 'text-blue-400',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Conversion Rate',
      valueKey: 'conversionRate',
      description: 'Lead to customer conversion',
      icon: 'TrendingUp',
      numberColor: 'text-purple-400',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Avg Deal Size',
      valueKey: 'avgDealSize',
      description: 'Average value per deal',
      icon: 'Target',
      numberColor: 'text-orange-400',
      bgColor: 'bg-orange-50'
    }
  ]);

  return (
    <StatsCard 
      stats={salesData} 
      cardConfigs={salesConfigs}
      columns={4}
    />
  );
};

// Example 2: Using JSON configuration
export const ContactStatsExample: React.FC = () => {
  const contactData: StatsData = {
    totalContacts: 1250,
    activeContacts: 890,
    newThisWeek: 23,
    emailsSent: 456
  };

  // This could be loaded from a JSON file
  const contactConfigs: CardConfig[] = [
    {
      title: 'Total Contacts',
      valueKey: 'totalContacts',
      description: 'All contacts in database',
      icon: 'Users',
      numberColor: 'text-blue-400',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Contacts',
      valueKey: 'activeContacts',
      description: 'Engaged contacts',
      icon: 'Activity',
      numberColor: 'text-green-400',
      bgColor: 'bg-green-50'
    },
    {
      title: 'New This Week',
      valueKey: 'newThisWeek',
      description: 'Recently added contacts',
      icon: 'Star',
      numberColor: 'text-yellow-400',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Emails Sent',
      valueKey: 'emailsSent',
      description: 'Communications this month',
      icon: 'Mail',
      numberColor: 'text-indigo-400',
      bgColor: 'bg-indigo-50'
    }
  ];

  return (
    <StatsCard 
      stats={contactData} 
      cardConfigs={contactConfigs}
      columns={4}
    />
  );
};

// Example 3: Custom grid layout
export const TaskStatsExample: React.FC = () => {
  const taskData: StatsData = {
    totalTasks: 89,
    completed: 67,
    pending: 22,
    overdue: 5,
    thisWeek: 15,
    priority: 8
  };

  const taskConfigs = StatsConfigLoader.createMultipleConfigs([
    {
      title: 'Total Tasks',
      valueKey: 'totalTasks',
      description: 'All tasks in system',
      icon: 'Briefcase',
      numberColor: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      title: 'Completed',
      valueKey: 'completed',
      description: 'Successfully finished',
      icon: 'CheckCircle',
      numberColor: 'text-green-400',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending',
      valueKey: 'pending',
      description: 'Awaiting completion',
      icon: 'Clock',
      numberColor: 'text-yellow-400',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Overdue',
      valueKey: 'overdue',
      description: 'Past due date',
      icon: 'AlertCircle',
      numberColor: 'text-red-400',
      bgColor: 'bg-red-50'
    },
    {
      title: 'This Week',
      valueKey: 'thisWeek',
      description: 'Due this week',
      icon: 'Calendar',
      numberColor: 'text-blue-400',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'High Priority',
      valueKey: 'priority',
      description: 'Urgent tasks',
      icon: 'Star',
      numberColor: 'text-orange-400',
      bgColor: 'bg-orange-50'
    }
  ]);

  return (
    <StatsCard 
      stats={taskData} 
      cardConfigs={taskConfigs}
      columns={6}
      className="mb-4"
    />
  );
};
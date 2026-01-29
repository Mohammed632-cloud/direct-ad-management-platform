import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';

interface PageContext {
  pageName: string;
  filePath: string;
  description?: string;
}
/** Route definitions with simple path pattern support. */
type RouteDefinition = {
  path: string; // may include params like ":id"
  context: PageContext;
};

const ROUTES: RouteDefinition[] = [
  {
    path: '/',
    context: {
      pageName: 'Dashboard',
      filePath: 'src/pages/Dashboard.tsx',
      description: 'Main dashboard with analytics overview'
    }
  },
  {
    path: '/products',
    context: {
      pageName: 'Products Management',
      filePath: 'src/features/products/pages/ProductsPage.tsx',
      description: 'Product listing, filtering, and management interface'
    }
  },
  {
    path: '/products/wizard',
    context: {
      pageName: 'Create Product Wizard',
      filePath: 'src/features/products/pages/CreateProductWizardPage.tsx',
      description: 'Step-by-step workflow to create a new product'
    }
  },
  {
    path: '/products/create',
    context: {
      pageName: 'Create Product',
      filePath: 'src/features/products/pages/CreateProductPage.tsx',
      description: 'Full page accordion form to create a new product'
    }
  },

  {
    path: '/products/advanced-filter',
    context: {
      pageName: 'Advanced Product Filtering',
      filePath: 'src/features/products/pages/AdvancedFilterPage.tsx',
      description: 'Build complex filters and save presets for products'
    }
  },
  {
    path: '/products/table',
    context: {
      pageName: 'Products Table View',
      filePath: 'src/features/products/components/ProductsTable.tsx',
      description: 'Enhanced data table for product management'
    }
  },
  {
    path: '/product-schedules',
    context: {
      pageName: 'Product Schedules',
      filePath: 'src/pages/ProductSchedulesPage.tsx',
      description: 'Configure and manage schedules for products'
    }
  },
  {
    path: '/schedules',
    context: {
      pageName: 'Schedule Management',
      filePath: 'src/features/schedules/pages/ScheduleSetUpPage.tsx',
      description: 'Schedule creation and management interface'
    }
  },
  {
    path: '/add-schedule',
    context: {
      pageName: 'Add Schedule',
      filePath: 'src/pages/AddSchedulePage.tsx',
      description: 'Create a new print schedule'
    }
  },
  {
    path: '/print-schedule/:scheduleId',
    context: {
      pageName: 'Print Schedule View',
      filePath: 'src/pages/PrintScheduleViewPage.tsx',
      description: 'View printable schedule by ID'
    }
  },
  {
    path: '/digital-schedule/:scheduleId',
    context: {
      pageName: 'Digital Schedule View',
      filePath: 'src/pages/DigitalScheduleViewPage.tsx',
      description: 'View digital schedule details'
    }
  },
  {
    path: '/analytics',
    context: {
      pageName: 'Analytics Dashboard',
      filePath: 'src/pages/AnalyticsPage.tsx',
      description: 'Business analytics and reporting dashboard'
    }
  },
  {
    path: '/time-tracking',
    context: {
      pageName: 'Time Tracking',
      filePath: 'src/features/time-tracking/pages/TimeTrackingPageWorking.tsx',
      description: 'Time entry and tracking interface'
    }
  },
  {
    path: '/time-tracking/templates',
    context: {
      pageName: 'Time Templates',
      filePath: 'src/features/time-tracking/pages/TimeTemplatesPage.tsx',
      description: 'Reusable templates for common time entry patterns'
    }
  },
  {
    path: '/time-tracking/new',
    context: {
      pageName: 'New Time Entry',
      filePath: 'src/features/time-tracking/pages/NewTimeEntryPage.tsx',
      description: 'Create a new time entry'
    }
  },
  {
    path: '/training-hours',
    context: {
      pageName: 'Training Hours',
      filePath: 'src/features/training-hours/pages/TrainingHoursPage.tsx',
      description: 'Training time management and reporting'
    }
  },
  {
    path: '/billing-reports',
    context: {
      pageName: 'Billing Reports',
      filePath: 'src/features/billing-reports/pages/BillingReportsPage.tsx',
      description: 'Billing analysis and report generation'
    }
  },
  {
    path: '/rate-analyzer',
    context: {
      pageName: 'Rate Analyzer',
      filePath: 'src/pages/RateAnalyzerPage.tsx',
      description: 'Analyze rates across products and positions'
    }
  },
  {
    path: '/rate-cards',
    context: {
      pageName: 'Rate Cards Admin',
      filePath: 'src/features/ratecard/pages/RateCardAdminPage.tsx',
      description: 'Manage rate cards and pricing rules'
    }
  },
  {
    path: '/rate-cards/edit/:id',
    context: {
      pageName: 'Edit Rate Card',
      filePath: 'src/features/ratecard/pages/RateCardEditPage.tsx',
      description: 'Edit an existing rate card'
    }
  },
  {
    path: '/rate-cards/new',
    context: {
      pageName: 'New Rate Card',
      filePath: 'src/features/ratecard/pages/RateCardEditPage.tsx',
      description: 'Create a new rate card'
    }
  },
  {
    path: '/calendar-import',
    context: {
      pageName: 'Calendar Import',
      filePath: 'src/features/calendar-import/pages/CalendarImportPage.tsx',
      description: 'Import events from external calendars'
    }
  },
  {
    path: '/zoom-import',
    context: {
      pageName: 'Zoom Import',
      filePath: 'src/features/zoom-import/pages/ZoomImportPage.tsx',
      description: 'Import Zoom meeting data'
    }
  },
  {
    path: '/component-library',
    context: {
      pageName: 'Component Library',
      filePath: 'src/pages/ComponentLibraryPage.tsx',
      description: 'Showcase of shared UI components'
    }
  },
  {
    path: '/footer-showcase',
    context: {
      pageName: 'Footer Showcase',
      filePath: 'src/shared/components/ui/FooterShowcase.tsx',
      description: 'Demonstration of standard footers'
    }
  },
  {
    path: '/calendar-import-demo',
    context: {
      pageName: 'Calendar Import Demo',
      filePath: 'src/pages/CalendarImportDemo.tsx',
      description: 'Demo of calendar import flows'
    }
  },
  {
    path: '/billing-reports-tabbed',
    context: {
      pageName: 'Tabbed Billing Reports',
      filePath: 'src/features/billing-reports/pages/TabbedBillingReportsPage.tsx',
      description: 'Tabbed interface for billing reports'
    }
  },
  {
    path: '/subscription-reports',
    context: {
      pageName: 'Subscription Reports',
      filePath: 'src/features/subscription-reports/pages/SubscriptionReportsPage.tsx',
      description: 'Comprehensive subscription and recurring revenue analytics'
    }
  },
  {
    path: '/chargebrite/reports/receivables/settings',
    context: {
      pageName: 'Receivables Settings',
      filePath: 'src/features/subscription-reports/pages/ReceivablesSettingsPage.tsx',
      description: 'Configure collection workflows, email templates, and automation rules'
    }
  },
  {
    path: '/project-management',
    context: {
      pageName: 'Project Management Dashboard',
      filePath: 'src/features/project-management/pages/DashboardPage.tsx',
      description: 'Overview of projects and tasks'
    }
  },
  {
    path: '/project-management/projects',
    context: {
      pageName: 'Projects',
      filePath: 'src/features/project-management/pages/ProjectsPage.tsx',
      description: 'Manage all projects'
    }
  },
  {
    path: '/project-management/projects/new',
    context: {
      pageName: 'Create Project',
      filePath: 'src/features/project-management/pages/CreateProjectPage.tsx',
      description: 'Create a new project'
    }
  },
  {
    path: '/project-management/projects/:id',
    context: {
      pageName: 'Project Details',
      filePath: 'src/features/project-management/pages/ProjectDetailPage.tsx',
      description: 'View and edit project details'
    }
  },
  {
    path: '/project-management/tasks',
    context: {
      pageName: 'Tasks',
      filePath: 'src/features/project-management/pages/TasksPage.tsx',
      description: 'Manage all tasks'
    }
  },
  {
    path: '/project-management/tasks/new',
    context: {
      pageName: 'Create Task',
      filePath: 'src/features/project-management/pages/CreateTaskPage.tsx',
      description: 'Create a new task'
    }
  },
  {
    path: '/project-management/portfolios',
    context: {
      pageName: 'Portfolios',
      filePath: 'src/features/project-management/pages/PortfolioListPage.tsx',
      description: 'Manage portfolios and group related projects'
    }
  },
  {
    path: '/project-management/portfolios/create',
    context: {
      pageName: 'Create Portfolio',
      filePath: 'src/features/project-management/pages/CreatePortfolioPage.tsx',
      description: 'Create a new portfolio'
    }
  },
  {
    path: '/project-management/portfolios/:id',
    context: {
      pageName: 'Portfolio Details',
      filePath: 'src/features/project-management/pages/PortfolioDetailPage.tsx',
      description: 'View and manage portfolio details'
    }
  },
  {
    path: '/project-management/team',
    context: {
      pageName: 'Team Management',
      filePath: 'src/features/project-management/pages/TeamManagementPage.tsx',
      description: 'Manage team members, skills, and availability'
    }
  },
  {
    path: '/project-management/analytics',
    context: {
      pageName: 'Analytics',
      filePath: 'src/features/project-management/pages/AnalyticsDashboardPage.tsx',
      description: 'Project and task analytics'
    }
  },
  {
    path: '/project-management/gantt',
    context: {
      pageName: 'Gantt Chart',
      filePath: 'src/features/project-management/pages/GanttPage.tsx',
      description: 'Timeline visualization of all tasks'
    }
  },
  {
    path: '/project-management/tasks/filter',
    context: {
      pageName: 'Advanced Task Filter',
      filePath: 'src/features/project-management/pages/TaskAdvancedFilterPage.tsx',
      description: 'Advanced filtering for tasks'
    }
  },
  {
    path: '/project-management/tickets',
    context: {
      pageName: 'Tickets',
      filePath: 'src/features/project-management/pages/TicketsPage.tsx',
      description: 'Technical support tickets'
    }
  },
  {
    path: '/project-management/tickets/create',
    context: {
      pageName: 'Create Ticket',
      filePath: 'src/features/project-management/pages/CreateTicketPage.tsx',
      description: 'Create a new ticket'
    }
  },
  {
    path: '/project-management/tickets/:id',
    context: {
      pageName: 'Ticket Details',
      filePath: 'src/features/project-management/pages/TicketDetailPage.tsx',
      description: 'View and edit ticket details'
    }
  },
  {
    path: '/project-management/editions',
    context: {
      pageName: 'Edition Manager',
      filePath: 'src/features/project-management/pages/EditionManagerPage.tsx',
      description: 'Manage publication editions'
    }
  },
  {
    path: '/project-management/timesheets',
    context: {
      pageName: 'Timesheets',
      filePath: 'src/features/project-management/pages/TimesheetsPage.tsx',
      description: 'Employee timesheet management'
    }
  },
  {
    path: '/project-management/settings/roles',
    context: {
      pageName: 'Role Management',
      filePath: 'src/features/project-management/pages/RoleManagementPage.tsx',
      description: 'Configure user roles and permissions'
    }
  },
  {
    path: '/project-management/settings/team',
    context: {
      pageName: 'Team Settings',
      filePath: 'src/features/project-management/pages/TeamManagementPage.tsx',
      description: 'Team configuration and management'
    }
  },
  {
    path: '/project-management/resource-allocation',
    context: {
      pageName: 'Resource Allocation',
      filePath: 'src/features/project-management/pages/ResourceAllocationPage.tsx',
      description: 'Allocate resources across projects'
    }
  },
  {
    path: '/project-management/reports',
    context: {
      pageName: 'Report Builder',
      filePath: 'src/features/project-management/pages/ReportBuilderPage.tsx',
      description: 'Create custom project reports'
    }
  },
  {
    path: '/project-management/workflow-builder',
    context: {
      pageName: 'Workflow Builder',
      filePath: 'src/features/project-management/pages/WorkflowBuilderPage.tsx',
      description: 'Build custom workflow templates'
    }
  },
  {
    path: '/project-management/production-jobs/filter',
    context: {
      pageName: 'Production Jobs Filter',
      filePath: 'src/features/project-management/pages/PrintProjectFilterPage.tsx',
      description: 'Filter production jobs by criteria'
    }
  },
  {
    path: '/project-management/production-jobs/:id',
    context: {
      pageName: 'Production Job Details',
      filePath: 'src/features/project-management/pages/ProductionJobDetailPage.tsx',
      description: 'View and edit production job details'
    }
  },
  {
    path: '/project-management/settings/custom-fields',
    context: {
      pageName: 'Custom Field Templates',
      filePath: 'src/features/project-management/pages/CustomFieldTemplatesPage.tsx',
      description: 'Configure custom field templates'
    }
  },
  {
    path: '/project-management/settings/terminology',
    context: {
      pageName: 'Terminology Settings',
      filePath: 'src/features/project-management/pages/TerminologySettingsPage.tsx',
      description: 'Customize terminology for project management'
    }
  },
  {
    path: '/chargebrite/invoice-templates',
    context: {
      pageName: 'Invoice Templates',
      filePath: 'src/features/subscription-management/pages/InvoiceTemplateGalleryPage.tsx',
      description: 'Browse and manage invoice templates'
    }
  },
  {
    path: '/competitive-tracking',
    context: {
      pageName: 'Competitive Tracking Dashboard',
      filePath: 'src/features/competitive-tracking/pages/CompetitiveTrackingDashboardPage.tsx',
      description: 'Competitive advertising analytics and insights'
    }
  },
  {
    path: '/competitive-tracking/data-sources',
    context: {
      pageName: 'Data Sources',
      filePath: 'src/features/competitive-tracking/pages/DataSourcesPage.tsx',
      description: 'Manage API connections and web scrapers'
    }
  },
  {
    path: '/competitive-tracking/prospecting',
    context: {
      pageName: 'Prospecting Lists',
      filePath: 'src/features/competitive-tracking/pages/ProspectingPage.tsx',
      description: 'Generate and manage prospecting lists from competitive data'
    }
  },
  {
    path: '/competitive-tracking/jobs',
    context: {
      pageName: 'Job Queue',
      filePath: 'src/features/competitive-tracking/pages/JobsPage.tsx',
      description: 'Monitor and manage sync jobs'
    }
  },
  {
    path: '/competitive-tracking/reports',
    context: {
      pageName: 'Reports',
      filePath: 'src/features/competitive-tracking/pages/ReportsPage.tsx',
      description: 'Generate and export competitive tracking reports'
    }
  },
  {
    path: '/competitive-tracking/settings',
    context: {
      pageName: 'Settings',
      filePath: 'src/features/competitive-tracking/pages/SettingsPage.tsx',
      description: 'Configure competitive tracking preferences'
    }
  },
  {
    path: '/competitive-tracking/health',
    context: {
      pageName: 'System Health',
      filePath: 'src/features/competitive-tracking/pages/SystemHealthPage.tsx',
      description: 'Monitor system health and performance'
    }
  }
];

const pathToRegex = (path: string): RegExp => {
  // Escape regex special chars then replace ":param" segments with "[^/]+"
  const escaped = path.replace(/[-/\\^$*+?.()|[\]{}]/g, r => `\\${r}`);
  const pattern = escaped.replace(/\\:([^/]+)/g, '[^/]+');
  return new RegExp(`^${pattern}$`);
};

export const usePageContext = (
  overrides?: Partial<PageContext>
): PageContext => {
  const location = useLocation();
  
  return useMemo(() => {
    const pathname = location.pathname;

    // Try exact/dynamic matches
    const match = ROUTES.find(def => pathToRegex(def.path).test(pathname));

    const defaultContext = match?.context || {
      pageName: 'Unknown Page',
      filePath: pathname,
      description: 'Page context not mapped'
    };

    return {
      ...defaultContext,
      ...overrides
    };
  }, [location.pathname, overrides]);
};

export default usePageContext;
import React, { useState, useCallback, useMemo, useEffect, memo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Waves,
  FileText,
  Settings,
  ChevronDown,
  User,
  Bell,
  Search,
  Menu,
  X,
  CalendarDays,
  FolderOpen,
  Palette,
  Clock,
  DollarSign,
  Upload,
  BarChart,
  Calculator,
  CreditCard,
  Globe,
  TrendingUp,
  Info,
  PhoneOutgoing,
  Sparkles,
  FileCheck,
  Repeat,
  UserX,
  UserPlus,
  Layers,
  Users,
  ShoppingCart,
  Calendar,
  Award,
  Smartphone,
  BarChart3,
  Package,
  QrCode,
  Tag,
  Mail,
  Newspaper,
  FolderTree,
  Shield,
  Flag,
  MessageSquare,
  Printer,
  Activity,
  Target,
  Percent,
  BookOpen,
  Briefcase,
  GitBranch,
  Zap,
  Plug,
  Network,
  Workflow,
  BookMarked,
  TestTube,
  History,
  Database,
  RefreshCw,
  Rocket,
  CheckCircle,
  Heart,
  GitCompare,
  TrendingUp as CompetitiveIcon,
  Store,
  Plus
} from 'lucide-react'
import { logNavbarDiagnostics } from '../../utils/navbarDiagnostics'
import { useSubscriptionType } from '../../../features/subscription-management/hooks/useSubscriptionType'
import { SubscriptionFeature } from '../../../features/subscription-management/types/subscriptionTypes'

// Memoized dropdown item component to prevent unnecessary re-renders
const DropdownItem = memo(({
  item,
  isActive,
  onClose
}: {
  item: any,
  isActive: boolean,
  onClose: () => void
}) => {
  const [showSubmenu, setShowSubmenu] = React.useState(false)

  // Handle divider items
  if (item.type === 'divider') {
    return (
      <div className="px-4 py-2 border-t border-gray-200 mt-1 mb-1">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {item.label}
        </span>
      </div>
    )
  }

  // Handle submenu items (categories with children)
  if (item.submenu && item.submenu.length > 0) {
    return (
      <div 
        className="relative submenu-container"
        onMouseEnter={() => setShowSubmenu(true)}
        onMouseLeave={() => setShowSubmenu(false)}
      >
        <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer text-gray-900">
          <div className="flex items-center space-x-2">
            <item.icon className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm font-medium">{item.label}</span>
          </div>
          <ChevronDown className="h-3 w-3 -rotate-90" />
        </div>
        
        {/* Submenu */}
        {showSubmenu && (
          <div className="absolute left-full top-0 ml-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
            {item.submenu.map((subItem: any, index: number) => {
              // Handle divider items in submenu
              if (subItem.type === 'divider') {
                return (
                  <div key={`divider-${index}`} className="px-4 py-2 border-t border-gray-200 mt-1 mb-1">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {subItem.label}
                    </span>
                  </div>
                )
              }
              
              return (
                <Link
                  key={subItem.path}
                  to={subItem.path}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    onClose()
                    window.location.href = subItem.path
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition-colors ${
                    isActive ? 'text-ocean-700 bg-ocean-50' : 'text-gray-900'
                  }`}
                >
                  {subItem.icon && <subItem.icon className="h-4 w-4 flex-shrink-0" />}
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{subItem.label}</span>
                    <span className="text-xs text-muted-foreground">{subItem.description}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // Regular menu item
  return (
    <Link
      to={item.path}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClose()
        // Use native navigation to ensure it works
        window.location.href = item.path
      }}
      className={`flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition-colors ${isActive
          ? 'text-ocean-700 bg-ocean-50'
          : 'text-gray-900'
        }`}
    >
      <item.icon className="h-4 w-4 flex-shrink-0" />
      <div className="flex flex-col">
        <span className="text-sm font-medium">{item.label}</span>
        <span className="text-xs text-muted-foreground">{item.description}</span>
      </div>
    </Link>
  )
})

// Memoized navigation link component
const NavLink = memo(({
  to,
  isActive,
  children,
  onClick
}: {
  to: string,
  isActive: boolean,
  children: React.ReactNode,
  onClick?: () => void
}) => (
  <Link
    to={to}
    onClick={(e) => {
      e.preventDefault()
      e.stopPropagation()
      onClick?.()
      // Use native navigation for better reliability
      window.location.href = to
    }}
    className={`flex items-center space-x-1 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${
      isActive
        ? 'bg-white/20 text-white'
        : 'text-white/80 hover:bg-white/10 hover:text-white'
    }`}
  >
    {children}
  </Link>
))

const Navbar: React.FC = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const { isSaaS, isFeatureEnabled } = useSubscriptionType()

  // Memoize active path check to prevent unnecessary re-renders
  const isActive = useCallback((path: string) => location.pathname === path, [location.pathname])

  // Memoize dropdown active state
  const isDropdownActive = useCallback((dropdown: string) => {
    if (dropdown === 'chargebrite') {
      return location.pathname.startsWith('/chargebrite') || location.pathname.startsWith('/portal') || location.pathname.startsWith('/checkout-pages') || isActive('/audit-reports')
    }
    if (dropdown === 'events') {
      return isActive('/events') || isActive('/sponsorships') || location.pathname.startsWith('/event-checkout') || location.pathname.startsWith('/mobile/check-in') || location.pathname.startsWith('/admin/orders') || location.pathname.startsWith('/admin/analytics') || location.pathname.startsWith('/admin/promo-codes')
    }
    if (dropdown === 'classifiedads') {
      return location.pathname.startsWith('/classified-ads')
    }
    if (dropdown === 'projectmanagement') {
      return location.pathname.startsWith('/project-management')
    }
    if (dropdown === 'competitivetracking') {
      return location.pathname.startsWith('/competitive-tracking')
    }
    if (dropdown === 'leadgen') {
      return location.pathname.startsWith('/lead-generation')
    }
    if (dropdown === 'newfeatures') {
      return isActive('/call-center') || isActive('/time-tracking/presets') || isActive('/billing-reports') || isActive('/zoom-import') || isActive('/calendar-import') || isActive('/analytics') || isActive('/rate-analyzer') || isActive('/rate-consolidation-analyzer')
    }
    if (dropdown === 'admin') {
      return isActive('/component-library')
    }
    return false
  }, [isActive, location.pathname])

  // Optimize dropdown toggle with useCallback and debouncing
  const toggleDropdown = useCallback((dropdown: string) => {
    setActiveDropdown(prev => {
      const newValue = prev === dropdown ? null : dropdown
      return newValue
    })
  }, [])

  // Close dropdowns when route changes
  useEffect(() => {
    setActiveDropdown(null)
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  // Close mobile menu and dropdowns on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setIsMobileMenuOpen(false)
      }
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element
      if (!target.closest('.navbar-dropdown') && !target.closest('.navbar-dropdown-trigger')) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  // Run diagnostics in development
  useEffect(() => {
    if (import.meta.env.DEV) {
      const timer = setTimeout(logNavbarDiagnostics, 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  // Memoize navigation items to prevent recreation on every render
  const navigationItems = useMemo(() => {
    // Build Chargebrite items with categories
    const chargebriteItems = [
      // Core Operations Category
      {
        label: 'Core Operations',
        icon: Target,
        submenu: [
          {
            label: 'Customers',
            description: 'Manage customer accounts and information',
            path: '/chargebrite/customers',
            icon: Users
          },
          {
            label: 'Subscriptions',
            description: 'View and manage all active subscriptions',
            path: '/chargebrite/subscriptions',
            icon: Repeat
          },
          {
            label: 'Import Subscriptions',
            description: 'Import subscriptions from CSV or Excel files',
            path: '/chargebrite/subscriptions/import',
            icon: Upload
          },
          {
            label: 'Import History',
            description: 'View import history and results',
            path: '/chargebrite/subscriptions/import/history',
            icon: History
          },
          {
            label: 'Import Monitoring',
            description: 'Monitor active imports and progress',
            path: '/chargebrite/subscriptions/import/monitoring',
            icon: Activity
          },
          {
            label: 'Scheduled Imports',
            description: 'Manage scheduled subscription imports',
            path: '/chargebrite/subscriptions/import/scheduled',
            icon: Calendar
          },
          {
            label: 'Import Test Data',
            description: 'Test subscription import with sample data',
            path: '/chargebrite/subscriptions/import/test-data',
            icon: TestTube
          },
          {
            label: 'Plans',
            description: 'Configure subscription plans and pricing',
            path: '/chargebrite/plans',
            icon: Layers
          },
          {
            label: 'Products',
            description: 'Manage subscription products and catalog',
            path: '/chargebrite/products',
            icon: Package
          },
          {
            label: 'Subscription Sources',
            description: 'Manage subscription sources and tracking',
            path: '/chargebrite/subscription-sources',
            icon: Database
          },
          {
            label: 'Batch Operations',
            description: 'Perform bulk operations on subscriptions',
            path: '/chargebrite/subscriptions/batch-operations',
            icon: Layers
          },
          {
            label: 'Pending Approvals',
            description: 'Review and approve pending subscription modifications',
            path: '/chargebrite/pending-approvals',
            icon: Clock
          }
        ]
      },
      // Billing & Payments Category
      {
        label: 'Billing & Payments',
        icon: CreditCard,
        submenu: [
          {
            label: 'Invoices',
            description: 'Track and manage invoices, send manual bills, monitor payments',
            path: '/chargebrite/invoices',
            icon: FileText
          },
          {
            label: 'Invoice Templates',
            description: 'Customize invoice templates with branding, colors, and layouts',
            path: '/chargebrite/invoice-templates',
            icon: Palette
          },
          {
            label: 'Add-On Management',
            description: 'Manage add-ons, catalog, and subscription assignments',
            path: '/chargebrite/addons',
            icon: Layers
          },
          {
            label: 'Promo Codes',
            description: 'Manage promotional codes and discounts',
            path: '/chargebrite/promo-codes',
            icon: Tag
          },
          {
            label: 'Standard Discounts',
            description: 'Manage automatic discount rules and pricing policies',
            path: '/chargebrite/standard-discounts',
            icon: Percent
          },
          {
            label: 'Billing Scenarios',
            description: 'View billing scenario summaries and calculations',
            path: '/admin/subscription-billing-scenarios',
            icon: Calculator
          },
          {
            label: 'Payment Demo',
            description: 'Demo payment system integration',
            path: '/chargebrite/payment-demo',
            icon: CreditCard
          },
          {
            label: 'Checkout Pages',
            description: 'Create and manage custom checkout page configurations',
            path: '/classified-ads/checkout-pages',
            icon: ShoppingCart
          }
        ]
      },
      // Advanced Pricing & Packaging Category (Phase 4)
      {
        label: 'Advanced Pricing & Packaging',
        icon: DollarSign,
        submenu: [
          {
            label: 'Pricing Configuration',
            description: 'Configure dynamic pricing models (volume, quantity, graduated, package)',
            path: '/chargebrite/pricing-configuration',
            icon: Layers
          },
          {
            label: 'Promotional Campaigns',
            description: 'Manage promotional campaigns, flash sales, and referral programs',
            path: '/chargebrite/promotional-campaigns',
            icon: Tag
          },
          {
            label: 'Plan Versioning',
            description: 'Manage plan versions, grandfathering, and migrations',
            path: '/chargebrite/plan-versioning',
            icon: GitBranch
          },
          {
            label: 'Addon Bundles',
            description: 'Create addon bundles and manage cross-sell recommendations',
            path: '/chargebrite/addon-bundles',
            icon: Package
          }
        ]
      },
      // Distribution Category
      {
        label: 'Distribution',
        icon: Mail,
        submenu: [
          {
            label: 'Mailing Labels',
            description: 'Generate mailing labels for subscription deliveries',
            path: '/chargebrite/mailing-labels',
            icon: Mail
          }
        ]
      }
    ]

    // Add SaaS-specific category if applicable
    if (isSaaS() && (isFeatureEnabled(SubscriptionFeature.USER_MANAGEMENT) || isFeatureEnabled(SubscriptionFeature.USAGE_METERING))) {
      const saasSubmenu = []
      
      if (isFeatureEnabled(SubscriptionFeature.USER_MANAGEMENT)) {
        saasSubmenu.push({
          label: 'User Management',
          description: 'Manage user seats and access',
          path: '/chargebrite/saas/users',
          icon: Users
        })
      }

      if (isFeatureEnabled(SubscriptionFeature.USAGE_METERING)) {
        saasSubmenu.push({
          label: 'Usage Dashboard',
          description: 'Monitor API usage and metrics',
          path: '/chargebrite/saas/usage',
          icon: TrendingUp
        })
      }

      chargebriteItems.push({
        label: 'SaaS Features',
        icon: Activity,
        submenu: saasSubmenu
      })
    }

    // Customer Lifecycle Category (Phase 3)
    chargebriteItems.push({
      label: 'Customer Lifecycle',
      icon: RefreshCw,
      submenu: [
        {
          label: 'Onboarding Automation',
          description: 'Manage customer onboarding sequences and progress',
          path: '/chargebrite/onboarding',
          icon: Rocket
        },
        {
          label: 'Renewal Management',
          description: 'Track renewals, reminders, and contract expiration',
          path: '/chargebrite/renewal',
          icon: RefreshCw
        },
        {
          label: 'Expansion Engine',
          description: 'Identify and manage expansion opportunities',
          path: '/chargebrite/expansion',
          icon: TrendingUp
        },
        {
          label: 'Churn Prevention',
          description: 'Monitor churn risk and prevention campaigns',
          path: '/chargebrite/churn',
          icon: Shield
        }
      ]
    })

    // Reports & Analytics Category
    chargebriteItems.push({
      label: 'Reports & Analytics',
      icon: BarChart,
      submenu: [
        {
          label: 'Subscription Reports',
          description: 'Comprehensive subscription and recurring revenue analytics',
          path: '/chargebrite/reports',
          icon: BarChart3
        },
        {
          label: 'Receivables Settings',
          description: 'Configure collection workflows, email templates, and automation rules',
          path: '/chargebrite/reports/receivables/settings',
          icon: Settings
        },
        {
          label: 'Audit Reports',
          description: 'View system audit logs and compliance reports',
          path: '/audit-reports',
          icon: FileCheck
        },
        {
          label: 'Source Analytics',
          description: 'Analyze subscription sources and acquisition channels',
          path: '/chargebrite/source-analytics',
          icon: TrendingUp
        },
        {
          label: 'Lifecycle Metrics',
          description: 'View customer lifecycle analytics and metrics',
          path: '/chargebrite/lifecycle-metrics',
          icon: BarChart
        }
      ]
    })

    // Portal & Settings Category
    chargebriteItems.push({
      label: 'Portal & Settings',
      icon: Settings,
      submenu: [
        {
          label: 'Customer Portal',
          description: 'Access customer-facing subscription portal',
          path: '/portal/login',
          icon: Globe
        },
        {
          label: 'Portal Setup',
          description: 'Configure portal branding and customization',
          path: '/portal/admin/branding',
          icon: Palette
        },
        {
          label: 'Subscription Model',
          description: 'View and configure your subscription business model',
          path: '/chargebrite/setup/type',
          icon: Settings
        },
        {
          label: 'Verify Subscription Type',
          description: 'Verify and validate subscription model configuration',
          path: '/chargebrite/verify',
          icon: CheckCircle
        },
        {
          label: 'Mandatory Fields',
          description: 'Configure mandatory fields for subscriptions',
          path: '/chargebrite/admin/mandatory-fields',
          icon: Settings
        },
        {
          type: 'divider',
          label: 'Checkout Setup'
        },
        {
          label: 'Checkout Pages',
          description: 'View and manage subscription checkout configurations',
          path: '/admin/checkout-setup',
          icon: FileText
        },
        {
          label: 'Create New',
          description: 'Create a new checkout page configuration',
          path: '/admin/checkout-setup/new',
          icon: Plus
        },
        {
          label: 'Template Marketplace',
          description: 'Browse and use pre-built checkout page templates',
          path: '/admin/checkout-setup/marketplace',
          icon: Store
        }
      ]
    })

    return [
      {
        label: 'Chargebrite',
        icon: CreditCard,
        dropdown: 'chargebrite',
        items: chargebriteItems
      },
      {
        label: 'Classified Ads',
        icon: Newspaper,
        dropdown: 'classifiedads',
        items: [
          {
            label: 'Dashboard',
            description: 'Overview of classified advertising performance',
            path: '/classified-ads',
            icon: BarChart3
          },
          {
            label: 'Core Operations',
            icon: Target,
            submenu: [
              {
                label: 'All Ads',
                description: 'View and manage all classified advertisements',
                path: '/classified-ads/ads',
                icon: FileText
              },
              {
                label: 'Create Ad',
                description: 'Create a new classified advertisement',
                path: '/classified-ads/create',
                icon: Target
              },
              {
                label: 'Search Ads',
                description: 'Search and discover classified advertisements',
                path: '/classified-ads/search',
                icon: Search
              },
              {
                label: 'My Favorites',
                description: 'View and manage your favorite classified ads',
                path: '/classified-ads/favorites',
                icon: Heart
              },
              {
                label: 'Compare Ads',
                description: 'Compare selected ads side-by-side',
                path: '/classified-ads/compare',
                icon: GitCompare
              },
              {
                label: 'Approval Queue',
                description: 'Review and approve pending advertisements',
                path: '/classified-ads/approval-queue',
                icon: FileCheck
              }
            ]
          },
          {
            label: 'Configuration',
            icon: Settings,
            submenu: [
              {
                label: 'Publications',
                description: 'Manage publications and import publication lists',
                path: '/classified-ads/publications',
                icon: Newspaper
              },
              {
                label: 'Categories',
                description: 'Manage hierarchical category structure',
                path: '/classified-ads/categories',
                icon: FolderTree
              },
              {
                label: 'Rate Cards',
                description: 'Manage pricing and rate card configurations',
                path: '/classified-ads/rate-cards',
                icon: CreditCard
              },
              {
                label: 'Pricing Models Guide',
                description: 'Learn about the 6 pricing models and when to use them',
                path: '/classified-ads/pricing-models-guide',
                icon: BookOpen
              },
              {
                label: 'Bundles',
                description: 'Create and manage ad bundles and packages',
                path: '/classified-ads/bundles',
                icon: Package
              },
              {
                label: 'Templates',
                description: 'Manage ad templates and layouts',
                path: '/classified-ads/templates',
                icon: FileText
              },
              {
                label: 'Ad Types',
                description: 'Configure ad types and classifications',
                path: '/classified-ads/ad-types',
                icon: Layers
              },
              {
                type: 'divider',
                label: 'Feature Configuration'
              },
              {
                label: 'Configuration Dashboard',
                description: 'Overview and manage all configuration settings',
                path: '/classified-ads/configuration',
                icon: Settings
              },
              {
                label: 'Editor Features',
                description: 'Configure HTML editor features and pricing',
                path: '/classified-ads/configuration/editor',
                icon: FileText
              },
              {
                label: 'Form Fields',
                description: 'Manage form fields for ad submission',
                path: '/classified-ads/configuration/form-fields',
                icon: FileText
              },
              {
                label: 'Pricing Tiers',
                description: 'Configure pricing tiers and packages',
                path: '/classified-ads/configuration/pricing-tiers',
                icon: CreditCard
              },
              {
                label: 'Enhancements',
                description: 'Configure premium enhancements',
                path: '/classified-ads/configuration/enhancements',
                icon: Sparkles
              },
              {
                label: 'Category Overrides',
                description: 'Configure category-specific settings',
                path: '/classified-ads/configuration/categories',
                icon: FolderTree
              },
              {
                label: 'Configuration History',
                description: 'View and restore configuration versions',
                path: '/classified-ads/configuration/history',
                icon: Clock
              },
              {
                label: 'Import/Export',
                description: 'Import and export configuration',
                path: '/classified-ads/configuration/import-export',
                icon: Upload
              },
              {
                label: 'Analytics',
                description: 'View feature usage and revenue analytics',
                path: '/classified-ads/configuration/analytics',
                icon: BarChart3
              }
            ]
          },
          {
            label: 'Content Management',
            icon: FileText,
            submenu: [
              {
                label: 'Content Moderation',
                description: 'Moderate and review ad content',
                path: '/classified-ads/moderation',
                icon: Shield
              },
              {
                label: 'User Reports',
                description: 'Manage user-submitted reports and flags',
                path: '/classified-ads/user-reports',
                icon: Flag
              },
              {
                label: 'Obituaries',
                description: 'Manage obituary advertisements',
                path: '/classified-ads/obituaries',
                icon: FileText
              },
              {
                label: 'Legal Notices',
                description: 'Manage legal notice advertisements',
                path: '/classified-ads/legal-notices',
                icon: FileText
              }
            ]
          },
          {
            label: 'Fraud & Security',
            icon: Shield,
            submenu: [
              {
                label: 'Fraud Prevention',
                description: 'Monitor and prevent fraudulent activity',
                path: '/classified-ads/fraud-prevention',
                icon: Shield
              },
              {
                label: 'Fraud Rules',
                description: 'Configure fraud detection rules',
                path: '/classified-ads/fraud-rules',
                icon: Settings
              },
              {
                label: 'Fraud Analytics',
                description: 'Analyze fraud patterns and trends',
                path: '/classified-ads/fraud-analytics',
                icon: BarChart
              },
              {
                label: 'Security Settings',
                description: 'Configure security and access controls',
                path: '/classified-ads/security-settings',
                icon: Shield
              },
              {
                label: 'Audit Logs',
                description: 'View system audit logs and activity',
                path: '/classified-ads/audit-logs',
                icon: FileCheck
              }
            ]
          },
          {
            label: 'Distribution & Production',
            icon: Globe,
            submenu: [
              {
                label: 'Content Distribution',
                description: 'Manage multi-channel content distribution',
                path: '/classified-ads/distribution',
                icon: Globe
              },
              {
                label: 'Multi-Platform Publishing',
                description: 'Publish ads across multiple platforms',
                path: '/classified-ads/multi-platform-publishing',
                icon: Globe
              },
              {
                label: 'Print Production',
                description: 'Manage print production and scheduling',
                path: '/classified-ads/print-production',
                icon: Printer
              },
              {
                label: 'Messaging',
                description: 'Internal messaging and communication system',
                path: '/classified-ads/messaging',
                icon: MessageSquare
              }
            ]
          },
          {
            label: 'Billing & Orders',
            icon: ShoppingCart,
            submenu: [
              {
                label: 'Order History',
                description: 'View and manage all orders',
                path: '/classified-ads/orders',
                icon: Package
              },
              {
                label: 'Invoices',
                description: 'Manage invoices and payments',
                path: '/classified-ads/invoices',
                icon: FileText
              },
              {
                label: 'Payment Methods',
                description: 'Manage saved payment methods',
                path: '/classified-ads/payment-methods',
                icon: CreditCard
              }
            ]
          },
          {
            label: 'User Management',
            icon: Users,
            submenu: [
              {
                label: 'User Management',
                description: 'Manage user accounts and permissions',
                path: '/classified-ads/users',
                icon: Users
              },
              {
                label: 'Customer Portal',
                description: 'Customer self-service portal',
                path: '/classified-ads/customer-portal',
                icon: Globe
              }
            ]
          },
          {
            label: 'Email & Notifications',
            icon: Mail,
            submenu: [
              {
                label: 'Email Templates',
                description: 'Manage email templates and notifications',
                path: '/classified-ads/email-templates',
                icon: Mail
              },
              {
                label: 'Email Template Management',
                description: 'Advanced email template management and customization',
                path: '/classified-ads/email-template-management',
                icon: Mail
              },
              {
                label: 'Email Notifications',
                description: 'Configure email notification settings',
                path: '/classified-ads/email-notifications',
                icon: Bell
              }
            ]
          },
          {
            label: 'System & Settings',
            icon: Settings,
            submenu: [
              {
                label: 'Checkout Pages',
                description: 'View and manage all checkout page configurations for classifieds',
                path: '/classified-ads/checkout-pages',
                icon: ShoppingCart
              },
              {
                label: 'Create Checkout Page',
                description: 'Launch the classified checkout page setup wizard',
                path: '/classified-ads/checkout-pages/new',
                icon: Plus
              },
              {
                label: 'Checkout Flow Configuration',
                description: 'Configure and customize checkout workflows',
                path: '/classified-ads/checkout-flow-config',
                icon: ShoppingCart
              },
              {
                label: 'Integration Settings',
                description: 'Configure third-party integrations',
                path: '/classified-ads/integration-settings',
                icon: Settings
              },
              {
                label: 'System Monitoring',
                description: 'Monitor system health and performance',
                path: '/classified-ads/system-monitoring',
                icon: Activity
              }
            ]
          }
        ]
      },
    {
      label: 'Events',
      icon: Calendar,
      dropdown: 'events',
      items: [
        {
          label: 'Events Management',
          description: 'Manage events and event scheduling',
          path: '/events',
          icon: Calendar
        },
        {
          label: 'Sponsorships',
          description: 'Manage sponsorship opportunities and tracking',
          path: '/sponsorships',
          icon: Award
        },
        {
          label: 'Event Checkout',
          description: 'Ticket sales, QR codes, and event check-in system',
          path: '/event-checkout',
          icon: QrCode
        },
        {
          label: 'Mobile Check-In',
          description: 'Mobile app for scanning tickets and managing check-ins',
          path: '/mobile/check-in',
          icon: Smartphone
        },
        {
          label: 'Orders Dashboard',
          description: 'Manage event orders, refunds, and customer communication',
          path: '/admin/orders',
          icon: Package
        },
        {
          label: 'Sales Analytics',
          description: 'Event sales performance and financial reporting',
          path: '/admin/analytics/sales',
          icon: BarChart3
        },
        {
          label: 'Promo Codes',
          description: 'Create and manage promotional discount codes',
          path: '/admin/promo-codes',
          icon: Tag
        }
      ]
    },
    {
      label: 'Project Management',
      icon: FolderTree,
      dropdown: 'projectmanagement',
      items: [
        {
          label: 'Dashboard',
          description: 'Overview of projects and tasks',
          path: '/project-management',
          icon: BarChart
        },
        {
          label: 'Projects',
          description: 'Manage all projects',
          path: '/project-management/projects',
          icon: FolderOpen
        },
        {
          label: 'Portfolios',
          description: 'Group and manage related projects',
          path: '/project-management/portfolios',
          icon: Briefcase
        },
        {
          label: 'Tasks and Jobs',
          description: 'Manage all tasks and jobs',
          path: '/project-management/tasks',
          icon: FileCheck
        },
        {
          label: 'Tickets',
          description: 'Track and manage tickets',
          path: '/project-management/tickets',
          icon: Tag
        },
        {
          label: 'Timesheets',
          description: 'Track time and manage timesheets',
          path: '/project-management/timesheets',
          icon: Clock
        },
        {
          label: 'Team Management',
          description: 'Manage team members and assignments',
          path: '/project-management/team',
          icon: Users
        },
        {
          label: 'Analytics',
          description: 'Project and task analytics',
          path: '/project-management/analytics',
          icon: TrendingUp
        },
        {
          label: 'Gantt Chart',
          description: 'Timeline visualization of all tasks',
          path: '/project-management/gantt',
          icon: BarChart
        },
        {
          type: 'divider',
          label: 'Automation & Workflows'
        },
        {
          label: 'Automations',
          description: 'Create and manage automation rules',
          path: '/project-management/automation',
          icon: Zap
        },
        {
          label: 'Workflow Builder',
          description: 'Design custom workflows for projects',
          path: '/project-management/workflow-builder',
          icon: Workflow
        },
        {
          type: 'divider',
          label: 'Integrations & Resources'
        },
        {
          label: 'Integrations',
          description: 'Connect with external services and tools',
          path: '/project-management/integrations',
          icon: Plug
        },
        {
          label: 'Resource Allocation',
          description: 'Manage team resources and capacity',
          path: '/project-management/resource-allocation',
          icon: Network
        },
        {
          type: 'divider',
          label: 'Reports & Production'
        },
        {
          label: 'Report Builder',
          description: 'Create custom reports and analytics',
          path: '/project-management/reports',
          icon: BarChart3
        },
        {
          label: 'Production Jobs',
          description: 'Manage production jobs and workflows',
          path: '/project-management/production-jobs/filter',
          icon: Printer
        },
        {
          label: 'Edition Manager',
          description: 'Manage publication editions',
          path: '/project-management/editions',
          icon: BookMarked
        },
        {
          type: 'divider',
          label: 'Settings'
        },
        {
          label: 'Custom Fields',
          description: 'Manage custom field templates',
          path: '/project-management/settings/custom-fields',
          icon: Settings
        },
        {
          label: 'Terminology',
          description: 'Configure terminology settings',
          path: '/project-management/settings/terminology',
          icon: FileText
        },
        {
          label: 'Roles & Permissions',
          description: 'Manage roles and permissions',
          path: '/project-management/settings/roles',
          icon: Shield
        }
      ]
    },
    {
      label: 'Competitive Tracking',
      icon: CompetitiveIcon,
      dropdown: 'competitivetracking',
      items: [
        {
          label: 'Dashboard',
          description: 'Competitive advertising analytics and insights',
          path: '/competitive-tracking',
          icon: BarChart3
        },
        {
          label: 'Data Sources',
          description: 'Manage API connections and web scrapers',
          path: '/competitive-tracking/data-sources',
          icon: Plug
        },
        {
          label: 'Prospecting Lists',
          description: 'Generate and manage prospecting lists',
          path: '/competitive-tracking/prospecting',
          icon: Target
        },
        {
          label: 'Job Queue',
          description: 'Monitor and manage sync jobs',
          path: '/competitive-tracking/jobs',
          icon: RefreshCw
        },
        {
          label: 'Reports',
          description: 'Generate and export competitive tracking reports',
          path: '/competitive-tracking/reports',
          icon: FileText
        },
        {
          label: 'Settings',
          description: 'Configure competitive tracking preferences',
          path: '/competitive-tracking/settings',
          icon: Settings
        },
        {
          label: 'System Health',
          description: 'Monitor system health and performance',
          path: '/competitive-tracking/health',
          icon: Activity
        }
      ]
    },
    {
      label: 'New Features',
      icon: Sparkles,
      dropdown: 'newfeatures',
      items: [
        {
          label: 'Call Center',
          description: 'Call center management with dialing, prospects, and campaigns',
          path: '/call-center',
          icon: PhoneOutgoing
        },
        {
          label: 'Time Tracker',
          description: 'Track time with presets, imports, and analytics',
          path: '/time-tracking/presets',
          icon: Clock
        },
        {
          label: 'Rate Analyzer',
          description: 'Analyze and optimize pricing strategies',
          path: '/rate-analyzer',
          icon: Calculator
        }
      ]
    },
    {
      label: 'Lead Gen',
      icon: Network,
      dropdown: 'leadgen',
      items: [
        {
          label: 'Attribution',
          description: 'Multi-touch attribution analysis across marketing channels',
          path: '/lead-generation/attribution',
          icon: Network
        },
        {
          label: 'Expenses',
          description: 'Track and analyze marketing expenses by channel',
          path: '/lead-generation/expenses',
          icon: DollarSign
        },
        {
          label: 'Leads',
          description: 'Manage and track leads through the customer journey',
          path: '/lead-generation/leads',
          icon: Users
        },
        {
          label: 'Net Sales',
          description: 'Analyze net sales by rep, presenter, and opportunities',
          path: '/lead-generation/net-sales',
          icon: TrendingUp
        },
        {
          label: 'Opportunities',
          description: 'Track and manage sales opportunities',
          path: '/lead-generation/opportunities',
          icon: Target
        }
      ]
    },
    {
      label: 'Admin',
      icon: Settings,
      dropdown: 'admin',
      items: [
        {
          label: 'Custom Fields',
          description: 'Manage custom fields for all modules (Projects, ChargeBrite, Classified Ads)',
          path: '/admin/custom-fields',
          icon: Settings
        },
        {
          label: 'Billing Scenarios',
          description: 'Complete guide to subscription lifecycle billing scenarios',
          path: '/admin/subscription-billing-scenarios',
          icon: FileText
        },
        {
          label: 'Component Library',
          description: 'Complete inventory of all shared components',
          path: '/component-library',
          icon: FolderOpen
        }
      ]
    }
  ]
}, [isSaaS, isFeatureEnabled])

  // Memoized close handlers
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), [])
  const closeDropdown = useCallback(() => setActiveDropdown(null), [])

  return (
    <nav className="bg-gradient-to-r from-ocean-700 via-ocean-600 to-ocean-500 h-14 shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo/Brand Section */}
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault()
                window.location.href = '/'
              }}
              className="flex items-center space-x-2 text-white hover:text-ocean-100 transition-colors"
            >
              <Waves className="h-6 w-6" />
              <span className="font-bold text-lg hidden sm:block">ChargeBrite 2.0</span>
              <span className="font-bold text-lg sm:hidden">CB 2.0</span>
            </Link>
            
            {/* Chargebrite Dropdown */}
            <div className="relative navbar-dropdown">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  toggleDropdown('chargebrite')
                }}
                className={`navbar-dropdown-trigger flex items-center space-x-1 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${activeDropdown === 'chargebrite' || isDropdownActive('chargebrite')
                    ? 'bg-white/20 text-white'
                    : 'text-white hover:bg-white/10'
                  }`}
              >
                <span>Chargebrite</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${activeDropdown === 'chargebrite' ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Dropdown Menu */}
              {activeDropdown === 'chargebrite' && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  {navigationItems.find(item => item.dropdown === 'chargebrite')?.items.map((dropdownItem, index) => (
                    <DropdownItem
                      key={dropdownItem.path || `divider-${index}`}
                      item={dropdownItem}
                      isActive={dropdownItem.path ? isActive(dropdownItem.path) : false}
                      onClose={closeDropdown}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 flex-1 justify-center">
            {/* Direct Links and Dropdowns */}
            {navigationItems.filter(item => item.dropdown !== 'admin' && item.dropdown !== 'chargebrite').map((item) =>
              item.path ? (
                // Direct link (no dropdown)
                <NavLink
                  key={item.label}
                  to={item.path}
                  isActive={isActive(item.path)}
                  onClick={closeMobileMenu}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              ) : (
                // Dropdown menu
                <div key={item.label} className="relative navbar-dropdown">
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      toggleDropdown(item.dropdown)
                    }}
                    className={`navbar-dropdown-trigger flex items-center space-x-1 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${activeDropdown === item.dropdown || isDropdownActive(item.dropdown)
                        ? 'bg-white/20 text-white'
                        : 'text-white hover:bg-white/10'
                      }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${activeDropdown === item.dropdown ? 'rotate-180' : ''
                        }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === item.dropdown && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                      {item.items.map((dropdownItem, index) => (
                        <DropdownItem
                          key={dropdownItem.path || `divider-${index}`}
                          item={dropdownItem}
                          isActive={dropdownItem.path ? isActive(dropdownItem.path) : false}
                          onClose={closeDropdown}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}


          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Database Icon */}
            <button className="p-2 text-white hover:bg-white/10 rounded-sm transition-colors" title="Database">
              <Database className="h-4 w-4" />
            </button>

            {/* Search Button */}
            <button className="p-2 text-white hover:bg-white/10 rounded-sm transition-colors" title="Search">
              <Search className="h-4 w-4" />
            </button>

            {/* Comparison Badge */}
            {location.pathname.startsWith('/classified-ads') && (
              <Link
                to="/classified-ads/compare"
                className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-sm transition-colors relative"
                title="Compare Ads"
              >
                <GitCompare className="h-4 w-4" />
                {(() => {
                  try {
                    const stored = localStorage.getItem('classified-ads-comparison')
                    if (stored) {
                      const items = JSON.parse(stored)
                      if (items.length > 0) {
                        return (
                          <span className="absolute -top-1 -right-1 h-4 w-4 bg-ocean-600 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                            {items.length}
                          </span>
                        )
                      }
                    }
                  } catch (e) {
                    // Ignore errors
                  }
                  return null
                })()}
              </Link>
            )}

            {/* Notifications */}
            <button className="p-2 text-white hover:bg-white/10 rounded-sm transition-colors relative" title="Notifications">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-ocean-600"></span>
            </button>

            {/* Settings */}
            <button className="p-2 text-white hover:bg-white/10 rounded-sm transition-colors" title="Settings">
              <Settings className="h-4 w-4" />
            </button>

            {/* Admin Dropdown - Moved to far right */}
            {navigationItems.filter(item => item.dropdown === 'admin').map((item) => (
              <div key={item.label} className="relative navbar-dropdown">
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toggleDropdown(item.dropdown)
                  }}
                  className={`navbar-dropdown-trigger flex items-center space-x-1 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${activeDropdown === item.dropdown || isDropdownActive(item.dropdown)
                      ? 'bg-white/20 text-white'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${activeDropdown === item.dropdown ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {/* Dropdown Menu - Positioned to the right */}
                {activeDropdown === item.dropdown && (
                  <div className="absolute top-full right-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                    {item.items.map((dropdownItem, index) => (
                      <DropdownItem
                        key={dropdownItem.path || `divider-${index}`}
                        item={dropdownItem}
                        isActive={dropdownItem.path ? isActive(dropdownItem.path) : false}
                        onClose={closeDropdown}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* User Profile */}
            <div className="relative navbar-dropdown">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  toggleDropdown('profile')
                }}
                className={`navbar-dropdown-trigger flex items-center space-x-2 px-3 py-2 rounded-sm transition-colors ${activeDropdown === 'profile'
                    ? 'bg-white/20 text-white'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  }`}
              >
                <div className="h-6 w-6 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <span className="hidden sm:block text-sm">John Doe</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${activeDropdown === 'profile' ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Profile Dropdown */}
              {activeDropdown === 'profile' && (
                <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <Link
                    to="/profile"
                    onClick={(e) => {
                      e.preventDefault()
                      closeDropdown()
                      window.location.href = '/profile'
                    }}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={(e) => {
                      e.preventDefault()
                      closeDropdown()
                      window.location.href = '/settings'
                    }}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                  <hr className="my-1" />
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors w-full text-left">
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-sm transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-14 left-0 right-0 bg-gradient-to-b from-ocean-700 to-ocean-500 border-t border-white/20">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) =>
                item.path ? (
                  // Direct link (no dropdown)
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      setIsMobileMenuOpen(false)
                      window.location.href = item.path
                    }}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-sm transition-colors ${isActive(item.path)
                        ? 'bg-white/20 text-white'
                        : 'text-white hover:bg-white/10'
                      }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  // Dropdown menu
                  <div key={item.label}>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        toggleDropdown(item.dropdown)
                      }}
                      className={`flex items-center justify-between w-full px-3 py-2 rounded-sm transition-colors ${activeDropdown === item.dropdown || isDropdownActive(item.dropdown)
                          ? 'bg-white/20 text-white'
                          : 'text-white hover:bg-white/10'
                        }`}
                    >
                      <div className="flex items-center space-x-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </div>
                      <ChevronDown
                        className={`h-3 w-3 transition-transform ${activeDropdown === item.dropdown ? 'rotate-180' : ''
                          }`}
                      />
                    </button>

                    {activeDropdown === item.dropdown && (
                      <div className="ml-6 space-y-1">
                        {item.items.map((dropdownItem, index) => {
                          // Handle divider items in mobile menu
                          if (dropdownItem.type === 'divider') {
                            return (
                              <div key={`divider-${index}`} className="px-3 py-2 border-t border-white/20 mt-2 mb-1">
                                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">
                                  {dropdownItem.label}
                                </span>
                              </div>
                            )
                          }
                          
                          // Regular menu item
                          return (
                            <Link
                              key={dropdownItem.path}
                              to={dropdownItem.path}
                              onClick={(e) => {
                                e.preventDefault()
                                setActiveDropdown(null)
                                setIsMobileMenuOpen(false)
                                window.location.href = dropdownItem.path
                              }}
                              className={`flex items-center space-x-2 px-3 py-2 rounded-sm transition-colors ${isActive(dropdownItem.path)
                                  ? 'bg-white/20 text-white'
                                  : 'text-white hover:bg-white/10'
                                }`}
                            >
                              <dropdownItem.icon className="h-4 w-4 flex-shrink-0" />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium">{dropdownItem.label}</span>
                                <span className="text-xs opacity-75">{dropdownItem.description}</span>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                ))}


            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
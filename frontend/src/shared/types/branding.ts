/**
 * Publisher Branding Types
 * Defines the structure for multi-tenant branding customization
 */

export interface PublisherBranding {
  id: string;
  publisherId: string;
  organizationName: string;
  
  // Logo and Visual Identity
  logoUrl?: string;
  logoAltText?: string;
  faviconUrl?: string;
  
  // Color Scheme
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  textSecondaryColor: string;
  borderColor: string;
  
  // Typography
  fontFamily: string;
  headingFontFamily?: string;
  
  // Custom Styling
  customCSS?: string;
  customHeaderHTML?: string;
  customFooterHTML?: string;
  
  // Portal Configuration
  portalTitle: string;
  portalDescription?: string;
  supportEmail?: string;
  supportPhone?: string;
  
  // Feature Flags
  showPoweredBy: boolean;
  allowCustomCSS: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface BrandingTheme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
  typography: {
    fontFamily: string;
    headingFontFamily?: string;
  };
  customCSS?: string;
}

export interface BrandingOverride {
  publisherId: string;
  cssVariables: Record<string, string>;
  logoUrl?: string;
  faviconUrl?: string;
  customCSS?: string;
}

export interface BrandingConfig {
  publisherId: string;
  branding: PublisherBranding;
  theme: BrandingTheme;
  overrides: BrandingOverride;
}

// Default branding for fallback
export const DEFAULT_BRANDING: PublisherBranding = {
  id: 'default',
  publisherId: 'default',
  organizationName: 'Magazine Manager Kiro',
  primaryColor: 'var(--color-ocean-800)',
  secondaryColor: 'var(--color-ocean-600)',
  accentColor: 'var(--color-ocean-500)',
  backgroundColor: 'rgb(255, 255, 255)',
  surfaceColor: 'var(--color-gray-50)',
  textColor: 'var(--color-gray-900)',
  textSecondaryColor: 'var(--color-gray-600)',
  borderColor: 'var(--color-gray-200)',
  fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
  headingFontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
  portalTitle: 'Customer Portal',
  portalDescription: 'Manage your account and subscriptions',
  showPoweredBy: true,
  allowCustomCSS: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

// Predefined color schemes for quick setup
export const BRANDING_PRESETS = {
  ocean: {
    name: 'Ocean Blue',
    primaryColor: '#075985',
    secondaryColor: '#0284c7',
    accentColor: '#0ea5e9',
  },
  forest: {
    name: 'Forest Green',
    primaryColor: '#166534',
    secondaryColor: '#16a34a',
    accentColor: '#22c55e',
  },
  sunset: {
    name: 'Sunset Orange',
    primaryColor: '#c2410c',
    secondaryColor: '#ea580c',
    accentColor: '#f97316',
  },
  royal: {
    name: 'Royal Purple',
    primaryColor: '#7c2d12',
    secondaryColor: '#a855f7',
    accentColor: '#c084fc',
  },
  slate: {
    name: 'Professional Slate',
    primaryColor: '#1e293b',
    secondaryColor: '#475569',
    accentColor: '#64748b',
  },
} as const;

export type BrandingPreset = keyof typeof BRANDING_PRESETS;




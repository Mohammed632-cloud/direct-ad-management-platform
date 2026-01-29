/**
 * Publisher Branding Provider
 * Context provider for managing multi-tenant branding across the application
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  PublisherBranding, 
  BrandingConfig, 
  BrandingTheme,
  BrandingPreset
} from '../types/branding';
import { brandingService } from '../services/brandingService';

interface PublisherBrandingContextType {
  // Current branding state
  branding: PublisherBranding | null;
  theme: BrandingTheme | null;
  config: BrandingConfig | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadBranding: (publisherId: string) => Promise<void>;
  updateBranding: (updates: Partial<PublisherBranding>) => Promise<void>;
  applyPreset: (preset: string) => Promise<void>;
  resetBranding: () => void;
  
  // Utilities
  getBrandingValue: (key: keyof PublisherBranding) => string | undefined;
  isBrandingLoaded: boolean;
}

const PublisherBrandingContext = createContext<PublisherBrandingContextType | undefined>(undefined);

interface PublisherBrandingProviderProps {
  children: ReactNode;
  publisherId?: string;
  autoLoad?: boolean;
}

const PublisherBrandingProviderComponent: React.FC<PublisherBrandingProviderProps> = ({
  children,
  publisherId,
  autoLoad = true,
}) => {
  const [branding, setBranding] = useState<PublisherBranding | null>(null);
  const [theme, setTheme] = useState<BrandingTheme | null>(null);
  const [config, setConfig] = useState<BrandingConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPublisherId, setCurrentPublisherId] = useState<string | undefined>(publisherId);

  // Load branding configuration
  const loadBranding = React.useCallback(async (publisherId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const brandingConfig = await brandingService.getBrandingConfig(publisherId);
      
      setConfig(brandingConfig);
      setBranding(brandingConfig.branding);
      setTheme(brandingConfig.theme);
      setCurrentPublisherId(publisherId);
      
      // Apply branding to the page
      brandingService.applyBranding(brandingConfig);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load branding';
      setError(errorMessage);
      console.error('Failed to load publisher branding:', err);
      
      // Fallback to default branding
      const defaultConfig = await brandingService.getBrandingConfig('default');
      setConfig(defaultConfig);
      setBranding(defaultConfig.branding);
      setTheme(defaultConfig.theme);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update branding configuration
  const updateBranding = React.useCallback(async (updates: Partial<PublisherBranding>) => {
    if (!currentPublisherId) {
      throw new Error('No publisher ID set');
    }

    setIsLoading(true);
    setError(null);
    
    try {
      await brandingService.updateBranding(currentPublisherId, updates);
      
      // Reload the full configuration
      await loadBranding(currentPublisherId);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update branding';
      setError(errorMessage);
      console.error('Failed to update publisher branding:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [currentPublisherId, loadBranding]);

  // Apply a branding preset
  const applyPreset = React.useCallback(async (preset: string) => {
    if (!currentPublisherId) {
      throw new Error('No publisher ID set');
    }

    try {
      await brandingService.applyPreset(currentPublisherId, preset as BrandingPreset);
      await loadBranding(currentPublisherId);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to apply preset';
      setError(errorMessage);
      console.error('Failed to apply branding preset:', err);
      throw err;
    }
  }, [currentPublisherId, loadBranding]);

  // Reset branding to default
  const resetBranding = React.useCallback(() => {
    if (currentPublisherId) {
      brandingService.removeBranding(currentPublisherId);
    }
    
    setBranding(null);
    setTheme(null);
    setConfig(null);
    setCurrentPublisherId(undefined);
    setError(null);
  }, [currentPublisherId]);

  // Get a specific branding value
  const getBrandingValue = React.useCallback((key: keyof PublisherBranding): string | undefined => {
    return branding?.[key] as string | undefined;
  }, [branding]);

  // Auto-load branding when publisherId changes
  useEffect(() => {
    if (autoLoad && publisherId && publisherId !== currentPublisherId) {
      loadBranding(publisherId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publisherId, autoLoad, currentPublisherId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (currentPublisherId) {
        brandingService.removeBranding(currentPublisherId);
      }
    };
  }, [currentPublisherId]);

  const contextValue: PublisherBrandingContextType = React.useMemo(() => ({
    branding,
    theme,
    config,
    isLoading,
    error,
    loadBranding,
    updateBranding,
    applyPreset,
    resetBranding,
    getBrandingValue,
    isBrandingLoaded: !!branding,
  }), [
    branding,
    theme,
    config,
    isLoading,
    error,
    loadBranding,
    updateBranding,
    applyPreset,
    resetBranding,
    getBrandingValue,
  ]);

  return (
    <PublisherBrandingContext.Provider value={contextValue}>
      {children}
    </PublisherBrandingContext.Provider>
  );
};

PublisherBrandingProviderComponent.displayName = 'PublisherBrandingProvider';

export const PublisherBrandingProvider = React.memo(PublisherBrandingProviderComponent);

// Hook to use the branding context
export const usePublisherBranding = (): PublisherBrandingContextType => {
  const context = useContext(PublisherBrandingContext);
  
  if (context === undefined) {
    throw new Error('usePublisherBranding must be used within a PublisherBrandingProvider');
  }
  
  return context;
};

// Hook for components that need branding but can work without it
export const useOptionalPublisherBranding = (): PublisherBrandingContextType | null => {
  const context = useContext(PublisherBrandingContext);
  return context || null;
};

// Higher-order component for pages that require branding
export const withPublisherBranding = <P extends object>(
  Component: React.ComponentType<P>,
  options: { 
    requireBranding?: boolean;
    fallbackComponent?: React.ComponentType<P>;
  } = {}
) => {
  const { requireBranding = true, fallbackComponent: FallbackComponent } = options;
  
  return (props: P) => {
    const { branding, isLoading, error } = useOptionalPublisherBranding() || {};
    
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ocean-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading branding...</p>
          </div>
        </div>
      );
    }
    
    if (requireBranding && !branding) {
      if (FallbackComponent) {
        return <FallbackComponent {...props} />;
      }
      
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="h-12 w-12 text-red-600 mx-auto mb-4">⚠️</div>
            <p className="text-gray-900 font-semibold">Branding not configured</p>
            <p className="text-gray-600">Please configure publisher branding to access this portal.</p>
          </div>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="h-12 w-12 text-red-600 mx-auto mb-4">❌</div>
            <p className="text-gray-900 font-semibold">Branding Error</p>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      );
    }
    
    return <Component {...props} />;
  };
};

export default PublisherBrandingProvider;




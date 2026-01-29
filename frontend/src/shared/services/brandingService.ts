/**
 * Publisher Branding Service
 * Handles multi-tenant branding configuration and theme management
 */

import { 
  PublisherBranding, 
  BrandingConfig, 
  BrandingTheme, 
  BrandingOverride,
  DEFAULT_BRANDING,
  BRANDING_PRESETS,
  BrandingPreset 
} from '../types/branding';

class BrandingService {
  private brandingCache = new Map<string, BrandingConfig>();
  private cssOverrides = new Map<string, string>();

  /**
   * Get branding configuration for a publisher
   */
  async getBrandingConfig(publisherId: string): Promise<BrandingConfig> {
    // Check cache first
    if (this.brandingCache.has(publisherId)) {
      return this.brandingCache.get(publisherId)!;
    }

    try {
      // In production, this would fetch from your API
      const branding = await this.fetchPublisherBranding(publisherId);
      const theme = this.createThemeFromBranding(branding);
      const overrides = this.createOverridesFromBranding(branding);

      const config: BrandingConfig = {
        publisherId,
        branding,
        theme,
        overrides,
      };

      // Cache the configuration
      this.brandingCache.set(publisherId, config);
      return config;
    } catch (error) {
      console.warn(`Failed to load branding for publisher ${publisherId}, using default:`, error);
      return this.getDefaultBrandingConfig(publisherId);
    }
  }

  /**
   * Apply branding to the current page
   */
  applyBranding(config: BrandingConfig): void {
    const { overrides, branding } = config;
    
    // Apply CSS custom property overrides
    this.applyCSSOverrides(overrides.cssVariables);
    
    // Apply custom CSS if allowed
    if (branding.allowCustomCSS && branding.customCSS) {
      this.applyCustomCSS(branding.customCSS, config.publisherId);
    }
    
    // Update favicon
    if (branding.faviconUrl) {
      this.updateFavicon(branding.faviconUrl);
    }
    
    // Update page title
    if (branding.portalTitle) {
      document.title = `${branding.portalTitle} - ${branding.organizationName}`;
    }
  }

  /**
   * Remove branding overrides
   */
  removeBranding(publisherId: string): void {
    // Remove CSS overrides
    this.removeCSSOverrides();
    
    // Remove custom CSS
    this.removeCustomCSS(publisherId);
    
    // Reset favicon
    this.resetFavicon();
    
    // Clear cache
    this.brandingCache.delete(publisherId);
  }

  /**
   * Update branding configuration
   */
  async updateBranding(publisherId: string, updates: Partial<PublisherBranding>): Promise<PublisherBranding> {
    try {
      // In production, this would call your API
      const updatedBranding = await this.updatePublisherBranding(publisherId, updates);
      
      // Clear cache to force reload
      this.brandingCache.delete(publisherId);
      
      return updatedBranding;
    } catch (error) {
      console.error('Failed to update branding:', error);
      throw error;
    }
  }

  /**
   * Get branding presets for quick setup
   */
  getBrandingPresets(): typeof BRANDING_PRESETS {
    return BRANDING_PRESETS;
  }

  /**
   * Apply a branding preset
   */
  async applyPreset(publisherId: string, preset: BrandingPreset): Promise<PublisherBranding> {
    const presetColors = BRANDING_PRESETS[preset];
    
    const updates: Partial<PublisherBranding> = {
      primaryColor: presetColors.primaryColor,
      secondaryColor: presetColors.secondaryColor,
      accentColor: presetColors.accentColor,
    };

    return this.updateBranding(publisherId, updates);
  }

  // Private methods

  private async fetchPublisherBranding(publisherId: string): Promise<PublisherBranding> {
    // Mock implementation - replace with actual API call
    const mockBranding: PublisherBranding = {
      id: `branding-${publisherId}`,
      publisherId,
      organizationName: `Publisher ${publisherId}`,
      logoUrl: `https://via.placeholder.com/200x60/075985/ffffff?text=${encodeURIComponent(`Publisher ${publisherId}`)}`,
      primaryColor: '#075985',
      secondaryColor: '#0284c7',
      accentColor: '#0ea5e9',
      backgroundColor: 'rgb(255, 255, 255)',
      surfaceColor: 'rgb(249, 250, 251)',
      textColor: 'rgb(17, 24, 39)',
      textSecondaryColor: 'rgb(107, 114, 128)',
      borderColor: 'rgb(229, 231, 235)',
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      portalTitle: 'Customer Portal',
      portalDescription: 'Manage your account and subscriptions',
      showPoweredBy: true,
      allowCustomCSS: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockBranding;
  }

  private async updatePublisherBranding(publisherId: string, updates: Partial<PublisherBranding>): Promise<PublisherBranding> {
    // Mock implementation - replace with actual API call
    const current = await this.fetchPublisherBranding(publisherId);
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date(),
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));
    return updated;
  }

  private createThemeFromBranding(branding: PublisherBranding): BrandingTheme {
    return {
      name: `${branding.organizationName} Theme`,
      colors: {
        primary: branding.primaryColor,
        secondary: branding.secondaryColor,
        accent: branding.accentColor,
        background: branding.backgroundColor,
        surface: branding.surfaceColor,
        text: branding.textColor,
        textSecondary: branding.textSecondaryColor,
        border: branding.borderColor,
      },
      typography: {
        fontFamily: branding.fontFamily,
        headingFontFamily: branding.headingFontFamily,
      },
      customCSS: branding.customCSS,
    };
  }

  private createOverridesFromBranding(branding: PublisherBranding): BrandingOverride {
    return {
      publisherId: branding.publisherId,
      cssVariables: {
        '--brand-primary': branding.primaryColor,
        '--brand-secondary': branding.secondaryColor,
        '--brand-accent': branding.accentColor,
        '--brand-background': branding.backgroundColor,
        '--brand-surface': branding.surfaceColor,
        '--brand-text': branding.textColor,
        '--brand-text-secondary': branding.textSecondaryColor,
        '--brand-border': branding.borderColor,
        '--brand-font-family': branding.fontFamily,
        '--brand-heading-font-family': branding.headingFontFamily || branding.fontFamily,
      },
      logoUrl: branding.logoUrl,
      faviconUrl: branding.faviconUrl,
      customCSS: branding.customCSS,
    };
  }

  private getDefaultBrandingConfig(publisherId: string): BrandingConfig {
    const defaultBranding = { ...DEFAULT_BRANDING, publisherId };
    const theme = this.createThemeFromBranding(defaultBranding);
    const overrides = this.createOverridesFromBranding(defaultBranding);

    return {
      publisherId,
      branding: defaultBranding,
      theme,
      overrides,
    };
  }

  private applyCSSOverrides(variables: Record<string, string>): void {
    const root = document.documentElement;
    
    Object.entries(variables).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }

  private removeCSSOverrides(): void {
    const root = document.documentElement;
    const brandProperties = [
      '--brand-primary',
      '--brand-secondary',
      '--brand-accent',
      '--brand-background',
      '--brand-surface',
      '--brand-text',
      '--brand-text-secondary',
      '--brand-border',
      '--brand-font-family',
      '--brand-heading-font-family',
    ];

    brandProperties.forEach(property => {
      root.style.removeProperty(property);
    });
  }

  private applyCustomCSS(css: string, publisherId: string): void {
    const styleId = `branding-custom-${publisherId}`;
    
    // Remove existing custom CSS
    this.removeCustomCSS(publisherId);
    
    // Create new style element
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = css;
    
    document.head.appendChild(style);
    this.cssOverrides.set(publisherId, styleId);
  }

  private removeCustomCSS(publisherId: string): void {
    const styleId = this.cssOverrides.get(publisherId);
    if (styleId) {
      const existingStyle = document.getElementById(styleId);
      if (existingStyle) {
        existingStyle.remove();
      }
      this.cssOverrides.delete(publisherId);
    }
  }

  private updateFavicon(faviconUrl: string): void {
    const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (link) {
      link.href = faviconUrl;
    } else {
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.href = faviconUrl;
      document.head.appendChild(newLink);
    }
  }

  private resetFavicon(): void {
    const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (link) {
      link.href = '/favicon.ico';
    }
  }
}

// Export singleton instance
export const brandingService = new BrandingService();
export default brandingService;




import { CardConfig } from '../components/ui/StatsCard';

/**
 * Generic stats configuration loader
 * This utility helps load and manage stats card configurations
 */
export class StatsConfigLoader {
  /**
   * Load configuration from a JSON object
   * @param config - The configuration object
   * @param type - The type of stats to load (e.g., 'opportunity', 'proposal')
   * @returns Array of card configurations
   */
  static loadConfig(config: Record<string, CardConfig[]>, type: string): CardConfig[] {
    return config[type] || [];
  }

  /**
   * Create a card configuration programmatically
   * @param title - Display title for the card
   * @param valueKey - Key to extract value from stats data
   * @param description - Description text for the card
   * @param icon - Icon name (must exist in iconMap)
   * @param numberColor - Tailwind color class for the number
   * @param bgColor - Tailwind background color class for the icon
   * @returns Card configuration object
   */
  static createCardConfig(
    title: string,
    valueKey: string,
    description: string,
    icon: string,
    numberColor: string = 'text-blue-400',
    bgColor: string = 'bg-blue-50'
  ): CardConfig {
    return {
      title,
      valueKey,
      description,
      icon,
      numberColor,
      bgColor,
    };
  }

  /**
   * Create multiple card configurations at once
   * @param configs - Array of configuration parameters
   * @returns Array of card configurations
   */
  static createMultipleConfigs(
    configs: Array<{
      title: string;
      valueKey: string;
      description: string;
      icon: string;
      numberColor?: string;
      bgColor?: string;
    }>
  ): CardConfig[] {
    return configs.map(config => 
      this.createCardConfig(
        config.title,
        config.valueKey,
        config.description,
        config.icon,
        config.numberColor,
        config.bgColor
      )
    );
  }
}
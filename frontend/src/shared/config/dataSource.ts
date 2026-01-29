/**
 * Data Source Configuration
 * 
 * Controls whether the app uses real database data or mock data
 * Toggle this during development based on your setup
 */

/**
 * Get GraphQL endpoint based on environment
 * Uses direct connection to GraphQL server (no proxy)
 */
const getGraphQLEndpoint = (): string => {
  // Use environment variable if set (with safe access)
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GRAPHQL_ENDPOINT) {
    return import.meta.env.VITE_GRAPHQL_ENDPOINT;
  }
  
  // Default to direct connection to local GraphQL server
  return 'http://localhost:4000/graphql';
};

export const DATA_SOURCE_CONFIG = {
  // Set to 'graphql' to use real database via GraphQL API
  // Set to 'mock' to use in-memory mock data for development
  mode: 'graphql' as 'graphql' | 'mock',  // ✅ Using GraphQL with Smokefeature12 database
  
  // GraphQL endpoint configuration
  graphql: {
    endpoint: getGraphQLEndpoint(),  // Direct connection to http://localhost:4000/graphql
    // Authentication will be handled here in the future
    requiresAuth: false  // Changed to false for local development
  },
  
  // Mock data configuration
  mock: {
    autoInitialize: true,
    useLocalStorage: false
  }
};

/**
 * Check if we should use GraphQL
 */
export const useGraphQL = () => DATA_SOURCE_CONFIG.mode === 'graphql';

/**
 * Check if we should use mock data
 */
export const useMockData = () => DATA_SOURCE_CONFIG.mode === 'mock';


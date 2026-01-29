/**
 * Lazy-loaded Heavy Components
 * 
 * This module provides lazy-loaded wrappers for heavy third-party libraries
 * to optimize initial bundle size and improve app load time.
 * 
 * Benefits:
 * - Charts (recharts): ~150KB saved from initial load
 * - PDF Export (jspdf): ~100KB saved from initial load
 * - Excel Export (xlsx): ~80KB saved from initial load
 * 
 * Total potential savings: ~330KB+ from initial bundle
 */

// Chart components
export {
  LazyLineChart,
  LazyBarChart,
  LazyPieChart,
  LazyAreaChart,
  LazyComposedChart,
  LazyScatterChart,
  LazyRadarChart,
  LazyRadialBarChart,
  LazyLine,
  LazyBar,
  LazyArea,
  LazyXAxis,
  LazyYAxis,
  LazyCartesianGrid,
  LazyTooltip,
  LazyLegend,
  LazyResponsiveContainer,
  LazyCell,
  LazyPie,
} from './LazyChart'

export type {
  LineChartProps,
  BarChartProps,
  PieChartProps,
  AreaChartProps,
} from './LazyChart'

// PDF Export components
export {
  LazyPDFExport,
  useLazyPDFExport,
} from './LazyPDFExport'

// Excel Export components
export {
  LazyExcelExport,
  useLazyExcelExport,
  exportDataToExcel,
} from './LazyExcelExport'


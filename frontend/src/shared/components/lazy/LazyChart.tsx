/**
 * Lazy-loaded Chart Component Wrapper
 * Dynamically imports recharts only when charts are actually rendered
 * This saves ~150KB+ from the initial bundle
 * 
 * Fixed: Removed problematic .then() pattern that caused "Cannot convert object to primitive value" errors
 * Now uses proper wrapper components with default exports
 */
import { lazy, Suspense, ComponentType } from 'react'
import { Loader2 } from 'lucide-react'

// Helper function to create lazy-loaded wrapper components for recharts named exports
// This avoids the problematic .then() pattern that causes primitive conversion errors
function createLazyRechartsComponent<T extends ComponentType<any>>(
  importFn: () => Promise<{ [key: string]: _T }>,
  componentName: string
) {
  return lazy(async () => {
    const mod = await importFn()
    const Component = mod[componentName]
    if (!Component) {
      throw new Error(`Component ${componentName} not found in recharts module`)
    }
    // Return a wrapper component as default export
    return {
      default: Component as T
    }
  })
}

// Lazy load recharts components using safe wrapper pattern
const LineChart = createLazyRechartsComponent(() => import('recharts'), 'LineChart')
const BarChart = createLazyRechartsComponent(() => import('recharts'), 'BarChart')
const PieChart = createLazyRechartsComponent(() => import('recharts'), 'PieChart')
const AreaChart = createLazyRechartsComponent(() => import('recharts'), 'AreaChart')
const ComposedChart = createLazyRechartsComponent(() => import('recharts'), 'ComposedChart')
const ScatterChart = createLazyRechartsComponent(() => import('recharts'), 'ScatterChart')
const RadarChart = createLazyRechartsComponent(() => import('recharts'), 'RadarChart')
const RadialBarChart = createLazyRechartsComponent(() => import('recharts'), 'RadialBarChart')

// Lazy load chart components
const Line = createLazyRechartsComponent(() => import('recharts'), 'Line')
const Bar = createLazyRechartsComponent(() => import('recharts'), 'Bar')
const Area = createLazyRechartsComponent(() => import('recharts'), 'Area')
const XAxis = createLazyRechartsComponent(() => import('recharts'), 'XAxis')
const YAxis = createLazyRechartsComponent(() => import('recharts'), 'YAxis')
const CartesianGrid = createLazyRechartsComponent(() => import('recharts'), 'CartesianGrid')
const Tooltip = createLazyRechartsComponent(() => import('recharts'), 'Tooltip')
const Legend = createLazyRechartsComponent(() => import('recharts'), 'Legend')
const ResponsiveContainer = createLazyRechartsComponent(() => import('recharts'), 'ResponsiveContainer')
const Cell = createLazyRechartsComponent(() => import('recharts'), 'Cell')
const Pie = createLazyRechartsComponent(() => import('recharts'), 'Pie')

// Loading fallback component
const ChartLoader = () => (
  <div 
    className="flex items-center justify-center w-full h-full min-h-[200px]" 
    style={{ 
      background: 'var(--color-gray-50)',
      borderRadius: 'var(--radius-md)'
    }}
  >
    <div className="flex flex-col items-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin" style={{ color: 'var(--color-ocean-600)' }} />
      <p className="text-sm" style={{ color: 'var(--color-gray-600)' }}>Loading chart...</p>
    </div>
  </div>
)

// Wrapper component factory
function createLazyChartComponent<T>(Component: ComponentType<T>) {
  return function LazyComponent(props: T) {
    return (
      <Suspense fallback={<ChartLoader />}>
        <Component {...props} />
      </Suspense>
    )
  }
}

// Export lazy-wrapped components
export const LazyLineChart = createLazyChartComponent(LineChart)
export const LazyBarChart = createLazyChartComponent(BarChart)
export const LazyPieChart = createLazyChartComponent(PieChart)
export const LazyAreaChart = createLazyChartComponent(AreaChart)
export const LazyComposedChart = createLazyChartComponent(ComposedChart)
export const LazyScatterChart = createLazyChartComponent(ScatterChart)
export const LazyRadarChart = createLazyChartComponent(RadarChart)
export const LazyRadialBarChart = createLazyChartComponent(RadialBarChart)

export const LazyLine = createLazyChartComponent(Line)
export const LazyBar = createLazyChartComponent(Bar)
export const LazyArea = createLazyChartComponent(Area)
export const LazyXAxis = createLazyChartComponent(XAxis)
export const LazyYAxis = createLazyChartComponent(YAxis)
export const LazyCartesianGrid = createLazyChartComponent(CartesianGrid)
export const LazyTooltip = createLazyChartComponent(Tooltip)
export const LazyLegend = createLazyChartComponent(Legend)
export const LazyResponsiveContainer = createLazyChartComponent(ResponsiveContainer)
export const LazyCell = createLazyChartComponent(Cell)
export const LazyPie = createLazyChartComponent(Pie)

// Re-export types for convenience
export type { LineChartProps, BarChartProps, PieChartProps, AreaChartProps } from 'recharts'


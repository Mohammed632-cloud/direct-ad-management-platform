import React, { useState } from 'react'
import { EnhancedTableFooter } from './EnhancedTableFooter'
import { CompactTableFooter } from './CompactTableFooter'
import { Pagination } from './Pagination'
import { Button } from './button'
import { Card, CardContent, CardHeader, CardTitle } from './card'

export const FooterShowcase: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const [selectedCount, setSelectedCount] = useState(0)
  const [hasActiveFilters, setHasActiveFilters] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const totalItems = 1247
  const totalPages = Math.ceil(totalItems / pageSize)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  const handleExport = () => {
    setIsExporting(true)
    setTimeout(() => setIsExporting(false), 2000)
  }

  const handleResetFilters = () => {
    setHasActiveFilters(false)
    setCurrentPage(1)
  }

  const handleClearSelection = () => {
    setSelectedCount(0)
  }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Table Footer Showcase</h1>
        <p className="text-gray-600">
          Different footer designs for data tables with proper justification, pagination, and modern styling.
        </p>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Demo Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button
              variant={selectedCount > 0 ? "default" : "outline"}
              onClick={() => setSelectedCount(selectedCount > 0 ? 0 : 15)}
            >
              {selectedCount > 0 ? "Clear Selection" : "Select 15 Items"}
            </Button>
            <Button
              variant={hasActiveFilters ? "default" : "outline"}
              onClick={() => setHasActiveFilters(!hasActiveFilters)}
            >
              {hasActiveFilters ? "Clear Filters" : "Add Active Filters"}
            </Button>
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.floor(Math.random() * totalPages) + 1)}
            >
              Random Page
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Footer - Full Featured */}
      <Card>
        <CardHeader>
          <CardTitle>Enhanced Footer - Full Featured</CardTitle>
          <p className="text-sm text-gray-600">
            Complete footer with all features: pagination, selection info, filters, actions
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <EnhancedTableFooter
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            selectedCount={selectedCount}
            onClearSelection={handleClearSelection}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            onRefresh={handleRefresh}
            onExport={handleExport}
            isRefreshing={isRefreshing}
            isExporting={isExporting}
            variant="default"
          />
        </CardContent>
      </Card>

      {/* Enhanced Footer - Compact */}
      <Card>
        <CardHeader>
          <CardTitle>Enhanced Footer - Compact</CardTitle>
          <p className="text-sm text-gray-600">
            Same features but with more compact spacing and smaller buttons
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <EnhancedTableFooter
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            selectedCount={selectedCount}
            onClearSelection={handleClearSelection}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            onRefresh={handleRefresh}
            onExport={handleExport}
            isRefreshing={isRefreshing}
            isExporting={isExporting}
            variant="compact"
          />
        </CardContent>
      </Card>

      {/* Enhanced Footer - Minimal */}
      <Card>
        <CardHeader>
          <CardTitle>Enhanced Footer - Minimal</CardTitle>
          <p className="text-sm text-gray-600">
            Essential features only with minimal styling
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <EnhancedTableFooter
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            selectedCount={selectedCount}
            onClearSelection={handleClearSelection}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            onRefresh={handleRefresh}
            onExport={handleExport}
            isRefreshing={isRefreshing}
            isExporting={isExporting}
            variant="minimal"
            showJumpToPage={false}
            showExportButton={false}
          />
        </CardContent>
      </Card>

      {/* Compact Footer */}
      <Card>
        <CardHeader>
          <CardTitle>Compact Footer</CardTitle>
          <p className="text-sm text-gray-600">
            Ultra-compact design for space-constrained layouts
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <CompactTableFooter
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            selectedCount={selectedCount}
            onClearSelection={handleClearSelection}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            onRefresh={handleRefresh}
            onExport={handleExport}
            isRefreshing={isRefreshing}
            isExporting={isExporting}
          />
        </CardContent>
      </Card>

      {/* Updated Standard Pagination */}
      <Card>
        <CardHeader>
          <CardTitle>Updated Standard Pagination</CardTitle>
          <p className="text-sm text-gray-600">
            Improved version of the existing Pagination component with better layout
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            showPageSizeSelector={true}
            showInfo={true}
          />
        </CardContent>
      </Card>

      {/* Design Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Design Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What makes a good footer:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                <li><strong>Clear visual hierarchy</strong> - Left (info), Center (pagination), Right (actions)</li>
                <li><strong>Proper justification</strong> - Elements aligned and spaced consistently</li>
                <li><strong>Comprehensive pagination</strong> - Previous/Next, page numbers, jump-to-page</li>
                <li><strong>Contextual information</strong> - Items count, selection status, filter status</li>
                <li><strong>Action buttons</strong> - Reset filters, refresh, export, clear selection</li>
                <li><strong>Responsive design</strong> - Adapts to different screen sizes</li>
                <li><strong>Loading states</strong> - Shows progress for async operations</li>
                <li><strong>Accessibility</strong> - Proper ARIA labels and keyboard navigation</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">When to use each variant:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                <li><strong>Enhanced (Default)</strong> - Full-featured tables with lots of functionality</li>
                <li><strong>Enhanced (Compact)</strong> - Medium-sized tables with moderate space</li>
                <li><strong>Enhanced (Minimal)</strong> - Simple tables with basic needs</li>
                <li><strong>Compact Footer</strong> - Space-constrained layouts or mobile-first designs</li>
                <li><strong>Standard Pagination</strong> - Legacy compatibility or simple pagination needs</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default FooterShowcase

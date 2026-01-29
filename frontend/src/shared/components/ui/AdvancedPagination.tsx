/**
 * Advanced Pagination Component
 * 
 * Sophisticated pagination control with:
 * - Compact record count display (e.g., "1-25 of 32")
 * - Chevron navigation arrows
 * - Click-to-open modal with advanced options:
 *   - Page size selector
 *   - Go to page input
 *   - First/Last page quick links
 *   - Refresh option
 * 
 * Matches the pagination design from reports
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from './dropdown-menu';

export interface AdvancedPaginationProps {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onRefresh?: () => void;
  pageSizeOptions?: number[];
}

export const AdvancedPagination: React.FC<AdvancedPaginationProps> = ({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  onRefresh,
  pageSizeOptions = [10, 25, 50, 100, 200]
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [goToPageInput, setGoToPageInput] = useState(currentPage.toString());

  // Calculate pagination values
  const totalPages = Math.ceil(totalItems / pageSize);
  const startRecord = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endRecord = Math.min(currentPage * pageSize, totalItems);

  // Handle page navigation
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleFirstPage = () => {
    onPageChange(1);
    setIsModalOpen(false);
  };

  const handleLastPage = () => {
    onPageChange(totalPages);
    setIsModalOpen(false);
  };

  const handleGoToPage = () => {
    const pageNum = parseInt(goToPageInput);
    if (pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setIsModalOpen(false);
    }
  };

  const handleRefresh = () => {
    onRefresh?.();
    setIsModalOpen(false);
  };

  return (
    <div 
      className="flex items-center justify-end gap-2"
      style={{ 
        padding: 'var(--space-2)',
        fontSize: 'var(--text-sm)'
      }}
    >
      <DropdownMenu open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              padding: 'var(--space-1) var(--space-2)',
              height: 'auto',
              fontWeight: 'var(--font-normal)'
            }}
          >
            {startRecord}-{endRecord} of {totalItems}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="center" 
          className="p-4"
          sideOffset={5}
          side="bottom"
          avoidCollisions={true}
          collisionPadding={10}
          style={{ 
            minWidth: '250px',
            maxHeight: '400px',
            overflowY: 'auto',
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 9999
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {/* Page Size */}
            <div>
              <label 
                style={{ 
                  fontSize: 'var(--text-xs)', 
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--label-color)',
                  display: 'block',
                  marginBottom: 'var(--space-1)'
                }}
              >
                Page Size
              </label>
              <Select 
                value={pageSize.toString()} 
                onValueChange={(value) => {
                  onPageSizeChange(parseInt(value));
                  setIsModalOpen(false);
                }}
              >
                <SelectTrigger 
                  style={{ 
                    height: 'var(--form-field-height-regular)',
                    fontSize: 'var(--text-sm)'
                  }}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pageSizeOptions.map((size) => (
                    <SelectItem key={size} value={size.toString()}>
                      {size} per page
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Go to Page */}
            <div>
              <label 
                style={{ 
                  fontSize: 'var(--text-xs)', 
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--label-color)',
                  display: 'block',
                  marginBottom: 'var(--space-1)'
                }}
              >
                Go to Page
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  max={totalPages}
                  value={goToPageInput}
                  onChange={(e) => setGoToPageInput(e.target.value)}
                  placeholder="Page #"
                  style={{ 
                    height: 'var(--form-field-height-regular)',
                    fontSize: 'var(--text-sm)',
                    flex: 1
                  }}
                />
                <Button
                  onClick={handleGoToPage}
                  size="sm"
                  style={{
                    height: 'var(--form-field-height-regular)',
                    backgroundColor: 'var(--color-ocean-600)',
                    color: 'var(--color-white)'
                  }}
                >
                  Go
                </Button>
              </div>
            </div>

            {/* Quick Navigation */}
            <div 
              style={{ 
                borderTop: '1px solid var(--border-default)',
                paddingTop: 'var(--space-3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-1)'
              }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFirstPage}
                disabled={currentPage === 1}
                className="justify-start"
                style={{
                  fontSize: 'var(--text-sm)',
                  padding: 'var(--space-1) var(--space-2)',
                  height: 'auto'
                }}
              >
                First
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLastPage}
                disabled={currentPage === totalPages}
                className="justify-start"
                style={{
                  fontSize: 'var(--text-sm)',
                  padding: 'var(--space-1) var(--space-2)',
                  height: 'auto'
                }}
              >
                Last
              </Button>
              {onRefresh && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRefresh}
                  className="justify-start"
                  style={{
                    fontSize: 'var(--text-sm)',
                    padding: 'var(--space-1) var(--space-2)',
                    height: 'auto'
                  }}
                >
                  Refresh
                </Button>
              )}
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handlePreviousPage}
        disabled={currentPage === 1}
        style={{
          padding: 'var(--space-1)',
          height: 'auto',
          minWidth: 'auto'
        }}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={handleNextPage}
        disabled={currentPage === totalPages || totalPages === 0}
        style={{
          padding: 'var(--space-1)',
          height: 'auto',
          minWidth: 'auto'
        }}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default AdvancedPagination;


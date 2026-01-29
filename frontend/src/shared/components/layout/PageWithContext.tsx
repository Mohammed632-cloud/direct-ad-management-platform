import React from 'react';
import { usePageContext } from '../../hooks/usePageContext';
import { SideContextHeader } from '../ui/SideContextHeader';

interface PageWithContextProps {
  children: React.ReactNode;
  pageName?: string;
  filePath?: string;
  description?: string;
  className?: string;
  dismissible?: boolean;
  minimizable?: boolean;
  persistDismissal?: boolean;
}

export const PageWithContext: React.FC<PageWithContextProps> = ({
  children,
  pageName,
  filePath,
  description,
  className = '',
	dismissible = true,
	minimizable = true,
	persistDismissal = true
}) => {
  const contextData = usePageContext({
    ...(pageName && { pageName }),
    ...(filePath && { filePath }),
    ...(description && { description })
  });

  return (
		<div className={`min-h-screen bg-gray-50 ${className}`}>
			{/* Compact Kiro header anchored to side margin */}
			<SideContextHeader
				pageName={contextData.pageName}
				filePath={contextData.filePath}
				description={contextData.description}
				persistDismissal={persistDismissal}
			/>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
				{children}
			</div>
		</div>
  );
};

export default PageWithContext;
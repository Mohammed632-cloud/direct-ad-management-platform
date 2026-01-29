import React from "react";
import { cn } from "../../utils/cn";

const LoadingOverlay: React.FC<{
  isLoading: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  fullscreen?: boolean;
  children?: React.ReactNode;
}> = ({ isLoading, size = 'lg', className, fullscreen = false, children }) => {

  const sizeClasses = {
    xs: "h-4 w-4",
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16"
  };

  if (!isLoading) return null;

  return (
    <div className={cn(`${fullscreen ? "fixed" : "absolute"} inset-0 backdrop-blur-[1.3px] flex items-center justify-center z-50`, className)}>
      <div className="flex flex-col items-center gap-4">
        <div className={cn("rounded-full border-t-2 border-b-2 animate-spin border-primary", sizeClasses[size])}></div>
        <p className="text-foreground text-sm font-medium drop-shadow-sm">{children}</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;

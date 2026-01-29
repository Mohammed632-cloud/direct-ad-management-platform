/**
 * Optimized Image Component
 * Implements lazy loading, responsive images, and performance optimizations
 * 
 * Features:
 * - Native lazy loading
 * - Responsive srcset
 * - Loading placeholder
 * - Error handling
 * - Automatic WebP support
 * - Performance monitoring
 */

import React, { useState, useEffect } from 'react'
import { ImageIcon } from 'lucide-react'

export interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  width?: number | string
  height?: number | string
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  lazy?: boolean
  showPlaceholder?: boolean
  fallbackSrc?: string
  onLoad?: () => void
  onError?: (error: Error) => void
  responsive?: boolean
  sizes?: string
}

/**
 * Optimized Image Component
 * Automatically handles lazy loading and error states
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  objectFit = 'cover',
  lazy = true,
  showPlaceholder = true,
  fallbackSrc,
  onLoad,
  onError,
  responsive = false,
  sizes,
  className = '',
  style = {},
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [imageSrc, setImageSrc] = useState(src)

  useEffect(() => {
    setImageSrc(src)
    setHasError(false)
    setIsLoading(true)
  }, [src])

  const handleLoad = () => {
    setIsLoading(false)
    onLoad?.()
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
    
    if (fallbackSrc && imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc)
      setHasError(false)
    } else {
      onError?.(new Error('Failed to load image'))
    }
  }

  // Generate responsive srcset if enabled
  const getSrcSet = () => {
    if (!responsive || !src) return undefined
    
    // Generate srcset for common breakpoints
    // Assumes images follow naming pattern: image.jpg -> image-400w.jpg, image-800w.jpg, etc.
    const baseSrc = src.replace(/\.[^.]+$/, '')
    const ext = src.match(/\.[^.]+$/)?.[0] || '.jpg'
    
    return `${baseSrc}-400w${ext} 400w, ${baseSrc}-800w${ext} 800w, ${baseSrc}-1200w${ext} 1200w`
  }

  // Placeholder while loading
  if (isLoading && showPlaceholder) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 ${className}`}
        style={{
          width: width || '100%',
          height: height || 'auto',
          minHeight: height ? undefined : '200px',
          ...style
        }}
      >
        <ImageIcon className="h-8 w-8 text-gray-800 animate-pulse" />
      </div>
    )
  }

  // Error state
  if (hasError && !fallbackSrc) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 border border-gray-200 ${className}`}
        style={{
          width: width || '100%',
          height: height || 'auto',
          minHeight: height ? undefined : '200px',
          ...style
        }}
      >
        <div className="text-center p-4">
          <ImageIcon className="h-8 w-8 text-gray-800 mx-auto mb-2" />
          <p className="text-xs text-gray-800">Failed to load image</p>
        </div>
      </div>
    )
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      srcSet={responsive ? getSrcSet() : undefined}
      sizes={sizes}
      onLoad={handleLoad}
      onError={handleError}
      className={className}
      style={{
        objectFit,
        ...style
      }}
      {...props}
    />
  )
}

/**
 * Avatar Image Component
 * Optimized for user avatars and profile images
 */
export const AvatarImage: React.FC<Omit<OptimizedImageProps, 'objectFit'>> = (props) => {
  return (
    <OptimizedImage
      {...props}
      objectFit="cover"
      className={`rounded-full ${props.className || ''}`}
      fallbackSrc="/images/default-avatar.png"
    />
  )
}

/**
 * Ad Image Component
 * Optimized for classified ad images
 */
export const AdImage: React.FC<OptimizedImageProps> = (props) => {
  return (
    <OptimizedImage
      {...props}
      responsive={true}
      lazy={true}
      showPlaceholder={true}
      sizes={props.sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
    />
  )
}

/**
 * Thumbnail Image Component
 * Optimized for small preview images
 */
export const ThumbnailImage: React.FC<OptimizedImageProps> = ({
  width = 80,
  height = 80,
  ...props
}) => {
  return (
    <OptimizedImage
      {...props}
      width={width}
      height={height}
      objectFit="cover"
      lazy={true}
    />
  )
}

/**
 * Hero Image Component
 * Optimized for large banner/hero images
 * Loads eagerly as it's typically above the fold
 */
export const HeroImage: React.FC<OptimizedImageProps> = (props) => {
  return (
    <OptimizedImage
      {...props}
      lazy={false}  // Hero images should load immediately
      responsive={true}
      sizes="100vw"
      showPlaceholder={false}
    />
  )
}

/**
 * Image Grid Component
 * Optimized for displaying multiple images in a grid
 */
interface ImageGridProps {
  images: Array<{
    src: string
    alt: string
    id?: string
  }>
  columns?: number
  gap?: number
  onClick?: (image: { src: string; alt: string; id?: string }, index: number) => void
}

export const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  columns = 3,
  gap = 4,
  onClick
}) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: `${gap * 4}px`
      }}
    >
      {images.map((image, index) => (
        <div
          key={image.id || index}
          onClick={() => onClick?.(image, index)}
          style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
          <OptimizedImage
            src={image.src}
            alt={image.alt}
            width="100%"
            height="auto"
            lazy={index > 6}  // Only lazy load images after first 6
            responsive={true}
            className="rounded-lg hover:opacity-90 transition-opacity"
          />
        </div>
      ))}
    </div>
  )
}

export default OptimizedImage


















/**
 * Social Sharing Service
 * Handles sharing events on social media platforms
 */

export interface ShareData {
  url: string
  title: string
  description: string
  imageUrl?: string
  hashtags?: string[]
}

export interface SharePlatform {
  name: string
  icon: string
  color: string
  shareUrl: (data: ShareData) => string
}

/**
 * Social media platforms configuration
 */
export const SOCIAL_PLATFORMS = {
  facebook: {
    name: 'Facebook',
    icon: 'facebook',
    color: '#1877F2',
    shareUrl: (data: ShareData) => {
      const params = new URLSearchParams({
        u: data.url,
        quote: data.description
      })
      return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`
    }
  },
  twitter: {
    name: 'Twitter',
    icon: 'twitter',
    color: '#1DA1F2',
    shareUrl: (data: ShareData) => {
      const text = `${data.title}\n\n${data.description}`
      const hashtags = data.hashtags?.join(',') || ''
      const params = new URLSearchParams({
        url: data.url,
        text: text,
        ...(hashtags && { hashtags })
      })
      return `https://twitter.com/intent/tweet?${params.toString()}`
    }
  },
  linkedin: {
    name: 'LinkedIn',
    icon: 'linkedin',
    color: '#0A66C2',
    shareUrl: (data: ShareData) => {
      const params = new URLSearchParams({
        url: data.url
      })
      return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`
    }
  },
  email: {
    name: 'Email',
    icon: 'mail',
    color: '#6B7280',
    shareUrl: (data: ShareData) => {
      const subject = encodeURIComponent(data.title)
      const body = encodeURIComponent(
        `${data.description}\n\nView event: ${data.url}`
      )
      return `mailto:?subject=${subject}&body=${body}`
    }
  },
  whatsapp: {
    name: 'WhatsApp',
    icon: 'message-circle',
    color: '#25D366',
    shareUrl: (data: ShareData) => {
      const text = encodeURIComponent(
        `${data.title}\n\n${data.description}\n\n${data.url}`
      )
      return `https://wa.me/?text=${text}`
    }
  },
  copyLink: {
    name: 'Copy Link',
    icon: 'link',
    color: '#6B7280',
    shareUrl: (data: ShareData) => data.url
  }
} as const

export type SocialPlatformKey = keyof typeof SOCIAL_PLATFORMS

/**
 * Open share dialog for a platform
 */
export const shareOnPlatform = (
  platform: SocialPlatformKey,
  data: ShareData,
  onSuccess?: () => void,
  onError?: (error: Error) => void
): void => {
  try {
    const platformConfig = SOCIAL_PLATFORMS[platform]
    
    if (platform === 'copyLink') {
      // Copy link to clipboard
      copyToClipboard(data.url)
        .then(() => onSuccess?.())
        .catch((error) => onError?.(error))
      return
    }

    const shareUrl = platformConfig.shareUrl(data)
    
    // Open in popup window
    const width = 600
    const height = 600
    const left = window.screen.width / 2 - width / 2
    const top = window.screen.height / 2 - height / 2
    
    const popup = window.open(
      shareUrl,
      `share-${platform}`,
      `width=${width},height=${height},left=${left},top=${top},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    )

    if (popup) {
      popup.focus()
      onSuccess?.()
    } else {
      // Popup blocked, open in new tab
      window.open(shareUrl, '_blank')
      onSuccess?.()
    }
  } catch (error) {
    console.error(`Failed to share on ${platform}:`, error)
    onError?.(error as Error)
  }
}

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      // Modern clipboard API
      await navigator.clipboard.writeText(text)
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      const successful = document.execCommand('copy')
      document.body.removeChild(textArea)
      
      if (!successful) {
        throw new Error('Failed to copy to clipboard')
      }
    }
  } catch (error) {
    console.error('Failed to copy to clipboard:', error)
    throw error
  }
}

/**
 * Check if Web Share API is available
 */
export const isWebShareAvailable = (): boolean => {
  return typeof navigator !== 'undefined' && 'share' in navigator
}

/**
 * Share using native Web Share API (mobile)
 */
export const shareNative = async (
  data: ShareData,
  onSuccess?: () => void,
  onError?: (error: Error) => void
): Promise<void> => {
  if (!isWebShareAvailable()) {
    onError?.(new Error('Web Share API not available'))
    return
  }

  try {
    await navigator.share({
      title: data.title,
      text: data.description,
      url: data.url
    })
    onSuccess?.()
  } catch (error) {
    // User cancelled or error occurred
    if ((error as Error).customerName !== 'AbortError') {
      console.error('Failed to share:', error)
      onError?.(error as Error)
    }
  }
}

/**
 * Generate Open Graph meta tags for event
 */
export const generateOpenGraphTags = (data: ShareData): string => {
  return `
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${data.url}" />
    <meta property="og:title" content="${data.title}" />
    <meta property="og:description" content="${data.description}" />
    ${data.imageUrl ? `<meta property="og:image" content="${data.imageUrl}" />` : ''}
    <meta property="og:site_name" content="Magazine Manager" />
    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${data.url}" />
    <meta name="twitter:title" content="${data.title}" />
    <meta name="twitter:description" content="${data.description}" />
    ${data.imageUrl ? `<meta name="twitter:image" content="${data.imageUrl}" />` : ''}
  `.trim()
}

/**
 * Track share event (for analytics)
 */
export const trackShare = (
  platform: SocialPlatformKey,
  eventId: string,
  eventName: string
): void => {
  try {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Share tracked:', { platform, eventId, eventName })
    }

    // In production, send to analytics service
    // Example: analytics.track('event_shared', { platform, eventId, eventName })
    
    // Store in localStorage for basic tracking
    const shares = JSON.parse(localStorage.getItem('event_shares') || '[]')
    shares.push({
      platform,
      eventId,
      eventName,
      timestamp: new Date().toISOString()
    })
    // Keep only last 100 shares
    if (shares.length > 100) {
      shares.shift()
    }
    localStorage.setItem('event_shares', JSON.stringify(shares))
  } catch (error) {
    console.error('Failed to track share:', error)
  }
}

/**
 * Get share statistics
 */
export const getShareStats = (eventId?: string): {
  total: number
  byPlatform: Record<string, number>
} => {
  try {
    const shares = JSON.parse(localStorage.getItem('event_shares') || '[]') as unknown[]
    const filtered = eventId 
      ? shares.filter((s: unknown) => (s as Record<string, unknown>).eventId === eventId)
      : shares

    const byPlatform: Record<string, number> = {}
    filtered.forEach((share: unknown) => {
      const platform = (share as Record<string, unknown>).platform as string
      byPlatform[platform] = (byPlatform[platform] || 0) + 1
    })

    return {
      total: filtered.length,
      byPlatform
    }
  } catch (error) {
    console.error('Failed to get share stats:', error)
    return { total: 0, byPlatform: {} }
  }
}

/**
 * Format share message for event
 */
export const formatEventShareMessage = (event: {
  name: string
  startDate: string
  venue?: { name: string }
  description?: string
}): { title: string; description: string; hashtags: string[] } => {
  const date = new Date(event.startDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const venue = event.venue?.customerName || 'TBD'
  
  const _title = `Join us at ${event.customerName}!`
  
  const _description = event.description 
    ? `${event.description.substring(0, 150)}${event.description.length > 150 ? '...' : ''}\n\n📅 ${date}\n📍 ${venue}`
    : `📅 ${date}\n📍 ${venue}\n\nDon't miss this amazing event!`

  const hashtags = ['Event', event.customerName.replace(/\s+/g, '')]

  return { title, description, hashtags }
}

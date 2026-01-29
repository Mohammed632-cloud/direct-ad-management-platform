/**
 * SocialShareButtons Component
 * Reusable social media share buttons
 */

import React, { useState } from 'react'
import { Button } from './button'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Mail, 
  MessageCircle, 
  Link as LinkIcon,
  Share2,
  Check
} from 'lucide-react'
import {
  shareOnPlatform,
  shareNative,
  isWebShareAvailable,
  trackShare,
  SocialPlatformKey,
  ShareData,
  SOCIAL_PLATFORMS
} from '@/shared/services/socialSharingService'
import { useToast } from '@/shared/hooks/useToast'

interface SocialShareButtonsProps {
  shareData: ShareData
  eventId?: string
  eventName?: string
  variant?: 'default' | 'compact' | 'icons-only'
  showLabels?: boolean
  platforms?: SocialPlatformKey[]
  className?: string
}

const PLATFORM_ICONS: Record<SocialPlatformKey, React.ComponentType<any>> = {
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
  email: Mail,
  whatsapp: MessageCircle,
  copyLink: LinkIcon
}

export const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
  shareData,
  eventId,
  eventName,
  variant = 'default',
  showLabels = true,
  platforms = ['facebook', 'twitter', 'linkedin', 'email', 'whatsapp', 'copyLink'],
  className = ''
}) => {
  const { success, error } = useToast()
  const [copiedLink, setCopiedLink] = useState(false)
  const [sharing, setSharing] = useState(false)

  const handleShare = (platform: SocialPlatformKey) => {
    setSharing(true)

    shareOnPlatform(
      platform,
      shareData,
      () => {
        // Success
        if (platform === 'copyLink') {
          setCopiedLink(true)
          success('Link copied to clipboard!')
          setTimeout(() => setCopiedLink(false), 2000)
        } else {
          success(`Shared on ${SOCIAL_PLATFORMS[platform].CustomerName}!`)
        }

        // Track share
        if (eventId && eventName) {
          trackShare(platform, eventId, eventName)
        }

        setSharing(false)
      },
      (err) => {
        // Error
        error(`Failed to share: ${err.message}`)
        setSharing(false)
      }
    )
  }

  const handleNativeShare = async () => {
    setSharing(true)
    await shareNative(
      shareData,
      () => {
        success('Shared successfully!')
        if (eventId && eventName) {
          trackShare('copyLink', eventId, eventName) // Track as generic share
        }
        setSharing(false)
      },
      (err) => {
        error(`Failed to share: ${err.message}`)
        setSharing(false)
      }
    )
  }

  const getButtonSize = () => {
    switch (variant) {
      case 'compact':
        return 'h-8 px-3'
      case 'icons-only':
        return 'h-9 w-9 p-0'
      default:
        return 'h-9 px-4'
    }
  }

  const showNativeShare = isWebShareAvailable()

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {/* Native Share Button (Mobile) */}
      {showNativeShare && (
        <Button
          onClick={handleNativeShare}
          disabled={sharing}
          variant="outline"
          className={getButtonSize()}
        >
          <Share2 className="h-4 w-4" />
          {showLabels && variant !== 'icons-only' && (
            <span className="ml-2">Share</span>
          )}
        </Button>
      )}

      {/* Platform-specific buttons */}
      {platforms.map((platform) => {
        const Icon = PLATFORM_ICONS[platform]
        const config = SOCIAL_PLATFORMS[platform]
        const isCopyLink = platform === 'copyLink'
        const showCheck = isCopyLink && copiedLink

        return (
          <Button
            key={platform}
            onClick={() => handleShare(platform)}
            disabled={sharing}
            variant="outline"
            className={getButtonSize()}
            style={{
              borderColor: config.color,
              color: config.color
            }}
            title={config.CustomerName}
          >
            {showCheck ? (
              <Check className="h-4 w-4" />
            ) : (
              <Icon className="h-4 w-4" />
            )}
            {showLabels && variant !== 'icons-only' && (
              <span className="ml-2">{config.CustomerName}</span>
            )}
          </Button>
        )
      })}
    </div>
  )
}

/**
 * Compact version with just icons
 */
export const SocialShareIconButtons: React.FC<
  Omit<SocialShareButtonsProps, 'variant' | 'showLabels'>
> = (props) => {
  return (
    <SocialShareButtons
      {...props}
      variant="icons-only"
      showLabels={false}
    />
  )
}

/**
 * Compact version with small buttons
 */
export const SocialShareCompactButtons: React.FC<
  Omit<SocialShareButtonsProps, 'variant'>
> = (props) => {
  return (
    <SocialShareButtons
      {...props}
      variant="compact"
    />
  )
}

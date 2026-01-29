/**
 * AudioPlayer Component
 * 
 * Reusable audio player with playback controls
 * Uses design tokens for consistent styling
 */

import React from 'react';
import { Play, Pause, Volume2, Loader2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { useAudioPlayback } from '@/shared/hooks/useAudioPlayback';

export interface AudioPlayerProps {
  audioUrl: string | null;
  fileName?: string;
  className?: string;
  compact?: boolean;
  autoPlay?: boolean;
  showFileName?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  fileName,
  className = '',
  compact = false,
  autoPlay = false,
  showFileName = true
}) => {
  const {
    isPlaying,
    currentTime,
    duration,
    isLoading,
    error,
    togglePlay,
    formatTime
  } = useAudioPlayback(audioUrl);

  // Auto-play if requested
  React.useEffect(() => {
    if (autoPlay && audioUrl) {
      // Small delay to ensure audio is loaded
      const timer = setTimeout(() => {
        togglePlay();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, audioUrl]); // Intentionally not including togglePlay to avoid re-triggering

  if (!audioUrl) {
    return null;
  }

  if (error) {
    return (
      <div 
        className={className}
        style={{
          padding: 'var(--space-3)',
          backgroundColor: 'var(--color-error-50)',
          border: '1px solid var(--color-error-300)',
          borderRadius: 'var(--space-2)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)'
        }}
      >
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-error-700)' }}>
          ⚠️ {error}
        </span>
      </div>
    );
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (compact) {
    return (
      <div 
        className={className}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)'
        }}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={togglePlay}
          disabled={isLoading}
          style={{
            width: 'var(--space-8)',
            height: 'var(--space-8)',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
        </Button>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
    );
  }

  return (
    <div 
      className={className}
      style={{
        padding: 'var(--space-4)',
        backgroundColor: 'var(--color-gray-50)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--space-2)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)'
      }}
    >
      {/* File Name */}
      {showFileName && fileName && (
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            paddingBottom: 'var(--space-2)',
            borderBottom: '1px solid var(--border-default)'
          }}
        >
          <Volume2 
            className="h-4 w-4" 
            style={{ color: 'var(--color-ocean-600)', flexShrink: 0 }} 
          />
          <span 
            style={{ 
              fontSize: 'var(--text-sm)', 
              fontWeight: 'var(--font-medium)',
              color: 'var(--text-primary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {fileName}
          </span>
        </div>
      )}

      {/* Playback Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        {/* Play/Pause Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={togglePlay}
          disabled={isLoading}
          style={{
            width: 'var(--space-10)',
            height: 'var(--space-10)',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            backgroundColor: isPlaying ? 'var(--color-ocean-600)' : 'transparent',
            color: isPlaying ? 'white' : 'var(--color-ocean-600)',
            borderColor: 'var(--color-ocean-600)'
          }}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </Button>

        {/* Progress Bar and Time */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          {/* Time Display */}
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)'
            }}
          >
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Progress Bar */}
          <div 
            style={{
              width: '100%',
              height: 'var(--space-2)',
              backgroundColor: 'var(--color-gray-200)',
              borderRadius: 'var(--space-1)',
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            <div 
              style={{
                height: '100%',
                backgroundColor: 'var(--color-ocean-600)',
                width: `${progress}%`,
                transition: 'width 0.1s linear',
                borderRadius: 'var(--space-1)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div 
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)'
          }}
        >
          <Loader2 className="h-3 w-3 animate-spin" />
          Loading audio...
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;


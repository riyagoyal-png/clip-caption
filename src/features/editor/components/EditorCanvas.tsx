import toast from 'react-hot-toast';

import {
  DEFAULT_CAPTION_ADJUSTMENTS,
  type CaptionAdjustments,
} from '@/features/editor/model/captionStyles';
import { cn } from '@/shared/lib/cn';

import type { RefObject } from 'react';

interface EditorCanvasProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  videoUrl: string | null;
  videoTitle: string;
  isPreviewMode: boolean;
  isCaptionsVisible: boolean;
  activeCaptionText: string;
  captionFontFamily?: string;
  captionAdjustments?: CaptionAdjustments;
  hookOverlayText?: string;
  videoFilterCss?: string;
  effectOverlayCss?: string;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePreview: () => void;
  onTogglePlay: () => void;
  onLoadedDuration?: (durationSec: number) => void;
  onVideoTimeUpdate?: (currentSec: number) => void;
  onVideoEnded?: () => void;
}

export function EditorCanvas({
  videoRef,
  videoUrl,
  videoTitle,
  isPreviewMode,
  isCaptionsVisible,
  activeCaptionText,
  captionFontFamily = 'Georgia, serif',
  captionAdjustments = DEFAULT_CAPTION_ADJUSTMENTS,
  hookOverlayText = '',
  videoFilterCss = 'none',
  effectOverlayCss = '',
  isPlaying,
  isMuted,
  onTogglePreview,
  onTogglePlay,
  onLoadedDuration,
  onVideoTimeUpdate,
  onVideoEnded,
}: EditorCanvasProps) {
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[var(--color-editor-canvas)] px-[1rem] py-[0.625rem]">
      {/* Top-right Preview toggle pill */}
      <button
        type="button"
        onClick={onTogglePreview}
        aria-pressed={isPreviewMode}
        className={cn(
          'absolute top-[0.5rem] right-[0.5rem] z-10 inline-flex cursor-pointer items-center gap-[0.375rem] rounded-[var(--radius-full)] border px-[0.75rem] py-[0.3125rem] text-xs font-medium transition-colors sm:top-[0.875rem] sm:right-[1rem] sm:px-[0.875rem] sm:py-[0.375rem]',
          isPreviewMode
            ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-inverse)]'
            : 'border-[var(--color-status-pill-border)] bg-[var(--color-status-pill-bg)] text-[var(--color-primary)] hover:border-[var(--color-primary)]',
        )}
      >
        <svg
          viewBox="0 0 18 18"
          className="h-[0.9375rem] w-[0.9375rem]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.25 9C3.65 6.25 6.08 4.75 9 4.75C11.92 4.75 14.35 6.25 15.75 9C14.35 11.75 11.92 13.25 9 13.25C6.08 13.25 3.65 11.75 2.25 9Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span>Preview</span>
      </button>

      {/* Centered 9:16 Video Frame */}
      <div className="relative aspect-[9/16] h-[16rem] w-auto overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[linear-gradient(165deg,var(--color-surface-elevated)_0%,var(--color-canvas)_75%,var(--color-primary-muted)_100%)] shadow-[var(--shadow-floating)] md:h-full md:max-h-[21rem] xl:max-h-[25rem]">
        {!isPreviewMode ? (
          <button
            type="button"
            aria-label="Video frame settings"
            onClick={() => {
              toast('Aspect ratio: 9:16 Vertical (1080×1920)');
            }}
            className="absolute top-[0.625rem] right-[0.625rem] z-20 inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]"
          >
            <svg
              viewBox="0 0 18 18"
              className="h-[0.9375rem] w-[0.9375rem]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.35" />
              <path
                d="M9 3.25V4.6M9 13.4V14.75M14.75 9H13.4M4.6 9H3.25M13.06 4.94L12.1 5.9M5.9 12.1L4.94 13.06M13.06 13.06L12.1 12.1M5.9 5.9L4.94 4.94"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : null}

        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            muted={isMuted}
            playsInline
            onClick={onTogglePlay}
            onLoadedMetadata={(event) => {
              if (onLoadedDuration && Number.isFinite(event.currentTarget.duration)) {
                onLoadedDuration(event.currentTarget.duration);
              }
            }}
            onTimeUpdate={(event) => {
              if (onVideoTimeUpdate) {
                onVideoTimeUpdate(event.currentTarget.currentTime);
              }
            }}
            onEnded={onVideoEnded}
            style={{ filter: videoFilterCss }}
            className="h-full w-full cursor-pointer object-cover"
          >
            <track kind="captions" label="Generated captions" />
          </video>
        ) : (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause sample video' : 'Play sample video'}
            className="relative flex h-full w-full cursor-pointer items-center justify-center"
          >
            <img
              src="/assets/editor-sample-car.svg"
              alt={videoTitle}
              width={360}
              height={640}
              style={{ filter: videoFilterCss }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative z-10 inline-flex h-[2.75rem] w-[2.75rem] items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-text-secondary)]/30 bg-[var(--color-overlay-pill)] text-[var(--color-primary)]">
              {isPlaying ? (
                <svg viewBox="0 0 16 16" className="h-[1rem] w-[1rem]" aria-hidden="true">
                  <rect x="4" y="3.5" width="2.5" height="9" rx="0.6" fill="currentColor" />
                  <rect x="9.5" y="3.5" width="2.5" height="9" rx="0.6" fill="currentColor" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 16 16"
                  className="ml-[0.125rem] h-[1rem] w-[1rem]"
                  aria-hidden="true"
                >
                  <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" fill="currentColor" />
                </svg>
              )}
            </span>
          </button>
        )}

        {/* Optional Effect Overlay under Captions */}
        {effectOverlayCss ? (
          <div
            aria-hidden="true"
            style={{ background: effectOverlayCss }}
            className="pointer-events-none absolute inset-0 z-[5]"
          />
        ) : null}

        {/* Active Hook Opener Banner when Add Hook is active and phrase selected */}
        {hookOverlayText ? (
          <div className="pointer-events-none absolute top-[2.75rem] right-[0.625rem] left-[0.625rem] z-10 flex justify-center">
            <span className="rounded-[var(--radius-md)] bg-[var(--color-accent-highlight)] px-[0.5625rem] py-[0.25rem] text-center text-2xs font-extrabold tracking-tight text-[var(--color-text-inverse)] shadow">
              {hookOverlayText}
            </span>
          </div>
        ) : null}

        {/* Active Caption Overlay matching Figma center-lower italic style */}
        {isCaptionsVisible && activeCaptionText ? (
          <p
            style={{
              fontFamily: captionFontFamily,
              fontWeight: Number(captionAdjustments.fontWeight),
              fontSize: `${String(Math.max(11, Math.round(captionAdjustments.fontSizePx * 0.42)))}px`,
              lineHeight: String(Math.max(1.05, captionAdjustments.lineHeightPx / 15)),
              letterSpacing: `${String(captionAdjustments.letterSpacingPx)}px`,
              textAlign: captionAdjustments.textAlign,
              top:
                captionAdjustments.verticalAlign === 'top'
                  ? '12%'
                  : captionAdjustments.verticalAlign === 'middle'
                    ? '50%'
                    : undefined,
              bottom: captionAdjustments.verticalAlign === 'bottom' ? '16%' : undefined,
              transform:
                captionAdjustments.verticalAlign === 'middle' ? 'translateY(-50%)' : undefined,
              color:
                captionAdjustments.textColorMode === 'gradient'
                  ? 'transparent'
                  : captionAdjustments.textColor,
              backgroundImage:
                captionAdjustments.textColorMode === 'gradient'
                  ? `linear-gradient(90deg, ${captionAdjustments.textColor}, var(--color-primary))`
                  : undefined,
              WebkitBackgroundClip:
                captionAdjustments.textColorMode === 'gradient' ? 'text' : undefined,
              WebkitTextStroke:
                captionAdjustments.outlinePct > 0
                  ? `${(captionAdjustments.outlinePct / 220).toFixed(2)}px ${captionAdjustments.outlineColor}`
                  : undefined,
              textShadow: captionAdjustments.shadowEnabled
                ? `${String(captionAdjustments.shadowX)}px ${String(captionAdjustments.shadowY)}px ${String(Math.min(18, captionAdjustments.shadowBlur))}px ${captionAdjustments.shadowColor}`
                : '0 2px 6px rgba(0,0,0,0.85)',
            }}
            className="pointer-events-none absolute right-[0.75rem] left-[0.75rem] italic"
          >
            {activeCaptionText}
          </p>
        ) : null}
      </div>
    </div>
  );
}

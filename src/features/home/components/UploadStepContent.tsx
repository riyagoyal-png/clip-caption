import { useRef, useState } from 'react';

import { MediaCardsIcon } from '@/features/home/components/MediaCardsIcon';
import { isSupportedMediaFile } from '@/features/home/model/homeFilters';
import { SUPPORTED_FORMATS_LABEL } from '@/features/home/model/homeTypes';
import { computeUploadProgressMetrics } from '@/features/home/model/uploadProgress';
import { cn } from '@/shared/lib/cn';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';
import { DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

import type { ChangeEvent, DragEvent } from 'react';

export type UploadStatus = 'idle' | 'uploading' | 'ready';

interface UploadStepContentProps {
  selectedFileName: string | null;
  selectedFileBytes: number | undefined;
  uploadPercent: number;
  uploadStatus: UploadStatus;
  onSelectFile: (file: File) => void;
  onUseSampleVideo: () => void;
  onStartUpload: () => void;
  onNext: () => void;
  onCancel: () => void;
}

export function UploadStepContent({
  selectedFileName,
  selectedFileBytes,
  uploadPercent,
  uploadStatus,
  onSelectFile,
  onUseSampleVideo,
  onStartUpload,
  onNext,
  onCancel,
}: UploadStepContentProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const metrics = computeUploadProgressMetrics(selectedFileBytes, uploadPercent);

  const handleCandidateFile = (file: File | undefined) => {
    if (!file) {
      return;
    }
    if (!isSupportedMediaFile(file.name)) {
      setFileError(`Unsupported format. Please choose ${SUPPORTED_FORMATS_LABEL}.`);
      return;
    }
    setFileError(null);
    onSelectFile(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleCandidateFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleCandidateFile(event.dataTransfer.files[0]);
  };

  return (
    <div>
      <DialogTitle className="text-[1.125rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] sm:text-[1.25rem]">
        Getting your video ready for{' '}
        <span className="inline-block -rotate-1 font-display font-normal tracking-[0.03em] text-[var(--color-accent-highlight)] uppercase">
          CAPTIONS...
        </span>
      </DialogTitle>
      <DialogDescription className="mt-[0.25rem] text-xs text-[var(--color-text-muted)]">
        Hang tight! We&apos;re securely uploading your video and preparing it for the next step.
      </DialogDescription>

      {/* Center Dual Media Cards Icon matching Figma reference */}
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => {
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={cn(
          'mt-[1.5rem] mb-[1.25rem] flex flex-col items-center justify-center rounded-[var(--radius-xl)] border border-dashed py-[0.75rem] transition-colors',
          isDragging
            ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/20'
            : 'border-transparent',
        )}
      >
        <button
          type="button"
          aria-label="Select video file"
          disabled={uploadStatus === 'uploading'}
          onClick={() => {
            fileInputRef.current?.click();
          }}
          className="cursor-pointer rounded-[var(--radius-lg)] p-[0.25rem] transition-transform hover:scale-105 disabled:cursor-default disabled:hover:scale-100"
        >
          <MediaCardsIcon
            className="h-[3.25rem] w-[4.5rem]"
            backFillVar="var(--color-modal-surface)"
          />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".mp4,.mov,.webm,.mp3,.wav,.m4a,video/*,audio/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Browse video file"
        />

        {uploadStatus !== 'uploading' ? (
          <div className="mt-[0.625rem] flex flex-wrap items-center justify-center gap-x-[0.75rem] gap-y-[0.25rem] text-2xs">
            <button
              type="button"
              onClick={() => {
                fileInputRef.current?.click();
              }}
              className="cursor-pointer font-medium text-[var(--color-primary)] hover:underline"
            >
              {selectedFileName ? 'Change video file' : 'Browse video file'}
            </button>

            {!selectedFileName ? (
              <>
                <span aria-hidden="true" className="text-[var(--color-border-default)]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onUseSampleVideo}
                  className="cursor-pointer text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline"
                >
                  Use sample video
                </button>
              </>
            ) : null}
          </div>
        ) : null}

        {selectedFileName ? (
          <p className="mt-[0.375rem] max-w-full truncate px-[0.5rem] text-xs text-[var(--color-text-secondary)]">
            Selected:{' '}
            <span className="font-medium text-[var(--color-text-primary)]">{selectedFileName}</span>
          </p>
        ) : null}

        {fileError ? (
          <p role="alert" className="mt-[0.375rem] text-xs text-[var(--color-danger)]">
            {fileError}
          </p>
        ) : null}
      </div>

      {/* Progress Bar + Telemetry matching Figma layout */}
      <div className="mx-auto max-w-[30rem]">
        <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
          <span>
            {uploadStatus === 'ready'
              ? 'Upload complete'
              : uploadStatus === 'uploading'
                ? 'Uploading'
                : 'Ready to upload'}
          </span>
          <span className="tabular-nums">{metrics.percent}%</span>
        </div>

        <div
          role="progressbar"
          aria-label="Video upload progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={metrics.percent}
          className="mt-[0.5rem] h-[0.625rem] w-full overflow-hidden rounded-[var(--radius-full)] bg-[var(--color-progress-track)]"
        >
          <div
            className="h-full rounded-[var(--radius-full)] bg-[linear-gradient(90deg,var(--color-primary)_0%,var(--color-progress-mid)_58%,var(--color-accent-highlight)_100%)] transition-[width] duration-150 ease-out"
            style={{ width: `${String(metrics.percent)}%` }}
          />
        </div>

        <div className="mt-[1.125rem] flex justify-center">
          {uploadStatus === 'idle' ? (
            <button
              type="button"
              disabled={!selectedFileName}
              onClick={onStartUpload}
              className="inline-flex cursor-pointer items-center rounded-[var(--radius-full)] border border-[var(--color-status-pill-border)] bg-[var(--color-status-pill-bg)] px-[1rem] py-[0.375rem] text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {selectedFileName ? 'Start upload' : 'Select a video to upload'}
            </button>
          ) : (
            <div className="inline-flex items-center rounded-[var(--radius-full)] border border-[var(--color-status-pill-border)] bg-[var(--color-status-pill-bg)] px-[1rem] py-[0.375rem] text-xs font-medium text-[var(--color-text-primary)]">
              {uploadStatus === 'ready' ? 'Video uploaded' : 'Uploading your video'}
            </div>
          )}
        </div>

        <div className="mt-[1rem] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[0.5rem] text-2xs text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-[0.375rem]">
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem] text-[var(--color-primary)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.25 2.5H9.25L12.25 5.5V13.25C12.25 13.66 11.91 14 11.5 14H4.25C3.84 14 3.5 13.66 3.5 13.25V3.25C3.5 2.84 3.84 2.5 4.25 2.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M9 2.75V5.75H12"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </svg>
            <span className="tabular-nums">
              {metrics.uploadedMbFormatted} MB of {metrics.totalMbFormatted} MB
            </span>
          </span>

          <span
            aria-hidden="true"
            className="hidden h-[0.75rem] w-px bg-[var(--color-border-subtle)] sm:inline-block"
          />

          <span className="inline-flex items-center gap-[0.375rem]">
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem] text-[var(--color-primary)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 11A5 5 0 1 1 13 11"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M8 10L10.5 6.75"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
            <span className="tabular-nums">{metrics.speedLabel}</span>
          </span>

          <span
            aria-hidden="true"
            className="hidden h-[0.75rem] w-px bg-[var(--color-border-subtle)] sm:inline-block"
          />

          <span className="inline-flex items-center gap-[0.375rem]">
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem] text-[var(--color-primary)]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.25" />
              <path
                d="M8 5V8.25L10.25 9.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
            <span className="tabular-nums">{metrics.remainingLabel}</span>
          </span>
        </div>
      </div>

      {/* Explicit step action footer */}
      <div className="mt-[1.25rem] flex items-center justify-end gap-[0.625rem]">
        <Button variant="secondary" size="md" onClick={onCancel} className="px-[1.125rem]">
          Cancel
        </Button>
        <Button
          variant="primary"
          size="md"
          disabled={uploadStatus !== 'ready'}
          onClick={onNext}
          className="px-[1.125rem]"
        >
          <span>Continue</span>
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}

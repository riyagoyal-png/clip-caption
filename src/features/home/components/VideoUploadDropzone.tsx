import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

import { useUploadVideoMutation } from '@/features/home/api/homeApi';
import { MediaCardsIcon } from '@/features/home/components/MediaCardsIcon';
import { TermsDialog } from '@/features/home/components/TermsDialog';
import {
  UploadProgressModal,
  type UploadWizardResult,
} from '@/features/home/components/UploadProgressModal';
import { isSupportedMediaFile } from '@/features/home/model/homeFilters';
import { SUPPORTED_FORMATS_LABEL } from '@/features/home/model/homeTypes';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';

import type { DragEvent } from 'react';

interface VideoUploadDropzoneProps {
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export function VideoUploadDropzone({ inputRef: externalInputRef }: VideoUploadDropzoneProps) {
  const navigate = useNavigate();
  const internalInputRef = useRef<HTMLInputElement>(null);
  const triggerRef = externalInputRef ?? internalInputRef;

  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [droppedFile, setDroppedFile] = useState<File | null>(null);

  const uploadMutation = useUploadVideoMutation();

  const handleOpenSetupScreen = () => {
    setValidationError(null);
    setDroppedFile(null);
    setIsUploadModalOpen(true);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (!file) {
      return;
    }
    if (!isSupportedMediaFile(file.name)) {
      setValidationError(`Unsupported format. Please select ${SUPPORTED_FORMATS_LABEL}.`);
      return;
    }
    setValidationError(null);
    setDroppedFile(file);
    setIsUploadModalOpen(true);
  };

  const handleFinishToEditor = (result: UploadWizardResult) => {
    uploadMutation.mutate(
      {
        fileName: result.fileName,
        durationSeconds: 28,
        languageId: result.spokenLanguageId,
        enabledFeatures: result.enabledFeatures,
      },
      {
        onSuccess: (created) => {
          setIsUploadModalOpen(false);
          setDroppedFile(null);
          void navigate('/editor', {
            state: {
              projectId: created.id,
              fileName: result.fileName,
              spokenLanguageId: result.spokenLanguageId,
              captionLanguageId: result.captionLanguageId,
              enabledFeatures: result.enabledFeatures,
              videoFile: result.videoFile ?? undefined,
            },
          });
        },
        onError: () => {
          toast.error('Failed to save project setup. Please retry.');
        },
      },
    );
  };

  return (
    <section
      aria-label="Upload video"
      className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.875rem] sm:p-[1rem]"
    >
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
          'flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed px-[1rem] py-[2.25rem] text-center transition-colors sm:py-[2.625rem]',
          isDragging
            ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/25'
            : 'border-[var(--color-border-dashed)] bg-transparent',
        )}
      >
        <MediaCardsIcon />

        <h2 className="mt-[0.75rem] text-sm font-semibold text-[var(--color-text-primary)]">
          Drop your video
        </h2>

        <div className="mt-[0.75rem] flex flex-col items-center justify-center gap-[0.625rem] sm:flex-row">
          <input ref={triggerRef} tabIndex={-1} readOnly className="sr-only" aria-hidden="true" />
          <Button
            variant="primary"
            size="md"
            disabled={uploadMutation.isPending}
            onClick={handleOpenSetupScreen}
            className="h-[2rem] rounded-[var(--radius-md)] px-[0.875rem] text-xs"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 10.5V2.75M8 2.75L5 5.75M8 2.75L11 5.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2.75 10.5V12.25C2.75 12.8 3.2 13.25 3.75 13.25H12.25C12.8 13.25 13.25 12.8 13.25 12.25V10.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Choose file</span>
          </Button>

          <span className="text-2xs text-[var(--color-text-muted)]">{SUPPORTED_FORMATS_LABEL}</span>
        </div>

        {validationError ? (
          <p role="alert" className="mt-[0.625rem] text-xs text-[var(--color-danger)]">
            {validationError}
          </p>
        ) : null}
      </div>

      <p className="mt-[0.625rem] text-center text-2xs text-[var(--color-text-muted)]">
        By uploading you agree to our{' '}
        <button
          type="button"
          onClick={() => {
            setIsTermsOpen(true);
          }}
          className="cursor-pointer underline decoration-[var(--color-text-muted)] underline-offset-2 hover:text-[var(--color-text-secondary)]"
        >
          Terms
        </button>
        .
      </p>

      <TermsDialog open={isTermsOpen} onOpenChange={setIsTermsOpen} />

      <UploadProgressModal
        open={isUploadModalOpen}
        initialFile={droppedFile}
        isSaving={uploadMutation.isPending}
        onFinishToEditor={handleFinishToEditor}
        onCancel={() => {
          setIsUploadModalOpen(false);
          setDroppedFile(null);
        }}
      />
    </section>
  );
}

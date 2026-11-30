import { useEffect, useState } from 'react';

import { AiExtrasStepContent } from '@/features/home/components/AiExtrasStepContent';
import { EditorStepContent } from '@/features/home/components/EditorStepContent';
import { LanguageStepContent } from '@/features/home/components/LanguageStepContent';
import { UploadStepContent, type UploadStatus } from '@/features/home/components/UploadStepContent';
import { UploadStepperHeader } from '@/features/home/components/UploadStepperHeader';
import { Dialog, DialogContent } from '@/shared/ui/Dialog';

import type { AiExtraId, UploadWizardStep } from '@/features/home/model/uploadSetupTypes';

export interface UploadWizardResult {
  fileName: string;
  videoFile: File | null;
  spokenLanguageId: string;
  captionLanguageId: string;
  enabledFeatures: AiExtraId[];
}

interface UploadProgressModalProps {
  open: boolean;
  initialFile: File | null;
  isSaving: boolean;
  onFinishToEditor: (result: UploadWizardResult) => void;
  onCancel: () => void;
}

const SAMPLE_VIDEO_BYTES = Math.round(20.1 * 1024 * 1024);
const SAMPLE_VIDEO_NAME = 'sample-creator-clip.mp4';
const PROGRESS_TICK_MS = 100;
const PROGRESS_INCREMENT = 20;

export function UploadProgressModal({
  open,
  initialFile,
  isSaving,
  onFinishToEditor,
  onCancel,
}: UploadProgressModalProps) {
  const [currentStep, setCurrentStep] = useState<UploadWizardStep>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [selectedFileBytes, setSelectedFileBytes] = useState<number | undefined>(undefined);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>('idle');
  const [spokenLanguageId, setSpokenLanguageId] = useState('en-auto');
  const [captionLanguageId, setCaptionLanguageId] = useState('same');
  const [selectedExtras, setSelectedExtras] = useState<AiExtraId[]>([]);

  useEffect(() => {
    if (!open) {
      return;
    }
    setCurrentStep('upload');
    setUploadPercent(0);
    setUploadStatus('idle');
    setSpokenLanguageId('en-auto');
    setCaptionLanguageId('same');
    setSelectedExtras([]);

    if (initialFile) {
      setSelectedFile(initialFile);
      setSelectedFileName(initialFile.name);
      setSelectedFileBytes(initialFile.size > 0 ? initialFile.size : SAMPLE_VIDEO_BYTES);
    } else {
      setSelectedFile(null);
      setSelectedFileName(null);
      setSelectedFileBytes(undefined);
    }
  }, [open, initialFile]);

  useEffect(() => {
    if (!open || uploadStatus !== 'uploading') {
      return;
    }

    const intervalId = window.setInterval(() => {
      setUploadPercent((current) => {
        const next = Math.min(100, current + PROGRESS_INCREMENT);
        if (next >= 100) {
          window.clearInterval(intervalId);
          setUploadStatus('ready');
        }
        return next;
      });
    }, PROGRESS_TICK_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [open, uploadStatus]);

  const handleSelectFile = (file: File) => {
    setSelectedFile(file);
    setSelectedFileName(file.name);
    setSelectedFileBytes(file.size > 0 ? file.size : SAMPLE_VIDEO_BYTES);
    setUploadPercent(0);
    setUploadStatus('idle');
  };

  const handleUseSampleVideo = () => {
    setSelectedFile(null);
    setSelectedFileName(SAMPLE_VIDEO_NAME);
    setSelectedFileBytes(SAMPLE_VIDEO_BYTES);
    setUploadPercent(0);
    setUploadStatus('idle');
  };

  const handleStartUpload = () => {
    if (!selectedFileName || uploadStatus === 'uploading') {
      return;
    }
    setUploadPercent(40);
    setUploadStatus('uploading');
  };

  const handleToggleExtra = (id: AiExtraId) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onCancel();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-w-[46rem] overflow-hidden border-[var(--color-border-subtle)] bg-[var(--color-modal-surface)] p-0"
      >
        <UploadStepperHeader
          currentStep={currentStep}
          isUploadReady={uploadStatus === 'ready'}
          onStepSelect={setCurrentStep}
        />

        <div className="px-[1.25rem] pt-[1.25rem] pb-[1.5rem] sm:px-[2.25rem] sm:pt-[1.5rem] sm:pb-[1.75rem]">
          {currentStep === 'upload' ? (
            <UploadStepContent
              selectedFileName={selectedFileName}
              selectedFileBytes={selectedFileBytes}
              uploadPercent={uploadPercent}
              uploadStatus={uploadStatus}
              onSelectFile={handleSelectFile}
              onUseSampleVideo={handleUseSampleVideo}
              onStartUpload={handleStartUpload}
              onNext={() => {
                setCurrentStep('language');
              }}
              onCancel={onCancel}
            />
          ) : null}

          {currentStep === 'language' ? (
            <LanguageStepContent
              spokenLanguageId={spokenLanguageId}
              captionLanguageId={captionLanguageId}
              onSpokenLanguageChange={setSpokenLanguageId}
              onCaptionLanguageChange={setCaptionLanguageId}
              onCancel={onCancel}
              onNext={() => {
                setCurrentStep('extras');
              }}
            />
          ) : null}

          {currentStep === 'extras' ? (
            <AiExtrasStepContent
              selectedExtras={selectedExtras}
              onToggleExtra={handleToggleExtra}
              onCancel={onCancel}
              onNext={() => {
                setCurrentStep('editor');
              }}
            />
          ) : null}

          {currentStep === 'editor' ? (
            <EditorStepContent
              isSaving={isSaving}
              onReadyToOpenEditor={() => {
                onFinishToEditor({
                  fileName: selectedFileName ?? SAMPLE_VIDEO_NAME,
                  videoFile: selectedFile,
                  spokenLanguageId,
                  captionLanguageId,
                  enabledFeatures: selectedExtras,
                });
              }}
            />
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}

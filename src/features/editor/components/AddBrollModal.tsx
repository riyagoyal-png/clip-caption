import { useEffect, useRef, useState } from 'react';

import {
  BROLL_LAYOUT_OPTIONS,
  BROLL_LIBRARY_CLIPS,
  type AddedBrollEntry,
  type BrollClipItem,
  type BrollLayout,
} from '@/features/editor/model/videoSettings';
import { cn } from '@/shared/lib/cn';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

type BrollSourceTab = 'library' | 'my-uploads';

interface AddBrollModalProps {
  open: boolean;
  uploads: BrollClipItem[];
  onUploadClip: (file: File) => BrollClipItem;
  onAddBroll: (entry: AddedBrollEntry) => void;
  onOpenChange: (open: boolean) => void;
}

export function AddBrollModal({
  open,
  uploads,
  onUploadClip,
  onAddBroll,
  onOpenChange,
}: AddBrollModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceTab, setSourceTab] = useState<BrollSourceTab>('library');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClip, setSelectedClip] = useState<BrollClipItem | null>(null);
  const [selectedLayout, setSelectedLayout] = useState<BrollLayout>('full-screen');

  useEffect(() => {
    if (open) {
      setSourceTab('library');
      setSearchQuery('');
      setSelectedClip(null);
      setSelectedLayout('full-screen');
    }
  }, [open]);

  const filteredLibrary = BROLL_LIBRARY_CLIPS.filter((clip) => {
    const q = searchQuery.trim().toLowerCase();
    return q.length === 0 || clip.title.toLowerCase().includes(q);
  });

  const handleConfirm = () => {
    if (!selectedClip) {
      return;
    }
    onAddBroll({
      clipId: selectedClip.id,
      title: selectedClip.title,
      thumbnailSrc: selectedClip.thumbnailSrc,
      layout: selectedLayout,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[33rem] border-[var(--color-border-subtle)] bg-[var(--color-modal-surface)] p-[1.5rem]"
      >
        {/* Header */}
        <div className="flex items-start gap-[0.75rem]">
          <span
            aria-hidden="true"
            className="inline-flex h-[2rem] w-[2rem] shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]"
          >
            <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none">
              <rect
                x="2.5"
                y="3.5"
                width="13"
                height="11"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <path d="M6.25 3.5V14.5M11.75 3.5V14.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
          <div>
            <DialogTitle className="text-md font-semibold text-[var(--color-text-primary)]">
              Add B-Roll
            </DialogTitle>
            <DialogDescription className="mt-[0.125rem] text-xs text-[var(--color-text-muted)]">
              Add and customize where you want your B-Roll to be placed at.
            </DialogDescription>
          </div>
        </div>

        {/* Step 2: Layout configuration view when a clip has been picked */}
        {selectedClip ? (
          <div className="mt-[1.25rem]">
            <div className="flex flex-col gap-[1rem] sm:flex-row">
              {/* Left clip preview + Swap B-roll video button */}
              <div className="relative flex aspect-[9/14] w-[8.5rem] shrink-0 flex-col justify-end self-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-[0.5rem] sm:self-auto">
                <img
                  src={selectedClip.thumbnailSrc}
                  alt={selectedClip.title}
                  width={136}
                  height={212}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,var(--color-scrim-bottom)_100%)]"
                />
                <p className="relative z-10 mb-[0.75rem] text-center font-[Georgia,serif] text-xs font-semibold italic text-[var(--color-text-on-accent)] drop-shadow">
                  boys and
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedClip(null);
                  }}
                  className="relative z-10 w-full cursor-pointer rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] px-[0.5rem] py-[0.25rem] text-[0.5625rem] font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-elevated)]"
                >
                  Swap B-roll video
                </button>
              </div>

              {/* Right Layout radio group */}
              <div className="flex flex-1 flex-col">
                <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                  Layout of this video?
                </p>
                <p className="mt-[0.125rem] text-2xs text-[var(--color-text-muted)]">
                  How do you want this B-roll video to appear.
                </p>

                <div
                  role="radiogroup"
                  aria-label="B-roll video layout"
                  className="mt-[0.75rem] space-y-[0.5rem]"
                >
                  {BROLL_LAYOUT_OPTIONS.map((option) => {
                    const isSelected = selectedLayout === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setSelectedLayout(option.id);
                        }}
                        className={cn(
                          'flex w-full cursor-pointer items-center gap-[0.625rem] rounded-[var(--radius-lg)] border px-[0.875rem] py-[0.6875rem] text-left text-xs font-medium transition-colors',
                          isSelected
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/25 text-[var(--color-text-primary)]'
                            : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)]',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'inline-flex h-[0.9375rem] w-[0.9375rem] shrink-0 items-center justify-center rounded-[var(--radius-full)] border',
                            isSelected
                              ? 'border-[var(--color-primary)]'
                              : 'border-[var(--color-border-default)]',
                          )}
                        >
                          {isSelected ? (
                            <span className="h-[0.4375rem] w-[0.4375rem] rounded-[var(--radius-full)] bg-[var(--color-primary)]" />
                          ) : null}
                        </span>
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-[1.25rem] flex items-center justify-end gap-[0.625rem]">
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  onOpenChange(false);
                }}
              >
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleConfirm}>
                <span>Add B-roll</span>
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        ) : (
          /* Step 1: Library / My Uploads clip picker */
          <div className="mt-[1rem]">
            <div
              role="tablist"
              aria-label="B-roll clip source"
              className="grid grid-cols-2 border-b border-[var(--color-border-subtle)]"
            >
              {(
                [
                  { id: 'library', label: 'Library', icon: '⚡' },
                  { id: 'my-uploads', label: 'My Uploads', icon: '🎞' },
                ] as const
              ).map((tab) => {
                const isSelected = sourceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSourceTab(tab.id);
                    }}
                    className={cn(
                      'flex cursor-pointer items-center justify-center gap-[0.375rem] border-b-2 py-[0.625rem] text-xs font-medium transition-colors',
                      isSelected
                        ? 'border-[var(--color-accent-highlight)] text-[var(--color-accent-highlight)]'
                        : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
                    )}
                  >
                    <span aria-hidden="true">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {sourceTab === 'library' ? (
              <div className="mt-[0.875rem]">
                <label className="relative block">
                  <span className="sr-only">Search clips</span>
                  <svg
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 left-[0.75rem] h-[0.875rem] w-[0.875rem] -translate-y-1/2 text-[var(--color-text-muted)]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.35" />
                    <path
                      d="M10.75 10.75L13.75 13.75"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(event.target.value);
                    }}
                    placeholder="Search clips"
                    className="h-[2.25rem] w-full rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] pr-[0.75rem] pl-[2.125rem] text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </label>

                {filteredLibrary.length > 0 ? (
                  <div className="mt-[0.875rem] grid grid-cols-3 gap-[0.625rem]">
                    {filteredLibrary.map((clip) => (
                      <button
                        key={clip.id}
                        type="button"
                        aria-label={`Select library clip ${clip.title}`}
                        onClick={() => {
                          setSelectedClip(clip);
                        }}
                        className="group relative aspect-[9/14] w-full cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] transition-transform hover:scale-[1.02] hover:border-[var(--color-primary)]"
                      >
                        <img
                          src={clip.thumbnailSrc}
                          alt={clip.title}
                          width={140}
                          height={216}
                          className="h-full w-full object-cover"
                        />
                        <span className="sr-only">{clip.title}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="py-[2rem] text-center text-xs text-[var(--color-text-muted)]">
                    No clips match &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-[0.875rem] grid grid-cols-3 gap-[0.625rem]">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  aria-label="Upload B-roll video file"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      const created = onUploadClip(file);
                      setSelectedClip(created);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    fileInputRef.current?.click();
                  }}
                  className="flex aspect-[9/14] w-full cursor-pointer flex-col items-center justify-center gap-[0.375rem] rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-default)] bg-[var(--color-surface)]/45 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-text-primary)]"
                >
                  <span className="text-base leading-none">+</span>
                  <span>Upload</span>
                </button>

                {uploads.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    aria-label={`Select uploaded clip ${clip.title}`}
                    onClick={() => {
                      setSelectedClip(clip);
                    }}
                    className="relative aspect-[9/14] w-full cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] transition-transform hover:scale-[1.02] hover:border-[var(--color-primary)]"
                  >
                    <img
                      src={clip.thumbnailSrc}
                      alt={clip.title}
                      width={140}
                      height={216}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

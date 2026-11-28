import { useState } from 'react';

import { cn } from '@/shared/lib/cn';

import type { HookIdea } from '@/features/editor/model/videoSettings';

interface HooksTextPanelProps {
  ideas: HookIdea[];
  selectedHookText: string;
  onSelectHookText: (text: string) => void;
  onUpdateIdeaText: (id: string, nextText: string) => void;
  onBack: () => void;
  onClose: () => void;
}

export function HooksTextPanel({
  ideas,
  selectedHookText,
  onSelectHookText,
  onUpdateIdeaText,
  onBack,
  onClose,
}: HooksTextPanelProps) {
  const [editingIdeaId, setEditingIdeaId] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customDraft, setCustomDraft] = useState('');

  const handleStartEdit = (idea: HookIdea) => {
    setEditingIdeaId(idea.id);
    setEditingDraft(idea.text);
  };

  const handleSaveEdit = (ideaId: string) => {
    const trimmed = editingDraft.trim();
    if (trimmed) {
      onUpdateIdeaText(ideaId, trimmed);
      onSelectHookText(trimmed);
    }
    setEditingIdeaId(null);
  };

  const handleSaveCustom = () => {
    const trimmed = customDraft.trim();
    if (trimmed) {
      onSelectHookText(trimmed);
      setCustomDraft('');
      setIsAddingCustom(false);
    }
  };

  return (
    <aside
      aria-label="Hook's Text panel"
      className="flex h-full min-h-0 w-full flex-col overflow-hidden border-l border-[var(--color-border-subtle)] bg-[var(--color-shell)]"
    >
      {/* Header matching Figma Hook's Text screen */}
      <div className="flex shrink-0 items-start justify-between gap-[0.5rem] px-[1rem] pt-[0.875rem] pb-[0.75rem]">
        <div className="flex items-start gap-[0.5rem]">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Video Settings"
            className="mt-[0.125rem] inline-flex h-[1.375rem] w-[1.375rem] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
          >
            <svg viewBox="0 0 14 14" className="h-[0.875rem] w-[0.875rem]" fill="none">
              <path
                d="M8.75 3.25L5 7L8.75 10.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Hook&rsquo;s Text
            </h2>
            <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
              Choose a scroll-stopping opener for the first two seconds
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close video settings panel"
          className="inline-flex h-[1.5rem] w-[1.5rem] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
        >
          <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" aria-hidden="true">
            <path
              d="M3.5 3.5l7 7m0-7l-7 7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Scrollable AI Ideas + Write your own */}
      <div className="min-h-0 flex-1 overflow-y-auto px-[1rem] py-[0.5rem]">
        <div className="flex items-center gap-[0.375rem] text-[0.625rem] font-semibold tracking-wider text-[var(--color-text-muted)] uppercase">
          <span aria-hidden="true" className="text-[var(--color-accent-highlight)]">
            ✨
          </span>
          <span>AI IDEAS</span>
        </div>

        <div
          role="radiogroup"
          aria-label="AI hook ideas"
          className="mt-[0.625rem] space-y-[0.5rem]"
        >
          {ideas.map((idea) => {
            const isSelected = selectedHookText === idea.text;
            const isEditing = editingIdeaId === idea.id;

            return (
              <div
                key={idea.id}
                className={cn(
                  'rounded-[var(--radius-lg)] border px-[0.75rem] py-[0.75rem] transition-colors',
                  isSelected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/35'
                    : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]/75 hover:bg-[var(--color-surface-elevated)]',
                )}
              >
                {isEditing ? (
                  <div className="flex items-center gap-[0.375rem]">
                    <input
                      type="text"
                      aria-label="Edit hook phrase"
                      value={editingDraft}
                      onChange={(event) => {
                        setEditingDraft(event.target.value);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          handleSaveEdit(idea.id);
                        } else if (event.key === 'Escape') {
                          setEditingIdeaId(null);
                        }
                      }}
                      className="h-[1.875rem] flex-1 rounded-[var(--radius-sm)] border border-[var(--color-primary)] bg-[var(--color-canvas)] px-[0.5rem] text-xs text-[var(--color-text-primary)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        handleSaveEdit(idea.id);
                      }}
                      className="h-[1.875rem] cursor-pointer rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-[0.625rem] text-2xs font-semibold text-[var(--color-text-inverse)]"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-[0.5rem]">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        onSelectHookText(idea.text);
                      }}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-[0.625rem] text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex h-[1rem] w-[1rem] shrink-0 items-center justify-center rounded-[var(--radius-full)] border',
                          isSelected
                            ? 'border-[var(--color-primary)]'
                            : 'border-[var(--color-border-default)]',
                        )}
                      >
                        {isSelected ? (
                          <span className="h-[0.5rem] w-[0.5rem] rounded-[var(--radius-full)] bg-[var(--color-primary)]" />
                        ) : null}
                      </span>
                      <span className="text-xs font-medium text-[var(--color-text-primary)]">
                        {idea.text}
                      </span>
                    </button>

                    {isSelected ? (
                      <button
                        type="button"
                        onClick={() => {
                          handleStartEdit(idea);
                        }}
                        className="inline-flex h-[1.5rem] shrink-0 cursor-pointer items-center gap-[0.25rem] rounded-[var(--radius-full)] bg-[var(--color-primary)] px-[0.5625rem] text-2xs font-semibold text-[var(--color-text-inverse)] hover:bg-[var(--color-primary-hover)]"
                      >
                        <span aria-hidden="true">✎</span>
                        <span>Edit</span>
                      </button>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* + Write your own */}
        <div className="mt-[0.5rem]">
          {isAddingCustom ? (
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-primary)] bg-[var(--color-surface)] p-[0.625rem]">
              <input
                type="text"
                aria-label="Custom hook phrase"
                placeholder="Type your custom hook..."
                value={customDraft}
                onChange={(event) => {
                  setCustomDraft(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSaveCustom();
                  } else if (event.key === 'Escape') {
                    setIsAddingCustom(false);
                  }
                }}
                className="h-[2rem] w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-[0.625rem] text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <div className="mt-[0.5rem] flex justify-end gap-[0.375rem]">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingCustom(false);
                  }}
                  className="cursor-pointer rounded-[var(--radius-sm)] px-[0.625rem] py-[0.25rem] text-2xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="cursor-pointer rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-[0.75rem] py-[0.25rem] text-2xs font-semibold text-[var(--color-text-inverse)]"
                >
                  Use Hook
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setIsAddingCustom(true);
              }}
              className="flex w-full cursor-pointer items-center gap-[0.5rem] rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]/55 px-[0.875rem] py-[0.75rem] text-left text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
            >
              <span aria-hidden="true">+</span>
              <span>Write your own</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

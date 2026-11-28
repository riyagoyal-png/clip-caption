import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';

interface WordSelectionFooterProps {
  selectedCount: number;
  mode?: 'style' | 'font';
  onCancel: () => void;
  onApplyToSelected: () => void;
}

export function WordSelectionFooter({
  selectedCount,
  mode = 'style',
  onCancel,
  onApplyToSelected,
}: WordSelectionFooterProps) {
  const wordLabel = selectedCount === 1 ? '1 word' : `${String(selectedCount)} words`;
  const targetLabel = mode === 'font' ? 'font' : 'style';

  return (
    <div className="flex flex-wrap items-center justify-between gap-[0.75rem] border-t border-[var(--color-border-subtle)] bg-[var(--color-editor-bar)] px-[1rem] py-[0.625rem]">
      <div className="flex items-center gap-[0.5rem] text-xs font-medium text-[var(--color-text-primary)]">
        <svg
          viewBox="0 0 18 18"
          className="h-[1rem] w-[1rem] shrink-0 text-[var(--color-primary)]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="10.5"
            height="9"
            rx="1.75"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path d="M9.75 9.25L15 11.75L12.5 12.6L11.5 15L9.75 9.25Z" fill="currentColor" />
        </svg>
        <span className="tabular-nums">{wordLabel} selected</span>
      </div>

      <div className="flex items-center gap-[0.625rem]">
        <Button variant="secondary" size="md" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          size="md"
          disabled={selectedCount === 0}
          onClick={onApplyToSelected}
        >
          <span>
            Apply {targetLabel} to {wordLabel}
          </span>
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}

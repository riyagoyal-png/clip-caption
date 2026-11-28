import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

import type { PreviewModalItem } from '@/features/home/model/homeTypes';

interface VideoPreviewModalProps {
  item: PreviewModalItem | null;
  onOpenChange: (open: boolean) => void;
}

export function VideoPreviewModal({ item, onOpenChange }: VideoPreviewModalProps) {
  return (
    <Dialog open={item !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        {item ? (
          <>
            <div className="flex items-center gap-[0.5rem]">
              <DialogTitle>{item.title}</DialogTitle>
              {item.badgeText ? <Badge variant="teal">{item.badgeText}</Badge> : null}
            </div>
            <DialogDescription>{item.subtitle}</DialogDescription>

            <div className="relative mt-[1rem] flex aspect-video items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]">
              {item.previewImageUrl ? (
                <img
                  src={item.previewImageUrl}
                  alt={item.title}
                  width={640}
                  height={360}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,var(--color-scrim-bottom)_100%)]"
              />
              {item.captionPreview ? (
                <p className="relative z-10 mt-auto pb-[1rem] text-lg font-black tracking-wide text-[var(--color-accent-highlight)] uppercase drop-shadow">
                  {item.captionPreview}
                </p>
              ) : null}
            </div>

            <div className="mt-[1.25rem] flex justify-end">
              <Button
                variant="primary"
                onClick={() => {
                  onOpenChange(false);
                }}
              >
                Close Preview
              </Button>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

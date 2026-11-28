import toast from 'react-hot-toast';

import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

interface UpgradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpgradeDialog({ open, onOpenChange }: UpgradeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Upgrade ClipCaption Plan</DialogTitle>
        <DialogDescription>
          You have 2 minutes left on your Free tier. Prototype preview of plan selection:
        </DialogDescription>

        <div className="mt-[1.25rem] space-y-[0.75rem]">
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-primary)] bg-[var(--color-primary-muted)]/35 p-[1rem]">
            <div className="flex items-center justify-between">
              <p className="text-base font-semibold text-[var(--color-text-primary)]">
                Creator Pro (Prototype Demo)
              </p>
              <span className="text-sm font-bold text-[var(--color-primary)]">120 min / mo</span>
            </div>
            <p className="mt-[0.25rem] text-xs text-[var(--color-text-secondary)]">
              Includes Auto Captions, Smart Edit, Audio Enhance, and B-roll Suggestions.
            </p>
          </div>
        </div>

        <div className="mt-[1.25rem] flex justify-end gap-[0.625rem]">
          <Button
            variant="secondary"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              toast.success('Billing flow will be connected in the Billing & Credits screen.');
              onOpenChange(false);
            }}
          >
            Continue to Billing
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

interface TermsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TermsDialog({ open, onOpenChange }: TermsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Upload &amp; Processing Terms</DialogTitle>
        <DialogDescription>
          Summary of how ClipCaption handles uploaded media in this frontend prototype.
        </DialogDescription>

        <ul className="mt-[1rem] list-disc space-y-[0.5rem] pl-[1.25rem] text-xs text-[var(--color-text-secondary)]">
          <li>Files selected here stay in your browser session for prototype demonstration.</li>
          <li>Supported upload formats: MP4, MOV, WebM, MP3, WAV, and M4A.</li>
          <li>Generated captions and enhancements are previewed before export.</li>
        </ul>

        <div className="mt-[1.25rem] flex justify-end">
          <Button
            variant="primary"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Got it
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

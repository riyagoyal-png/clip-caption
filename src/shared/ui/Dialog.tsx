import * as DialogPrimitive from '@radix-ui/react-dialog';
import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = forwardRef<
  ComponentRef<typeof DialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-[var(--z-modal)] bg-[var(--color-overlay-scrim)] backdrop-blur-xs',
      className,
    )}
    {...props}
  />
));

DialogOverlay.displayName = 'DialogOverlay';

interface DialogContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  showCloseButton?: boolean;
}

export const DialogContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(({ className, children, showCloseButton = true, ...props }, ref) => {
  const hasCustomMaxWidth = typeof className === 'string' && /\bmax-w-/.test(className);
  const hasCustomPadding =
    typeof className === 'string' && /(?:^|\s)(?:[a-z]+:)?p-/.test(className);

  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed top-1/2 left-1/2 z-[var(--z-modal)] max-h-[90dvh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[var(--radius-2xl)] border border-[var(--color-border-default)] bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-[var(--shadow-floating)] focus:outline-none',
          !hasCustomMaxWidth && 'max-w-[32rem]',
          !hasCustomPadding && 'p-[1.125rem] sm:p-[1.5rem]',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            aria-label="Close dialog"
            className="absolute top-[1rem] right-[1rem] inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]"
          >
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" aria-hidden="true">
              <path
                d="M4.5 4.5l7 7m0-7l-7 7"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

DialogContent.displayName = 'DialogContent';

export const DialogTitle = forwardRef<
  ComponentRef<typeof DialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-[var(--color-text-primary)]', className)}
    {...props}
  />
));

DialogTitle.displayName = 'DialogTitle';

export const DialogDescription = forwardRef<
  ComponentRef<typeof DialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('mt-[0.375rem] text-sm text-[var(--color-text-secondary)]', className)}
    {...props}
  />
));

DialogDescription.displayName = 'DialogDescription';

import { Component } from 'react';

import { Button } from '@/shared/ui/Button';

import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI boundary error:', error, info);
  }

  private handleReload = () => {
    this.setState({ hasError: false });
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-[20rem] flex-col items-center justify-center gap-[0.75rem] p-[2rem] text-center"
        >
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
            Something went wrong
          </h2>
          <p className="max-w-[26rem] text-sm text-[var(--color-text-muted)]">
            This view encountered an unexpected error. Try reloading the section.
          </p>
          <Button variant="primary" onClick={this.handleReload}>
            Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F3FF] text-[#160535] flex items-center justify-center px-6">
          <div className="max-w-lg w-full brand-surface rounded-2xl p-8 space-y-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#160535]">Something went wrong</h1>
            <p className="text-sm text-[#433262] leading-relaxed">
              We encountered an unexpected issue while rendering this view. Please reload the page
              or return to the homepage.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white cursor-pointer"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-lg border border-[#642D92]/30 bg-[#F7F3FF] text-sm font-medium text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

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
      message: error.message || 'Something went wrong.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-container-lowest rounded-3xl p-6 shadow-[0_12px_32px_rgba(220,195,205,0.35)] text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[40px]">
              cloud_off
            </span>
            <h1 className="font-quicksand text-[20px] font-bold text-on-surface">
              Cozy hiccup in Pixora
            </h1>
            <p className="font-nunito text-[13px] text-on-surface-variant break-words w-full">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-quicksand text-[13px] font-bold cursor-pointer"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

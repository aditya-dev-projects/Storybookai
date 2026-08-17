import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-warm-bg flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-warm-border shadow-playful space-y-6">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-2xl text-warm-text">
                Something went wrong
              </h2>
              <p className="text-xs text-warm-muted font-sans leading-relaxed">
                {this.state.error?.message || 'We encountered an unexpected glitch while rendering your storybook.'}
              </p>
            </div>

            <button
              onClick={this.handleReset}
              className="w-full py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white font-heading font-bold text-sm shadow-playful transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Return to Home & Try Again</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

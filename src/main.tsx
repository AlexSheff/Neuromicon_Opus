import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  error: Error | null;
}

class RootErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Root render error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          role="alert"
          className="flex min-h-screen items-center justify-center bg-[#18181A] px-6 py-12 text-[#ECE7DD]"
        >
          <div className="max-w-lg rounded-xl border border-[#34343A] bg-[#222226] p-8">
            <h1 className="font-serif text-2xl text-[#ECE7DD]">Could not render the page</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#B5AEA2]">
              An unexpected error occurred while displaying the interface. Try refreshing the page.
            </p>
            <p className="mt-4 rounded-lg bg-[#18181A] p-3 font-mono text-xs text-[#D4B06A] break-words">
              {this.state.error.message}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  );
}

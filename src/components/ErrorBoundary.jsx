import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg-base text-text-primary flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl mb-4">Something went wrong</h2>
            <p className="text-text-secondary mb-6">Please refresh the page or try again later.</p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-accent-gold px-4 py-2 text-bg-base hover:bg-accent-gold-soft transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
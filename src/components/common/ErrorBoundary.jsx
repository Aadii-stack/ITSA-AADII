import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import './ErrorBoundary.css';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught exception:', error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      const showDetails = import.meta.env.DEV && this.state.error;

      return (
        <div className="circuit-error-wrapper" role="alert" aria-live="assertive">
          <div className="circuit-error-card">
            <div className="circuit-error-icon-box" aria-hidden="true">
              <AlertTriangle size={32} />
            </div>

            <h1 className="circuit-error-title font-display">
              Something went wrong
            </h1>

            <p className="circuit-error-desc">
              This page ran into an unexpected error. Try reloading the page or returning to the home page.
            </p>

            {showDetails && (
              <div className="circuit-error-debug font-mono" tabIndex={0} aria-label="Error details">
                <code>{this.state.error.message || String(this.state.error)}</code>
              </div>
            )}

            <div className="circuit-error-actions">
              <button
                type="button"
                className="btn btn-primary error-action-btn"
                onClick={this.handleReload}
              >
                <RefreshCw size={16} />
                <span>Reload page</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary error-action-btn"
                onClick={this.handleReset}
              >
                <Home size={16} />
                <span>Go home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

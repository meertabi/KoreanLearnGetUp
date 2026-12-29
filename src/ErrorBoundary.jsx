import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Kuch masla aa gaya hai.',
    };
  }

  componentDidCatch(error, info) {
    console.error('App error boundary caught:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let friendly = 'Page load karte waqt error aa gaya. Reload karke dobara try karein.';
    try {
      const parsed = JSON.parse(this.state.message);
      if (parsed?.error && typeof parsed.error === 'string') {
        friendly = parsed.error.includes('Missing or insufficient permissions')
          ? 'Cloud sync access denied. Dobara sign in karke try karein.'
          : parsed.error;
      }
    } catch {
      if (this.state.message && this.state.message.length < 180) {
        friendly = this.state.message;
      }
    }

    return (
      <div className="error-boundary-shell">
        <div className="error-boundary-card glass">
          <span className="brand-mark"><span>한</span><i /></span>
          <div className="eyebrow">SYNC RECOVERY</div>
          <h1>Oops, thora masla aa gaya</h1>
          <p>{friendly}</p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            App reload karein
          </button>
        </div>
      </div>
    );
  }
}

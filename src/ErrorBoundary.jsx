import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    // Only retain the deliberately sanitized Firestore payload. Other error
    // messages can contain account details and must not enter error reporting.
    let message = '';
    if (error instanceof Error) {
      try {
        const parsed = JSON.parse(error.message);
        if (parsed?.error === 'Progress sync failed') {
          message = JSON.stringify({
            error: parsed.error,
            operationType: parsed.operationType,
            ...(typeof parsed.code === 'string' ? { code: parsed.code.slice(0, 80) } : {}),
          });
        }
      } catch {
        // Unexpected errors use the generic recovery screen below.
      }
    }
    return { hasError: true, message };
  }

  componentDidCatch() {
    console.error('App error boundary caught an unexpected error.');
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let friendly = 'Page load karte waqt error aa gaya. Reload karke dobara try karein.';
    try {
      const parsed = JSON.parse(this.state.message);
      if (parsed?.error) {
        friendly = parsed.code === 'permission-denied'
          ? 'Account access denied. Dobara sign in karke try karein.'
          : 'Progress sync mein masla aa gaya. Dobara sign in karke try karein.';
      }
    } catch {
      // Keep the generic message for non-Firestore errors.
    }

    return (
      <div className="error-boundary-shell">
        <div className="error-boundary-card glass">
          <span className="brand-mark"><span>한</span><i /></span>
          <div className="eyebrow">APP RECOVERY</div>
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


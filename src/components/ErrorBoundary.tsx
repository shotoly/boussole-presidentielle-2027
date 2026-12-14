import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Aucune télémétrie externe (politique zéro traceur / RGPD)
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="error-fallback" role="alert">
        <div className="error-fallback__card">
          <span className="disclaimer-banner__badge">Incident d&apos;affichage</span>
          <h1 className="error-fallback__title">
            Une erreur inattendue est survenue dans l&apos;interface
          </h1>
          <p className="error-fallback__text">
            Vos réponses ne sont jamais envoyées sur un serveur. Si votre connexion est instable,
            vous pouvez réessayer l&apos;affichage sans recharger la page.
          </p>
          <div className="error-fallback__actions">
            <button type="button" className="btn btn--primary" onClick={this.handleRetry}>
              Réessayer sans recharger
            </button>
            <button type="button" className="btn btn--secondary" onClick={this.handleReload}>
              Recharger l&apos;application
            </button>
          </div>
        </div>
      </div>
    );
  }
}

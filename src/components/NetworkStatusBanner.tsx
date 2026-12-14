import { useState } from 'react';
import type { NetworkStatus } from '../hooks/useNetworkStatus';

interface NetworkStatusBannerProps {
  status: NetworkStatus;
  hasUnsavedAnswers: boolean;
  persistOptIn: boolean;
  onEnablePersistOptIn: () => void;
}

export function NetworkStatusBanner({
  status,
  hasUnsavedAnswers,
  persistOptIn,
  onEnablePersistOptIn,
}: NetworkStatusBannerProps) {
  const [dismissedSlowNotice, setDismissedSlowNotice] = useState(false);

  if (!status.isOnline) {
    return (
      <div
        className="network-banner network-banner--offline"
        role="status"
        aria-live="polite"
      >
        <div className="container network-banner__inner">
          <span className="network-banner__badge" aria-hidden="true">
            Hors ligne
          </span>
          <p className="network-banner__text">
            <strong>Connexion interrompue</strong> — Le questionnaire et le calcul des résultats
            continuent de fonctionner <strong>100 % localement</strong>. Seuls les liens externes
            nécessitent internet.
            {hasUnsavedAnswers && !persistOptIn && (
              <>
                {' '}
                Évitez de recharger la page ou activez la sauvegarde locale temporaire (24 h).
              </>
            )}
          </p>
          {!persistOptIn && (
            <button
              type="button"
              className="btn btn--secondary btn--small network-banner__action"
              onClick={onEnablePersistOptIn}
            >
              Activer la sauvegarde 24 h
            </button>
          )}
        </div>
      </div>
    );
  }

  if (status.justReconnected && status.wasOffline) {
    return (
      <div
        className="network-banner network-banner--online"
        role="status"
        aria-live="polite"
      >
        <div className="container network-banner__inner">
          <span className="network-banner__badge" aria-hidden="true">
            En ligne
          </span>
          <p className="network-banner__text">
            <strong>Connexion rétablie</strong> — Les portraits et liens vers les sources
            externes sont de nouveau accessibles.
          </p>
        </div>
      </div>
    );
  }

  if ((status.isSlowConnection || status.saveData) && !dismissedSlowNotice) {
    return (
      <div
        className="network-banner network-banner--slow"
        role="status"
        aria-live="polite"
      >
        <div className="container network-banner__inner">
          <span className="network-banner__badge" aria-hidden="true">
            Réseau lent
          </span>
          <p className="network-banner__text">
            Connexion lente détectée — L&apos;application est déjà chargée : vos réponses et
            résultats s&apos;affichent instantanément sans requête réseau.
          </p>
          <button
            type="button"
            className="btn btn--tertiary btn--small network-banner__dismiss"
            onClick={() => setDismissedSlowNotice(true)}
            aria-label="Masquer cet avis réseau"
          >
            OK
          </button>
        </div>
      </div>
    );
  }

  return null;
}

import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { legalConfig } from '../config/legal';

interface FooterProps {
  onOpenMethodology: () => void;
}

export function Footer({ onOpenMethodology }: FooterProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef<boolean>(false);

  const openLegalModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  const closeLegalModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  const isOutsideDialogBox = (clientX: number, clientY: number, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleBackdropPointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current = isOutsideDialogBox(event.clientX, event.clientY, dialog);
  };

  const handleBackdropPointerUp = (event: PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (
      pressedOutsideRef.current &&
      isOutsideDialogBox(event.clientX, event.clientY, dialog)
    ) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const publisherStatusLabel =
    legalConfig.publisherStatus === 'personne_morale'
      ? 'Personne morale'
      : 'Personne physique non professionnelle (art. 6-III-2 LCEN)';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3>Boussole 2027</h3>
            <p>
              <strong>Initiative citoyenne indépendante</strong> — Site non affilié au Gouvernement
              français ni au Ministère de l&apos;Intérieur. Traitement en mémoire vive par défaut,
              aucune donnée collectée côté serveur.
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Calendrier &amp; données</h3>
            <p>
              Corpus arrêté au <strong>13 décembre 2026</strong>. Liste officielle arrêtée par le
              Conseil constitutionnel en <strong>mars 2027</strong>.
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Sources, rectification &amp; mentions</h3>
            <p>
              Sources officielles et parlementaires vérifiables, classées par niveau de preuve.
              Signalement :{' '}
              <a href={`mailto:${legalConfig.editorialEmail}`}>{legalConfig.editorialEmail}</a>.
            </p>
            <div className="site-footer__actions">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={onOpenMethodology}
              >
                Méthodologie
              </button>
              <button
                type="button"
                className="btn btn--tertiary btn--small"
                onClick={openLegalModal}
              >
                Mentions légales &amp; Confidentialité
              </button>
              <a
                href="https://github.com/shotoly/boussole-presidentielle-2027"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
              >
                Code source (GitHub, site tiers) ↗
              </a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>
            Boussole 2027 · Données au 13/12/2026 · Liens externes protégés (
            <code>no-referrer</code>, traceurs tiers possibles)
          </span>
          <span>1er tour : 18 avril 2027 · 2nd tour : 2 mai 2027</span>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="legal-modal"
        aria-labelledby="legal-modal-title"
        closedby="any"
        onPointerDown={handleBackdropPointerDown}
        onPointerUp={handleBackdropPointerUp}
      >
        <div className="legal-modal__inner">
          <div className="legal-modal__header">
            <h1 id="legal-modal-title" className="legal-modal__title">
              Mentions légales (LCEN) &amp; Confidentialité (RGPD / LIL)
            </h1>
            <button
              type="button"
              className="btn btn--tertiary btn--small"
              onClick={closeLegalModal}
              aria-label="Fermer la fenêtre des mentions légales"
              autoFocus
            >
              Fermer ✕
            </button>
          </div>

          <div className="legal-modal__body">
            <section className="legal-modal__section">
              <h2>1. Nature indicative &amp; Code électoral</h2>
              <p>
                <strong>Boussole 2027</strong> est un outil comparatif citoyen purement indicatif et
                non officiel. Il ne relève d&apos;aucune autorité publique et ne constitue ni un
                document de propagande électorale au sens du Code électoral, ni un sondage, ni une
                recommandation de vote.
              </p>
            </section>

            <section className="legal-modal__section">
              <h2>2. Éditeur &amp; Hébergement (art. 6 LCEN)</h2>
              <dl className="legal-dl">
                <div>
                  <dt>Statut de l&apos;éditeur</dt>
                  <dd>{publisherStatusLabel}</dd>
                </div>
                <div>
                  <dt>Éditeur</dt>
                  <dd>{legalConfig.publisherName}</dd>
                </div>
                <div>
                  <dt>Directeur de publication</dt>
                  <dd>{legalConfig.publicationDirector}</dd>
                </div>
                <div>
                  <dt>Contact éditorial &amp; droit de rectification</dt>
                  <dd>
                    <a href={`mailto:${legalConfig.editorialEmail}`}>
                      {legalConfig.editorialEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Hébergeur</dt>
                  <dd>{legalConfig.hostName}</dd>
                </div>
                <div>
                  <dt>Adresse de l&apos;hébergeur</dt>
                  <dd>{legalConfig.hostAddress}</dd>
                </div>
                <div>
                  <dt>Contact de l&apos;hébergeur</dt>
                  <dd>{legalConfig.hostContact}</dd>
                </div>
              </dl>
            </section>

            <section className="legal-modal__section">
              <h2>3. Confidentialité — Opinions politiques (RGPD art. 9 &amp; LIL art. 82)</h2>
              <p>
                Vos réponses portent sur des opinions politiques (données sensibles au sens de
                l&apos;article 9 du RGPD). Par défaut, l&apos;application fonctionne{' '}
                <strong>exclusivement en mémoire vive (RAM)</strong> dans votre navigateur :{' '}
                <code>0</code> octet n&apos;est transmis à un serveur, aucun journal d&apos;accès
                nominatif n&apos;est conservé et aucune donnée n&apos;est écrite dans{' '}
                <code>localStorage</code>, <code>sessionStorage</code>, <code>IndexedDB</code> ou{' '}
                <code>document.cookie</code>.
              </p>
              <p>
                Seule l&apos;activation manuelle de la case opt-in enregistre temporairement votre
                session dans votre navigateur pour une durée maximale de <strong>24 heures</strong>{' '}
                (clé <code>boussole-2027-optin-session-v3</code>), effaçable immédiatement via le
                bouton <em>« Effacer mes réponses maintenant »</em>.
              </p>
            </section>

            <section className="legal-modal__section">
              <h2>4. Liens externes</h2>
              <p>
                Les liens vers les sources documentaires, Wikimedia Commons ou GitHub quittent
                Boussole 2027 avec l&apos;attribut <code>rel=&quot;noopener noreferrer&quot;</code>{' '}
                et <code>referrerPolicy=&quot;no-referrer&quot;</code>. Les sites externes visités
                restent susceptibles de journaliser votre requête ou de déposer leurs propres
                traceurs.
              </p>
            </section>
          </div>

          <div className="legal-modal__footer">
            <button type="button" className="btn btn--primary" onClick={closeLegalModal}>
              Fermer
            </button>
          </div>
        </div>
      </dialog>
    </footer>
  );
}

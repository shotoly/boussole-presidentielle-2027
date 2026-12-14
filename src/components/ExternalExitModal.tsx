import { useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

export interface ExternalExitTarget {
  url: string;
  label?: string;
}

interface ExternalExitModalProps {
  target: ExternalExitTarget | null;
  onClose: () => void;
}

function legacyCopy(text: string, dialogEl: HTMLDialogElement | null): boolean {
  if (typeof document === 'undefined') return false;
  const previousFocus = document.activeElement as HTMLElement | null;
  const container = dialogEl ?? document.body;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  container.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

export function ExternalExitModal({ target, onClose }: ExternalExitModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);
  const lastFeedbackRef = useRef<string>('');
  const titleId = useId();
  const urlBoxId = useId();

  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [copyMessage, setCopyMessage] = useState<string>('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (target) {
      setCopyState('idle');
      setCopyMessage('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [target]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
      setCopyState('idle');
      setCopyMessage('');
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const isOutsideDialogBox = (clientX: number, clientY: number, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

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

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  };

  const announceCopy = (ok: boolean) => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    let msg = ok ? 'URL copiée' : 'Échec de la copie';
    if (msg === lastFeedbackRef.current) {
      msg += '\u00A0';
    }
    lastFeedbackRef.current = msg;
    setCopyState(ok ? 'copied' : 'failed');
    setCopyMessage('');
    window.requestAnimationFrame(() => {
      setCopyMessage(msg);
    });
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      setCopyMessage('');
      copyTimerRef.current = null;
    }, 2500);
  };

  const handleCopyUrl = async () => {
    if (!target?.url) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(target.url);
        announceCopy(true);
        return;
      }
      announceCopy(legacyCopy(target.url, dialogRef.current));
    } catch {
      announceCopy(legacyCopy(target.url, dialogRef.current));
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="legal-modal external-exit-modal"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onPointerDown={handleBackdropPointerDown}
      onPointerUp={handleBackdropPointerUp}
    >
      <div className="legal-modal__inner">
        <div className="legal-modal__header">
          <h1 id={titleId} className="legal-modal__title">
            Vous quittez Boussole 2027 (site externe)
          </h1>
          <button
            type="button"
            className="btn btn--tertiary btn--small"
            onClick={requestClose}
            aria-label="Fermer la confirmation de sortie"
            autoFocus
          >
            Annuler ✕
          </button>
        </div>

        <div className="legal-modal__body">
          {target?.label && (
            <p className="external-exit-modal__label">
              <strong>Source sélectionnée :</strong> {target.label}
            </p>
          )}

          <div className="external-exit-modal__url-wrap">
            <span className="external-exit-modal__url-title">Adresse cible :</span>
            <code id={urlBoxId} className="external-exit-modal__url">
              {target?.url ?? ''}
            </code>
          </div>

          <div className="callout callout--compact" role="note">
            <p className="callout__title">Confidentialité &amp; état du corpus</p>
            <p>
              Ouvrir un serveur tiers expose votre <strong>adresse IP</strong> et votre{' '}
              <strong>empreinte navigateur</strong> au site destinataire (même avec{' '}
              <code>no-referrer</code>, qui masque uniquement l&apos;adresse d&apos;origine). De
              plus, la page distante a pu évoluer ou disparaître depuis le gel documentaire du{' '}
              <strong>13 décembre 2026</strong> : l&apos;extrait verbatim et la justification
              restent consultables localement sans ouvrir ce lien.
            </p>
          </div>
        </div>

        <div className="legal-modal__footer external-exit-modal__footer">
          <span className="copy-wrap">
            <button
              type="button"
              className="btn btn--secondary btn--small"
              onClick={handleCopyUrl}
              data-copied={copyState === 'copied' ? '' : undefined}
              data-failed={copyState === 'failed' ? '' : undefined}
            >
              Copier l’URL sans ouvrir
            </button>
            <span
              className={`copy-status ${
                copyMessage ? 'copy-status--visible' : ''
              } ${copyState === 'failed' ? 'copy-status--failed' : ''}`}
              role="status"
            >
              {copyMessage}
            </span>
          </span>

          <div className="external-exit-modal__actions">
            <button
              type="button"
              className="btn btn--tertiary btn--small"
              onClick={requestClose}
            >
              Rester ici
            </button>
            {target && (
              <a
                href={target.url}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                data-external-confirmed="true"
                className="btn btn--primary btn--small"
                onClick={requestClose}
              >
                Continuer vers le site externe ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

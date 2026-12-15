import { useState } from 'react';

/**
 * Retourne true sur desktop (> 768px) pour déterminer l'état initial
 * des sections dépliables (ouvertes par défaut sur grand écran, repliées sur mobile).
 */
export function useIsDesktop(query = '(min-width: 769px)'): boolean {
  const [isDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia(query).matches;
  });

  return isDesktop;
}

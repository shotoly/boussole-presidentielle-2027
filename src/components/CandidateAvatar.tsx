import { useEffect, useRef, useState } from 'react';
import type { Candidate } from '../types/election';

interface CandidateAvatarProps {
  candidate: Candidate;
  size?: 'sm' | 'md' | 'lg';
  highlight?: boolean;
}

const SIZE_PX: Record<'sm' | 'md' | 'lg', number> = {
  sm: 36,
  md: 60,
  lg: 68,
};

const MAX_AUTO_RETRIES = 2;
const RETRY_DELAYS_MS = [1500, 4000];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function CandidateAvatar({
  candidate,
  size = 'md',
  highlight = false,
}: CandidateAvatarProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [attempt, setAttempt] = useState<number>(0);
  const retryTimerRef = useRef<number | null>(null);
  const px = SIZE_PX[size];

  // Reset image state when the candidate photo URL changes
  useEffect(() => {
    setStatus('loading');
    setAttempt(0);
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, [candidate.photoUrl]);

  // Automatically retry failed portraits as soon as connectivity returns
  useEffect(() => {
    if (status !== 'failed' || typeof window === 'undefined') return;
    const handleOnline = () => {
      setStatus('loading');
      setAttempt((prev) => prev + 1);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [status]);

  // Cleanup any pending retry timer on unmount
  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleImageError = () => {
    const isOnline = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (isOnline && attempt < MAX_AUTO_RETRIES) {
      const delay = RETRY_DELAYS_MS[attempt] ?? 3000;
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
      retryTimerRef.current = window.setTimeout(() => {
        retryTimerRef.current = null;
        setAttempt((prev) => prev + 1);
      }, delay);
      return;
    }
    setStatus('failed');
  };

  const baseClass = `candidate-avatar candidate-avatar--${size} ${
    highlight ? 'candidate-avatar--highlight' : ''
  }`;

  if (!candidate.photoUrl || status === 'failed') {
    return (
      <span className={`${baseClass} candidate-avatar--fallback`} aria-hidden="true">
        {getInitials(candidate.name)}
      </span>
    );
  }

  return (
    <span className={`${baseClass} candidate-avatar--frame`} aria-hidden="true">
      {status !== 'loaded' && (
        <span className="candidate-avatar__initials">{getInitials(candidate.name)}</span>
      )}
      <img
        key={`${candidate.photoUrl}#${attempt}`}
        src={candidate.photoUrl}
        alt=""
        width={px}
        height={px}
        loading="lazy"
        decoding="async"
        className={`candidate-avatar__img ${
          status === 'loaded' ? 'candidate-avatar__img--loaded' : ''
        }`}
        onLoad={() => setStatus('loaded')}
        onError={handleImageError}
      />
    </span>
  );
}

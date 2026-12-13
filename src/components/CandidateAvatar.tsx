import { useState } from 'react';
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
  const [failed, setFailed] = useState(false);
  const px = SIZE_PX[size];

  if (failed || !candidate.photoUrl) {
    return (
      <span
        className={`candidate-avatar candidate-avatar--${size} candidate-avatar--fallback ${
          highlight ? 'candidate-avatar--highlight' : ''
        }`}
        aria-hidden="true"
      >
        {getInitials(candidate.name)}
      </span>
    );
  }

  return (
    <img
      src={candidate.photoUrl}
      alt=""
      width={px}
      height={px}
      loading="lazy"
      decoding="async"
      className={`candidate-avatar candidate-avatar--${size} ${
        highlight ? 'candidate-avatar--highlight' : ''
      }`}
      onError={() => setFailed(true)}
    />
  );
}

import { describe, expect, it } from 'vitest';
import { parseViewFromHash, viewToHash } from './navigation';
import { isConstrainedConnection } from '../hooks/useNetworkStatus';

describe('SPA hash navigation resilience', () => {
  it('maps each view to a stable French hash without leaking user answers', () => {
    expect(viewToHash('home')).toBe('#accueil');
    expect(viewToHash('quiz')).toBe('#questionnaire');
    expect(viewToHash('priorities')).toBe('#priorites');
    expect(viewToHash('results')).toBe('#resultats');
    expect(viewToHash('methodology')).toBe('#methodologie');
  });

  it('parses known French and English hashes and falls back safely to home', () => {
    expect(parseViewFromHash('', false)).toBe('home');
    expect(parseViewFromHash('#questionnaire', false)).toBe('quiz');
    expect(parseViewFromHash('#priorites', false)).toBe('priorities');
    expect(parseViewFromHash('#methodologie', false)).toBe('methodology');
    expect(parseViewFromHash('#inconnu', true)).toBe('home');
  });

  it('blocks direct navigation to #resultats when no answers exist', () => {
    expect(parseViewFromHash('#resultats', false)).toBe('home');
    expect(parseViewFromHash('#resultats', true)).toBe('results');
  });
});

describe('Network constraint detection', () => {
  it('handles absent Network Information API gracefully', () => {
    expect(isConstrainedConnection(null)).toEqual({ isSlow: false, saveData: false });
  });

  it('detects 2G, slow-2G, high RTT, low downlink, and Save-Data', () => {
    expect(isConstrainedConnection({ effectiveType: '2g' } as never)).toEqual({
      isSlow: true,
      saveData: false,
    });
    expect(isConstrainedConnection({ effectiveType: '4g', rtt: 1000 } as never)).toEqual({
      isSlow: true,
      saveData: false,
    });
    expect(isConstrainedConnection({ effectiveType: '4g', downlink: 0.3 } as never)).toEqual({
      isSlow: true,
      saveData: false,
    });
    expect(isConstrainedConnection({ effectiveType: '4g', saveData: true } as never)).toEqual({
      isSlow: false,
      saveData: true,
    });
    expect(
      isConstrainedConnection({ effectiveType: '4g', rtt: 50, downlink: 10, saveData: false } as never),
    ).toEqual({
      isSlow: false,
      saveData: false,
    });
  });
});

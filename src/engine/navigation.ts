import type { AppView } from '../components/Header';

const VIEW_TO_HASH: Record<AppView, string> = {
  home: '#accueil',
  quiz: '#questionnaire',
  priorities: '#priorites',
  results: '#resultats',
  methodology: '#methodologie',
};

const HASH_TO_VIEW: Record<string, AppView> = {
  '': 'home',
  '#': 'home',
  '#accueil': 'home',
  '#home': 'home',
  '#questionnaire': 'quiz',
  '#quiz': 'quiz',
  '#priorites': 'priorities',
  '#priorities': 'priorities',
  '#resultats': 'results',
  '#results': 'results',
  '#methodologie': 'methodology',
  '#methodology': 'methodology',
};

export function viewToHash(view: AppView): string {
  return VIEW_TO_HASH[view];
}

export function parseViewFromHash(hash: string, canViewResults: boolean): AppView {
  const normalized = hash.trim().toLowerCase();
  const parsed = HASH_TO_VIEW[normalized] ?? 'home';
  if (parsed === 'results' && !canViewResults) {
    return 'home';
  }
  return parsed;
}

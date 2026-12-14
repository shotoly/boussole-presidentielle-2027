export type AppView = 'home' | 'quiz' | 'priorities' | 'results' | 'methodology';

interface HeaderProps {
  currentView: AppView;
  answeredCount: number;
  totalQuestions: number;
  onNavigate: (view: AppView) => void;
}

export function Header({
  currentView,
  answeredCount,
  totalQuestions,
  onNavigate,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Aller au contenu principal
      </a>
      <div className="container site-header__top">
        <button
          type="button"
          className="brand-button"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="24" stroke="#000091" strokeWidth="3.5" />
              <polygon points="32,10 39,32 32,28 25,32" fill="#E1000F" />
              <polygon points="32,54 25,32 32,36 39,32" fill="#000091" />
              <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" stroke="#000091" strokeWidth="2" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">Boussole 2027</span>
            <span className="brand-subtitle">
              Comparateur citoyen des programmes — Présidentielle 2027
            </span>
          </span>
        </button>

        <div className="header-meta">
          <span className="header-meta__pill">Données au 13 décembre 2026</span>
        </div>
      </div>

      <nav className="site-nav" aria-label="Navigation principale">
        <div className="container">
          <ul className="site-nav__list">
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'home' ? 'page' : undefined}
                onClick={() => onNavigate('home')}
              >
                Accueil
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={
                  currentView === 'quiz' || currentView === 'priorities' ? 'page' : undefined
                }
                onClick={() => onNavigate('quiz')}
              >
                Questionnaire ({answeredCount}/{totalQuestions})
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'results' ? 'page' : undefined}
                onClick={() => onNavigate('results')}
                disabled={answeredCount === 0}
              >
                Résultats
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'methodology' ? 'page' : undefined}
                onClick={() => onNavigate('methodology')}
              >
                Méthodologie &amp; Sources
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

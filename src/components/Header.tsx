import { useEffect, useState } from 'react';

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (view: AppView) => {
    setMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Aller au contenu principal
      </a>
      <div className="container site-header__top">
        <button
          type="button"
          className="brand-button"
          onClick={() => handleNavClick('home')}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="24" stroke="#000091" strokeWidth="3.5" />
              <polygon points="32,10 39,32 32,28 25,32" fill="#E1000F" />
              <polygon points="32,54 25,32 32,36 39,32" fill="#000091" />
              <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" stroke="#000091" strokeWidth="2" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">Boussole 2027</span>
            <span className="brand-subtitle">
              Comparateur citoyen — Présidentielle 2027
            </span>
          </span>
        </button>

        <div className="header-meta">
          <span className="header-meta__pill">Données au 13 déc. 2026</span>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
          <span>{menuOpen ? 'Fermer' : 'Menu'}</span>
        </button>
      </div>

      <nav
        id="site-nav-panel"
        className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
        aria-label="Navigation principale"
      >
        <div className="container">
          <ul className="site-nav__list">
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'home' ? 'page' : undefined}
                onClick={() => handleNavClick('home')}
              >
                <span>Accueil</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={
                  currentView === 'quiz' || currentView === 'priorities' ? 'page' : undefined
                }
                onClick={() => handleNavClick('quiz')}
              >
                <span>Questionnaire</span>
                <span className="site-nav__count">
                  {answeredCount}/{totalQuestions}
                </span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'results' ? 'page' : undefined}
                onClick={() => handleNavClick('results')}
                disabled={answeredCount === 0}
              >
                <span>Résultats</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="site-nav__btn"
                aria-current={currentView === 'methodology' ? 'page' : undefined}
                onClick={() => handleNavClick('methodology')}
              >
                <span>Méthodologie &amp; Sources</span>
              </button>
            </li>
          </ul>
          <div className="site-nav__mobile-meta">
            <span>État des programmes au 13 décembre 2026</span>
          </div>
        </div>
      </nav>
    </header>
  );
}

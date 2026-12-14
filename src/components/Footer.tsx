interface FooterProps {
  onOpenMethodology: () => void;
}

export function Footer({ onOpenMethodology }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3>Boussole 2027</h3>
            <p>
              <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
              Gouvernement français ni au Ministère de l&apos;Intérieur. Calcul 100 % local, aucune
              donnée collectée.
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Calendrier &amp; données</h3>
            <p>
              Programmes arrêtés au <strong>13 décembre 2026</strong>. Liste officielle arrêtée par
              le Conseil constitutionnel en <strong>mars 2027</strong>.
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Sources &amp; code ouvert</h3>
            <p>
              Positions issues de sources primaires uniquement. Positions manquantes exclues (
              <code>null</code>).
            </p>
            <div className="site-footer__actions">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={onOpenMethodology}
              >
                Méthodologie
              </button>
              <a
                href="https://github.com/shotoly/boussole-presidentielle-2027/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                Signaler une erreur
              </a>
              <a
                href="https://github.com/shotoly/boussole-presidentielle-2027"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>Boussole 2027 · Données au 13/12/2026</span>
          <span>1er tour : 18 avril 2027 · 2nd tour : 2 mai 2027</span>
        </div>
      </div>
    </footer>
  );
}

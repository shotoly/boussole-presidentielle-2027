interface FooterProps {
  onOpenMethodology: () => void;
}

export function Footer({ onOpenMethodology }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3>Boussole 2027 — Initiative citoyenne indépendante</h3>
            <p>
              <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
              Gouvernement français ni au Ministère de l&apos;Intérieur. Il ne collecte aucune donnée
              personnelle : vos réponses restent uniquement dans votre navigateur.
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Cadre électoral et date des données</h3>
            <p>
              État des programmes arrêtés au <strong>13 décembre 2026</strong>. La liste officielle
              des candidats à l&apos;élection présidentielle ne sera arrêtée par le Conseil
              constitutionnel qu&apos;en <strong>mars 2027</strong> (au plus tard le 26 mars 2027,
              après clôture du recueil des 500 parrainages le 12 mars 2027).
            </p>
          </div>
          <div className="site-footer__col">
            <h3>Transparence et code source ouvert</h3>
            <p>
              Chaque position chiffrée s&apos;appuie exclusivement sur des sources primaires au 13
              décembre 2026. Les positions absentes sont exclues (<code>null</code>) avec affichage
              du taux de couverture.
            </p>
            <p className="site-footer__actions">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={onOpenMethodology}
              >
                Consulter la méthodologie
              </button>{' '}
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
                Dépôt GitHub public
              </a>
            </p>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>Boussole 2027 — Code &amp; données publics (état au 13/12/2026)</span>
          <span>Scrutin présidentiel : 1er tour le 18 avril 2027 · 2nd tour le 2 mai 2027</span>
        </div>
      </div>
    </footer>
  );
}

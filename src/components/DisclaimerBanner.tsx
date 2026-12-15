export function DisclaimerBanner() {
  return (
    <div className="disclaimer-banner" role="note" aria-label="Avertissement d'indépendance">
      <div className="container disclaimer-banner__inner">
        <span className="disclaimer-banner__badge">Non officiel</span>
        <p className="disclaimer-banner__text">
          <strong>Initiative citoyenne indépendante</strong>
          <span className="disclaimer-banner__detail">
            {' '}
            — Site non affilié au Gouvernement français, au Ministère de l&apos;Intérieur ni au
            Conseil constitutionnel.
          </span>
        </p>
      </div>
    </div>
  );
}

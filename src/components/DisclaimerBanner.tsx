export function DisclaimerBanner() {
  return (
    <div className="disclaimer-banner" role="note" aria-label="Avertissement d'indépendance">
      <div className="container disclaimer-banner__inner">
        <span className="disclaimer-banner__badge">Non officiel</span>
        <p className="disclaimer-banner__text">
          <strong>Initiative citoyenne indépendante</strong> — Ce site n&apos;est pas affilié au
          Gouvernement français ni au Ministère de l&apos;Intérieur.
        </p>
      </div>
    </div>
  );
}

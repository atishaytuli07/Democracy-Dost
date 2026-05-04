function FooterChakra() {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      className="site-footer__chakra"
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle r="92" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle r="14" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none">
        {spokes.map((deg) => (
          <line key={deg} y1="-18" y2="-90" transform={`rotate(${deg})`} />
        ))}
      </g>
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__stripe site-footer__stripe--saffron" aria-hidden="true" />
          <span className="site-footer__stripe site-footer__stripe--white" aria-hidden="true" />
          <span className="site-footer__stripe site-footer__stripe--green" aria-hidden="true" />
          <FooterChakra />
        </div>
        <p className="site-footer__text">
          Built for the youth of India · Data verified from the Election Commission of India ·{' '}
          <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer">eci.gov.in</a>
        </p>
      </div>
    </footer>
  );
}

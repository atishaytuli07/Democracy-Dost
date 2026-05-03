export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__stripe site-footer__stripe--saffron" aria-hidden="true" />
          <span className="site-footer__stripe site-footer__stripe--white" aria-hidden="true" />
          <span className="site-footer__stripe site-footer__stripe--green" aria-hidden="true" />
        </div>
        <p className="site-footer__text">
          Built for the youth of India · Data verified from the Election Commission of India ·{' '}
          <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer">eci.gov.in</a>
        </p>
      </div>
    </footer>
  );
}

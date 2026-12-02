import { SITE } from '../config/site';

// Branding only. No navigation links and no forms, by design.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__logos">
          <div className="footer__logo"><img src={SITE.logos.sahayak} alt="Sahayak" /></div>
          <div className="footer__logo"><img src={SITE.logos.acubex} alt="ACubeX" /></div>
        </div>
        <p className="footer__copy">{SITE.copyright}</p>
      </div>
    </footer>
  );
}

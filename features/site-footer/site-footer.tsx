import { LogoMark } from '@/components/ui/logo-mark';
import { SITE } from '@/lib/site';
import './site-footer.css';

export function SiteFooter() {
  return (
    <footer>
      <div className="fl">
        <LogoMark />
        <p>
          Studio Master by Motive9
          <br />
          Karnataka, India. Serving Bengaluru and overseas.
        </p>
      </div>
      <nav aria-label="Footer">
        <a href="#work">Work</a>
        <a href="#styles">Divisions</a>
        <a href="#workflows">Skill packs</a>
        <a href="#how">How it works</a>
        <a href="#faq">FAQ</a>
        <a href={`mailto:${SITE.email}`}>Email</a>
        <a href={SITE.instagram}>Instagram</a>
        <a href={SITE.motive9}>Motive9</a>
      </nav>
      <div className="line" />
      <p className="copy">© 2026 Motive9. All rights reserved.</p>
    </footer>
  );
}

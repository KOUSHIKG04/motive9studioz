import { LeanCharacter } from '@/components/motion/lean-character';
import { TrackedLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { SITE } from '@/lib/site';
import { BriefForm } from './brief-form';
import { BriefReady } from './brief-ready';
import './contact.css';

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="panel form">
        <div className="pitch">
          <LeanCharacter className="big" job="direction" />
          <SectionHeading lead="Send one clip." rest="See what six jobs do to it." />
          <p>
            Fill in what you know. It opens in WhatsApp as a ready-written message, and you press
            send.
          </p>
          <p className="links">
            <TrackedLink
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener"
              trackAs="whatsapp"
            >
              WhatsApp {SITE.whatsappLabel}
            </TrackedLink>
            <TrackedLink href={`mailto:${SITE.email}`} trackAs="email">
              {SITE.email}
            </TrackedLink>
            <TrackedLink href={SITE.instagram} trackAs="instagram">
              Message on Instagram
            </TrackedLink>
            <TrackedLink href={SITE.motive9} trackAs="site">
              Visit the Motive9 site
            </TrackedLink>
          </p>
        </div>
        <BriefForm />
        <BriefReady />
      </div>
    </section>
  );
}

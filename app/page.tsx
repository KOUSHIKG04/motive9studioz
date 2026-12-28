import { EnquiryProvider } from '@/components/enquiry/enquiry-provider';
import { FilmPlayerProvider } from '@/components/film-player/film-player';
import { About } from '@/features/about/about';
import { Contact } from '@/features/contact/contact';
import { Desk } from '@/features/desk/desk';
import { Faq } from '@/features/faq/faq';
import { Films } from '@/features/films/films';
import { Hero } from '@/features/hero/hero';
import { Process } from '@/features/process/process';
import { Rules } from '@/features/rules/rules';
import { SiteFooter } from '@/features/site-footer/site-footer';
import { SiteHeader } from '@/features/site-header/site-header';
import { SkillPack } from '@/features/skill-pack/skill-pack';
import { StyleTicker } from '@/features/style-ticker/style-ticker';
import { GoalPicker } from '@/features/styles/goal-picker';
import { Styles } from '@/features/styles/styles';
import { Team } from '@/features/team/team';
import { TeamStory } from '@/features/team-story/team-story';
import { UseCases } from '@/features/use-cases/use-cases';
import { Workflows } from '@/features/workflows/workflows';
import { SITE } from '@/lib/site';
// Keep this last: it adjusts the sections above and relies on coming after their styles.
import './page-wide.css';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': '#motive9',
      name: 'Motive9',
      url: SITE.motive9,
      email: SITE.email,
      telephone: `+${SITE.whatsapp}`,
      address: { '@type': 'PostalAddress', addressRegion: 'Karnataka', addressCountry: 'IN' },
      sameAs: [SITE.instagram],
    },
    {
      '@type': 'Service',
      name: 'Studio Master video editing',
      serviceType: 'Short-form video editing',
      url: SITE.url,
      provider: { '@id': '#motive9' },
      areaServed: ['Bengaluru', 'Karnataka', 'Worldwide'],
      availableLanguage: ['English', 'Kannada'],
    },
  ],
};

export default function HomePage() {
  return (
    <FilmPlayerProvider>
      <EnquiryProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <a className="skip" href="#what">
          Skip to content
        </a>
        <SiteHeader />
        <main>
          <Hero />
          <TeamStory />
          <Films />
          <About />
          <Team />
          <Desk />
          <StyleTicker />
          <Styles />
          <GoalPicker />
          <Process />
          <Rules />
          <Workflows />
          <UseCases />
          <Faq />
          <SkillPack />
          <Contact />
        </main>
        <SiteFooter />
      </EnquiryProvider>
    </FilmPlayerProvider>
  );
}

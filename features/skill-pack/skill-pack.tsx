import Image from 'next/image';
import { ChooseButton } from '@/components/enquiry/choose-button';
import { WANTS_PACK } from '@/components/enquiry/enquiry-provider';
import { TiltCard } from '@/components/motion/tilt-card';
import { SectionHeading } from '@/components/ui/section-heading';
import './skill-pack.css';

export function SkillPack() {
  return (
    <section className="panelwrap soon">
      <TiltCard degrees={9} id="pack" className="pack">
        <Image
          src="/assets/pack/pack-1.webp"
          alt="Studio Master skill pack, a yellow quilted case with the M9 logo"
          width={1024}
          height={1024}
        />
        <div>
          <SectionHeading lead="Nine divisions." rest="Nine skill packs." />
          <p>
            The packs are not on sale yet. Tell us which kind of video you make and which pack you
            want.
          </p>
          <ChooseButton look="yellow" choice={{ want: WANTS_PACK }}>
            Ask about a pack
          </ChooseButton>
        </div>
      </TiltCard>
    </section>
  );
}

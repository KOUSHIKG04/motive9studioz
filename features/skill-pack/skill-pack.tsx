import Image from 'next/image';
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
          <SectionHeading lead="Studio Master" rest="skill pack." />
          <p>A version for Claude and AI creators may come later. It is not on sale yet.</p>
        </div>
      </TiltCard>
    </section>
  );
}

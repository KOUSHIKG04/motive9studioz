import Image from 'next/image';
import { ChooseButton } from '@/components/enquiry/choose-button';
import { WANTS_EDITING } from '@/components/enquiry/enquiry-provider';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { ToolTabs } from './tool-tabs';
import './about.css';

export function About() {
  return (
    <section id="what" className="wrap">
      <div className="head left">
        <Host job="direction">Two ways to work with us</Host>
        <SectionHeading
          lead="We edit your videos."
          rest="Or we sell you the skills we edit with."
        />
      </div>
      <div className="versus">
        <Reveal as="div" className="new" index={0}>
          <h3>Want it done for you?</h3>
          <p>
            Send footage or a product link. We reply with the style we’d use and what we need from
            you.
          </p>
          <ChooseButton look="yellow" choice={{ want: WANTS_EDITING }}>
            Start a video
          </ChooseButton>
          <Image
            className="lineup"
            src="/assets/team/six.webp"
            alt="The six Studio Master characters standing in one row"
            width={1900}
            height={712}
          />
        </Reveal>
        <Reveal as="div" className="old" index={1}>
          <h3>Edit in Claude?</h3>
          <p>
            Install a division pack, give Claude your clip and a style name, and approve the plan
            before it renders.
          </p>
          <ButtonLink look="dark" href="#workflows" trackAs="path_creator">
            See the packs
          </ButtonLink>
          <div className="pouch">
            <Image
              src="/assets/pack/pouch.webp"
              alt="Studio Master skill pack, a yellow quilted case with the M9 logo"
              width={480}
              height={618}
            />
          </div>
        </Reveal>
      </div>
      <ToolTabs />
    </section>
  );
}

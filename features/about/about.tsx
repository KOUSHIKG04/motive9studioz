import Image from 'next/image';
import { Reveal } from '@/components/motion/reveal';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { ToolTabs } from './tool-tabs';
import './about.css';

export function About() {
  return (
    <section id="what" className="wrap">
      <div className="head left">
        <Host agent="analyser">What it is</Host>
        <SectionHeading lead="Good video needs a full team." rest="Most brands can’t hire one." />
      </div>
      <div className="versus">
        <Reveal as="div" className="old" index={0}>
          <h3>The usual way</h3>
          <ul>
            <li>
              Writer, editor, motion, sound, colour and QC cost more than a small brand can carry.
            </li>
            <li>
              One-prompt AI tools give flat, templated video with wrong logos and bad captions.
            </li>
            <li>Freelance edits look different every time, and revisions eat the week.</li>
          </ul>
        </Reveal>
        <Reveal as="div" className="new" index={1}>
          <h3>Studio Master</h3>
          <p>
            Motive9’s in-house production system. Eleven specialist agents, each with one job and
            strict rules, make your video from brief to delivery. Nothing ships below 92/100.
          </p>
          <Image
            className="lineup"
            src="/assets/team/lineup-all.webp"
            alt="All eleven studio characters standing in one row"
            width={2400}
            height={640}
          />
        </Reveal>
      </div>
      <ToolTabs />
    </section>
  );
}

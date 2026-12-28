import Image from 'next/image';
import type { ReactNode } from 'react';
import { LoopClip } from '@/components/loop-clip';
import { EXAMPLE_SKILL } from './packs';

/** The bag as a file icon. */
const Bag = () => (
  <Image className="bag" src="/assets/pack/pack-2.webp" alt="" width={1024} height={1024} />
);

const ClaudeMark = () => (
  <Image className="mark" src="/assets/tools/claude.svg" alt="" width={96} height={96} />
);

const ZIP_CONTENTS = ['Skill for Claude', 'Styles and templates', 'Six job guides', 'User guide'];
const ADDED_SKILLS = [EXAMPLE_SKILL, 'studio-master-ugc', 'studio-master-talking-head'];

/** One screen per entry of PACK_STEPS, under its name. */
const SCREENS: Record<string, ReactNode> = {
  'Open the ZIP': (
    <>
      <p className="bar">Downloads</p>
      <div className="file">
        <Bag />
        <span>
          <b>{EXAMPLE_SKILL}.zip</b>
          Skill pack
        </span>
      </div>
      <p className="label">Inside</p>
      <ul className="rows">
        {ZIP_CONTENTS.map((item) => (
          <li key={item}>
            <i className="doc" />
            {item}
          </li>
        ))}
      </ul>
    </>
  ),
  'Add it to Claude once': (
    <>
      <p className="bar">
        <ClaudeMark />
        Skills
      </p>
      <div className="file added">
        <Bag />
        <span>
          <b>{EXAMPLE_SKILL}.zip</b>
          Skill added
        </span>
      </div>
      <p className="label">Your skills</p>
      <ul className="rows">
        {ADDED_SKILLS.map((skill) => (
          <li key={skill}>
            {skill}
            <i className="switch" />
          </li>
        ))}
      </ul>
    </>
  ),
  'Call the skill and send your script': (
    <>
      <p className="ask">
        use <em>/{EXAMPLE_SKILL}</em> and create a 25 second video for the script below
      </p>
      <p className="reply">
        <ClaudeMark />
        Plan approved. Here is your video.
      </p>
      <div className="result">
        <LoopClip clip="kebabz" />
      </div>
      <p className="composer">
        How can I help you today?
        <i />
      </p>
    </>
  ),
};

/** Phone that shows one step of using a skill pack. The text beside it says the same. */
export function PackScreen({ step }: { step: string }) {
  return (
    <div className="mock" aria-hidden="true">
      <div>{SCREENS[step]}</div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Character } from '@/components/character';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { track } from '@/lib/analytics';
import { AGENTS, type Agent, type AgentId } from '@/lib/content/agents';

/** Cards for the whole team. One at a time can be open to show what goes in and comes out. */
export function Crew() {
  const [openId, setOpenId] = useState<AgentId | null>(null);

  function toggle(agent: Agent) {
    setOpenId(agent.id === openId ? null : agent.id);
    track('agent_click', agent.name);
  }

  return (
    <div className="crew">
      {AGENTS.map((agent, i) => (
        <Reveal
          as="button"
          key={agent.id}
          className={agent.id === openId ? 'ag on' : 'ag'}
          index={i}
          tilt={12}
          style={{ '--c': agent.colour }}
          aria-pressed={agent.id === openId}
          onClick={() => toggle(agent)}
        >
          <Character id={agent.id} />
          <span className="nm">
            <b>{agent.name}</b>
            <span>{agent.role}</span>
          </span>
          <span className="io">
            <em>Takes in</em>
            {agent.takesIn}
            <em>Hands over</em>
            {agent.handsOver}
          </span>
        </Reveal>
      ))}
      <Reveal as="div" className="ag you" index={AGENTS.length} tilt={12}>
        <b>And you.</b>
        <p>You approve the result before anything is posted.</p>
        <ButtonLink look="dark" href="#contact">
          Start a video
        </ButtonLink>
      </Reveal>
    </div>
  );
}

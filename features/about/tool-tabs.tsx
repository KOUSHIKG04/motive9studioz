'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Character } from '@/components/character';
import { track } from '@/lib/analytics';
import { TOOL_TABS } from './tools';

export function ToolTabs() {
  const [selected, setSelected] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);

  function select(index: number) {
    setSelected(index);
    track('tool_tab', TOOL_TABS[index].name);
  }

  function selectByKey(event: KeyboardEvent) {
    const last = TOOL_TABS.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    (tabListRef.current!.children[next] as HTMLElement).focus();
  }

  return (
    <div className="kit">
      <h3>The tools we use</h3>
      <div
        ref={tabListRef}
        className="chips"
        id="kit"
        role="tablist"
        aria-label="Tools we use"
        onKeyDown={selectByKey}
      >
        {TOOL_TABS.map((tab, i) => (
          <button
            key={tab.name}
            role="tab"
            id={`kt${i}`}
            aria-controls={`kp${i}`}
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => select(i)}
          >
            {tab.name}
          </button>
        ))}
      </div>
      <div className="kits">
        {TOOL_TABS.map((tab, i) => (
          <div
            key={tab.name}
            className="kitp"
            role="tabpanel"
            id={`kp${i}`}
            aria-labelledby={`kt${i}`}
            hidden={i !== selected}
          >
            <Character id={tab.host} />
            <ul>
              {tab.tools.map(({ name, does, icon }, j) => (
                <li key={name} style={{ '--i': j }}>
                  {icon ? (
                    <Image
                      src={`/assets/tools/${icon}.svg`}
                      alt=""
                      width={96}
                      height={96}
                      loading="eager"
                    />
                  ) : (
                    <b className="word" aria-hidden="true">
                      {name}
                    </b>
                  )}
                  <h4>{name}</h4>
                  <p>{does}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

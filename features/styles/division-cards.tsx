import { ChooseButton } from '@/components/enquiry/choose-button';
import { WANTS_EDITING, WANTS_PACK } from '@/components/enquiry/enquiry-provider';
import { StyleArt } from '@/components/style-art/style-art';
import type { Division } from '@/lib/content/styles';

/** One of the nine, in short. */
export function DivisionCard({ division }: { division: Division }) {
  const { id, name, line, give } = division;
  return (
    <article className="hs">
      <StyleArt preview={division} />
      <div>
        <h3>{name}</h3>
        <p>{line}</p>
        <p className="best">You give: {give[0].toLowerCase() + give.slice(1)}</p>
        <a className="mk see" href={`#${id}`}>
          See styles
        </a>
        <span className="duo">
          <ChooseButton choice={{ division: name, want: WANTS_EDITING }}>Hire us</ChooseButton>
          <ChooseButton choice={{ division: name, want: WANTS_PACK }}>
            Ask about the pack
          </ChooseButton>
        </span>
      </div>
    </article>
  );
}

/** The chosen division, with everything a client or creator needs to know. */
export function DivisionDetail({ division }: { division: Division }) {
  const { name, line, who, give, get, note } = division;
  const facts = [
    { label: 'Who it’s for', value: who },
    { label: 'You give', value: give },
    { label: 'You get', value: get },
    { label: 'Good to know', value: note },
  ];
  return (
    <article className="hs one">
      <StyleArt preview={division} />
      <div>
        <h3>{name}</h3>
        <p>{line}</p>
        <dl>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <span className="duo">
          <ChooseButton look="yellow" choice={{ division: name, want: WANTS_EDITING }}>
            Hire us for this
          </ChooseButton>
          <ChooseButton look="line" choice={{ division: name, want: WANTS_PACK }}>
            Ask about the pack
          </ChooseButton>
        </span>
      </div>
    </article>
  );
}

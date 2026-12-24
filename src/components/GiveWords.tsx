import SupportPanel from "@/components/SupportPanel";
import { supportShown } from "@/components/sections/Support";
import { give } from "@/data/give";
import { site } from "@/data/site";

/**
 * What the give page and the window in the foot both show, from src/data/give.ts. One component draws it for
 * both, so they cannot differ. `within` is the level of the heading above it: 1 on the page, 2 in the window.
 */
export default function GiveWords({ within }: { within: 1 | 2 }) {
  const Heading = within === 1 ? "h2" : "h3";
  const { ownAddress, network, copyAddress, addressCopied, supportHow } = site.ui;

  return (
    <div className="give-words">
      <p className="give-lead">{give.lead}</p>
      <ul>
        {give.ways.map((way) => (
          <li key={way.name} className="give-way">
            <Heading className="give-name">{way.name}</Heading>
            <p>{way.text}</p>
            {way.quote ? (
              <blockquote className="font-display text-xl italic leading-snug">“{way.quote}”</blockquote>
            ) : null}
            <p>
              <a href={way.link.href} rel="noopener noreferrer" className="text-link give-go">
                {way.link.label}
              </a>
            </p>
            <p className="give-read">
              {give.readOn}{" "}
              <a href={way.read.href} rel="noopener noreferrer" className="text-link">
                {way.read.label}
              </a>
              , {way.read.day}.
            </p>
          </li>
        ))}
        <li className="give-way">
          <Heading className="give-name">{give.simply.name}</Heading>
          {supportShown ? (
            <SupportPanel
              address={site.supportAddress.trim()}
              network={site.supportNetwork.trim()}
              note={site.supportNote.trim()}
              words={{ ownAddress, network, copyAddress, addressCopied, supportHow }}
            />
          ) : (
            <p className="give-kept">
              <strong>{give.simply.keptWord}</strong> {give.simply.kept}
            </p>
          )}
        </li>
      </ul>
      <p className="give-foot">{give.foot}</p>
    </div>
  );
}

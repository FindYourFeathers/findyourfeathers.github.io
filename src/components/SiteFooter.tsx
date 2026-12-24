import GiveWindow from "@/components/GiveWindow";
import GiveWords from "@/components/GiveWords";
import { give } from "@/data/give";
import { site } from "@/data/site";

/**
 * The foot of every page: the door to booking and giving (a window; without JavaScript, a page), and, once the
 * site is ready, one line about the gift. While it is not ready, the holding page says who set the place up in
 * its own words, so that line waits.
 */
export default function SiteFooter() {
  return (
    <footer className="frame">
      <div className="site-foot border-t border-rule py-6 text-sm text-ink-soft">
        {site.ready ? <p>{site.footer}</p> : null}
        {/* Not a paragraph: the window is drawn beside its link, and a paragraph cannot hold one. */}
        <div>
          <GiveWindow door={give.door} title={give.title} close={give.close}>
            <GiveWords within={2} />
          </GiveWindow>
        </div>
      </div>
    </footer>
  );
}

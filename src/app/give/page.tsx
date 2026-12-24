import type { Metadata } from "next";
import GiveWords from "@/components/GiveWords";
import PageTitle from "@/components/PageTitle";
import { give } from "@/data/give";

export const metadata: Metadata = { title: { absolute: `${give.title} | Find Your Feathers` }, description: give.lead };

/* Booking and giving, as a page. The window in the foot of every page shows the same words from src/data/give.ts.
   It is here while the site still shows its holding page too: it says nothing in Heather's name, and leads only to
   pages Heather publishes. */
export default function GivePage() {
  return (
    <>
      <PageTitle title={give.title} />
      <div className="frame pb-20">
        <GiveWords within={1} />
      </div>
    </>
  );
}

"use client";

import { useRef } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { usePathname } from "next/navigation";

interface GiveWindowProps {
  /** The link's words in the foot, the window's title, and its close button. */
  door: string;
  title: string;
  close: string;
  /** What the window holds (GiveWords), drawn when the site is built. */
  children: ReactNode;
}

/**
 * The link in the foot of every page, and the window it opens. It is a real link to /give/, so without
 * JavaScript (or with a new-tab press) it simply opens the page; and on that page it stays a link. The window is
 * the browser's own modal dialog: Escape closes it, the page behind cannot be reached, Tab goes round inside,
 * and on closing the keyboard is back on the link. It keeps nothing and asks for nothing.
 */
export default function GiveWindow({ door, title, close, children }: GiveWindowProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const here = usePathname().replace(/\/+$/, "") === "/give";

  const open = (event: MouseEvent) => {
    if (here || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const all = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
    if (!all?.length) return;
    const [first, last] = [all[0], all[all.length - 1]];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      {/* A plain link on purpose: it has to work before, and without, the site's own script. */}
      <a ref={link} href="/give/" onClick={open} aria-haspopup={here ? undefined : "dialog"} aria-current={here ? "page" : undefined} className="text-link give-door">
        {door}
      </a>
      {here ? null : (
        <dialog
          ref={dialog}
          className="give-window"
          aria-labelledby="give-window-title"
          onKeyDown={onKeyDown}
          onClose={() => link.current?.focus()}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
        >
          <div className="give-window-inner">
            <div className="give-window-head">
              <h2 id="give-window-title" className="text-[1.75rem] leading-tight">
                {title}
              </h2>
              <button type="button" onClick={() => dialog.current?.close()} className="give-close">
                {close}
              </button>
            </div>
            {children}
          </div>
        </dialog>
      )}
    </>
  );
}

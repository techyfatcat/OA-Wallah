"use client";

import { useEffect, useState } from "react";
import { PRICE_LABEL } from "@/lib/data";
import { onReady, scrollToHash } from "@/lib/hooks";

const links = [
  ["Companies", "#companies"],
  ["What’s inside", "#inside"],
  ["How it works", "#how"],
  ["Pricing", "#pricing"],
  ["Questions", "#faq"],
];

export default function Dock() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => onReady(() => setTimeout(() => setReady(true), 600)), []);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <div className={ready ? "dock-wrap show" : "dock-wrap"}>
      <nav className={open ? "menu open" : "menu"} aria-label="Sections" aria-hidden={!open}>
        {links.map(([label, href]) => (
          <a key={href} href={href} tabIndex={open ? 0 : -1} onClick={(e) => go(e, href)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="dock">
        <a className="dock-main" href="#pricing" onClick={(e) => go(e, "#pricing")}>
          <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
            <path d="M1 1l7 4-7 4z" fill="currentColor" />
          </svg>
          Get access · {PRICE_LABEL}
        </a>
        <button className="dock-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 4.5h10M2 9.5h10" />
          </svg>
        </button>
        <a className="dock-btn" href="#faq" aria-label="Questions" onClick={(e) => go(e, "#faq")}>
          ?
        </a>
      </div>
    </div>
  );
}

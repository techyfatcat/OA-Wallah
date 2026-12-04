"use client";

import { useEffect, useRef, useState } from "react";
import Words from "./Words";
import { useInView, usePointerVars } from "@/lib/hooks";

const included = [
  "Employability test question bank and mocks",
  "Company-wise OA questions",
  "Interview questions and prep tips",
  "JDs and company calendar for batch ’27",
  "Important topics for every company",
];
const floaters = [
  { t: "OA", s: "Company-wise", x: -8, y: 6, d: 26, r: -9 },
  { t: "JD", s: "Batch ’27", x: 88, y: 12, d: 38, r: 8 },
  { t: "Mock", s: "Timed tests", x: -4, y: 74, d: 32, r: 7 },
  { t: "Tips", s: "Every round", x: 92, y: 80, d: 22, r: -6 },
];

export default function Pricing() {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);
  const seen = useInView(sec, { threshold: 0.35 });
  const [n, setN] = useState(0);
  usePointerVars(stage);

  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setN(Math.round((1 - Math.pow(1 - k, 4)) * 500));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]);

  const magnet = (e: React.PointerEvent) => {
    const el = btn.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const unmagnet = () => {
    if (btn.current) btn.current.style.transform = "";
  };

  return (
    <section ref={sec} className={seen ? "light pricing go" : "light pricing"} id="pricing">
      <h2 className="hero-title small">
        <Words text="Built to get you *placed*." />
      </h2>
      <p className="price-line">One payment. Everything on this page.</p>

      <div ref={stage} className="ticket-stage">
        {floaters.map((f) => (
          <div
            key={f.t}
            className="floater"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              ["--d" as string]: f.d,
              ["--r" as string]: `${f.r}deg`,
            }}
            aria-hidden="true"
          >
            <b>{f.t}</b>
            <small>{f.s}</small>
          </div>
        ))}

        <div className="ticket">
          <div className="ticket-top">
            <div>
              <small>OA Wallah</small>
              <strong>Full access</strong>
            </div>
            <span className="price">
              <i>₹</i>
              {n}
            </span>
          </div>
          <div className="perf" aria-hidden="true" />
          <ul className="included">
            {included.map((t, i) => (
              <li key={t} style={{ ["--i" as string]: i }}>
                <span>
                  <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 7.4l2.4 2.4 4.6-5" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        
          <p className="fine">One-time payment. Made for Chitkara University students.</p>
        </div>
      </div>
    </section>
  );
}

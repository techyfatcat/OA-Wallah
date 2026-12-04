"use client";

import { useEffect, useRef, useState } from "react";
import Words from "./Words";
import { useInView, usePointerVars } from "@/lib/hooks";

const TABS = ["OA", "Interviews", "JD", "Calendar"] as const;

// chips: label, tab index, side, y-centre (stage units, stage is 1000 x 580)
const CHIPS: { label: string; tab: number; side: "l" | "r"; y: number; ty: number }[] = [
  { label: "OA questions", tab: 0, side: "l", y: 105, ty: 165 },
  { label: "Interview rounds", tab: 1, side: "l", y: 290, ty: 290 },
  { label: "Prep tips", tab: 1, side: "l", y: 475, ty: 415 },
  { label: "Key topics", tab: 0, side: "r", y: 105, ty: 165 },
  { label: "Job description", tab: 2, side: "r", y: 290, ty: 290 },
  { label: "Drive date", tab: 3, side: "r", y: 475, ty: 415 },
];

function wire(c: (typeof CHIPS)[number]) {
  const x1 = c.side === "l" ? 160 : 840;
  const x2 = c.side === "l" ? 300 : 700;
  const mid = (x1 + x2) / 2;
  return `M${x1} ${c.y} C ${mid} ${c.y}, ${mid} ${c.ty}, ${x2} ${c.ty}`;
}

export default function Dossier() {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [touched, setTouched] = useState(false);
  const seen = useInView(sec, { threshold: 0.3 });
  usePointerVars(stage);

  useEffect(() => {
    if (!seen || touched) return;
    const id = window.setInterval(() => setTab((t) => (t + 1) % TABS.length), 3600);
    return () => window.clearInterval(id);
  }, [seen, touched]);

  const pick = (t: number) => {
    setTouched(true);
    setTab(t);
  };

  return (
    <section ref={sec} className="light dossier" id="company-page">
      <h2 className="section-title dark-text">
        <Words text="One page for every company." />
      </h2>
      <p className="section-sub">Tap a tab or a label to look around. This is a sample page.</p>

      <div ref={stage} className={seen ? "stage go" : "stage"}>
        <svg className="wires" viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true">
          {CHIPS.map((c, i) => {
            const d = wire(c);
            const active = c.tab === tab;
            return (
              <g key={c.label} className={active ? "wire on" : "wire"} style={{ ["--i" as string]: i }}>
                <path d={d} pathLength={1} />
                {active && (
                  <circle r="4.5">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {CHIPS.map((c, i) => (
          <button
            key={c.label}
            className={`chip ${c.side} ${c.tab === tab ? "on" : ""}`}
            style={{ top: `${(c.y / 580) * 100}%`, ["--i" as string]: i }}
            onClick={() => pick(c.tab)}
          >
            {c.label}
          </button>
        ))}

        <div className="company-card">
          <header>
            <span className="co-mark">A</span>
            <div>
              <strong>Acme Technologies</strong>
              <small>Software Engineer · On-campus drive</small>
            </div>
            <span className="live">
              <i /> Sample
            </span>
          </header>
          <nav role="tablist">
            {TABS.map((t, i) => (
              <button key={t} role="tab" aria-selected={i === tab} className={i === tab ? "on" : ""} onClick={() => pick(i)}>
                {t}
              </button>
            ))}
          </nav>

          <div className="panes">
            <div className={tab === 0 ? "pane on" : "pane"}>
              {[
                ["Arrays and strings", 90, "Most rounds"],
                ["SQL joins", 54, "About half"],
                ["Time and work", 38, "Aptitude section"],
                ["Graphs", 22, "Occasionally"],
              ].map(([n, p, s]) => (
                <div className="row" key={n as string}>
                  <div>
                    <b>{n}</b>
                    <small>{s}</small>
                  </div>
                  <div className="meter"><i style={{ ["--w" as string]: `${p}%` }} /></div>
                </div>
              ))}
            </div>
            <div className={tab === 1 ? "pane on" : "pane"}>
              {[
                ["Technical", "Explain how a hash map handles collisions."],
                ["Technical", "Walk through your approach to the OA coding question."],
                ["HR", "Why do you want to join this company?"],
              ].map(([r, q]) => (
                <div className="row" key={q}>
                  <span className="round">{r}</span>
                  <b>{q}</b>
                </div>
              ))}
            </div>
            <div className={tab === 2 ? "pane on" : "pane"}>
              <div className="row col">
                <small>Skills asked</small>
                <div className="tags">
                  {["Java", "DSA", "SQL", "OOP", "Problem solving"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="row col">
                <small>Eligibility</small>
                <div className="skel"><i style={{ width: "90%" }} /><i style={{ width: "64%" }} /></div>
              </div>
            </div>
            <div className={tab === 3 ? "pane on" : "pane"}>
              <div className="stages">
                {["Registration", "Online assessment", "Technical interview", "HR interview"].map((s, i) => (
                  <div key={s} className={i < 2 ? "stg done" : "stg"}>
                    <span />
                    <b>{s}</b>
                    <small>{i < 2 ? "Date from calendar" : "Announced after OA"}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

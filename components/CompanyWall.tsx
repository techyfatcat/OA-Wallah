"use client";

import { useRef } from "react";
import { companies } from "@/lib/data";
import { usePointerVars, useScrollProgress } from "@/lib/hooks";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const hue = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

function Row({ items, speed, reverse }: { items: string[]; speed: number; reverse?: boolean }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="wall-row">
      <div
        className="wall-track"
        style={{ ["--speed" as string]: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {loop.map((c, i) => (
          <span key={`${c}-${i}`} className="logo-pill">
            <i style={{ background: `hsl(${hue(c)} 62% 58%)` }}>{c[0]}</i>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

const LABEL = "companies visited campus for batch ’27, with their JDs and drive dates.".split(" ");

export default function CompanyWall() {
  const sec = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  usePointerVars(sticky);

  useScrollProgress(sec, "pin", (p) => {
    const el = sec.current;
    if (!el) return;
    const k = clamp(p / 0.26);
    if (num.current) num.current.textContent = String(Math.round((1 - Math.pow(1 - k, 3)) * companies.length));
    const lit = clamp((p - 0.1) / 0.32) * LABEL.length;
    label.current?.querySelectorAll<HTMLElement>("span").forEach((w, i) => {
      w.style.opacity = String(0.22 + 0.78 * clamp(lit - i));
    });
    el.style.setProperty("--q", clamp((p - 0.12) / 0.5).toFixed(4));
  });

  const a = companies.filter((_, i) => i % 3 === 0);
  const b = companies.filter((_, i) => i % 3 === 1);
  const c = companies.filter((_, i) => i % 3 === 2);

  return (
    <section ref={sec} className="dark wall" id="companies">
      <div ref={sticky} className="wall-sticky">
        <div className="spot" />
        <div className="wall-copy">
          <p className="big-stat">
            <span ref={num}>0</span>
            <i>+</i>
          </p>
          <p className="big-label" ref={label}>
            {LABEL.map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
        </div>
        <div className="wall-stage" aria-hidden="true">
          <Row items={a} speed={50} />
          <Row items={b} speed={62} reverse />
          <Row items={c} speed={56} />
        </div>
      </div>
    </section>
  );
}

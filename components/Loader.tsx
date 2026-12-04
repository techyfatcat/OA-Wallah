"use client";

import { useEffect, useState } from "react";

const lines = ["Company OAs", "Interview questions", "Mock tests", "Job descriptions", "Drive calendar"];

export default function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("is-loading");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 500 : 2300;
    let raf = 0;
    let t0 = 0;
    const finish = () => {
      setDone(true);
      html.classList.remove("is-loading");
      html.dataset.ready = "1";
      window.dispatchEvent(new Event("oa:ready"));
      window.setTimeout(() => setGone(true), 1400);
    };
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      setN(Math.round(e * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
      else window.setTimeout(finish, 250);
    };
    const start = () => {
      raf = requestAnimationFrame(tick);
    };
    (document.fonts?.ready ?? Promise.resolve()).then(start);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  const line = lines[Math.min(lines.length - 1, Math.floor((n / 100) * lines.length))];

  return (
    <div className={done ? "loader out" : "loader"} aria-hidden={done} role="status" aria-label="Loading">
      <div className="loader-grid" />
      <div className="loader-mark">
        <div className="iso" aria-hidden="true">
          <i style={{ ["--d" as string]: "0s" }} />
          <i style={{ ["--d" as string]: ".15s" }} />
          <i style={{ ["--d" as string]: ".3s" }} />
          <i style={{ ["--d" as string]: ".45s" }} />
        </div>
        <p className="loader-name">
          {"OA Wallah".split("").map((ch, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </p>
      </div>
      <div className="loader-foot">
        <p className="loader-count">
          {String(n).padStart(3, "0")}
          <small>%</small>
        </p>
        <p className="loader-line" key={line}>
          {line}
        </p>
      </div>
      <div className="loader-bar">
        <i style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </div>
  );
}

"use client";

import { useMemo, useRef, useState } from "react";
import { features, featureGroups, type Feature } from "@/lib/data";
import { ARTS } from "./arts";
import Words from "./Words";
import { useInView, usePointerVars } from "@/lib/hooks";

type Group = (typeof featureGroups)[number];

function Card({ f, i }: { f: Feature; i: number }) {
  const Art = ARTS[f.id];
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
    el.style.setProperty("--cx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--cy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };
  return (
    <div className="card-wrap" style={{ ["--i" as string]: i }}>
      <article
        ref={ref}
        className="card"
        style={{ ["--h" as string]: (i * 53 + 150) % 360 }}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <span className="card-glare" />
        <div className="card-art">{Art && <Art />}</div>
        <div className="card-text">
          <div className="card-top">
            <span className="card-group">{f.group}</span>
            {f.tag && <span className="card-tag">{f.tag}</span>}
          </div>
          <h3>{f.title}</h3>
          <p>{f.blurb}</p>
        </div>
      </article>
    </div>
  );
}

export default function Features() {
  const sec = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [group, setGroup] = useState<Group>("All");
  const go = useInView(sec, { threshold: 0.12 });
  usePointerVars(sec);

  const list = useMemo(
    () => (group === "All" ? features : features.filter((f) => f.group === group)),
    [group]
  );

  const drag = useRef({ down: false, x: 0, left: 0 });
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !row.current) return;
    drag.current = { down: true, x: e.clientX, left: row.current.scrollLeft };
    row.current.classList.add("drag");
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current.down || !row.current) return;
    row.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onUp = () => {
    drag.current.down = false;
    row.current?.classList.remove("drag");
  };
  const nudge = (dir: number) => row.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section ref={sec} className="dark features" id="inside">
      <div className="spot" />
      <h2 className="section-title">
        <Words text="Everything for placement season." />
      </h2>
      <div className="tabs-bar">
        <div className="tabs" role="tablist" aria-label="Filter by category">
          {featureGroups.map((g) => (
            <button
              key={g}
              role="tab"
              aria-selected={g === group}
              className={g === group ? "tab on" : "tab"}
              onClick={() => {
                setGroup(g);
                row.current?.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="Previous" onClick={() => nudge(-1)}>
            <svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" /></svg>
          </button>
          <button aria-label="Next" onClick={() => nudge(1)}>
            <svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </div>
      </div>
      <div
        ref={row}
        className={go ? "cards go" : "cards"}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        {list.map((f, i) => (
          <Card key={`${group}-${f.id}`} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { steps } from "@/lib/data";
import { ARTS } from "./arts";
import Words from "./Words";
import { useScrollProgress } from "@/lib/hooks";

export default function Steps() {
  const sec = useRef<HTMLElement>(null);
  const line = useRef<HTMLOListElement>(null);

  useScrollProgress(line, "center", () => {
    const vh = window.innerHeight;
    line.current?.querySelectorAll<HTMLElement>(".t-item").forEach((it) => {
      it.classList.toggle("on", it.getBoundingClientRect().top < vh * 0.68);
    });
  });

  return (
    <section ref={sec} className="light steps" id="how">
      <h2 className="section-title dark-text">
        <Words text="Prepare the way drives actually go." />
      </h2>
      <ol ref={line} className="timeline">
        <span className="t-rail" aria-hidden="true">
          <i />
        </span>
        {steps.map((s, i) => {
          const Art = ARTS[s.art];
          return (
            <li key={s.title} className={i % 2 ? "t-item flip" : "t-item"}>
              <span className="t-dot" />
              <div className="t-text">
                <small className="t-num">Step {i + 1}</small>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
              <div className="t-vis">
                <div className="vis">{Art && <Art />}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

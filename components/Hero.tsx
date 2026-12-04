"use client";

import { useEffect, useRef, useState } from "react";
import CityCanvas from "./CityCanvas";
import Words from "./Words";
import { onReady, usePointerVars, useScrollProgress } from "@/lib/hooks";
import { PRICE_LABEL } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => onReady(() => setReady(true)), []);
  usePointerVars(ref);
  useScrollProgress(ref, "exit");

  return (
    <section ref={ref} className={ready ? "hero is-ready" : "hero"} id="top">
      <div className="hero-map">
        <CityCanvas />
      </div>
      <div className="hero-glow" />
      <div className="hero-fade" />
      <div className="hero-copy">
        <h1 className="hero-title">
          <Words text="Get placed with *zero* guesswork." mode="ready" delay={2} />
         
        </h1>
        <p className="hero-sub">
          Company-wise OA questions, interview prep and the batch ’27 drive calendar, built for Chitkara students.
        </p>
      </div>
      
      <div className="scroll-hint" aria-hidden="true">
        <span className="mouse" />
        Scroll down
      </div>
    </section>
  );
}

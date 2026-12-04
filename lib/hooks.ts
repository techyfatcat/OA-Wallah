"use client";

import { RefObject, useEffect, useRef, useState } from "react";

/** True once (or while, with once:false) the element is in view. */
export function useInView<T extends Element>(
  ref: RefObject<T>,
  opts: { threshold?: number; once?: boolean; margin?: string } = {}
) {
  const { threshold = 0.25, once = true, margin = "0px" } = opts;
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once, margin]);
  return inView;
}

/**
 * Writes scroll progress (0..1) to the element as --p and calls cb every frame.
 *  pass:   0 when the element enters the viewport, 1 when it leaves
 *  pin:    0 → 1 across the travel of a sticky/pinned section
 *  exit:    0 at the top of the page → 1 once the element has fully scrolled away
 *  center: 0 → 1 as the 60% viewport line moves from the top to the bottom of the element
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T>,
  mode: "pass" | "pin" | "center" | "exit",
  cb?: (p: number) => void
) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p = 0;
      if (mode === "pass") p = (vh - r.top) / (vh + r.height);
      else if (mode === "exit") p = -r.top / Math.max(1, r.height);
      else if (mode === "pin") p = -r.top / Math.max(1, r.height - vh);
      else p = (vh * 0.6 - r.top) / r.height;
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", p.toFixed(4));
      cbRef.current?.(p);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, mode]);
}

/** Writes pointer position to the element as --mx/--my (px) and --px/--py (-0.5..0.5). */
export function usePointerVars<T extends HTMLElement>(ref: RefObject<T>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--px", (x / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", (y / r.height - 0.5).toFixed(3));
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [ref]);
}

/** Resolves when the loader has finished (or immediately if it already has). */
export function onReady(fn: () => void) {
  if (document.documentElement.dataset.ready) {
    fn();
    return () => {};
  }
  window.addEventListener("oa:ready", fn, { once: true });
  return () => window.removeEventListener("oa:ready", fn);
}

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

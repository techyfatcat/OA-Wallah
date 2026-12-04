"use client";

import { useEffect, useRef } from "react";
import { onReady } from "@/lib/hooks";

type Tile = {
  sx: number;
  sy: number;
  road: boolean;
  base: number;
  cur: number;
  accent: number; // -1 none, else palette index
  delay: number;
  ph: number;
};

const TW = 56;
const TH = 31;
const MINT: [number, number, number] = [74, 222, 154];
const ACCENTS: [number, number, number][] = [
  [236, 170, 170],
  [166, 190, 232],
  [170, 226, 196],
  [238, 208, 150],
];

function hash(a: number, b: number) {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
}
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export default function CityCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let tiles: Tile[] = [];
    let raf = 0;
    let visible = true;
    let startAt = 0; // when the intro starts (ms), 0 = not yet
    const pointer = { x: 0, y: 0, last: -1e9 };
    const ripples: { x: number; y: number; t: number }[] = [];

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = host.clientWidth;
      H = host.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tiles = [];
      const oy = -TH * 3;
      const smax = Math.ceil((H - oy) / (TH / 2)) + 4;
      const dmax = Math.ceil(W / TW) + 3;
      for (let s = 0; s <= smax; s++) {
        for (let d = -dmax; d <= dmax; d++) {
          if (((d % 2) + 2) % 2 !== s % 2) continue;
          const c = (s + d) / 2;
          const r = (s - d) / 2;
          const road = ((c % 7) + 7) % 7 === 0 || ((r % 7) + 7) % 7 === 0;
          const district = 0.5 + 0.5 * Math.sin(c * 0.23 + 1.3) * Math.cos(r * 0.19 + 0.4);
          const rnd = hash(c, r);
          let base = road ? 0 : 7 + district * 30 + rnd * 12;
          let accent = -1;
          if (!road && hash(c + 9, r - 4) < 0.045) {
            base += 26 + rnd * 18;
            accent = Math.floor(hash(r, c) * ACCENTS.length);
          }
          const sx = W / 2 + d * (TW / 2);
          const sy = oy + s * (TH / 2);
          const dist = Math.hypot(sx - W / 2, (sy - H) * 1.6);
          tiles.push({ sx, sy, road, base, cur: 0, accent, delay: dist * 0.55 + rnd * 180, ph: rnd * 6.28 });
        }
      }
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      const idle = now - pointer.last > 2800;
      let px = pointer.x;
      let py = pointer.y;
      if (idle) {
        px = W * (0.5 + 0.34 * Math.sin(now * 0.00041));
        py = H * (0.58 + 0.22 * Math.sin(now * 0.00067 + 1.2));
      }
      const R = 190;
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > 1800) ripples.splice(i, 1);

      for (const t of tiles) {
        // intro: buildings rise outward from the bottom centre
        const introK = startAt ? Math.min(1, Math.max(0, (now - startAt - t.delay) / 900)) : 0;
        const intro = 1 - Math.pow(1 - introK, 3);

        if (!t.road) {
          const wave = Math.sin(now * 0.0011 - (t.sx * 0.006 + t.sy * 0.011) + t.ph * 0.15);
          let target = t.base + (wave * 0.5 + 0.5) * 5;
          const dx = px - t.sx;
          const dy = py - (t.sy - t.cur / 2);
          const k0 = Math.max(0, 1 - Math.hypot(dx, dy * 1.7) / R);
          const k = k0 * k0 * (3 - 2 * k0);
          target += k * 46;
          for (const rp of ripples) {
            const age = (now - rp.t) / 1000;
            const dd = Math.hypot(rp.x - t.sx, (rp.y - t.sy) * 1.7);
            const front = age * 620;
            const w = Math.max(0, 1 - Math.abs(dd - front) / 70);
            target += w * w * 30 * (1 - age / 1.8);
          }
          t.cur += (target * intro - t.cur) * 0.16;
          drawBlock(t, k);
        } else if (intro > 0.02) {
          drawRoad(t, intro);
        }
      }
    };

    const drawRoad = (t: Tile, a: number) => {
      const hw = TW / 2 - 1;
      const hh = TH / 2 - 0.5;
      ctx.fillStyle = `rgba(222,222,228,${a})`;
      ctx.beginPath();
      ctx.moveTo(t.sx - hw, t.sy);
      ctx.lineTo(t.sx, t.sy - hh);
      ctx.lineTo(t.sx + hw, t.sy);
      ctx.lineTo(t.sx, t.sy + hh);
      ctx.closePath();
      ctx.fill();
    };

    const drawBlock = (t: Tile, k: number) => {
      const h = t.cur;
      if (h < 0.4) return;
      const hw = TW / 2 - 2.5;
      const hh = TH / 2 - 1.4;
      const lift = Math.min(1, h / 70);
      let r = 232 + lift * 18;
      let g = r;
      let b = r + 2;
      if (t.accent >= 0) {
        const [ar, ag, ab] = ACCENTS[t.accent];
        r = mix(r, ar, 0.6);
        g = mix(g, ag, 0.6);
        b = mix(b, ab, 0.6);
      }
      if (k > 0.01) {
        r = mix(r, MINT[0] + 70, k * 0.9);
        g = mix(g, MINT[1] + 20, k * 0.9);
        b = mix(b, MINT[2] + 55, k * 0.9);
      }
      const y = t.sy - h;
      // left face
      ctx.fillStyle = `rgb(${(r - 24) | 0},${(g - 24) | 0},${(b - 22) | 0})`;
      ctx.beginPath();
      ctx.moveTo(t.sx - hw, y);
      ctx.lineTo(t.sx, y + hh);
      ctx.lineTo(t.sx, t.sy + hh);
      ctx.lineTo(t.sx - hw, t.sy);
      ctx.closePath();
      ctx.fill();
      // right face
      ctx.fillStyle = `rgb(${(r - 42) | 0},${(g - 42) | 0},${(b - 40) | 0})`;
      ctx.beginPath();
      ctx.moveTo(t.sx + hw, y);
      ctx.lineTo(t.sx, y + hh);
      ctx.lineTo(t.sx, t.sy + hh);
      ctx.lineTo(t.sx + hw, t.sy);
      ctx.closePath();
      ctx.fill();
      // top face
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.beginPath();
      ctx.moveTo(t.sx - hw, y);
      ctx.lineTo(t.sx, y - hh);
      ctx.lineTo(t.sx + hw, y);
      ctx.lineTo(t.sx, y + hh);
      ctx.closePath();
      ctx.fill();
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (visible) draw(now);
    };

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(performance.now() + 5000);
    });
    ro.observe(host);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    const rel = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const move = (e: PointerEvent) => {
      const p = rel(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.last = performance.now();
    };
    const down = (e: PointerEvent) => {
      const p = rel(e);
      ripples.push({ x: p.x, y: p.y, t: performance.now() });
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", down);

    const off = onReady(() => {
      startAt = performance.now();
    });

    if (reduce) {
      startAt = performance.now() - 5000;
      draw(performance.now());
    } else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      off();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", down);
    };
  }, []);

  return <canvas ref={ref} className="city" aria-hidden="true" />;
}

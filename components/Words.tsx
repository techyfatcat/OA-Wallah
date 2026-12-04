"use client";

import { useEffect, useRef, useState } from "react";
import { onReady, useInView } from "@/lib/hooks";

/** Masked word-by-word reveal. Wrap a word in *asterisks* to make it bold.
 *  mode "ready" waits for the loader; "view" waits for scroll. */
export default function Words({
  text,
  mode = "view",
  delay = 0,
  className = "",
}: {
  text: string;
  mode?: "view" | "ready";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { threshold: 0.4 });
  const [ready, setReady] = useState(false);
  useEffect(() => (mode === "ready" ? onReady(() => setReady(true)) : undefined), [mode]);
  const on = mode === "ready" ? ready : seen;

  return (
    <span ref={ref} className={`words ${on ? "in" : ""} ${className}`}>
      {text.split(" ").map((raw, i) => {
        const m = raw.match(/^\*(.+)\*(.*)$/);
        const word = m ? m[1] : raw;
        const tail = m ? m[2] : "";
        return (
          <span key={i}>
            <span className="w">
              <span className="wi" style={{ ["--i" as string]: i + delay }}>
                {m ? <b className="b">{word}</b> : word}
                {tail}
              </span>
            </span>{" "}
          </span>
        );
      })}
    </span>
  );
}

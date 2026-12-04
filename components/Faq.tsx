"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import Words from "./Words";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="light faq" id="faq">
      <h2 className="section-title dark-text">
        <Words text="Questions" />
      </h2>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <div key={f.q} className={open === i ? "qa open" : "qa"}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {f.q}
              <span aria-hidden="true" />
            </button>
            <div className="ans">
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import type { ReactElement } from "react";

/* Small product-UI illustrations. Pure markup + CSS animation, no state. */

export function ArtBank() {
  const opts = ["20 km/h", "72 km/h", "60 km/h", "90 km/h"];
  return (
    <div className="art art-bank">
      <div className="art-meta">
        <span>Quantitative</span>
        <span>Question 12 of 30</span>
      </div>
      <p className="q-text">A train 120 m long passes a pole in 6 seconds. What is its speed?</p>
      {opts.map((o, i) => (
        <div key={o} className={i === 1 ? "opt pick" : "opt"}>
          <b>{"ABCD"[i]}</b>
          {o}
          {i === 1 && (
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3.5 7.4l2.4 2.4 4.6-5" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export function ArtMock() {
  return (
    <div className="art art-mock">
      <div className="ring">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" className="ring-bg" />
          <circle cx="40" cy="40" r="34" className="ring-fg" />
        </svg>
        <div>
          <strong>42:18</strong>
          <small>left</small>
        </div>
      </div>
      <ul className="sections">
        {[
          ["Aptitude", 100],
          ["Reasoning", 64],
          ["Verbal", 12],
        ].map(([n, p]) => (
          <li key={n}>
            <span>{n}</span>
            <i style={{ ["--w" as string]: `${p}%` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ArtOA() {
  return (
    <div className="art art-oa">
      <div className="win-bar">
        <i />
        <i />
        <i />
        <span className="chip-co">Asked at Acme Technologies</span>
      </div>
      <pre className="code" aria-hidden="true">
        <span className="ln"><b className="k">def</b> <b className="f">two_sum</b>(nums, target):</span>
        <span className="ln">  seen = {"{}"}</span>
        <span className="ln">  <b className="k">for</b> i, n <b className="k">in</b> <b className="f">enumerate</b>(nums):</span>
        <span className="ln">    <b className="k">if</b> target - n <b className="k">in</b> seen:</span>
        <span className="ln">      <b className="k">return</b> [seen[target - n], i]</span>
        <span className="ln">    seen[n] = i</span>
      </pre>
      <div className="run">
        <span className="dots">
          <i /><i /><i /><i /><i className="off" />
        </span>
        4 of 5 test cases passed
      </div>
    </div>
  );
}

export function ArtTopics() {
  const rows: [string, number][] = [
    ["Arrays", 92],
    ["Strings", 74],
    ["Dynamic programming", 58],
    ["SQL", 44],
    ["Graphs", 27],
  ];
  return (
    <div className="art art-topics">
      <div className="art-meta">
        <span>Topic frequency</span>
        <span>Online assessment</span>
      </div>
      {rows.map(([n, p]) => (
        <div className="bar" key={n}>
          <span>{n}</span>
          <div>
            <i style={{ ["--w" as string]: `${p}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ArtChat() {
  return (
    <div className="art art-chat">
      <div className="msg q">
        <small>Technical round</small>
        What is the difference between a process and a thread?
      </div>
      <div className="msg a">
        <small>Tip</small>
        Start with memory: threads share it, processes do not.
      </div>
      <div className="msg q two">
        <small>HR round</small>
        Tell me about a project you are proud of.
      </div>
      <div className="typing" aria-hidden="true">
        <i /><i /><i />
      </div>
    </div>
  );
}

export function ArtTips() {
  const items = [
    "Revise OS and DBMS basics",
    "Solve two company OAs a day",
    "Say your approach out loud",
    "Prepare a two-minute intro",
  ];
  return (
    <div className="art art-tips">
      {items.map((t, i) => (
        <div key={t} className="tip" style={{ ["--i" as string]: i }}>
          <span className="box">
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3.5 7.4l2.4 2.4 4.6-5" />
            </svg>
          </span>
          {t}
        </div>
      ))}
    </div>
  );
}

export function ArtJD() {
  return (
    <div className="art art-jd">
      <div className="jd-head">
        <span className="co-mark">A</span>
        <div>
          <strong>Software Engineer</strong>
          <small>Acme Technologies · On campus</small>
        </div>
      </div>
      <p className="jd-label">Skills asked</p>
      <div className="tags">
        {["Java", "DSA", "SQL", "OOP", "Problem solving"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <p className="jd-label">Eligibility</p>
      <div className="skel">
        <i style={{ width: "92%" }} />
        <i style={{ width: "68%" }} />
        <i style={{ width: "80%" }} />
      </div>
    </div>
  );
}

export function ArtCal() {
  const drives = new Set([8, 15, 17, 22]);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="art art-cal">
      <div className="art-meta">
        <span>Drive calendar</span>
        <span>This month</span>
      </div>
      <div className="grid-cal">
        {"MTWTFSS".split("").map((d, i) => (
          <b key={i}>{d}</b>
        ))}
        <span />
        {days.map((d) => (
          <span key={d} className={drives.has(d) ? "day drive" : "day"}>
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}

export const ARTS: Record<string, () => ReactElement> = {
  "emp-bank": ArtBank,
  mocks: ArtMock,
  oa: ArtOA,
  topics: ArtTopics,
  iv: ArtChat,
  tips: ArtTips,
  jd: ArtJD,
  cal: ArtCal,
};

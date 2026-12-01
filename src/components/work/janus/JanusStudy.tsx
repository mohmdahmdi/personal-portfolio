"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const files = ["objects", "index", "HEAD", "logs"] as const;

const beats = [
  {
    cmd: "janus init",
    note: "Opens an empty .janus directory.",
    lights: ["objects", "index", "HEAD", "logs"] as string[],
    left: ["(empty history)"],
    right: ["working tree"],
  },
  {
    cmd: "janus add main.c",
    note: "The index remembers one staged file.",
    lights: ["index"],
    left: ["(empty history)"],
    right: ["main.c  staged"],
  },
  {
    cmd: 'janus commit "two faces"',
    note: "The commit is named with the time it was made.",
    lights: ["objects", "HEAD", "logs"],
    left: ["1730000000  two faces"],
    right: ["main.c  clean"],
  },
  {
    cmd: "janus status",
    note: "Status splits staged, modified, and untracked.",
    lights: ["index", "HEAD"],
    left: ["HEAD → 1730000000"],
    right: ["notes.md  untracked", "main.c  modified"],
  },
  {
    cmd: "janus log",
    note: "The log is what the left face can still see.",
    lights: ["logs"],
    left: ["1730000000  two faces"],
    right: ["notes.md  untracked"],
  },
];

const JanusStudy = () => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? beats.length - 1 : 0);

  useEffect(() => {
    if (reduce) {
      setStep(beats.length - 1);
      return;
    }
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % beats.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const beat = beats[step];

  return (
    <div>
      <div className="grid overflow-hidden border border-white/10 md:grid-cols-2">
        <Face title="HEAD" dim lines={beat.left} />
        <Face title="Working tree" lines={beat.right} />
      </div>
      <div className="mt-4 border border-white/10 bg-black/40 p-4">
        <p className="font-mono text-sm text-copper">$ {beat.cmd}</p>
        <p className="mt-2 text-sm text-mist">{beat.note}</p>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {files.map((file) => {
          const on = beat.lights.includes(file);
          return (
            <li
              key={file}
              className={`border px-3 py-3 font-mono text-xs ${
                on ? "border-copper bg-copper/15 text-paper" : "border-white/10 text-mist"
              }`}
            >
              .janus/{file}
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {beats.map((item, index) => (
          <button
            key={item.cmd}
            type="button"
            onClick={() => setStep(index)}
            className={`min-h-11 px-3 font-mono text-[11px] ${
              step === index ? "bg-paper text-ink" : "border border-white/15 text-mist"
            }`}
          >
            {item.cmd.split(" ")[1]}
          </button>
        ))}
      </div>
    </div>
  );
};

const Face = ({
  title,
  lines,
  dim = false,
}: {
  title: string;
  lines: string[];
  dim?: boolean;
}) => (
  <div className={`min-h-52 p-6 ${dim ? "bg-white/[0.03] text-mist" : "bg-copper/10"}`}>
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">{title}</p>
    <ul className="mt-6 space-y-2 font-mono text-sm">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  </div>
);

export default JanusStudy;

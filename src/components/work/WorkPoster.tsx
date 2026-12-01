"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SelectedWork } from "@/content/selected";
import Motif from "./Motif";

const WorkPoster = ({ work, index }: { work: SelectedWork; index: number }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
    <Link
      href={`/projects/${work.slug}`}
      className="group flex flex-col overflow-hidden border border-white/10 bg-ink transition-colors duration-300 hover:border-copper/60"
    >
      <div className="h-36 border-b border-white/10 bg-ink transition-transform duration-500 group-hover:scale-[1.01]">
        <Motif name={work.motif} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
          <span>0{index + 1}</span>
          <span>{work.kicker}</span>
        </div>
        <h3 className="mt-4 font-serif text-4xl leading-none">{work.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{work.line}</p>
        <span className="mt-6 font-mono text-[11px] tracking-wide text-paper/80">
          {work.year}
        </span>
      </div>
    </Link>
    </motion.div>
  );
};

export default WorkPoster;

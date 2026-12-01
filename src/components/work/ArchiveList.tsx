"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArchiveRepo } from "@/lib/github";

const ease = [0.22, 1, 0.36, 1] as const;

const formatPushed = (iso: string) => {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

const GithubCards = ({ repos }: { repos: ArchiveRepo[] }) => {
  const reduce = useReducedMotion();
  if (repos.length === 0) return null;
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo, index) => (
        <li key={repo.name}>
          <motion.a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col border border-white/10 bg-white/[0.025] p-5 hover:border-copper/70 hover:bg-copper/[0.06]"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease }}
          >
            <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="text-copper">{repo.language || "Code"}</span>
              <span className="text-mist">{formatPushed(repo.pushed_at)}</span>
            </div>
            <h3 className="mt-5 text-2xl leading-tight group-hover:text-copper">{repo.name}</h3>
            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-mist">{repo.description}</p>
            <span className="mt-6 text-[11px] uppercase tracking-[0.16em] text-paper/75">Open repository</span>
          </motion.a>
        </li>
      ))}
    </ul>
  );
};

const CourseworkSheet = ({ repos }: { repos: ArchiveRepo[] }) => {
  const reduce = useReducedMotion();
  return (
    <ol className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
      {repos.map((repo, index) => (
        <li key={repo.name} className="bg-ink">
          <motion.a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex h-full gap-4 px-5 py-5 hover:bg-copper/[0.07]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -30px 0px" }}
            whileHover={reduce ? undefined : { x: 6 }}
            transition={{ duration: 0.45, delay: (index % 2) * 0.05, ease }}
          >
            <span className="pt-1 text-sm text-copper">{String(index + 1).padStart(2, "0")}</span>
            <span className="min-w-0">
              <span className="block text-lg leading-snug">{repo.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-mist">{repo.description}</span>
              <span className="mt-3 block text-[11px] uppercase tracking-[0.16em] text-copper/80">
                {repo.language || "Code"}
              </span>
            </span>
          </motion.a>
        </li>
      ))}
    </ol>
  );
};

const ArchiveList = ({
  ok,
  repos,
}: {
  ok: boolean;
  repos: ArchiveRepo[];
}) => {
  if (!ok) {
    return (
      <p className="border border-dashed border-white/15 px-4 py-8 text-sm text-mist">
        The public archive could not be loaded. The four studies above are still here.
      </p>
    );
  }

  const studies = repos.filter((repo) => !repo.academic);
  const coursework = repos.filter((repo) => repo.academic);

  return (
    <div className="space-y-20">
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-copper">Archive</p>
            <h2 className="mt-2 text-4xl">Also on GitHub</h2>
          </div>
          <p className="text-sm text-mist">
            {studies.length} {studies.length === 1 ? "repository" : "repositories"}
          </p>
        </div>
        <GithubCards repos={studies} />
      </section>
      {coursework.length > 0 && (
        <section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-copper">University</p>
              <h2 className="mt-2 text-4xl">Coursework</h2>
            </div>
            <p className="max-w-xs text-right text-sm text-mist">Class exercises, kept apart from the product work.</p>
          </div>
          <CourseworkSheet repos={coursework} />
        </section>
      )}
    </div>
  );
};

export default ArchiveList;

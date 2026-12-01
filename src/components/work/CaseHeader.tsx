import Link from "next/link";
import { SelectedWork } from "@/content/selected";
import { Reveal } from "@/components/motion/Motion";

const CaseHeader = ({ work }: { work: SelectedWork }) => {
  return (
    <Reveal>
    <header className="mx-auto max-w-page px-6 pb-10 pt-16">
      <Link
        href="/projects"
        className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist hover:text-paper"
      >
        All work
      </Link>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
          {work.kicker}
        </p>
        <p className="font-mono text-[11px] text-mist">{work.year}</p>
      </div>
      <h1 className="mt-4 max-w-3xl font-serif text-6xl leading-[0.95] sm:text-7xl">
        {work.title}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{work.line}</p>
      <a
        href={work.repo}
        className="mt-6 inline-flex text-sm text-paper underline decoration-copper/70 underline-offset-4 hover:text-copper"
      >
        View the repository
      </a>
    </header>
    </Reveal>
  );
};

export default CaseHeader;

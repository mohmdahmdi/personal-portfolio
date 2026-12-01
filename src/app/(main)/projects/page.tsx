import { selected } from "@/content/selected";
import { getArchive } from "@/lib/github";
import WorkPoster from "@/components/work/WorkPoster";
import ArchiveList from "@/components/work/ArchiveList";
import { Reveal } from "@/components/motion/Motion";

export const metadata = {
  title: "Work",
};

export default async function Projects() {
  const archive = await getArchive();

  return (
    <div className="mx-auto max-w-page px-6 pb-20 pt-16">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
          Four studies
        </p>
        <h1 className="mt-4 max-w-2xl font-serif text-6xl leading-[0.95]">
          Work with a page of its own.
        </h1>
        <p className="mt-5 max-w-xl text-mist">
          Each of these is unfinished in a different way. The page says so, and shows the part that already exists.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {selected.map((work, index) => (
          <WorkPoster key={work.slug} work={work} index={index} />
        ))}
      </div>
      <div className="mt-20">
        <ArchiveList ok={archive.ok} repos={archive.repos} />
      </div>
    </div>
  );
}

import { selected } from "@/content/selected";
import CaseHeader from "@/components/work/CaseHeader";
import StatusLine from "@/components/work/StatusLine";
import JanusStudy from "@/components/work/janus/JanusStudy";

const work = selected.find((item) => item.slug === "janus")!;

export const metadata = { title: "Janus" };

export default function JanusPage() {
  return (
    <article className="pb-20">
      <CaseHeader work={work} />
      <div className="mx-auto max-w-page px-6">
        <p className="mb-8 max-w-2xl text-mist">
          Written in C. The commands are init, add, commit, log, and status. State lives in .janus as objects, index, HEAD, and logs. This replay is a picture of that source. It is not a program you can run from the page.
        </p>
        <JanusStudy />
        <StatusLine>{work.status}</StatusLine>
      </div>
    </article>
  );
}

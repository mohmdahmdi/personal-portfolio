import { selected } from "@/content/selected";
import CaseHeader from "@/components/work/CaseHeader";
import StatusLine from "@/components/work/StatusLine";
import NavaStudy from "@/components/work/nava/NavaStudy";

const work = selected.find((item) => item.slug === "nava")!;

export const metadata = { title: "Nava" };

export default function NavaPage() {
  return (
    <article className="pb-20">
      <CaseHeader work={work} />
      <div className="mx-auto max-w-page px-6">
        <p className="mb-8 max-w-2xl text-mist">
          The workspace is named Nava. A domain package computes the journey instead of storing it: demand, direction, casting, selection, production, listening. NestJS and Next.js sit around that, with FFmpeg, MinIO, Zarinpal, and Kavenegar. Roles run from listener to admin. The screens below are studies of the interface.
        </p>
        <NavaStudy />
        <StatusLine>{work.status}</StatusLine>
      </div>
    </article>
  );
}

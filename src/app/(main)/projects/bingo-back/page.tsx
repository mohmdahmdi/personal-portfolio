import { selected } from "@/content/selected";
import CaseHeader from "@/components/work/CaseHeader";
import StatusLine from "@/components/work/StatusLine";
import BingoStudy from "@/components/work/bingo/BingoStudy";

const work = selected.find((item) => item.slug === "bingo-back")!;

export const metadata = { title: "Bingo" };

export default function BingoPage() {
  return (
    <article className="pb-20">
      <CaseHeader work={work} />
      <div className="mx-auto max-w-page px-6">
        <p className="mb-8 max-w-2xl text-mist">
          A Go server on MySQL. Call a square. The center is the process. The front end and the admin panel live in their own repositories.
        </p>
        <BingoStudy />
        <StatusLine>{work.status}</StatusLine>
      </div>
    </article>
  );
}

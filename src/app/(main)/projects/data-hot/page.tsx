import { selected } from "@/content/selected";
import CaseHeader from "@/components/work/CaseHeader";
import StatusLine from "@/components/work/StatusLine";
import DataHotStudy from "@/components/work/datahot/DataHotStudy";

const work = selected.find((item) => item.slug === "data-hot")!;

export const metadata = { title: "DataHot" };

export default function DataHotPage() {
  return (
    <article className="pb-20">
      <CaseHeader work={work} />
      <div className="mx-auto max-w-page px-6">
        <p className="mb-8 max-w-2xl text-mist">
          A NestJS registry with Postgres, DuckDB previews, and files in MinIO. CSV, JSON, and Parquet become versions. Licenses sit on the dataset: CC0, CC-BY, ODbL, CDLA, or proprietary. Lineage graphs are not in the product yet, so they are not on this page.
        </p>
        <DataHotStudy />
        <StatusLine>{work.status}</StatusLine>
      </div>
    </article>
  );
}

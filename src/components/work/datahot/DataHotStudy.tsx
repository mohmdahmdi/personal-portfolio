"use client";

import { useState } from "react";

const screens = [
  { id: "landing", label: "Landing" },
  { id: "dataset", label: "Dataset" },
  { id: "review", label: "Review queue" },
] as const;

type ScreenId = (typeof screens)[number]["id"];
type DatasetTab = "preview" | "changelog" | "quality";

const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" } as const;

const previewRows = [
  ["isfahan-01", "2024", "18.4", "station"],
  ["yazd-02", "2024", "22.1", "station"],
  ["shiraz-03", "2023", "19.0", "station"],
  ["tabriz-04", "2024", "11.6", "station"],
];

const DataHotStudy = () => {
  const [screen, setScreen] = useState<ScreenId>("landing");
  const [tab, setTab] = useState<DatasetTab>("preview");
  const [queue, setQueue] = useState([
    { id: "c1", dataset: "Climate stations", rows: 4, score: 86, status: "PENDING" },
    { id: "c2", dataset: "Mobility survey", rows: 12, score: 71, status: "PENDING" },
    { id: "c3", dataset: "Market prices", rows: 30, score: 64, status: "PENDING" },
  ]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="DataHot pages">
        {screens.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={screen === item.id}
            onClick={() => setScreen(item.id)}
            className={`min-h-11 px-4 text-xs tracking-wide ${
              screen === item.id ? "bg-paper text-ink" : "border border-white/15 text-mist"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-black/10 bg-[#eaeaea] text-[#141414] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-2 border-b border-[#e0e0e0] bg-white px-4 py-2 text-[11px] text-[#585858]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d7d7d7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d7d7d7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d7d7d7]" />
          <span className="ml-2">datahot.app / {screen}</span>
          <span className="ml-auto uppercase tracking-wider">Sample</span>
        </div>
        <div className="max-h-[74vh] overflow-y-auto" style={mono}>
          {screen === "landing" && <Landing />}
          {screen === "dataset" && <Dataset tab={tab} setTab={setTab} />}
          {screen === "review" && (
            <Review
              queue={queue}
              onDecide={(id, status) =>
                setQueue((current) => current.map((row) => (row.id === id ? { ...row, status } : row)))
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

const ProductNav = ({ app = false }: { app?: boolean }) => (
  <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-[#e0e0e0] bg-[#eaeaea]/95 px-4 backdrop-blur">
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rotate-45 bg-[#141414]" />
      <span className="text-sm font-medium tracking-tight">DataHot</span>
    </div>
    <nav className="hidden gap-5 text-[11px] text-[#585858] md:flex">
      {(app ? ["Explorer", "Gateway", "Review", "Journal"] : ["Product", "Features", "How it works", "Journal", "Levels"]).map(
        (item) => (
          <span key={item}>{item}</span>
        ),
      )}
    </nav>
    <div className="flex items-center gap-3 text-[11px]">
      <span className="text-[#585858]">Sign in</span>
      <span className="bg-[#141414] px-3 py-1.5 text-[#eaeaea]">{app ? "Open app" : "Get started"}</span>
    </div>
  </header>
);

const Landing = () => (
  <div>
    <ProductNav />
    <section className="relative border-b border-[#e0e0e0]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#141414 1px, transparent 1px), linear-gradient(90deg, #141414 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative grid gap-10 px-6 py-12 lg:grid-cols-2">
        <div>
          <p className="mb-4 flex items-center gap-2 text-[10px] tracking-widest text-[#585858]">
            <span className="h-1.5 w-1.5 bg-[#141414]" />
            VERSION CONTROL FOR DATA
          </p>
          <h2 className="text-4xl font-light leading-[1.1] tracking-tight">
            Datasets, versioned
            <br />
            like code.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
            Publish a dataset, upload Parquet-backed versions, collect rows through a public form, and review every contribution before it goes live. Built for teams who are done emailing CSVs.
          </p>
          <div className="mt-6 flex max-w-md items-center border border-[#141414] bg-transparent">
            <span className="pl-3 text-xs text-[#585858]">&gt;</span>
            <span className="flex-1 px-3 py-3 text-sm text-[#585858]">search the registry — e.g. mobility, climate, survey</span>
            <span className="bg-[#141414] px-4 py-3 text-xs text-[#eaeaea]">Search</span>
          </div>
          <p className="mt-2 text-[10px] text-[#585858]">or browse the explorer</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm" style={{ fontFamily: "Ubuntu, sans-serif" }}>
            <span className="bg-[#141414] px-4 py-3 text-[#eaeaea]">Create your first dataset</span>
            <span className="border border-[#e0e0e0] bg-white px-4 py-3">Browse registry</span>
          </div>
        </div>
        <div className="hidden min-h-48 items-end gap-2 border border-[#e0e0e0] bg-white p-4 lg:flex">
          {[40, 70, 55, 88, 46, 76, 62].map((height, index) => (
            <span key={index} className="flex-1 bg-[#141414]" style={{ height }} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 border-t border-[#e0e0e0] sm:grid-cols-4">
        {[
          ["Parquet", "BACKED VERSIONS"],
          ["Forms", "FOR COLLECTION"],
          ["Review", "BEFORE PUBLISH"],
          ["Licenses", "ON EVERY DATASET"],
        ].map(([value, label], index) => (
          <div key={value} className={`px-5 py-5 ${index ? "border-l border-[#e0e0e0]" : ""}`}>
            <p className="text-2xl font-light">{value}</p>
            <p className="mt-1 text-[10px] tracking-widest text-[#585858]">{label}</p>
          </div>
        ))}
      </div>
    </section>
    <section className="flex flex-wrap items-center gap-2 border-b border-[#e0e0e0] bg-[#f6f6f6] px-6 py-4">
      <span className="mr-2 text-[10px] tracking-widest text-[#585858]">STACK</span>
      {["CSV", "JSON", "Parquet", "DuckDB preview", "Public forms", "Review queue", "CC0", "CC-BY", "ODbL", "CDLA", "MinIO"].map(
        (item) => (
          <span key={item} className="border border-[#e0e0e0] bg-white px-2 py-1 text-[10px] text-[#585858]">
            {item}
          </span>
        ),
      )}
    </section>
    <section className="px-6 py-12">
      <p className="mb-3 text-[10px] tracking-widest text-[#585858]">IN THE PRODUCT</p>
      <h3 className="max-w-lg text-2xl font-light">A registry, a form, and a review queue.</h3>
      <div className="mt-8 grid border border-[#e0e0e0] bg-[#e0e0e0] md:grid-cols-3">
        {[
          ["Registry", "Dataset explorer", "Browse versioned datasets — schema, preview, and changelog in one place."],
          ["Contribute", "Collection forms", "Build a form on a dataset and take structured rows from the field."],
          ["Quality", "Review gateway", "See pending counts and decide what is allowed to merge."],
        ].map(([meta, title, body]) => (
          <article key={title} className="bg-white p-6">
            <p className="text-[10px] tracking-widest text-[#585858]">{meta.toUpperCase()}</p>
            <h4 className="mt-3 text-sm font-medium" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              {title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              {body}
            </p>
          </article>
        ))}
      </div>
    </section>
    <section className="border-t border-[#e0e0e0] bg-[#f6f6f6] px-6 py-12">
      <p className="mb-3 text-[10px] tracking-widest text-[#585858]">THE WORKFLOW</p>
      <h3 className="mb-8 text-2xl font-light">From create to publish, in four steps.</h3>
      <ol className="grid gap-6 md:grid-cols-4">
        {[
          ["01", "Create", "Name a dataset, pick a license and visibility, and define the columns."],
          ["02", "Version", "Upload CSV, JSON, or Parquet. DataHot converts and stores that version."],
          ["03", "Collect", "Share a form mapped to those columns. Submissions arrive as contributions."],
          ["04", "Review", "Approve or reject records. What you accept becomes the next published version."],
        ].map(([n, title, body]) => (
          <li key={n}>
            <p className="text-xs text-[#585858]">{n}</p>
            <h4 className="mt-2 text-sm font-medium" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              {title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              {body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  </div>
);

const Dataset = ({
  tab,
  setTab,
}: {
  tab: DatasetTab;
  setTab: (tab: DatasetTab) => void;
}) => (
  <div className="bg-[#eaeaea]">
    <ProductNav app />
    <div className="px-5 py-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] text-[#585858]">
            <span className="h-1 w-1 rounded-full bg-[#141414]" />
            <span>CLIMATE</span>
            <span className="border border-[#e0e0e0] bg-white px-1.5 py-0.5">PUBLISHED</span>
            <span className="border border-[#e0e0e0] bg-white px-1.5 py-0.5">v3</span>
            <span>Updated 12 Mar 2026</span>
          </div>
          <h2 className="text-3xl font-light">Climate stations</h2>
        </div>
        <div className="flex gap-2 text-xs" style={{ fontFamily: "Ubuntu, sans-serif" }}>
          <span className="border border-[#e0e0e0] bg-white px-3 py-2">Forms</span>
          <span className="border border-[#e0e0e0] bg-white px-3 py-2">Download</span>
        </div>
      </div>
      <p className="mt-3 max-w-3xl text-sm text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
        Sample dataset. Station readings kept as immutable Parquet versions. This frame is not connected to a live registry.
      </p>
      <div className="mt-3 flex gap-2 text-[10px] text-[#585858]">
        <span className="border border-[#e0e0e0] px-1.5 py-0.5">#climate</span>
        <span className="border border-[#e0e0e0] px-1.5 py-0.5">#sample</span>
      </div>

      <div className="relative mt-6 overflow-hidden bg-[#141414] p-6 text-[#eaeaea]">
        <p className="text-xs tracking-widest text-white/70">UPLOAD A NEW VERSION OF CLIMATE STATIONS</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-white/30 px-4 py-10 text-center text-sm text-white/70">
            Drag & drop CSV or JSON file here
            <span className="mt-2 text-xs">or click to browse · converted to Parquet automatically</span>
            <span className="mt-3 border border-white/30 px-3 py-1.5 text-xs">Browse Files</span>
          </div>
          <div className="flex flex-col justify-between text-sm">
            <p className="text-white/70">Changelog note</p>
            <div className="mt-3 border border-white/20 px-3 py-6 text-xs text-white/50">What changed in this version</div>
            <span className="mt-4 bg-white py-2 text-center text-sm text-[#141414]">Upload Version</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4">
          <div className="border border-[#e0e0e0] bg-white p-4">
            <p className="text-[10px] tracking-widest text-[#585858]">DATASET STATS</p>
            <dl className="mt-3 space-y-2 text-xs">
              {[
                ["Row Count", "4"],
                ["File Size", "18 KB"],
                ["Columns", "4"],
                ["Version", "3"],
                ["Format", "Parquet"],
                ["License", "CC-BY-4.0"],
                ["Last Updated", "12 Mar 2026"],
                ["Downloads", "0"],
              ].map(([key, value]) => (
                <div key={key} className="flex justify-between gap-3">
                  <dt className="text-[#585858]">{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border border-[#e0e0e0] bg-white p-4">
            <p className="text-[10px] tracking-widest text-[#585858]">SCHEMA · 4 FIELDS</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["station", "string"],
                ["year", "int"],
                ["temp_c", "float"],
                ["kind", "string"],
              ].map(([name, type]) => (
                <li key={name} className="flex items-center justify-between">
                  <span>{name}</span>
                  <span className="border border-[#e0e0e0] px-1.5 text-[10px] text-[#585858]">{type}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div>
          <div className="mb-4 flex gap-4 border-b border-[#e0e0e0] text-xs">
            {(
              [
                ["preview", "Data Preview"],
                ["changelog", "Changelog"],
                ["quality", "Quality Report"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`min-h-11 border-b-2 ${tab === id ? "border-[#141414]" : "border-transparent text-[#585858]"}`}
              >
                {label}
              </button>
            ))}
          </div>
          {tab === "preview" && (
            <div className="overflow-x-auto border border-[#e0e0e0] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f6f6f6] text-[#585858]">
                  <tr>
                    {["station", "year", "temp_c", "kind"].map((column) => (
                      <th key={column} className="px-3 py-2 font-medium">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((row) => (
                    <tr key={row[0]} className="border-t border-[#e0e0e0]">
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className="px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === "changelog" && (
            <ol className="space-y-3 border border-[#e0e0e0] bg-white p-4 text-sm" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              <li>v3 — reviewed form rows merged</li>
              <li>v2 — uploaded CSV converted to Parquet</li>
              <li>v1 — schema snapshot, four columns</li>
            </ol>
          )}
          {tab === "quality" && (
            <ul className="space-y-2 border border-[#e0e0e0] bg-white p-4 text-sm text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
              <li>Headers are present.</li>
              <li>Year reads as a number.</li>
              <li>Sample notes only. Not a live quality score.</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  </div>
);

const Review = ({
  queue,
  onDecide,
}: {
  queue: { id: string; dataset: string; rows: number; score: number; status: string }[];
  onDecide: (id: string, status: string) => void;
}) => {
  const pending = queue.filter((row) => row.status === "PENDING").length;
  const approved = queue.filter((row) => row.status === "APPROVED").length;
  const rejected = queue.filter((row) => row.status === "REJECTED").length;

  return (
    <div className="bg-[#eaeaea]">
      <ProductNav app />
      <div className="px-5 py-6">
        <h2 className="text-3xl font-light">Review Queue</h2>
        <p className="mt-1 text-sm text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
          Approve or reject pending contributions · {pending} awaiting review
        </p>
        <div className="mt-5 grid gap-2 sm:grid-cols-4">
          {[
            ["Pending review", String(pending), "awaiting a decision"],
            ["Approved", String(approved), "all-time"],
            ["Rejected", String(rejected), "all-time"],
            ["Avg quality", "74", "pending contributions"],
          ].map(([title, value, subtitle]) => (
            <article key={title} className="border border-[#e0e0e0] bg-white p-3">
              <p className="text-[11px] text-[#585858]" style={{ fontFamily: "Ubuntu, sans-serif" }}>
                {title}
              </p>
              <p className="mt-2 text-2xl font-light">{value}</p>
              <p className="mt-1 text-[10px] text-[#585858]">{subtitle}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border border-[#e0e0e0] bg-white p-3 text-[11px] text-[#585858]">
          <span className="border border-[#e0e0e0] px-2 py-1">Dataset</span>
          <span className="border border-[#e0e0e0] px-2 py-1">Status</span>
          <span className="border border-[#e0e0e0] px-2 py-1">Sort: newest</span>
        </div>
        <div className="mt-3 overflow-x-auto border border-[#e0e0e0] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f6f6f6] text-[#585858]">
              <tr>
                {["Dataset", "Rows", "Quality", "Status", ""].map((head) => (
                  <th key={head} className="px-3 py-2 font-medium">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {queue.map((row) => (
                <tr key={row.id} className="border-t border-[#e0e0e0]">
                  <td className="px-3 py-3">{row.dataset}</td>
                  <td className="px-3 py-3">{row.rows}</td>
                  <td className="px-3 py-3">{row.score}</td>
                  <td className="px-3 py-3">{row.status}</td>
                  <td className="px-3 py-3">
                    <div className="flex gap-2" style={{ fontFamily: "Ubuntu, sans-serif" }}>
                      <button type="button" className="min-h-9 border border-[#141414] px-2" onClick={() => onDecide(row.id, "APPROVED")}>
                        Approve
                      </button>
                      <button type="button" className="min-h-9 px-2 text-[#585858]" onClick={() => onDecide(row.id, "REJECTED")}>
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataHotStudy;

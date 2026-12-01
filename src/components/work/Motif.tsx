import { Motif as MotifName } from "@/content/selected";

const Motif = ({ name }: { name: MotifName }) => {
  if (name === "grid") {
    return (
      <div className="grid h-full grid-cols-4 gap-1.5 p-4" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className={`border border-white/15 ${index === 0 || index === 5 ? "bg-copper/40" : "bg-white/5"}`}
          />
        ))}
      </div>
    );
  }

  if (name === "split") {
    return (
      <div className="grid h-full grid-cols-2" aria-hidden="true">
        <div className="bg-white/5" />
        <div className="border-l border-copper/60 bg-copper/15" />
      </div>
    );
  }

  if (name === "card") {
    return (
      <div className="grid h-full grid-cols-5 gap-1 p-4" aria-hidden="true">
        {Array.from({ length: 25 }).map((_, index) => (
          <span
            key={index}
            className={`border border-white/15 ${
              index === 12 ? "bg-copper text-[10px] text-ink" : "bg-white/5"
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" aria-hidden="true">
      <path
        d="M0 48 C 20 48 20 18 40 18 C 60 18 60 62 80 62 C 100 62 100 28 120 28 C 140 28 140 54 160 54 C 180 54 180 22 200 22 C 220 22 220 46 240 46"
        fill="none"
        stroke="#c9864a"
        strokeWidth="2"
      />
    </svg>
  );
};

export default Motif;

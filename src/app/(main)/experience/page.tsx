import { experiences } from "@/db/experiences";
import { LevelBar, Reveal } from "@/components/motion/Motion";

export const metadata = { title: "Experience" };

const formatMonth = (date: Date) =>
  date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });

const monthsBetween = (from: Date, end: Date) => {
  let months = (end.getFullYear() - from.getFullYear()) * 12 + (end.getMonth() - from.getMonth());
  if (end.getDate() < from.getDate()) months -= 1;
  return Math.max(months, 0);
};

export default function Experience() {
  const now = new Date();

  return (
    <div className="mx-auto max-w-page px-6 pb-24 pt-16">
      <p className="text-[11px] uppercase tracking-[0.22em] text-copper">Experience</p>
      <ol className="mt-8">
        {experiences.map((role, index) => {
          const end = role.to === "present" ? now : role.to;
          const open = role.to === "present";
          const months = monthsBetween(role.from, end);
          const years = Math.floor(months / 12);
          const rest = months % 12;
          const notes = role.challenges.filter((challenge) => challenge.description.trim());
          const span = `${formatMonth(role.from)} — ${open ? "now" : formatMonth(end)}`;

          return (
            <li key={`${role.in}-${role.role}`} className="relative mb-32 border-b-8 border-white/10 pb-32 border-dashed">
              <p
                aria-hidden
                className="pointer-events-none absolute -top-4 right-0 select-none text-[7rem] leading-none text-white/[0.045] sm:text-[10rem]"
              >
                {role.from.getFullYear()}
              </p>

              <Reveal className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
                <div>
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                    <span className={`h-2 w-2 rounded-full ${open ? "bg-copper" : "bg-mist"}`} />
                    <span className="text-copper">{open ? "In progress" : "Closed"}</span>
                    <span className="text-mist">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h1 className="mt-5 max-w-3xl text-6xl leading-[0.9] sm:text-8xl">
                    {role.role.charAt(0).toUpperCase() + role.role.slice(1)}
                  </h1>
                  {role.in && <p className="mt-5 text-3xl capitalize text-paper">{role.in}</p>}
                  {role.description && (
                    <p className="mt-4 max-w-xl text-mist">{role.description}</p>
                  )}
                </div>

                <div className="border border-white/10 bg-ink p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Time on the role</p>
                  <p className="mt-3 text-7xl leading-none text-copper">{months}</p>
                  <p className="mt-2 text-sm text-paper">
                    {years > 0
                      ? `${years} ${years === 1 ? "year" : "years"}, ${rest} ${rest === 1 ? "month" : "months"}`
                      : months === 1
                        ? "month"
                        : "months"}
                  </p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-mist">{span}</p>
                </div>
              </Reveal>

              <div className="relative mt-10">
                <div className="h-px bg-white/15">
                  <div className={`h-px bg-copper ${open ? "w-full" : "w-4/5"}`} />
                </div>
                <div className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.16em] text-mist">
                  <span>{formatMonth(role.from)}</span>
                  <span>{open ? "now" : formatMonth(end)}</span>
                </div>
              </div>

              <div className="mt-8 md:mt-14">
                <div className="mb-3 flex items-end justify-between gap-4 md:mb-5">
                  <h2 className="text-sm uppercase tracking-[0.18em] text-mist">Tools on the desk</h2>
                  <p className="hidden text-[11px] uppercase tracking-[0.16em] text-mist md:block">Level 1–5</p>
                </div>
                <ul className="flex flex-col md:grid md:grid-cols-4 md:gap-x-5 md:gap-y-8 lg:grid-cols-8">
                  {role.stack.map((item, toolIndex) => (
                    <li key={item.name} className="min-w-0 border-b border-white/10 py-2 md:flex md:flex-col md:justify-end md:border-0 md:py-0">
                      <div className="hidden h-28 items-end border-b border-white/10 md:flex">
                        <LevelBar level={item.level} delay={toolIndex * 0.06} />
                      </div>
                      <div className="flex items-center gap-3 md:mt-3 md:block">
                        <p className="min-w-0 flex-1 truncate text-sm text-paper">{item.name}</p>
                        <span className="flex shrink-0 gap-1 md:hidden" aria-hidden>
                          {Array.from({ length: 5 }, (_, mark) => (
                            <span
                              key={mark}
                              className={`h-1 w-2.5 ${mark < item.level ? "bg-copper" : "bg-white/15"}`}
                            />
                          ))}
                        </span>
                        <p className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-mist">
                          {item.level} / 5
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {notes.length > 0 && (
                <ul className="mt-12 space-y-4 border-t border-white/10 pt-8">
                  {notes.map((note) => (
                    <li key={note.title}>
                      <p>{note.title}</p>
                      <p className="mt-1 text-sm text-mist">{note.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

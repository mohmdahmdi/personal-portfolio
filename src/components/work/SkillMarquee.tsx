const skills = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GraphQL",
  "Zustand",
  "React Query",
  "Jest",
  "Git",
];

const copies = [0, 1, 2, 3];

const SkillGroup = ({ hidden = false }: { hidden?: boolean }) => (
  <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
    {copies.map((copy) =>
      skills.map((skill) => (
        <span
          key={`${copy}-${skill}`}
          className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-mist"
        >
          {skill}
        </span>
      )),
    )}
  </div>
);

const SkillMarquee = () => {
  return (
    <div className="overflow-hidden border-y border-white/10" aria-hidden="true">
      <div className="marquee-track flex w-max py-4">
        <SkillGroup />
        <SkillGroup hidden />
      </div>
    </div>
  );
};

export default SkillMarquee;

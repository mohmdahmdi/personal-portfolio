const about =
  "I’m a highly motivated and fast-learning Front-End Developer and eager to contribute to a company that shares the same vision of growth and progress. My expertise in React.js, Next.js, and modern web technologies enables me to deliver clean, efficient, and scalable code. I have a deep understanding of my craft and thrive on problem-solving, applying design patterns and SOLID principles to create robust solutions. Collaboration is at the core of my work style, and I’m adept at working alongside backend teams thanks to my knowledge of RESTful APIs and expertise in SQL. I am also proficient in using Jira for effective project management and task tracking. I am seeking a position in an environment where both my personal growth and contributions to the team align, ensuring a mutually beneficial path toward success.";

const hard = [
  ["React.js", "Expertise in state management, component lifecycle, and optimization techniques."],
  ["Next.js", "Proficient in optimizing page load times, caching, and SEO best practices for fast and efficient front-end development."],
  ["TypeScript", "Experienced leveraging its type safety and IntelliSense features to streamline development."],
  ["Redux Toolkit, Zustand, React Query", "Proficient in leveraging Redux Toolkit and Zustand to manage global state, and React Query to handle data fetching and caching."],
  ["Tailwind CSS", "Utilizing its customizable config files to tailor styles and layouts to meet specific project requirements."],
  ["MUI, NextUI, styled, emotion", ""],
  ["Sass", ""],
  ["Jest", "Skilled in writing and maintaining comprehensive test suites using Jest, ensuring seamless integration with CI/CD pipelines and rapid issue detection."],
  ["Postman, Axios", ""],
  ["Git, GitHub", ""],
];

const soft = [
  "Collaborative",
  "Adaptable",
  "Team-oriented",
  "Effective",
  "Emotionally intelligent",
  "Analytical",
  "Effective communication",
  "Critical thinking",
  "Flexible",
];

import { Reveal } from "@/components/motion/Motion";

export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="mx-auto max-w-page px-6 pb-20 pt-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">About</p>
      <h1 className="mt-4 font-serif text-6xl">Mohamad Ahmadi</h1>
      <nav className="mt-8 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
        <a href="#bio" className="hover:text-paper">Bio</a>
        <a href="#skills" className="hover:text-paper">Skills</a>
        <a href="#education" className="hover:text-paper">Education</a>
        <a href="#languages" className="hover:text-paper">Languages</a>
      </nav>

      <Reveal>
      <section id="bio" className="mt-14 max-w-3xl scroll-mt-28">
        <h2 className="font-serif text-3xl">Bio</h2>
        <p className="mt-5 text-base leading-8 text-mist">{about}</p>
      </section>
      </Reveal>

      <Reveal>
      <section id="skills" className="mt-16 scroll-mt-28">
        <h2 className="font-serif text-3xl">Hard skills</h2>
        <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {hard.map(([skill, caption], index) => (
            <li key={skill} className="grid gap-2 py-4 sm:grid-cols-[4rem_1fr]">
              <span className="font-mono text-[11px] text-copper">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p>{skill}</p>
                {caption && <p className="mt-1 text-sm text-mist">{caption}</p>}
              </div>
            </li>
          ))}
        </ol>
        <h3 className="mt-10 font-serif text-2xl">Soft skills</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {soft.map((skill) => (
            <li key={skill} className="border border-white/15 px-3 py-2 text-sm text-mist">
              {skill}
            </li>
          ))}
        </ul>
      </section>
      </Reveal>

      <Reveal>
      <section id="education" className="mt-16 scroll-mt-28">
        <h2 className="font-serif text-3xl">Education</h2>
        <article className="mt-6 max-w-2xl border-t border-copper pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">2022 — present</p>
          <h3 className="mt-2 font-serif text-3xl">University of Isfahan</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Bachelor’s degree in Computer Science. I like pure computer science fields like theory of computation or computation complexity theorem.
          </p>
        </article>
      </section>
      </Reveal>

      <Reveal>
      <section id="languages" className="mt-16 scroll-mt-28">
        <h2 className="font-serif text-3xl">Languages</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          <li className="border border-white/10 p-5">
            <p className="font-serif text-2xl">Persian</p>
            <p className="mt-1 text-sm text-mist">Mother tongue</p>
          </li>
          <li className="border border-white/10 p-5">
            <p className="font-serif text-2xl">English</p>
            <p className="mt-1 text-sm text-mist">Upper intermediate</p>
          </li>
        </ul>
      </section>
      </Reveal>
    </div>
  );
}

import Link from "next/link";
import Spline from "@splinetool/react-spline/next";
import { selected } from "@/content/selected";
import WorkPoster from "@/components/work/WorkPoster";
import SkillMarquee from "@/components/work/SkillMarquee";
import { Reveal, Rise } from "@/components/motion/Motion";

const splineScene = "https://prod.spline.design/GYoWaR-5AP6XM-zO/scene.splinecode";

export default function Home() {
  return (
    <div>
      <section className="mx-auto flex max-w-page flex-col gap-10 px-6 pb-20 pt-16 sm:pt-28 lg:grid lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
        <div className="max-md:order-2 max-md:text-center">
          <Rise>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-copper">
              Just a developer
            </p>
          </Rise>
          <Rise delay={0.08}>
            <h1 className="mt-5 font-serif text-6xl leading-[0.92] sm:text-8xl">
              Mohamad
              <span className="block">Ahmadi</span>
            </h1>
          </Rise>
          <Rise delay={0.16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist max-md:mx-auto">
              I build interfaces with React and Next.js, and I keep a Linux machine close.
            </p>
          </Rise>
          <Rise delay={0.24}>
          <div className="mt-8 flex flex-wrap gap-3 max-md:justify-center">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center bg-paper px-5 text-sm text-ink transition-colors hover:bg-copper"
            >
              Selected work
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center border border-white/20 px-5 text-sm transition-colors hover:border-copper hover:text-copper"
            >
              Contact
            </Link>
          </div>
          </Rise>
        </div>
        <Rise delay={0.2} className="w-full max-w-[380px] max-md:order-1 max-md:mx-auto">
          <svg className="absolute h-0 w-0" aria-hidden>
            <filter id="spline-blue" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0.066 0.222 0.022 0 0  0.117 0.393 0.040 0 0  0.213 0.715 0.072 0 0  0 0 0 1 0"
              />
            </filter>
          </svg>
          <div
            className="relative mb-6 h-[380px] w-full shrink-0"
            style={{ filter: "brightness(1.6) contrast(1.3) url(#spline-blue)" }}
          >
            <Spline scene={splineScene} aria-label="3D scene" />
          </div>
          <p className="border-l border-copper/70 pl-5 text-sm leading-relaxed text-mist max-md:border-l-0 max-md:pl-0 max-md:text-center">
            Front-end at Rahtab. Computer Science at the University of Isfahan, from 2022.
          </p>
        </Rise>
      </section>

      <Reveal>
        <SkillMarquee />
      </Reveal>

      <section className="mx-auto max-w-page px-6 py-16">
        <Reveal className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl">Selected work</h2>
          <Link href="/projects" className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist hover:text-paper">
            Index
          </Link>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {selected.map((work, index) => (
            <WorkPoster key={work.slug} work={work} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}

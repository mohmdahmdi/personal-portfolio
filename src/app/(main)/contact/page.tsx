import Link from "next/link";
import { Reveal } from "@/components/motion/Motion";

export const metadata = { title: "Contact" };

const contacts = {
  whats_app: "...",
  gmail: "...",
  instagram: "...",
  linkedin: "...",
  github: "mohmdahmdi",
  telegram: "...",
};

const isReal = (value?: string) => Boolean(value && value.trim() && value.trim() !== "...");

const hrefFor = (key: string, value: string) => {
  if (value.startsWith("http")) return value;
  if (key === "github") return `https://github.com/${value}`;
  if (key === "gmail") return `mailto:${value}`;
  return value;
};

const labels: Record<string, string> = {
  whats_app: "WhatsApp",
  gmail: "Email",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
  telegram: "Telegram",
};

export default function Contact() {
  const links = Object.entries(contacts).filter(([, value]) => isReal(value));

  return (
    <div className="mx-auto max-w-page px-6 pb-24 pt-20">
      <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">Contact</p>
      <h1 className="mt-4 max-w-3xl font-serif text-6xl leading-[0.95] sm:text-7xl">
        Write, or look at the work.
      </h1>
      </Reveal>
      <ul className="mt-12 max-w-xl divide-y divide-white/10 border-y border-white/10">
        {links.map(([key, value], index) => (
          <li key={key}>
            <Reveal delay={index * 0.08}>
            <a
              href={hrefFor(key, value)}
              className="flex min-h-16 items-center justify-between gap-4 py-4 hover:text-copper"
            >
              <span className="font-serif text-3xl">{labels[key]}</span>
              <span className="font-mono text-xs text-mist">{value}</span>
            </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <Link href="/projects" className="mt-10 inline-flex text-sm text-mist underline decoration-copper/70 underline-offset-4 hover:text-paper">
        Or start with the selected work
      </Link>
    </div>
  );
}

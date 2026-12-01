import Link from "next/link";
import { blogs } from "@/db/blogs";
import { Reveal } from "@/components/motion/Motion";

export const metadata = { title: "Blog" };

const excerpt = (description: string) => {
  const body = description
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith("#"));
  return (body ?? "").replace(/\*\*/g, "").replace(/`/g, "");
};

export default function Blogs() {
  return (
    <div className="mx-auto max-w-page px-6 pb-24 pt-20">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.18em] text-copper">Blog</p>
        <h1 className="mt-4 text-6xl leading-[0.95]">Notes from the work.</h1>
        <p className="mt-6 max-w-xl text-mist">
          Short pieces about the projects on this site. Written here, not pulled from a feed.
        </p>
      </Reveal>
      <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
        {blogs.map((blog, index) => (
          <li key={blog.id}>
            <Reveal delay={index * 0.06}>
            <Link href={`/blogs/${blog.id}`} className="group grid gap-4 py-8 md:grid-cols-[140px_1fr]">
              <time className="text-xs uppercase tracking-[0.16em] text-copper" dateTime={blog.date.toISOString()}>
                {blog.date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
              </time>
              <span>
                <span className="block text-3xl group-hover:text-copper">{blog.title}</span>
                <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-mist">{excerpt(blog.description)}</span>
                <span className="mt-4 block text-xs uppercase tracking-[0.16em] text-paper/80">Read</span>
              </span>
            </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from "next/link";
import { blogs } from "@/db/blogs";
import { renderText } from "@/utils/helpers/renderText";

export function generateStaticParams() {
  return blogs.map((blog) => ({ id: String(blog.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const blog = blogs.find((item) => item.id === Number(params.id));
  return { title: blog ? blog.title : "Blog" };
}

const Page = ({ params }: { params: { id: string } }) => {
  const blog = blogs.find((item) => item.id === Number(params.id));

  if (!blog) {
    return (
      <div className="mx-auto max-w-page px-6 py-24">
        <h1 className="text-5xl">This note is not published.</h1>
        <Link href="/blogs" className="mt-6 inline-flex min-h-11 items-center text-sm text-mist underline decoration-copper/70 underline-offset-4">
          Back to the blog
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-20">
      <Link href="/blogs" className="text-[11px] uppercase tracking-[0.18em] text-mist hover:text-paper">
        Blog
      </Link>
      <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-copper">
        {blog.date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
      </p>
      <h1 className="mt-4 text-5xl leading-[1.05] sm:text-6xl">{blog.title}</h1>
      <p className="mt-4 text-sm text-mist">{blog.author}</p>
      <div className="mt-10 space-y-4 text-base leading-relaxed text-paper/90 [&_h1]:mt-2 [&_h1]:text-3xl [&_h2]:mt-8 [&_h2]:text-2xl [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:text-sm">
        {renderText(blog.description)}
      </div>
    </article>
  );
};

export default Page;

import Link from "next/link";

const Page = () => {
  return (
    <div className="mx-auto max-w-page px-6 py-24">
      <h1 className="font-serif text-5xl">No write-up for this one.</h1>
      <p className="mt-4 max-w-md text-mist">The role is on the experience page. This note was never filled in.</p>
      <Link href="/experience" className="mt-6 inline-flex text-sm underline decoration-copper/70 underline-offset-4">
        Back to experience
      </Link>
    </div>
  );
};

export default Page;

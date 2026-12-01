import Link from "next/link";

const SiteFooter = () => {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>Mohamad Ahmadi</p>
        <Link
          href="https://github.com/mohmdahmdi"
          className="font-mono text-xs tracking-wide text-paper hover:text-copper"
        >
          github.com/mohmdahmdi
        </Link>
      </div>
    </footer>
  );
};

export default SiteFooter;

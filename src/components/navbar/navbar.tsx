"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import logo from "../../assets/pngs/Group 1.png";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Close, Menu } from "@mui/icons-material";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } },
};

const menuItem = {
  hidden: { y: "120%" },
  show: { y: "0%", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

function MenuModal({
  links,
  active,
  reduce,
  onClose,
}: {
  links: { href: string; label: string }[];
  active: (href: string) => boolean;
  reduce: boolean | null;
  onClose: () => void;
}) {
  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Pages"
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink sm:hidden"
      initial={reduce ? false : { clipPath: "circle(0% at 50% 50%)" }}
      animate={{ clipPath: "circle(150% at 50% 50%)" }}
      exit={reduce ? undefined : { clipPath: "circle(0% at 50% 50%)" }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      onClick={onClose}
    >
      <motion.nav
        className="flex flex-col items-center"
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={reduce ? undefined : menuList}
      >
        {links.map((link) => {
          const current = active(link.href);
          return (
            <div key={link.href} className="overflow-hidden">
              <motion.div variants={reduce ? undefined : menuItem}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={onClose}
                  className={`block px-6 py-1 text-center font-serif text-2xl uppercase leading-none tracking-[0.14em] transition-colors ${
                    current ? "text-copper" : "text-paper/75 hover:text-paper"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            </div>
          );
        })}
      </motion.nav>
      <button
        type="button"
        className="mt-12 text-[11px] uppercase tracking-[0.28em] text-mist"
        onClick={onClose}
      >
        Close
      </button>
    </motion.div>,
    document.body,
  );
}

const Navbar = () => {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const active = (href: string) => {
    if (href === "/projects") return path.startsWith("/projects");
    if (href === "/blogs") return path.startsWith("/blogs");
    return path === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md transition-[padding] duration-300 ${
        compact ? "py-2" : "py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-page items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Home">
          <Image alt="" src={logo} width={22} height={22} />
        </Link>
        <div className="hidden items-center sm:flex">
          {links.map((link) => (
            <motion.div
              key={link.href}
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
            >
              <Link
                href={link.href}
                className={`nav-item ${active(link.href) ? "active" : ""}`}
                aria-current={active(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center sm:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && <MenuModal links={links} active={active} reduce={reduce} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

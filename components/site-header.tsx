"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// const navItemsDefault = [
//   { href: "/", label: "Home" },
//   // { href: "/courses", label: "Courses" },
//   // { href: "/batches", label: "Batches" },
//   // { href: "/projects", label: "Projects" },
//   // { href: "/me", label: "Me" },
// ];

const navItemsDefault = [
  { href: "/", label: "Home" },
  { href: "/me/experience", label: "Experience" },
  { href: "/me/projects", label: "Projects" },
  { href: "/me/contact", label: "Contact" },
];

const navItemsPysharma = [
  // { href: "/pysharma", label: "Home" },
  { href: "/pysharma/courses", label: "Courses" },
  { href: "/pysharma/batches", label: "Batches" },
  { href: "/pysharma/instructors", label: "Instructors" },
];

// const headerLabelDefault = {
//   title:'PYSHARMA',
//   subtitle:'Computer Center'
// }
const headerLabelDefault = {
 title:'Satinder Sharma',
  subtitle:'Full Stack Developer'
}
const headerLabelPysharma = {
  title:'PYSHARMA',
  subtitle:'Computer Center'
}
export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);


   const homePath =
    pathname.startsWith("/pysharma") ? "/pysharma" : "/";

   const navItems =
    pathname.startsWith("/pysharma") ? navItemsPysharma : navItemsDefault;

   const headerLabel =
    pathname.startsWith("/pysharma") ?  headerLabelPysharma: headerLabelDefault;

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isOpen) {
        setIsHidden(false);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY < 24) {
        setIsHidden(false);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 6) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY) {
        setIsHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setIsHidden(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40  transition-[transform,opacity] duration-[240ms] ease-out ${
        isHidden ? "is-hidden" : ""
      }`}
    >
      <div className="mx-auto flex  items-center justify-between gap-4  border border-[var(--line)] bg-[rgba(255,249,239,0.78)] px-4 py-[0.9rem] shadow-[var(--shadow-soft)] backdrop-blur-[20px] max-md:w-[min(100%_-_1rem,1180px)] max-md:flex-wrap max-md:items-start">
        <Link
          className="inline-flex items-center gap-3"
          href={homePath}
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo.png"
            alt="Pysharma logo"
            width={40}
            height={40}
            priority
            unoptimized
            className="rounded-2xl bg-[rgba(255,255,255,0.72)]"
          />
          <div>
            <strong className="block font-[Georgia,'Times_New_Roman',serif] text-[1.08rem] tracking-[-0.03em]">
              {headerLabel.title} 
            </strong>
            <span className="block text-[0.84rem] text-[var(--muted)]">
              {headerLabel.subtitle}
            </span>
          </div>
        </Link>

        <button
          className="hidden items-center justify-center rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-4 py-3 max-md:inline-flex"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          Menu
        </button>

        <nav
          className={`items-center gap-1 max-md:w-full max-md:flex-col max-md:items-stretch max-md:pt-2 ${
            isOpen ? "flex" : "flex max-md:hidden"
          }`}
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                className={`rounded-full px-[0.95rem] py-[0.72rem] text-[var(--muted)] transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)] hover:text-[var(--accent-deep)] focus-visible:-translate-y-px focus-visible:bg-[var(--accent-soft)] focus-visible:text-[var(--accent-deep)] max-md:rounded-none max-md:px-0.5 max-md:py-3 ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]"
                    : ""
                }`}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

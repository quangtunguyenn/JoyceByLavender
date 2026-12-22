"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = "relative text-[11px] font-medium uppercase tracking-[0.24em] text-brown after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brown after:transition-transform after:duration-500 hover:after:scale-x-100";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500",
          scrolled ? "bg-cream/85 shadow-[0_1px_0_rgba(94,52,16,0.08)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="container-x grid h-[72px] grid-cols-[1fr_auto_1fr] items-center md:h-[88px]">
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-9 lg:flex">
            {nav.left.map((n) => (
              <a key={n.href} href={n.href} className={link}>{n.label}</a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Mở menu"
            aria-expanded={open}
            className="flex h-11 w-11 -translate-x-2 flex-col items-start justify-center gap-[7px] lg:hidden"
          >
            <span className="h-px w-7 bg-brown" />
            <span className="h-px w-5 bg-brown" />
          </button>

          <a href="#top" aria-label={`${site.name} – về đầu trang`} className="justify-self-center">
            <Image src="/brand/logo.png" alt={site.name} width={900} height={531} priority className={cn("h-auto transition-all duration-500", scrolled ? "w-[88px] md:w-[104px]" : "w-[104px] md:w-[128px]")} />
          </a>

          <div className="flex items-center justify-end gap-9">
            <nav aria-label="Điều hướng phụ" className="hidden items-center gap-9 lg:flex">
              {nav.right.map((n) => (
                <a key={n.href} href={n.href} className={link}>{n.label}</a>
              ))}
            </nav>
            <a href="#contact" className="hidden border border-brown/40 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-brown transition-colors duration-500 hover:bg-brown hover:text-cream md:inline-block">
              Đặt lịch
            </a>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

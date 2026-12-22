"use client";

import { useEffect, useState } from "react";
import { sideSections } from "@/content/site";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Chỉ mục 01–05 dọc mép trái (chỉ màn hình rộng). Mục đang xem được làm nổi bật. */
export function SideNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const triggers = sideSections.map((s) => {
      const el = document.getElementById(s.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(s.id),
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  return (
    <nav aria-label="Các phần trang" className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 2xl:flex">
      {sideSections.map((s, i) => (
        <a key={s.id} href={`#${s.id}`} className="group flex items-center gap-3" aria-label={s.label} aria-current={active === s.id}>
          <span className={cn("font-sans text-[10px] tracking-[0.2em] transition-colors", active === s.id ? "text-brown" : "text-mocha/50 group-hover:text-brown")}>0{i + 1}</span>
          <span className={cn("h-px bg-brown transition-all duration-500", active === s.id ? "w-8" : "w-3 opacity-40 group-hover:w-6")} />
        </a>
      ))}
    </nav>
  );
}

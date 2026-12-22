"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { nav, site } from "@/content/site";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const OWNER = "mobile-menu";

const links = [...nav.left, ...nav.right];

/** Menu mobile: panel trượt từ trái ra (mở) và trượt ngược vào trái (đóng), có logo, link xuất hiện lần lượt. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const closing = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .fromTo("[data-m-back]", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
        .fromTo("[data-m-panel]", { xPercent: -104 }, { xPercent: 0, duration: 0.95, ease: "expo.out" }, 0)
        .from("[data-m-logo]", { opacity: 0, x: -24, duration: 0.7, ease: "power3.out" }, 0.25)
        .from("[data-m-item]", { opacity: 0, x: -56, rotate: -1.5, duration: 0.8, stagger: 0.07, ease: "power3.out" }, 0.3)
        .from("[data-m-foot]", { opacity: 0, y: 24, duration: 0.7, ease: "power2.out" }, 0.65);
    }, root);
    return () => {
      ctx.revert();
      unlockScroll(OWNER);
    };
  }, []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      closing.current?.kill();
      lockScroll(OWNER);
      // phải set trực tiếp: timeline đang ở 0 nên một .set() ở thời điểm 0 sẽ không chạy lại khi mở lần 2
      gsap.set(root.current, { autoAlpha: 1 });
      t.timeScale(1).restart();
    } else if (t.progress() > 0) {
      unlockScroll(OWNER);
      // đóng: panel trượt ngược vào bên trái (không đảo ngược timeline để tránh độ trễ đầu chặng)
      t.pause();
      closing.current = gsap
        .timeline({ onComplete: () => { t.progress(0).pause(); gsap.set(root.current, { autoAlpha: 0 }); } })
        .to("[data-m-panel]", { xPercent: -104, duration: 0.6, ease: "power3.inOut" }, 0)
        .to("[data-m-back]", { opacity: 0, duration: 0.5, ease: "power2.in" }, 0.05);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} className="invisible fixed inset-0 z-[55] lg:hidden">
      <div data-m-back onClick={onClose} aria-hidden className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]" />
      <div data-m-panel className="silk absolute inset-y-0 left-0 flex w-[min(86vw,380px)] flex-col overflow-y-auto px-7 pb-8 pt-5 shadow-[30px_0_80px_-30px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between">
          <a data-m-logo href="#top" onClick={onClose} aria-label={`${site.name} – về đầu trang`}>
            <Image src="/brand/logo.png" alt={site.name} width={900} height={531} className="h-auto w-[116px]" />
          </a>
          <button type="button" onClick={onClose} aria-label="Đóng menu" className="relative -mr-2 h-11 w-11">
            <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 rotate-45 bg-brown" />
            <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 -rotate-45 bg-brown" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 py-8" aria-label="Menu di động">
          {links.map((l) => (
            <a key={l.href} data-m-item href={l.href} onClick={onClose} className="block border-b border-brown/10 py-3 font-display text-[2.1rem] leading-tight text-brown">
              {l.label}
            </a>
          ))}
        </nav>
        <div data-m-foot className="space-y-2 pt-2 text-sm text-mocha">
          <a href={`tel:${site.phone}`} className="block font-medium text-brown">{site.phoneDisplay}</a>
          <p>{site.address}</p>
          <p>{site.hours}</p>
        </div>
      </div>
    </div>
  );
}

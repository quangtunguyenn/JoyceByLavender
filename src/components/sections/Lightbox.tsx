"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import type { GalleryItem } from "@/content/sections";
import { lockScroll, unlockScroll } from "@/lib/scroll";

export function Lightbox({ items, index, onClose, onChange }: { items: GalleryItem[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const item = items[index];

  useEffect(() => {
    lockScroll("lightbox");
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
    return () => unlockScroll("lightbox");
  }, []);

  useEffect(() => {
    gsap.fromTo("[data-lb-img]", { opacity: 0, scale: 0.96, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "power3.out" });
  }, [index]);

  useEffect(() => {
    const n = items.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % n);
      if (e.key === "ArrowLeft") onChange((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onChange, onClose]);

  const btn = "absolute z-10 flex h-12 w-12 items-center justify-center text-cream/80 transition-colors hover:text-cream";

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label="Xem ảnh" data-lenis-prevent className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 md:p-10" onClick={onClose}>
      <button type="button" aria-label="Đóng" onClick={onClose} className={`${btn} right-3 top-3 text-3xl md:right-6 md:top-6`}>✕</button>
      <button type="button" aria-label="Ảnh trước" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }} className={`${btn} left-1 top-1/2 -translate-y-1/2 text-3xl md:left-6`}>‹</button>
      <button type="button" aria-label="Ảnh sau" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }} className={`${btn} right-1 top-1/2 -translate-y-1/2 text-3xl md:right-6`}>›</button>
      <div data-lb-img className="relative h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Photo k={item.image} alt={item.alt} fill sizes="100vw" className="!object-contain" />
      </div>
      <p className="absolute bottom-4 left-0 right-0 text-center text-xs tracking-[0.2em] text-cream/60">{index + 1} / {items.length} · {item.alt}</p>
    </div>
  );
}

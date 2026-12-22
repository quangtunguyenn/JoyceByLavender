"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { Photo } from "@/components/ui/Photo";
import type { GalleryItem } from "@/content/sections";
import { cn } from "@/lib/cn";

const COPIES = 2; // lặp 2 lần, dịch đúng 1/2 -> vòng lặp liền mạch (đủ rộng cho mọi màn hình vì mỗi tab ≥ 8 khung)

function Holes() {
  return (
    <div aria-hidden className="flex h-6 items-center justify-around px-1 md:h-7">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="h-2.5 w-3.5 rounded-[3px] bg-cream/90 md:h-3 md:w-4" />
      ))}
    </div>
  );
}

type Props = {
  items: GalleryItem[];
  onOpen: (index: number) => void;
  /** chạy ngược chiều */
  reverse?: boolean;
  /** giây cho một vòng (càng lớn càng chậm) */
  duration?: number;
  /** class chiều cao khung ảnh */
  frameClass: string;
  className?: string;
  label: string;
};

/**
 * Dải phim 35mm chạy ngang LIÊN TỤC (không phụ thuộc prefers-reduced-motion).
 * - Cuộn trang nhanh -> phim chạy nhanh hơn (theo vận tốc Lenis).
 * - Rê chuột -> phim dừng dần để xem ảnh.
 */
export function FilmStrip({ items, onOpen, reverse, duration = 70, frameClass, className, label }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const hover = useRef(false);

  useEffect(() => {
    const el = track.current!;
    const tween = gsap.fromTo(
      el,
      { xPercent: reverse ? -100 / COPIES : 0 },
      { xPercent: reverse ? 0 : -100 / COPIES, ease: "none", duration, repeat: -1 },
    );
    gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });

    let ts = 1;
    const tick = () => {
      const v = Math.abs(getLenis()?.velocity ?? 0);
      const target = hover.current ? 0 : 1 + Math.min(v / 18, 7);
      ts += (target - ts) * 0.07;
      tween.timeScale(ts);
    };
    gsap.ticker.add(tick);

    // tiết kiệm tài nguyên khi dải ở ngoài màn hình
    const st = ScrollTrigger.create({ trigger: wrap.current, start: "top bottom", end: "bottom top", onToggle: (s) => tween.paused(!s.isActive) });

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      tween.kill();
    };
  }, [reverse, duration, items]);

  const frames = Array.from({ length: COPIES }).flatMap((_, c) => items.map((g, i) => ({ g, i, key: `${c}-${i}`, n: i + 1, hidden: c > 0 })));

  return (
    <div
      ref={wrap}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      className={cn("relative overflow-hidden bg-[#1b110a] shadow-[0_30px_70px_rgba(42,24,11,0.35)]", className)}
      role="region"
      aria-label={label}
    >
      <ul ref={track} className="flex w-max">
        {frames.map(({ g, i, key, n, hidden }) => (
          <li key={key} aria-hidden={hidden || undefined} className="shrink-0 border-r border-black/50 bg-[#1b110a]">
            <Holes />
            <button type="button" tabIndex={hidden ? -1 : 0} onClick={() => onOpen(i)} aria-label={`${String(n).padStart(2, "0")}A – xem ảnh: ${g.alt}`} className="group relative mx-1.5 block cursor-zoom-in overflow-hidden outline-offset-2">
              <span className={cn("relative block aspect-[4/5]", frameClass)}>
                <Photo k={g.image} alt={hidden ? "" : g.alt} fill sizes="(min-width:768px) 420px, 62vw" className="grayscale-[0.25] sepia-[0.18] transition-all duration-700 group-hover:scale-[1.06] group-hover:grayscale-0 group-hover:sepia-0" />
              </span>
              <span aria-hidden className="absolute left-2 top-2 font-sans text-[10px] tracking-[0.2em] text-champagne/90 drop-shadow">▸ {String(n).padStart(2, "0")}A</span>
            </button>
            <Holes />
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { dresses, dressTabs, type DressCategory } from "@/content/sections";
import { cn } from "@/lib/cn";

const pad = (i: number) => String(i + 1).padStart(2, "0");
const catLabel = (c: DressCategory) => dressTabs.find((t) => t.id === c)?.label ?? "";

/**
 * Bộ sưu tập váy dạng "atelier": danh sách bên trái, ảnh khung vòm ở giữa, thông tin chi tiết bên phải.
 * Chia nhóm bằng tab; chọn váy bằng rê chuột / bấm / mũi tên (không dùng scroll trigger).
 */
export function Collection() {
  const [cat, setCat] = useState<DressCategory | "all">("all");
  const [idx, setIdx] = useState(0);
  const items = cat === "all" ? dresses : dresses.filter((d) => d.cat === cat);
  const n = items.length;
  const cur = items[idx] ?? items[0];

  const pick = (c: DressCategory | "all") => { setCat(c); setIdx(0); };
  const go = (d: number) => setIdx((i) => (i + d + n) % n);

  // Vuốt ngang trên ảnh (mobile / tablet) để đổi váy
  const [swiped, setSwiped] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = touch.current; touch.current = null;
    if (!t) return;
    const dx = e.changedTouches[0].clientX - t.x;
    const dy = e.changedTouches[0].clientY - t.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { go(dx < 0 ? 1 : -1); setSwiped(true); }
  };

  // Giữ tên váy đang chọn nằm trong dải danh sách ngang (mobile)
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const ul = listRef.current;
    const el = ul?.children[idx] as HTMLElement | undefined;
    if (ul && el) ul.scrollTo({ left: el.offsetLeft - ul.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [idx, cat]);

  return (
    <section id="collection" className="relative overflow-hidden bg-champagne/45 py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Bộ sưu tập váy cưới</p>
            <h2 className="h-display mt-5 max-w-2xl text-[clamp(2.4rem,5.4vw,4.5rem)]">Mỗi chiếc váy, một câu chuyện</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mocha">Chọn nhóm váy bạn quan tâm, rồi hẹn thử váy miễn phí cùng stylist của Joyce.</p>
        </div>

        <div role="tablist" aria-label="Nhóm váy cưới" className="no-scrollbar mt-10 flex flex-wrap gap-2 md:mt-14 md:gap-4 md:overflow-x-auto md:overflow-y-hidden md:border-b md:border-brown/15">
          {dressTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={cat === t.id}
              onClick={() => pick(t.id)}
              className={cn("relative border px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 md:shrink-0 md:border-0 md:px-6 md:py-4 md:tracking-[0.22em]", cat === t.id ? "border-brown bg-brown text-cream md:bg-transparent md:text-brown" : "border-brown/25 text-mocha/80 hover:text-brown md:text-mocha/70")}
            >
              {t.label}
              <span className={cn("absolute inset-x-4 bottom-0 hidden h-px md:block origin-left bg-brown transition-transform duration-500 md:inset-x-6", cat === t.id ? "scale-x-100" : "scale-x-0")} />
            </button>
          ))}
        </div>

        <div key={cat} className="relative mt-12 grid animate-fade-up grid-cols-1 items-center gap-10 md:mt-16 lg:grid-cols-[210px_minmax(0,430px)_1fr] lg:gap-14">
          {/* Danh sách váy */}
          <ul ref={listRef} className="thin-scroll no-scrollbar-mobile order-2 -mx-5 flex gap-5 overflow-x-auto px-5 lg:order-1 lg:mx-0 lg:max-h-[560px] lg:flex-col lg:gap-0 lg:overflow-y-auto lg:px-0">
            {items.map((d, i) => (
              <li key={d.title} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onMouseEnter={() => setIdx(i)}
                  onFocus={() => setIdx(i)}
                  onClick={() => setIdx(i)}
                  aria-current={idx === i}
                  className={cn(
                    "flex w-full items-baseline gap-3 whitespace-nowrap py-2 text-left text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 lg:whitespace-normal lg:py-2.5",
                    idx === i ? "text-brown" : "text-mocha/55 hover:text-brown",
                  )}
                >
                  <span className="font-display text-sm italic normal-case tracking-normal">{pad(i)}</span>
                  <span className={cn("relative pb-0.5", idx === i && "after:absolute after:inset-x-0 after:-bottom-0 after:h-px after:bg-brown")}>{d.title}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Ảnh khung vòm */}
          <div className="relative order-1 mx-auto w-full max-w-[430px] lg:order-2">
            <div className="relative">
            <span aria-hidden className="absolute -bottom-4 -right-4 left-6 top-6 rounded-t-[999px] border border-brown/25" />
            <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="relative aspect-[3/4.2] touch-pan-y overflow-hidden rounded-t-[999px] bg-ivory shadow-[0_40px_90px_-40px_rgba(60,35,12,0.5)]">
              {items.map((d, i) => (
                <div
                  key={d.title}
                  style={{ "--o": i - idx } as React.CSSProperties}
                  className={cn(
                    "absolute inset-0 transition-[transform,opacity,clip-path] duration-[700ms] ease-[cubic-bezier(.7,0,.2,1)] max-lg:[transform:translateX(calc(var(--o)*100%))] lg:duration-[900ms]",
                    idx === i ? "lg:scale-100 lg:opacity-100 lg:[clip-path:inset(0_0_0_0)]" : "lg:scale-110 lg:opacity-0 lg:[clip-path:inset(12%_0_0_0)]",
                  )}
                >
                  <Photo k={d.image} alt={d.alt} fill sizes="(min-width:1024px) 430px, 90vw" />
                </div>
              ))}
            </div>
            <span aria-hidden className="absolute -left-9 bottom-10 hidden origin-bottom-left -rotate-90 text-[10px] font-medium uppercase tracking-[0.4em] text-mocha/70 xl:block">Joyce · Bridal Atelier</span>
            </div>
            <p aria-hidden className={cn("mt-9 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-mocha transition-opacity duration-500 lg:hidden", swiped ? "opacity-0" : "animate-swipe-hint")}>Vuốt ngang để xem thêm váy</p>
          </div>

          {/* Thông tin váy đang chọn */}
          <div className="relative order-3 min-w-0">
            <span aria-hidden className="text-outline pointer-events-none absolute -top-16 right-0 hidden font-display text-[10rem] italic leading-none opacity-70 xl:block">{pad(idx)}.</span>
            <div key={cur.title} className="relative animate-fade-up">
              <p className="eyebrow">{catLabel(cur.cat)} · {cur.tag}</p>
              <h3 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.05]">{cur.title}</h3>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mocha">{cur.text}</p>
            </div>
            <div className="relative mt-9 flex flex-wrap items-center gap-6">
              <a href="#contact" className="inline-flex h-[50px] items-center gap-3 bg-brown px-8 text-[11px] font-medium uppercase tracking-[0.22em] text-cream transition-colors hover:bg-ink">Hẹn thử váy miễn phí <span aria-hidden>→</span></a>
              <div className="flex items-center gap-4 text-mocha">
                <button type="button" aria-label="Váy trước" onClick={() => go(-1)} className="hidden h-11 w-11 items-center justify-center lg:flex border border-brown/25 text-lg transition-colors hover:border-brown hover:text-brown">←</button>
                <span className="font-display text-lg italic tabular-nums">{pad(idx)} / {pad(n - 1)}</span>
                <button type="button" aria-label="Váy sau" onClick={() => go(1)} className="hidden h-11 w-11 items-center justify-center lg:flex border border-brown/25 text-lg transition-colors hover:border-brown hover:text-brown">→</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

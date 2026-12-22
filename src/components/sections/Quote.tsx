"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import { Button, Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { ImageKey } from "@/content/image-manifest";

/** Mỗi từ khoá có 3 ảnh: [chính, phụ trên-phải, nhỏ dưới-trái] – xếp thành một collage nhỏ cạnh con trỏ. */
const pillars: { word: string; text: string; images: [ImageKey, ImageKey, ImageKey] }[] = [
  { word: "Nhẹ nhàng", text: "Ánh sáng tự nhiên, gam màu dịu và cảm xúc không gượng ép.", images: ["studio-window", "studio-white", "decor-pink"] },
  { word: "Tinh tế", text: "Từng chi tiết ren, ngọc trai và đường may đều được chăm chút.", images: ["gown-beaded", "gown-sequin", "gown-neckline"] },
  { word: "Lãng mạn", text: "Những khoảnh khắc thật của hai bạn, được kể lại như một bộ phim.", images: ["studio-kiss-hand", "studio-embrace", "report-veil-petals"] },
];

/** Ba khung của collage: kích thước, độ nghiêng, độ trễ theo chuột (càng trễ càng tạo chiều sâu). */
const SLOTS = [
  { w: 260, h: 340, rot: -2, lag: 0.55, z: 2 },
  { w: 170, h: 224, rot: 6, lag: 0.85, z: 1 },
  { w: 144, h: 188, rot: -7, lag: 1.1, z: 3 },
];
const W = SLOTS[0].w;

/**
 * "Phong cách Joyce": rê chuột lên từ khoá nào thì ảnh của từ đó hiện ra ngay cạnh con trỏ và đi theo chuột.
 * Màn hình cảm ứng (không có rê chuột): chỉ hiện chữ.
 */
export function Quote() {
  const root = useRef<HTMLElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const snap = useRef(true);
  const fade = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const els = slots.current.filter(Boolean) as HTMLDivElement[];
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    gsap.set(els, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
    const tos = els.map((el, i) => ({
      x: gsap.quickTo(el, "x", { duration: SLOTS[i].lag, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: SLOTS[i].lag, ease: "power3.out" }),
      r: gsap.quickTo(el, "rotate", { duration: 0.7, ease: "power3.out" }),
    }));
    let lastX = 0;

    const onMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      const dir = e.clientX > vw - 540 ? -1 : 1; // gần mép phải thì lật collage sang trái con trỏ
      const cy = e.clientY;
      const mainX = e.clientX + dir * (36 + W / 2);
      const pos = [
        { x: mainX, y: cy },
        { x: mainX + dir * (W / 2 + 44), y: cy - 150 },
        { x: mainX - dir * (W / 2 - 6), y: cy + 175 },
      ];
      const sway = Math.max(-8, Math.min(8, (e.clientX - lastX) * 0.4));
      lastX = e.clientX;
      pos.forEach((p, i) => {
        const hh = SLOTS[i].h / 2 + 12;
        const y = Math.min(Math.max(p.y, hh), window.innerHeight - hh);
        if (snap.current) gsap.set(els[i], { x: p.x, y });
        else {
          tos[i].x(p.x);
          tos[i].y(y);
        }
        tos[i].r(SLOTS[i].rot * dir + sway * (i === 0 ? 1 : 0.6));
      });
      snap.current = false;
    };
    const list = root.current!.querySelector("[data-q-list]")!;
    if (fine) list.addEventListener("mousemove", onMove as EventListener);

    const ctx = gsap.context(() => {
      // cuộn ra khỏi section thì ẩn collage ngay (chuột đứng yên nên sự kiện mouseleave có thể đến muộn)
      ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onToggle: (s) => { if (!s.isActive) setActive(null); } });
      gsap.fromTo("[data-q-bg]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, root);

    return () => {
      list.removeEventListener("mousemove", onMove as EventListener);
      ctx.revert();
    };
  }, []);

  // hiện / ẩn collage theo hàng đang rê chuột (3 khung xuất hiện lần lượt)
  useEffect(() => {
    const els = slots.current.filter(Boolean) as HTMLDivElement[];
    // kill cả các tween stagger đang chờ (overwrite:auto không giết tween chưa bắt đầu → để lại khung trống)
    fade.current?.kill();
    if (active === null) {
      snap.current = true;
      fade.current = gsap.to(els, { opacity: 0, scale: 0.6, duration: 0.35, ease: "power2.in", stagger: 0.04 });
    } else {
      fade.current = gsap.to(els, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.5)", stagger: 0.09 });
    }
  }, [active]);

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-ink py-20 text-cream md:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div data-q-bg className="absolute -inset-y-[10%] inset-x-0">
          <Photo k="red-embrace" alt="" fill sizes="100vw" position="50% 30%" className="opacity-[0.16] grayscale-[0.3]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>

      <div className="container-x">
        <p className="eyebrow !text-champagne" data-reveal>Phong cách Joyce</p>
        <h2 className="sr-only">Nhẹ nhàng, tinh tế và lãng mạn</h2>

        <ul data-q-list className="mt-10 md:mt-16" onMouseLeave={() => setActive(null)}>
          {pillars.map((p, i) => (
            <li
              key={p.word}
              onMouseEnter={() => setActive(i)}
              data-reveal
              data-delay={i * 0.1}
              className="grid items-center gap-x-10 gap-y-4 border-t border-cream/15 py-7 last:border-b md:py-10 lg:grid-cols-[1fr_21rem]"
            >
              <div className="flex items-center gap-3 md:gap-6">
                <span aria-hidden className="hidden self-start pt-3 font-display text-xl italic text-gold md:block">0{i + 1}</span>
                <span className={cn("inline-block cursor-default whitespace-nowrap font-display text-[clamp(3.2rem,12.5vw,10.5rem)] italic leading-[1] transition-all duration-500", active === null ? "text-cream" : active === i ? "translate-x-3 text-champagne" : "text-cream/25")}>
                  {p.word}
                </span>
              </div>
              <p className={cn("max-w-sm text-sm leading-relaxed transition-colors duration-500 md:text-base", active === i ? "text-cream" : "text-cream/55")}>{p.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-start justify-between gap-8 md:mt-20 md:flex-row md:items-center">
          <p data-reveal className="max-w-xl font-display text-[clamp(1.5rem,2.8vw,2.2rem)] italic leading-snug text-champagne">
            Để mỗi bức ảnh còn đẹp mãi sau nhiều năm.
          </p>
          <div data-reveal><Button href="#contact" variant="light">Đặt lịch chụp ảnh <Arrow /></Button></div>
        </div>
      </div>

      {/* Collage 3 ảnh đi theo con trỏ (chỉ desktop có chuột) */}
      {SLOTS.map((sl, i) => (
        <div
          key={i}
          ref={(el) => { slots.current[i] = el; }}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 hidden pointer-fine:block"
          style={{ width: sl.w, height: sl.h, zIndex: 70 + sl.z }}
        >
          <div className="relative h-full w-full overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-cream/25">
            {pillars.map((p, k) => (
              <div key={p.word} className={cn("absolute inset-0 transition-all duration-500", active === k ? "scale-100 opacity-100" : "scale-110 opacity-0")}>
                <Photo k={p.images[i]} alt="" fill sizes="260px" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

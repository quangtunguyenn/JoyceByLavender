"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { onReady } from "@/lib/ready";
import { Photo } from "@/components/ui/Photo";
import { Button, Arrow } from "@/components/ui/Button";
import { site } from "@/content/site";
import { QuickConsult, type QuickService } from "./QuickConsult";
import type { ImageKey } from "@/content/image-manifest";

const panels: { k: ImageKey; label: string; href: string; alt: string; pos: string }[] = [
  { k: "hero-makeup", label: "Makeup", href: "#services", alt: "Cô dâu trang điểm nhẹ nhàng, cài nơ lụa trắng", pos: "50% 30%" },
  { k: "hero-reportage", label: "Phóng sự cưới", href: "#gallery", alt: "Lễ vu quy rộn ràng bên rèm đỏ và hoa hồng đỏ", pos: "50% 50%" },
  { k: "hero-prewedding", label: "Pre wedding", href: "#gallery", alt: "Cặp đôi hôn nhau dưới tấm voan trên nền tường cổ", pos: "50% 40%" },
  { k: "hero-gown", label: "Váy cưới", href: "#collection", alt: "Váy cưới satin corset đính ren kèm voan dài", pos: "50% 40%" },
];

/** Mỗi khung ảnh ứng với một dịch vụ trong form tư vấn nhanh (chọn một bên, bên kia đồng bộ). */
const quickOptions: QuickService[] = [
  { value: "makeup", label: "Makeup" },
  { value: "reportage", label: "Phóng sự cưới" },
  { value: "wedding-photo", label: "Pre wedding" },
  { value: "dress", label: "Váy cưới" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [sel, setSel] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap
        .timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from("[data-h-panel]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, stagger: 0.12, ease: "power3.inOut" }, 0.2)
        .from("[data-h-img]", { scale: 1.5, duration: 2, stagger: 0.12, ease: "power3.out" }, 0.2)
        .from("[data-h-label]", { opacity: 0, y: 16, duration: 0.9, stagger: 0.1 }, 1.1)
        .from("[data-h-fade]", { opacity: 0, y: 26, duration: 1, stagger: 0.1 }, 0.8);
      const stop = onReady(() => intro.play());

      // Cuộn: 4 khung ảnh trôi lệch tốc độ -> chiều sâu; chữ trôi ngược lên
      gsap.utils.toArray<HTMLElement>("[data-h-panel]").forEach((el, i) => {
        gsap.to(el, { y: [-30, -80, -45, -100][i], ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => stop();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="silk relative overflow-hidden pt-[72px] md:pt-[88px]">
      <div className="container-x relative pb-12 pt-6 md:pb-16 md:pt-8">
        <p data-h-fade className="eyebrow text-center">Joyce by Lavender · Wedding Studio · Cần Thơ</p>
        <h1 className="sr-only">Trọn gói ngày cưới – Joyce by Lavender</h1>

        {/* 4 khung ảnh từ ảnh cover */}
        <div className="relative mt-6 md:mt-9">
          <div className="grid grid-cols-2 gap-3 md:flex md:h-[clamp(340px,54vh,600px)] md:gap-4">
            {panels.map((p, i) => (
              <a
                key={p.k}
                href={p.href}
                data-h-panel
                onMouseEnter={() => setSel(i)}
                onFocus={() => setSel(i)}
                className={`group relative block aspect-[4/5] overflow-hidden md:aspect-auto md:transition-[flex-grow] md:duration-[900ms] md:ease-[cubic-bezier(.7,0,.2,1)] ${sel === i ? "md:flex-[1.75]" : "md:flex-1"} ${i % 2 ? "mt-6 md:mt-10" : ""}`}
              >
                <div data-h-img className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]">
                  <Photo k={p.k} alt={p.alt} fill priority sizes="(min-width:768px) 25vw, 50vw" position={p.pos} />
                </div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" />
                <span data-h-label className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-cream md:inset-x-6 md:bottom-6">
                  <span>
                    <span className="block font-display text-sm italic text-champagne md:text-base">0{i + 1}</span>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.22em] md:text-xs">{p.label}</span>
                  </span>
                  <span aria-hidden className="hidden translate-x-3 text-xl opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <QuickConsult options={quickOptions} selected={sel} onSelect={setSel} />

        <div className="relative z-10 mt-14 grid items-end gap-8 md:mt-20 lg:grid-cols-[1fr_auto]">
          <div data-h-fade className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center lg:mx-0 lg:items-start lg:text-left">
            <p className="text-sm leading-relaxed text-mocha md:text-base">
              Váy cưới · Makeup · Pre wedding · Phóng sự cưới – một nơi, một phong cách, một câu chuyện của riêng bạn.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Button href="#contact">Đặt lịch tư vấn <Arrow /></Button>
              <Button href="#package" variant="outline">Xem gói cưới</Button>
            </div>
          </div>
          <div data-h-fade className="mx-auto text-center lg:mx-0 lg:text-right">
            <p className="eyebrow">Trọn gói từ</p>
            <p className="mt-1 font-display text-[clamp(2.8rem,8vw,5.2rem)] leading-none text-brown">{site.priceFrom}<span className="text-[0.6em]">đ</span></p>
            <p className="mt-2 text-xs text-mocha">{site.address}</p>
          </div>
        </div>
      </div>
      <span className="sr-only">{site.tagline}</span>
    </section>
  );
}

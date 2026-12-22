"use client";

import { useState } from "react";
import { SectionHead } from "@/components/ui/SectionHead";
import { gallery, galleryTabs, type GalleryCategory } from "@/content/sections";
import { cn } from "@/lib/cn";
import { FilmStrip } from "./FilmStrip";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const [cat, setCat] = useState<GalleryCategory>("studio");
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.filter((g) => g.cat === cat);
  const reversed = [...items].reverse();

  return (
    <section id="gallery" className="relative overflow-hidden bg-ivory py-24 md:py-36">
      <div className="container-x">
        <SectionHead eyebrow="Album cưới" title="Câu chuyện qua từng khung hình" intro="Một cuốn phim kỷ niệm đang chạy – rê chuột để dừng lại, bấm vào khung hình để xem ảnh lớn." />

        <div role="tablist" aria-label="Lọc album theo concept" className="mx-auto mt-12 flex max-w-full flex-wrap justify-center gap-2 no-scrollbar md:flex-nowrap md:gap-4 md:overflow-x-auto md:overflow-y-hidden md:border-b md:border-brown/15">
          {galleryTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={cat === t.id}
              onClick={() => setCat(t.id)}
              className={cn(
                "relative border px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 md:shrink-0 md:border-0 md:px-6 md:py-4 md:tracking-[0.22em]",
                cat === t.id ? "border-brown bg-brown text-cream md:bg-transparent md:text-brown" : "border-brown/25 text-mocha/80 hover:text-brown md:text-mocha/70",
              )}
            >
              {t.label}
              <span className={cn("absolute inset-x-4 bottom-0 hidden h-px md:block origin-left bg-brown transition-transform duration-500 md:inset-x-6", cat === t.id ? "scale-x-100" : "scale-x-0")} />
            </button>
          ))}
        </div>
      </div>

      {/* Hai dải phim nghiêng ngược chiều, chạy ngược hướng nhau */}
      <div className="mt-16 space-y-10 md:mt-24 md:space-y-16">
        <div className="-mx-[6%] -rotate-[1.4deg]">
          <FilmStrip
            key={`a-${cat}`}
            items={items}
            onOpen={setOpen}
            duration={items.length * 9}
            frameClass="h-[clamp(240px,46vh,480px)]"
            label="Dải phim album – chạy sang trái"
          />
        </div>
        <div className="-mx-[6%] rotate-[1.4deg]">
          <FilmStrip
            key={`b-${cat}`}
            items={reversed}
            onOpen={(i) => setOpen(items.length - 1 - i)}
            reverse
            duration={items.length * 11}
            frameClass="h-[clamp(160px,28vh,300px)]"
            label="Dải phim album – chạy sang phải"
          />
        </div>
      </div>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </section>
  );
}

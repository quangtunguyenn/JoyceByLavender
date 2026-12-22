"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { services } from "@/content/sections";
import { cn } from "@/lib/cn";

/**
 * Scroll trigger: cuộn tới dịch vụ nào thì dịch vụ đó sáng lên, thanh tiến trình của dòng chạy đầy
 * và ảnh của dịch vụ đó chuyển vào khung vòm bên phải (dính theo trang) bằng một nhịp mờ dần ngắn,
 * nên không bao giờ có hai ảnh chồng lên nhau lâu.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-s-row]").forEach((row, i) => {
        ScrollTrigger.create({ trigger: row, start: "top 58%", end: "bottom 58%", onToggle: (s) => s.isActive && setActive(i) });
        gsap.fromTo(row.querySelector("[data-s-bar]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 62%", end: "bottom 50%", scrub: true } });
        gsap.from(row.querySelectorAll("[data-s-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 88%", once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative bg-ivory py-16 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Dịch vụ" title="Chọn trải nghiệm của bạn" intro="Từ chiếc váy đầu tiên đến khung hình cuối cùng – Joyce đồng hành cùng bạn ở từng bước." />

        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <ul className="border-t border-brown/15">
            {services.map((s, i) => (
              <li key={s.id} data-s-row className="relative border-b border-brown/15">
                <span aria-hidden data-s-bar className="absolute -bottom-px left-0 h-px w-full origin-left bg-brown" />
                <article
                                    onFocus={() => setActive(i)}
                  tabIndex={0}
                  className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 py-8 outline-none md:gap-x-10 md:py-12 lg:py-16"
                >
                  <span data-s-in className={cn("font-display text-3xl italic transition-colors duration-300 md:text-4xl", active === i ? "text-gold" : "text-brown/55")}>{s.no}</span>
                  <div>
                    <div data-s-in>
                      <h3 className={cn("font-display text-[1.9rem] leading-tight transition-all duration-300 md:text-[2.6rem]", active === i ? "translate-x-2 text-brown" : "text-brown/55")}>{s.title}</h3>
                    </div>
                    <p data-s-in className={cn("mt-3 max-w-lg text-sm leading-relaxed transition-colors duration-300", active === i ? "text-mocha" : "text-mocha/80")}>{s.text}</p>
                    {/* Ảnh inline cho mobile / tablet */}
                    <div data-s-in className="relative mt-5 aspect-[4/5] w-full overflow-hidden sm:aspect-[4/3] lg:hidden">
                      <Photo k={s.image} alt={s.alt} fill position="50% 18%" sizes="(min-width:768px) 60vw, 90vw" />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          {/* Khung ảnh dính bên phải (desktop) */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-champagne/70">
                {services.map((s, i) => (
                  <div key={s.id} className={cn("absolute inset-0 transition-[opacity,transform] duration-500 ease-out", active === i ? "scale-100 opacity-100" : "scale-[1.08] opacity-0")}><Photo k={s.image} alt={s.alt} fill sizes="440px" /></div>
                ))}
              </div>
              <p className="mt-5 text-center font-display text-xl italic text-mocha">{services[active].title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

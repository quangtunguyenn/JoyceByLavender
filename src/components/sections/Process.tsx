"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { Photo } from "@/components/ui/Photo";
import { Words } from "@/components/ui/Words";
import { process as steps } from "@/content/sections";
import { cn } from "@/lib/cn";

const N = steps.length;

/**
 * Desktop: ghim màn hình. Cuộn tới bước nào, số của bước đó phóng to lên cùng ảnh quét vào + chữ đổi.
 * Mobile: không ghim; mỗi bước có số phóng to dần theo cuộn và ảnh mở ra.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const q = gsap.utils.selector(root.current!);
      const nums = q("[data-p-num]");
      const texts = q("[data-p-text]");
      const clips = q("[data-p-clip]");
      const imgs = q("[data-p-img]");

      gsap.set(nums.slice(1), { autoAlpha: 0, scale: 0.35, yPercent: 20 });
      gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 });
      gsap.set(clips.slice(1), { clipPath: "inset(0% 0% 0% 100%)" });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 0.3,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (N - 1) * 0.9)}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: { snapTo: 1 / (N - 1), duration: { min: 0.2, max: 0.45 }, ease: "power2.inOut", delay: 0.05 },
          onUpdate: (self) => setActive(Math.round(self.progress * (N - 1))),
        },
      });
      trigger.current = tl.scrollTrigger!;

      for (let i = 1; i < N; i++) {
        const t = i - 1;
        tl.to(nums[i - 1], { scale: 2.1, autoAlpha: 0, yPercent: -18, duration: 0.55, ease: "power2.in" }, t + 0.05)
          .to(texts[i - 1], { autoAlpha: 0, y: -40, duration: 0.4, ease: "power2.in" }, t + 0.05)
          .fromTo(clips[i], { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, t)
          .fromTo(imgs[i], { scale: 1.35, xPercent: 8 }, { scale: 1, xPercent: 0, duration: 1 }, t)
          .to(imgs[i - 1], { scale: 1.1, xPercent: -6, duration: 1 }, t)
          .fromTo(nums[i], { autoAlpha: 0, scale: 0.35, yPercent: 20 }, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.7, ease: "power3.out" }, t + 0.45)
          .fromTo(texts[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, t + 0.6);
      }
      tl.fromTo("[data-p-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: N - 1 }, 0);

      // Cuộn LÊN trong vùng ghim thì tăng tốc cuộn (x3) để lướt ngược qua các bước thật nhanh,
      // không phải "đi hết chu trình" như lúc cuộn xuống. Cuộn xuống giữ nguyên tốc độ.
      // (Lenis giữ hệ số bánh xe trong bộ xử lý cuộn ảo nội bộ nên chỉnh ở đó; Lenis được tạo sau section này nên lấy khi có sự kiện)
      type VS = { options: { wheelMultiplier: number } };
      const getVS = () => (getLenis() as unknown as { virtualScroll?: VS } | null)?.virtualScroll;
      let base = 0;
      const onWheel = (e: WheelEvent) => {
        const vs = getVS();
        if (!vs) return;
        if (!base) base = vs.options.wheelMultiplier;
        vs.options.wheelMultiplier = trigger.current?.isActive && e.deltaY < 0 ? base * 3.2 : base;
      };
      window.addEventListener("wheel", onWheel, { passive: true, capture: true });
      return () => {
        window.removeEventListener("wheel", onWheel, { capture: true });
        const vs = getVS();
        if (vs && base) vs.options.wheelMultiplier = base;
      };
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-m-step]").forEach((el) => {
        const num = el.querySelector("[data-m-num]");
        const img = el.querySelector("[data-m-img]");
        gsap.fromTo(num, { scale: 0.45, opacity: 0.15, transformOrigin: "left center" }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 38%", scrub: true } });
        gsap.fromTo(el.querySelector("[data-m-clip]"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 70%", once: true } });
        gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "bottom 30%", scrub: true } });
      });
      gsap.fromTo("[data-m-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-m-steps]", start: "top 70%", end: "bottom 60%", scrub: true } });
    });

    return () => {
      mm.revert();
      trigger.current = null;
    };
  }, []);

  const jump = (i: number) => {
    const st = trigger.current;
    if (!st) return;
    const y = st.start + ((st.end - st.start) * i) / (N - 1);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="process" ref={root} className="relative overflow-hidden bg-cream lg:h-screen">
      {/* ============ DESKTOP ============ */}
      <div className="container-x relative hidden h-full grid-cols-[1.05fr_0.95fr] items-center gap-14 lg:grid xl:gap-24">
        <div className="relative h-[min(72vh,680px)]">
          <div className="absolute left-0 top-0">
            <p className="eyebrow">Quy trình</p>
            <h2 className="h-display mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">Hành trình ngày cưới</h2>
          </div>

          <div className="absolute inset-x-0 bottom-0 top-[22%]">
            {steps.map((s, i) => (
              <div key={s.no} className="absolute inset-0 flex flex-col justify-end">
                <span data-p-num aria-hidden className="block origin-bottom-left font-display text-[clamp(9rem,28vh,20rem)] font-light italic leading-[0.78] text-brown">{s.no}</span>
                <div data-p-text className="mt-6 max-w-md">
                  <p className="eyebrow !text-gold">Bước {i + 1} / {N}</p>
                  <h3 className="h-display mt-3 text-[clamp(2rem,3.4vw,3.2rem)]">{s.title}</h3>
                  <p className="mt-4 text-mocha">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative ml-auto h-[min(72vh,680px)] aspect-[4/5]">
          <span aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 border border-brown/25" />
          <div className="relative h-full w-full overflow-hidden shadow-[0_40px_90px_rgba(94,52,16,0.22)]">
            {steps.map((s) => (
              <div key={s.no} data-p-clip className="absolute inset-0 overflow-hidden">
                <div data-p-img className="absolute inset-0">
                  <Photo k={s.image} alt={s.alt} fill sizes="(min-width:1024px) 520px, 90vw" />
                </div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* thanh tiến trình */}
        <div className="absolute inset-x-[inherit] bottom-8 left-0 right-0 hidden lg:block">
          <div className="container-x">
            <div className="relative h-px bg-brown/15"><span data-p-bar className="absolute inset-0 origin-left bg-brown" /></div>
            <ol className="mt-4 grid grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.no}>
                  <button type="button" onClick={() => jump(i)} aria-current={active === i} className={cn("flex items-baseline gap-3 text-left transition-colors duration-500", active >= i ? "text-brown" : "text-mocha/45 hover:text-brown")}>
                    <span className="font-display text-lg italic">{s.no}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em]">{s.short}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* ============ MOBILE / TABLET ============ */}
      <div className="py-24 md:py-32 lg:hidden">
        <div className="container-x">
          <p className="eyebrow" data-reveal>Quy trình</p>
          <Words as="h2" text="Hành trình ngày cưới" className="h-display mt-4 block text-[clamp(2.3rem,8vw,3.8rem)]" />
        </div>
        <div data-m-steps className="container-x relative mt-14 space-y-20 pl-7 md:space-y-28 md:pl-10">
          <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-brown/15 md:left-6"><span data-m-line className="absolute inset-0 origin-top bg-brown" /></span>
          {steps.map((s) => (
            <article key={s.no} data-m-step className="relative md:grid md:grid-cols-2 md:items-center md:gap-10">
              <span aria-hidden className="absolute -left-[26px] top-6 h-3 w-3 rounded-full bg-brown md:-left-[34px]" />
              <div>
                <span data-m-num className="block font-display text-[clamp(6.5rem,32vw,11rem)] font-light italic leading-[0.8] text-brown">{s.no}</span>
                <h3 className="h-display mt-4 text-[clamp(1.9rem,6vw,2.6rem)]">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mocha md:text-base">{s.text}</p>
              </div>
              <div data-m-clip className="relative mt-6 aspect-[4/5] overflow-hidden md:mt-0">
                <div data-m-img className="absolute inset-0"><Photo k={s.image} alt={s.alt} fill sizes="(min-width:768px) 40vw, 85vw" /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

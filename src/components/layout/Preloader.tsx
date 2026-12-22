"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { markReady } from "@/lib/ready";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const OWNER = "preloader";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lockScroll(OWNER);
    const el = root.current!;
    // chốt an toàn: dù animation có lỗi, sau 8s vẫn mở khoá cuộn và gỡ màn chờ
    const failsafe = window.setTimeout(() => {
      el.style.display = "none";
      unlockScroll(OWNER);
      markReady();
    }, 8000);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          el.style.display = "none";
          window.clearTimeout(failsafe);
          unlockScroll(OWNER);
          markReady();
        },
      });
      tl.fromTo("[data-pl-logo]", { clipPath: "inset(0 100% 0 0)", opacity: 0.3 }, { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 0.8, ease: "power2.inOut" })
        .fromTo("[data-pl-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, 0)
        .to("[data-pl-content]", { opacity: 0, y: -24, duration: 0.35, ease: "power2.in" }, ">0.05")
        .to("[data-pl-panel]", { yPercent: -101, duration: 0.8, ease: "power4.inOut", stagger: 0.06 }, ">-0.1");
    }, root);
    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
      unlockScroll(OWNER);
    };
  }, []);

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden>
      <div data-pl-panel className="absolute inset-0 bg-champagne" />
      <div data-pl-panel className="absolute inset-0 bg-cream" />
      <div data-pl-content className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8">
        <div data-pl-logo>
          <Image src="/brand/logo.png" alt="" width={900} height={531} priority className="h-auto w-[220px] md:w-[300px]" />
        </div>
        <div className="h-px w-40 bg-brown/15 md:w-56">
          <div data-pl-line className="h-full origin-left bg-brown" />
        </div>
      </div>
    </div>
  );
}

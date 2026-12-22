"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Khởi tạo hiệu ứng khai báo bằng data-attribute trong toàn trang:
 *  [data-reveal="up|left|right|zoom"] [data-delay]   – hiện dần khi vào khung nhìn
 *  [data-words]                                      – trượt từng từ lên
 *  [data-scrub]                                      – chữ sáng dần theo cuộn
 *  [data-parallax="0.2"]                             – parallax ảnh trong khung overflow-hidden
 *  [data-clip]                                       – ảnh mở màn (clip-path) khi vào khung nhìn
 */
export function ScrollEffects() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "up";
        const from: gsap.TweenVars =
          kind === "left" ? { x: -60 } : kind === "right" ? { x: 60 } : kind === "zoom" ? { scale: 0.92 } : { y: 46 };
        gsap.from(el, {
          ...from,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.from(el.querySelectorAll(".word-inner"), {
          yPercent: 115,
          rotate: 4,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.07,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".sw"),
          { opacity: 0.16 },
          { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true } },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const s = Number(el.dataset.parallax || 0.15);
        gsap.fromTo(
          el,
          { yPercent: -s * 100 },
          { yPercent: s * 100, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 14% 14% 14% round 999px 999px 0 0)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px 0px 0 0)",
            ease: "power2.out",
            duration: 1.6,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });
    });

    ScrollTrigger.sort();
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return null;
}

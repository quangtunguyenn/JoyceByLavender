"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Khởi tạo hiệu ứng khai báo bằng data-attribute trong toàn trang:
 *  [data-reveal="up|left|right|zoom"] [data-delay]   – hiện dần khi vào khung nhìn (chạy 1 lần)
 *  [data-words]                                      – trượt từng từ lên (1 lần)
 *  [data-clip]                                       – ảnh mở màn (clip-path) khi vào khung nhìn (1 lần)
 *  [data-scrub]                                      – chữ sáng dần theo cuộn
 *  [data-parallax="0.2"]                             – parallax ảnh trong khung overflow-hidden
 *
 * Các hiệu ứng "chạy một lần" dùng IntersectionObserver thay vì ScrollTrigger: hàng trăm phần tử
 * không phải đo lại vị trí mỗi lần refresh → giảm mạnh thời gian chặn luồng chính (TBT).
 * Chỉ hiệu ứng gắn với vị trí cuộn (scrub) mới dùng ScrollTrigger.
 */
export function ScrollEffects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          (e.target as HTMLElement & { __play?: () => void }).__play?.();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    const watch = (el: HTMLElement, play: () => void) => {
      (el as HTMLElement & { __play?: () => void }).__play = play;
      io.observe(el);
    };

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "up";
        const from: gsap.TweenVars =
          kind === "left" ? { x: -60 } : kind === "right" ? { x: 60 } : kind === "zoom" ? { scale: 0.92 } : { y: 46 };
        gsap.set(el, { ...from, opacity: 0 });
        watch(el, () => {
          gsap.to(el, { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.2, ease: "power3.out", delay: Number(el.dataset.delay || 0), clearProps: "transform" });
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const inner = el.querySelectorAll(".word-inner");
        gsap.set(inner, { yPercent: 115, rotate: 4 });
        watch(el, () => {
          gsap.to(inner, { yPercent: 0, rotate: 0, duration: 1.1, ease: "power4.out", stagger: 0.07, delay: Number(el.dataset.delay || 0) });
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.set(el, { clipPath: "inset(14% 14% 14% 14% round 999px 999px 0 0)" });
        watch(el, () => {
          gsap.to(el, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0 0)", ease: "power2.out", duration: 1.6 });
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
    });

    // Một lần refresh duy nhất sau khi trang + font đã sẵn sàng
    let done = false;
    const refresh = () => {
      if (done) return;
      done = true;
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const fonts = document.fonts?.ready ?? Promise.resolve();
    if (document.readyState === "complete") fonts.then(refresh);
    else window.addEventListener("load", () => fonts.then(refresh), { once: true });

    return () => {
      done = true;
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}

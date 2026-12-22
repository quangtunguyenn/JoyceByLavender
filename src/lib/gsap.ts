"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hiệu ứng được CHỦ ĐÍCH luôn chạy: không đọc `prefers-reduced-motion`
 * (theo yêu cầu khách hàng). GSAP / Lenis mặc định không tự tắt theo media query này.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

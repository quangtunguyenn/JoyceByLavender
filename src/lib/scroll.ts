"use client";

import type Lenis from "lenis";

let instance: Lenis | null = null;
/** Mỗi nơi khoá cuộn có một "chủ" riêng – gọi lock/unlock lặp lại (StrictMode, unmount) không bao giờ làm lệch bộ đếm. */
const owners = new Set<string>();

export function setLenis(l: Lenis | null) {
  instance = l;
  if (l && owners.size > 0) l.stop();
}
export function getLenis() {
  return instance;
}

function apply() {
  if (owners.size > 0) {
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    document.documentElement.style.overflow = "";
    instance?.start();
  }
}

/** Khoá / mở cuộn trang (preloader, menu mobile, lightbox). */
export function lockScroll(owner = "default") {
  owners.add(owner);
  apply();
}
export function unlockScroll(owner = "default") {
  owners.delete(owner);
  apply();
}
/** Cứu hộ: mở khoá mọi thứ (dùng khi có sự cố khiến trang không cuộn được). */
export function unlockAllScroll() {
  owners.clear();
  apply();
}

export function scrollToTarget(target: string | HTMLElement | number, offset = -72) {
  // force: vẫn cuộn được ngay cả khi menu mobile vừa đóng và Lenis chưa kịp start lại
  if (instance) instance.scrollTo(target as never, { offset, duration: 1.6, force: true });
  else if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

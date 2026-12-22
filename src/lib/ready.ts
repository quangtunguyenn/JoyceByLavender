"use client";

/** Tín hiệu "preloader đã xong" để Hero bắt đầu timeline vào cảnh. */
let ready = false;
const listeners = new Set<() => void>();

export function markReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
  listeners.clear();
}
export function onReady(cb: () => void) {
  if (ready) cb();
  else listeners.add(cb);
  return () => listeners.delete(cb);
}

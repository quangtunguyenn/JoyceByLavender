"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string };

type Props = {
  name: string;
  label: string;
  placeholder: string;
  options: readonly Option[];
  error?: string;
  className?: string;
};

/**
 * Select tuỳ biến (thay cho <select> gốc của trình duyệt để đồng bộ màu sắc và font).
 * Có input ẩn cùng tên nên FormData / form submit hoạt động như bình thường; hỗ trợ bàn phím.
 */
export function Select({ name, label, placeholder, options, error, className }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("touchstart", onDown); };
  }, [open]);

  const choose = (i: number) => { setValue(options[i].value); setActive(i); setOpen(false); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    }
  };

  return (
    <div ref={root} className={cn("relative", className)}>
      <input type="hidden" name={name} value={value} />
      <span id={`${id}-l`} className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.2em] text-brown">{label}</span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-l`}
        aria-invalid={!!error}
        onClick={() => { setActive(Math.max(0, options.findIndex((o) => o.value === value))); setOpen((o) => !o); }}
        onKeyDown={onKeyDown}
        className={cn(
          "flex w-full items-center justify-between gap-3 border-0 border-b bg-transparent px-0 pb-2.5 pt-8 text-left text-[15px] outline-none transition-colors",
          open ? "border-brown" : "border-brown/30 focus-visible:border-brown",
          current ? "text-ink" : "text-mocha/70",
        )}
      >
        <span className="truncate">{current ? current.label : placeholder}</span>
        <svg aria-hidden viewBox="0 0 12 8" className={cn("h-2 w-3 shrink-0 text-brown transition-transform duration-300", open && "rotate-180")}>
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-l`}
        className={cn(
          "absolute left-0 top-full z-30 mt-1 max-h-72 w-full min-w-[min(21rem,86vw)] origin-top overflow-y-auto border border-brown/15 bg-cream py-2 shadow-[0_24px_60px_-20px_rgba(60,35,12,0.35)] transition-all duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        {options.map((o, i) => {
          const selected = o.value === value;
          return (
            <li
              key={o.value}
              role="option"
              aria-selected={selected}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 px-5 py-3 font-display text-[1.2rem] font-medium leading-snug transition-colors",
                active === i ? "bg-champagne/60 text-brown" : "text-ink/85",
                selected && "text-brown",
              )}
            >
              <span>{o.label}</span>
              {selected && <span aria-hidden className="text-sm text-gold">✓</span>}
            </li>
          );
        })}
      </ul>
      <p id={`${id}-err`} className="mt-1 min-h-4 text-xs text-red-700">{error}</p>
    </div>
  );
}

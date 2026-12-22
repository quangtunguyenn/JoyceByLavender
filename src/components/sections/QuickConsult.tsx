"use client";

import { useState } from "react";
import { bookingSchema, type BookingInput } from "@/lib/validators/booking";
import { submitBooking } from "@/lib/api/booking";
import { cn } from "@/lib/cn";

export type QuickService = { value: BookingInput["service"]; label: string };

type Props = {
  options: QuickService[];
  /** Chỉ số dịch vụ đang chọn – được chia sẻ với 4 khung ảnh hero. */
  selected: number;
  onSelect: (i: number) => void;
};

type Status = "idle" | "submitting" | "success" | "error";

const input =
  "w-full border-0 border-b border-brown/30 bg-transparent px-0 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-mocha/60 focus:border-brown";

/** Form tư vấn nhanh dưới 4 khung ảnh hero: dùng chung schema + API với form đặt lịch chính. */
export function QuickConsult({ options, selected, onSelect }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = bookingSchema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      service: options[selected].value,
      message: "Tư vấn nhanh từ trang chủ",
      website: fd.get("website") ?? "",
    });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as "name" | "phone";
        if ((k === "name" || k === "phone") && !next[k]) next[k] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("submitting");
    const res = await submitBooking(parsed.data);
    if (res.ok) setStatus("success");
    else {
      setStatus("error");
      setMsg(res.message);
    }
  }

  return (
    <div data-h-fade className="relative z-20 mx-auto mt-10 max-w-4xl bg-cream/95 p-6 shadow-[0_30px_80px_-30px_rgba(60,35,12,0.45)] ring-1 ring-brown/10 backdrop-blur md:mt-14 md:p-9">
      {status === "success" ? (
        <div role="status" className="py-6 text-center">
          <p className="font-display text-4xl italic text-gold md:text-5xl">Cảm ơn bạn</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-mocha">Joyce đã nhận thông tin và sẽ gọi lại tư vấn {options[selected].label.toLowerCase()} trong thời gian sớm nhất.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-5 text-[11px] uppercase tracking-[0.24em] text-brown underline underline-offset-8">Gửi yêu cầu khác</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <div className="flex flex-col items-center justify-between gap-1 text-center md:flex-row md:text-left">
            <h2 className="font-display text-2xl text-brown md:text-3xl">Nhận tư vấn nhanh</h2>
            <p className="text-xs text-mocha md:text-sm">Để lại số điện thoại – Joyce gọi lại trong ngày.</p>
          </div>

          <div role="radiogroup" aria-label="Dịch vụ quan tâm" className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {options.map((o, i) => (
              <button
                key={o.value + i}
                type="button"
                role="radio"
                aria-checked={selected === i}
                onClick={() => onSelect(i)}
                className={cn(
                  "border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                  selected === i ? "border-brown bg-brown text-cream" : "border-brown/25 text-mocha hover:border-brown hover:text-brown",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid items-start gap-x-6 gap-y-2 md:grid-cols-[1fr_1fr_auto]">
            <div>
              <input name="name" type="text" autoComplete="name" placeholder="Họ và tên" aria-label="Họ và tên" aria-invalid={!!errors.name} className={input} />
              <p className="min-h-4 pt-1 text-xs text-red-700">{errors.name}</p>
            </div>
            <div>
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Số điện thoại / Zalo" aria-label="Số điện thoại" aria-invalid={!!errors.phone} className={input} />
              <p className="min-h-4 pt-1 text-xs text-red-700">{errors.phone}</p>
            </div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-1 inline-flex h-[50px] w-full items-center justify-center bg-brown px-8 text-[11px] font-medium uppercase tracking-[0.22em] text-cream transition-colors hover:bg-ink disabled:opacity-60 md:w-auto"
            >
              {status === "submitting" ? "Đang gửi..." : "Gửi ngay"}
            </button>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          {status === "error" && <p role="alert" className="mt-2 text-sm text-red-700">{msg}</p>}
        </form>
      )}
    </div>
  );
}

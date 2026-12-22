"use client";

import { useState } from "react";
import { bookingSchema, SERVICE_OPTIONS, type BookingInput } from "@/lib/validators/booking";
import { submitBooking } from "@/lib/api/booking";
import { Button, Arrow } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<keyof BookingInput, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const field =
  "peer w-full border-0 border-b border-brown/30 bg-transparent px-0 pb-2.5 pt-6 text-[15px] text-ink outline-none transition-colors placeholder-transparent focus:border-brown";
const label =
  "pointer-events-none absolute left-0 top-6 origin-left text-sm text-mocha transition-all duration-300 peer-focus:-translate-y-5 peer-focus:scale-[0.78] peer-focus:text-brown peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-[0.78]";

export function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    const parsed = bookingSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof BookingInput;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("submitting");
    const res = await submitBooking(parsed.data);
    if (res.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setServerMsg(res.message);
      if (res.fieldErrors) {
        const next: Errors = {};
        for (const [k, v] of Object.entries(res.fieldErrors)) if (v?.[0]) next[k as keyof BookingInput] = v[0];
        setErrors(next);
      }
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center bg-cream p-10 text-center">
        <span className="font-display text-6xl italic text-gold">Cảm ơn bạn</span>
        <p className="mt-5 max-w-sm text-mocha">Joyce đã nhận được yêu cầu và sẽ liên hệ lại với bạn trong thời gian sớm nhất để xác nhận lịch hẹn.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-[11px] uppercase tracking-[0.24em] text-brown underline underline-offset-8">Gửi yêu cầu khác</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7 bg-cream p-7 md:p-10">
      <div>
        <h3 className="font-display text-3xl text-brown md:text-4xl">Đặt lịch tư vấn & thử váy</h3>
        <p className="mt-2 text-sm text-mocha">Để lại thông tin, Joyce sẽ gọi xác nhận trong ngày.</p>
      </div>

      <div className="relative">
        <input id="name" name="name" type="text" autoComplete="name" placeholder="Họ và tên" aria-invalid={!!errors.name} aria-describedby="name-err" className={field} />
        <label htmlFor="name" className={label}>Họ và tên *</label>
        <p id="name-err" className="mt-1 min-h-4 text-xs text-red-700">{errors.name}</p>
      </div>

      <div className="relative">
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Số điện thoại / Zalo" aria-invalid={!!errors.phone} aria-describedby="phone-err" className={field} />
        <label htmlFor="phone" className={label}>Số điện thoại / Zalo *</label>
        <p id="phone-err" className="mt-1 min-h-4 text-xs text-red-700">{errors.phone}</p>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <Select name="service" label="Dịch vụ quan tâm *" placeholder="Chọn dịch vụ" options={SERVICE_OPTIONS} error={errors.service} />
        <div className="relative">
          <label htmlFor="date" className="absolute left-0 top-0 text-[11px] uppercase tracking-[0.2em] text-brown">Ngày mong muốn</label>
          <input id="date" name="date" type="date" min={today} className={cn(field, "min-w-0 !pt-8")} />
          <p className="mt-1 min-h-4 text-xs text-red-700">{errors.date}</p>
        </div>
      </div>

      <div className="relative">
        <textarea id="message" name="message" rows={3} placeholder="Lời nhắn" className={cn(field, "resize-none")} />
        <label htmlFor="message" className={label}>Lời nhắn</label>
      </div>

      {/* Honeypot chống bot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {/* Điều khoản – chỉ mang tính tượng trưng: bấm không có tác dụng gì */}
      <div className="grid grid-cols-[26px_1fr] items-start gap-x-4 gap-y-5 border-t border-brown/20 pt-6">
        <button type="button" aria-label="Đồng ý điều khoản" onClick={(e) => e.preventDefault()} className="mt-0.5 h-[26px] w-[26px] shrink-0 border border-ink/80 bg-cream" />
        <div>
          <p className="text-sm leading-relaxed text-ink/80">Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</p>
          <button type="button" onClick={(e) => e.preventDefault()} className="mt-3 border-b border-ink/70 pb-1 text-left text-sm text-ink/80">Điều khoản và chính sách riêng tư</button>
        </div>
        {/* Thẳng hàng với cột chữ điều khoản (cùng bố cục trên mobile và desktop) */}
        <div className="col-start-2">
          <Button type="submit" disabled={status === "submitting"} className="!px-7">
            {status === "submitting" ? "Đang gửi..." : <>Gửi yêu cầu <Arrow /></>}
          </Button>
        </div>
      </div>

      {status === "error" && <p role="alert" className="text-sm text-red-700">{serverMsg}</p>}
    </form>
  );
}

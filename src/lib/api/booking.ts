import type { BookingInput } from "@/lib/validators/booking";

export type BookingResult =
  | { ok: true; id: string }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof BookingInput, string[]>> };

/** Client -> Route Handler. Đổi URL/endpoint ở đây khi tách backend riêng. */
export async function submitBooking(data: BookingInput): Promise<BookingResult> {
  try {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = (await res.json()) as BookingResult;
    return json;
  } catch {
    return { ok: false, message: "Không thể kết nối. Vui lòng thử lại hoặc gọi trực tiếp cho Joyce." };
  }
}

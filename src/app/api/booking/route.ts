import { NextResponse } from "next/server";
import { z } from "zod";
import { bookingSchema } from "@/lib/validators/booking";
import { createBooking } from "@/server/booking/service";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Vui lòng kiểm tra lại thông tin.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot bị điền -> bot. Trả về thành công giả để không lộ cơ chế.
  if (parsed.data.website) return NextResponse.json({ ok: true, id: "ignored" });

  const record = await createBooking(parsed.data);
  return NextResponse.json({ ok: true, id: record.id });
}

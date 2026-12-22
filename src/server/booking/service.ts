import type { BookingInput } from "@/lib/validators/booking";
import { getBookingRepository } from "./repository";

/** Nghiệp vụ đặt lịch. Thêm gửi email / Zalo OA / Google Sheet tại đây. */
export async function createBooking(input: BookingInput) {
  const record = await getBookingRepository().create(input);
  // TODO(backend): thông báo cho tư vấn viên (email, Zalo OA, Telegram...).
  return record;
}

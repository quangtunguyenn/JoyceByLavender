import type { BookingInput } from "@/lib/validators/booking";

export type BookingRecord = BookingInput & { id: string; createdAt: string };

/**
 * Cổng lưu trữ. Hiện dùng bản in-memory/log để chạy được ngay;
 * khi có backend thật chỉ cần viết thêm một implementation (Prisma/Drizzle/Supabase...)
 * và đổi trong `getBookingRepository`.
 */
export interface BookingRepository {
  create(input: BookingInput): Promise<BookingRecord>;
}

const memory: BookingRecord[] = [];

const memoryRepository: BookingRepository = {
  async create(input) {
    const record: BookingRecord = { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    memory.push(record);
    console.info("[booking] new request", { id: record.id, service: record.service });
    return record;
  },
};

export function getBookingRepository(): BookingRepository {
  return memoryRepository;
}

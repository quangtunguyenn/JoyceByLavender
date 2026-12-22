import { z } from "zod";

export const SERVICE_OPTIONS = [
  { value: "wedding-photo", label: "Chụp ảnh cưới (studio / ngoại cảnh)" },
  { value: "dress", label: "Thuê & tư vấn váy cưới" },
  { value: "makeup", label: "Trang điểm cô dâu" },
  { value: "reportage", label: "Phóng sự cưới" },
  { value: "package", label: "Gói cưới trọn gói" },
] as const;

const SERVICE_VALUES = SERVICE_OPTIONS.map((s) => s.value) as [
  (typeof SERVICE_OPTIONS)[number]["value"],
  ...(typeof SERVICE_OPTIONS)[number]["value"][],
];

const VN_PHONE = /^(0|\+?84)(3|5|7|8|9)\d{8}$/;

/** Schema dùng chung cho client (validate form) và server (route handler). */
export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80, "Họ tên quá dài"),
  phone: z
    .string()
    .trim()
    .refine((v) => VN_PHONE.test(v.replace(/[\s.\-]/g, "")), "Số điện thoại chưa hợp lệ"),
  service: z.enum(SERVICE_VALUES, { message: "Vui lòng chọn dịch vụ" }),
  date: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Ngày không hợp lệ")
    .optional(),
  message: z.string().trim().max(1000, "Tối đa 1000 ký tự").optional(),
  /** Honeypot: người dùng thật không bao giờ điền trường này. */
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

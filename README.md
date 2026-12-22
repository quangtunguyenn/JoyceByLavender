# Joyce by Lavender – Landing page (Next.js)

Landing page studio cưới Cần Thơ. Next.js (App Router) + TypeScript + Tailwind v4 + GSAP ScrollTrigger + Lenis.
Frontend và backend cùng nằm trong một dự án Next.js (Route Handlers).

## Chạy dự án
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run images     # tối ưu lại ảnh từ assets-src/photos -> public/images + src/content/image-manifest.ts
```

## Cấu trúc
```
src/
  app/                  layout, page, SEO (robots/sitemap/manifest), api/booking/route.ts
  components/
    layout/             Header, MobileMenu, Preloader, Footer, FloatingContact (Zalo/Phone/Messenger/FB), SideNav
    sections/           Hero, About, Services, Collection, Gallery(+Lightbox), Quote, Process, FreeFitting, Contact, BookingForm
    ui/                 Button, Photo (next/image + blur), Words/ScrubText, SectionHead, Icons
    providers/          SmoothScroll (Lenis), ScrollEffects (hiệu ứng khai báo bằng data-attribute)
  content/              site.ts (thông tin khách), sections.ts (nội dung), image-manifest.ts (sinh tự động)
  lib/                  gsap, scroll, validators/booking.ts (zod dùng chung client+server), api/booking.ts (client fetch)
  server/booking/       service.ts + repository.ts  <- điểm cắm backend thật
assets-src/             ảnh gốc, logo gốc (không commit)
```

## Tích hợp backend sau này
- Form gửi tới `POST /api/booking` (đã validate bằng zod, có honeypot).
- Lưu trữ: thay `memoryRepository` trong `src/server/booking/repository.ts` bằng DB (Prisma/Drizzle/Supabase…).
- Thông báo (email/Zalo OA/Telegram): thêm vào `src/server/booking/service.ts`.
- Biến môi trường: xem `.env.example`.

## Chuyển động
Hiệu ứng **luôn chạy**, không phụ thuộc `prefers-reduced-motion` (theo yêu cầu khách). Không thêm media query đó vào CSS/JS.

## Lưu ý nội dung
- Tên mẫu váy ở `src/content/sections.ts` là tên mô tả tạm; thay bằng tên thật của tiệm.
- Địa chỉ dùng "P. Tân An" (khớp Google Maps và poster); nguồn công khai còn ghi "P. Cái Khế" – cần khách xác nhận.
- Checkbox và liên kết "Điều khoản và chính sách riêng tư" chỉ mang tính tượng trưng (bấm không có tác dụng).

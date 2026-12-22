import Link from "next/link";

export default function NotFound() {
  return (
    <main className="silk flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4 text-6xl">Trang không tồn tại</h1>
      <Link href="/" className="mt-8 border-b border-brown pb-1 text-sm uppercase tracking-[0.2em] text-brown">Về trang chủ</Link>
    </main>
  );
}

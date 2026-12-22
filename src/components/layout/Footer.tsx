import Image from "next/image";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream/80">
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image src="/brand/logo.png" alt={site.name} width={900} height={531} className="h-auto w-[170px] brightness-0 invert" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
              Studio cưới tại Cần Thơ – váy cưới, makeup và ảnh cưới trong một câu chuyện trọn vẹn, nhẹ nhàng và lãng mạn.
            </p>
          </div>
          {/* Khám phá & Liên hệ: cùng một hàng ngay cả trên mobile */}
          <div className="grid grid-cols-2 items-start gap-x-6 gap-y-10 md:contents">
          <div>
            <p className="eyebrow !text-gold">Khám phá</p>
            <ul className="mt-6 space-y-3 text-sm">
              {[...nav.left, ...nav.right].map((n) => (
                <li key={n.href}><a href={n.href} className="transition-colors hover:text-champagne">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-gold">Liên hệ</p>
            <ul className="mt-6 space-y-3 text-sm">
              {site.phones.map((p) => (
                <li key={p.number}><a href={`tel:${p.number}`} className="hover:text-champagne">{p.display} <span className="text-cream/45">({p.name})</span></a></li>
              ))}
              <li><a href={`mailto:${site.email}`} className="break-all hover:text-champagne">{site.email}</a></li>
              <li>{site.address}</li>
              <li>{site.hours}</li>
            </ul>
          </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-7 text-xs text-cream/45 sm:flex-row sm:items-center md:pr-20">
          <p>© {new Date().getFullYear()} {site.name}. Bảo lưu mọi quyền.</p>
          <a href="#top" className="uppercase tracking-[0.24em] hover:text-champagne">Lên đầu trang ↑</a>
        </div>
      </div>
    </footer>
  );
}

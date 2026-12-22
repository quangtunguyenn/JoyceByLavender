import { Photo } from "@/components/ui/Photo";
import { Words } from "@/components/ui/Words";
import { Button, Arrow } from "@/components/ui/Button";
import { site } from "@/content/site";

const included = [
  { no: "01", title: "Makeup", text: "Lớp nền mỏng nhẹ, bền cả ngày, đồng bộ với váy và phong cách." },
  { no: "02", title: "Phóng sự cưới", text: "Trọn vẹn khoảnh khắc thật: vu quy, lễ cưới, tiệc và những nụ cười bất chợt." },
  { no: "03", title: "Pre wedding", text: "Studio hoặc ngoại cảnh, concept xây riêng theo câu chuyện của hai bạn." },
  { no: "04", title: "Váy cưới", text: "Bộ sưu tập sang trọng, thử cùng stylist để chọn dáng hợp nhất." },
] as const;

export function Package() {
  return (
    <section id="package" className="relative isolate overflow-hidden bg-ink py-28 text-cream md:py-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo k="report-ballroom" alt="" fill sizes="100vw" className="opacity-[0.14] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      {/* chữ viền chạy nền – luôn chạy */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-10 -z-10 overflow-hidden md:top-16">
        <div className="flex w-max animate-marquee whitespace-nowrap [animation-duration:70s]">
          {[0, 1].map((n) => (
            <span key={n} className="text-outline px-6 font-display text-[clamp(6rem,18vw,16rem)] italic leading-none">
              Joyce by Lavender · Joyce by Lavender · Joyce by Lavender ·{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow !text-champagne" data-reveal>Gói dịch vụ</p>
          <Words as="h2" text="Trọn gói ngày cưới" className="mt-5 block font-display text-[clamp(2.6rem,7vw,6rem)] leading-none text-cream" />
          <div className="mt-10 flex items-baseline justify-center gap-3 md:mt-14" data-reveal="zoom">
            <span className="font-display text-xl italic text-champagne md:text-3xl">Từ</span>
            <span className="font-display text-[clamp(3.4rem,13vw,10.5rem)] font-medium leading-none tracking-tight text-champagne">
              {site.priceFrom}<span className="text-[0.55em]">đ</span>
            </span>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 gap-px md:mt-28 md:grid-cols-2 lg:grid-cols-4">
          {included.map((it, i) => (
            <li key={it.no} data-reveal data-delay={i * 0.1} className="border-t border-cream/15 py-8 lg:border-l lg:border-t-0 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <span className="font-display text-4xl italic text-gold">{it.no}</span>
              <h3 className="mt-4 font-display text-2xl text-cream md:text-[1.7rem]">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">{it.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-center gap-6 text-center md:mt-20" data-reveal>
          <Button href="#contact" variant="light">Nhận tư vấn gói cưới <Arrow /></Button>
          <p className="text-sm text-cream/55">
            {site.phones.map((p, i) => (
              <span key={p.number}>
                {i > 0 && " · "}
                <a href={`tel:${p.number}`} className="transition-colors hover:text-champagne">{p.display} ({p.name})</a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

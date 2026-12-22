import { Photo } from "@/components/ui/Photo";
import { Button, Arrow } from "@/components/ui/Button";
import { Words } from "@/components/ui/Words";
import { usp } from "@/content/sections";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.8fr_1.1fr_0.9fr] lg:gap-14 xl:gap-20">
        <div className="min-w-0 lg:pt-6">
          <p className="eyebrow" data-reveal>Về Joyce by Lavender</p>
          <Words as="h2" text="Một nơi cho trọn ngày cưới" className="h-display mt-5 block text-[clamp(2.4rem,4.4vw,4rem)]" />
          <p className="mt-7 text-mocha" data-reveal>
            Tại Cần Thơ, Joyce kết hợp bộ sưu tập váy cưới sang trọng, dịch vụ trang điểm và chụp ảnh cưới thành một hành trình liền mạch – để bạn chỉ cần tận hưởng ngày vui của mình.
          </p>
          <p className="mt-6 text-sm text-mocha/80" data-reveal>{site.address}<br />Mở cửa {site.hours}</p>
          <div className="mt-8" data-reveal><Button href="#services" variant="outline">Khám phá dịch vụ <Arrow /></Button></div>
        </div>

        <figure className="relative mx-auto w-full min-w-0 max-w-[560px]">
          <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-brown/25" />
          <div className="relative aspect-[4/5] overflow-hidden shadow-[0_40px_90px_rgba(94,52,16,0.2)]">
            <div data-parallax="0.08" className="absolute inset-x-0 -inset-y-[9%]">
              <Photo k="store-front" alt="Mặt tiền tiệm cưới Joyce by Lavender tại Ung Văn Khiêm, Cần Thơ" fill priority={false} sizes="(min-width:1024px) 560px, 90vw" />
            </div>
          </div>
          <figcaption className="relative mt-7 text-center font-display text-lg italic text-mocha">Joyce by Lavender · 71–73 Ung Văn Khiêm, Cần Thơ</figcaption>
        </figure>

        <ul className="min-w-0 border-b border-brown/15 lg:mt-6">
          {usp.map((u, i) => (
            <li key={u.k} data-reveal data-delay={i * 0.12} className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-brown/15 py-7">
              <span className="font-display text-4xl italic text-gold">{u.k}</span>
              <div>
                <h3 className="font-display text-2xl text-brown">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mocha">{u.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

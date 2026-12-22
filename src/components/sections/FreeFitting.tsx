import { Photo } from "@/components/ui/Photo";
import { Words } from "@/components/ui/Words";
import { Button, Arrow } from "@/components/ui/Button";

export function FreeFitting() {
  return (
    <section className="container-x pb-24 md:pb-36">
      <div className="relative isolate grid overflow-hidden bg-champagne md:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center px-7 py-14 md:px-14 md:py-20 lg:px-20">
          <p className="eyebrow" data-reveal>Ưu đãi dành cho bạn</p>
          <Words as="h2" text="Thử váy cưới miễn phí" className="h-display mt-5 block text-[clamp(2.4rem,5vw,4.2rem)]" />
          <p className="mt-6 max-w-md text-mocha" data-reveal>
            Không phụ thu. Không mất phí. Chỉ cần đặt lịch – stylist của Joyce sẽ chuẩn bị sẵn những mẫu váy hợp với bạn.
          </p>
          <div className="mt-9" data-reveal>
            <Button href="#contact">Đặt lịch thử váy <Arrow /></Button>
          </div>
        </div>
        <div className="relative min-h-[320px] md:min-h-[460px]">
          <div data-parallax="0.1" className="absolute inset-x-0 -inset-y-[12%]">
            <Photo k="gown-rack" alt="Dãy váy cưới tại tiệm Joyce bên rèm cửa nắng" fill sizes="(min-width:768px) 50vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

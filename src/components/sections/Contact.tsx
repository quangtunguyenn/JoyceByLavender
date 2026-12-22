import { site } from "@/content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { BookingForm } from "./BookingForm";

const row = "border-t border-brown/15 py-5";

export function Contact() {
  return (
    <section id="contact" className="silk relative py-24 md:py-36">
      <div className="container-x">
        <SectionHead eyebrow="Liên hệ" title="Hẹn gặp bạn tại Joyce" intro="Ghé tiệm thử váy, trò chuyện cùng stylist hoặc để lại thông tin để được tư vấn gói dịch vụ phù hợp." />

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="min-w-0 space-y-10" data-reveal="left">
            <div>
              <div className={row}>
                <p className="eyebrow">Địa chỉ</p>
                <p className="mt-2 font-display text-2xl text-brown">{site.address}</p>
              </div>
              <div className={row}>
                <p className="eyebrow">Điện thoại / Zalo</p>
                <div className="mt-2 flex flex-wrap gap-x-8 gap-y-1">
                  {site.phones.map((p) => (
                    <a key={p.number} href={`tel:${p.number}`} className="font-display text-2xl text-brown hover:text-gold">
                      {p.display} <span className="font-sans text-xs tracking-wide text-mocha">({p.name})</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className={row}>
                <p className="eyebrow">Giờ mở cửa</p>
                <p className="mt-2 font-display text-2xl text-brown">{site.hours}</p>
              </div>
              <div className={`${row} border-b`}>
                <p className="eyebrow">Email</p>
                <a href={`mailto:${site.email}`} className="mt-2 block break-all font-display text-xl text-brown hover:text-gold md:text-2xl">{site.email}</a>
              </div>
            </div>

            <div className="relative overflow-hidden bg-champagne">
              <iframe
                title="Bản đồ Joyce by Lavender"
                src={site.maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[300px] w-full border-0 grayscale-[35%] sepia-[20%] md:h-[340px]"
              />
              <a href={site.maps.link} target="_blank" rel="noopener noreferrer" className="absolute bottom-3 left-3 bg-cream px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brown shadow transition-colors hover:bg-brown hover:text-cream">
                Chỉ đường
              </a>
            </div>
          </div>

          <div className="relative min-w-0 shadow-[0_30px_80px_rgba(94,52,16,0.12)]" data-reveal="right">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import { FacebookIcon, MessengerIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";

const item = "relative flex h-12 w-12 items-center justify-center drop-shadow-[0_4px_10px_rgba(42,24,11,0.22)] transition-transform duration-300 hover:scale-110 sm:h-[52px] sm:w-[52px]";

/** Cụm nút liên hệ cố định góc phải dưới – không khung nền, chỉ icon. */
export function FloatingContact() {
  return (
    <aside aria-label="Liên hệ nhanh" className="fixed bottom-4 right-3 z-40 flex flex-col items-center gap-1.5 sm:bottom-6 sm:right-5">
      <a href={`tel:${site.phone}`} aria-label={`Gọi ${site.phoneDisplay}`} className={item}>
        <span className="absolute inset-[6px] animate-pulse-ring rounded-full bg-white" aria-hidden />
        <PhoneIcon className="relative h-7 w-7" />
      </a>
      <a href={site.social.zalo} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className={item}>
        <ZaloIcon className="h-9 w-9" />
      </a>
      <a href={site.social.messenger} target="_blank" rel="noopener noreferrer" aria-label="Chat Messenger" className={item}>
        <MessengerIcon className="h-9 w-9" />
      </a>
      <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Joyce by Lavender" className={item}>
        <FacebookIcon className="h-9 w-9" />
      </a>
    </aside>
  );
}

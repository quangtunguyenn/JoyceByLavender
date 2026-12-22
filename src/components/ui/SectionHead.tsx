import { Words } from "./Words";
import { cn } from "@/lib/cn";

export function SectionHead({ eyebrow, title, intro, align = "center", className }: { eyebrow: string; title: string; intro?: string; align?: "center" | "left"; className?: string }) {
  return (
    <header className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "", className)}>
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <Words as="h2" text={title} className="h-display mt-5 block text-[clamp(2.4rem,6vw,4.75rem)]" />
      {intro && (
        <p className="mt-6 text-[15px] leading-relaxed text-mocha md:text-base" data-reveal data-delay="0.15">
          {intro}
        </p>
      )}
    </header>
  );
}

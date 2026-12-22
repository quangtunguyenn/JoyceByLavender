import { cn } from "@/lib/cn";

/** Tách từ để ScrollEffects trượt từng từ lên (mask). `data-words` là hook. */
export function Words({ text, className, as: Tag = "span", delay }: { text: string; className?: string; as?: React.ElementType; delay?: number }) {
  return (
    <Tag className={className} data-words data-delay={delay}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i} className="word-mask">
            <span className="word-inner">{w}&nbsp;</span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Đoạn văn sáng dần theo cuộn trang. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn(className)} data-scrub>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i} className="sw inline-block opacity-100">
            {w}&nbsp;
          </span>
        ))}
      </span>
    </p>
  );
}

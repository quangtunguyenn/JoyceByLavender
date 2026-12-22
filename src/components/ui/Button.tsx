import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  variant?: "solid" | "outline" | "light";
  className?: string;
  children: React.ReactNode;
  external?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-500 focus-visible:outline-offset-4";
const variants = {
  solid: "bg-brown text-cream hover:text-brown",
  outline: "border border-brown/40 text-brown hover:text-cream",
  light: "bg-cream text-brown hover:text-cream",
};
const fills = {
  solid: "bg-champagne",
  outline: "bg-brown",
  light: "bg-brown",
};

export function Button({ href, variant = "solid", className, children, external, ...rest }: Props) {
  const inner = (
    <>
      <span aria-hidden className={cn("absolute inset-0 -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-0", fills[variant])} />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </>
  );
  const cls = cn(base, variants[variant], className);
  if (href) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden width="22" height="10" viewBox="0 0 22 10" fill="none" className={cn("transition-transform duration-500 group-hover:translate-x-1", className)}>
      <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

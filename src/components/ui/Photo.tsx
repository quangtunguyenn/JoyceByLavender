import Image from "next/image";
import { IMG, type ImageKey } from "@/content/image-manifest";
import { cn } from "@/lib/cn";

type Props = {
  k: ImageKey;
  alt: string;
  sizes: string;
  /** fill: ảnh phủ kín phần tử cha (cha cần position + kích thước). Mặc định theo tỉ lệ gốc. */
  fill?: boolean;
  priority?: boolean;
  className?: string;
  /** Vị trí crop khi fill, vd "50% 20%" */
  position?: string;
};

export function Photo({ k, alt, sizes, fill, priority, className, position }: Props) {
  /* eslint-disable jsx-a11y/alt-text -- alt luôn được truyền qua props */
  const img = IMG[k];
  const common = {
    src: img.src,
    alt,
    sizes,
    priority,
    placeholder: "blur" as const,
    blurDataURL: img.blur,
    quality: 78,
  };
  if (fill) {
    return <Image {...common} fill className={cn("object-cover", className)} style={position ? { objectPosition: position } : undefined} />;
  }
  return <Image {...common} width={img.width} height={img.height} className={cn("h-auto w-full", className)} />;
}

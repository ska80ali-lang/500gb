import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ImageSlot } from "@/config/product";

type Props = {
  image: ImageSlot;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** Visible, clearly labelled placeholder for an image slot that has no file yet. */
export function ImagePlaceholder({ image, label, className = "" }: { image: ImageSlot; label?: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f5f5f7_0_14px,#efeff2_14px_28px)] p-6 text-center ${className}`}
      role="img"
      aria-label={image.alt}
    >
      <span className="grid size-11 place-items-center rounded-full bg-white text-muted shadow-sm">
        <ImageIcon aria-hidden className="size-5" />
      </span>
      {label && <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>}
      <span className={`max-w-xs text-sm font-medium leading-snug text-fg/80 ${label ? "hidden sm:block" : ""}`}>{image.replaceWith}</span>
      <span className="text-xs text-muted">
        Image placeholder · {image.width}×{image.height}
      </span>
    </div>
  );
}

/** next/image for a configured slot, or a labelled placeholder while `src` is empty. */
export function AssetImage({ image, sizes, className = "", priority = false }: Props) {
  if (!image.src) return <ImagePlaceholder image={image} className={className} />;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="h-full w-full max-w-full object-cover"
      />
    </div>
  );
}

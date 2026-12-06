import Image from "next/image";
import type { ImageSlot } from "@/config/product";

type Props = {
  image: ImageSlot;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * next/image wrapper for the configurable image slots. In development it shows
 * a small badge naming the file to replace, so placeholders are easy to find.
 */
export function AssetImage({ image, sizes, className = "", priority = false }: Props) {
  const showHint = process.env.NODE_ENV === "development";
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
      {showHint && (
        <span className="pointer-events-none absolute left-2 top-2 max-w-[90%] rounded-md bg-black/75 px-2 py-1 font-mono text-[11px] leading-tight text-accent-2">
          Placeholder · public{image.src}
          <br />
          <span className="text-white/70">{image.replaceWith}</span>
        </span>
      )}
    </div>
  );
}

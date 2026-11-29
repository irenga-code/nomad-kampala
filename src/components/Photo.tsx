import Image from "next/image";

// Optimised photo that fills its (positioned) parent. Serves AVIF/WebP at the right size via the Next image optimizer.
export default function Photo({ src, alt, sizes, priority, loading, className, style, quality = 72 }: {
  src: string; alt: string; sizes: string; priority?: boolean; loading?: "eager" | "lazy"; className?: string; style?: React.CSSProperties; quality?: number;
}) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : loading} className={className} style={style} quality={quality} />;
}

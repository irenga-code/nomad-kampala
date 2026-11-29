// next/image loader: serves the pre-built static WebP copies made by tools/make-variants.mjs.
export const IMAGE_WIDTHS = [384, 640, 1080, 1920] as const;

export function variantUrl(src: string, width: number) {
  if (!src.startsWith("/images/")) return src;
  const w = IMAGE_WIDTHS.find((b) => b >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/images/w/${w}/${src.slice("/images/".length)}.webp`;
}

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return variantUrl(src, width);
}

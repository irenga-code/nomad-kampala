// URL of a photo resized by the Next.js image optimiser (for plain <img> tags such as lightboxes).
// Widths must be one of Next's standard sizes (640, 750, 828, 1080, 1200, 1920 ...).
export const opt = (src: string, w = 1200, q = 75) =>
  src.startsWith("/images/") ? `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}` : src;

import { variantUrl } from "./image-loader";

// URL of a resized static copy of a photo (for plain <img> tags such as lightboxes).
export const opt = (src: string, w = 1200, _q?: number) => variantUrl(src, w);

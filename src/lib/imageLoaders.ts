import type { ImageLoaderProps } from "next/image";

/**
 * Vimeo serves its thumbnails at any width (the "-d_1280" in the URL), so card
 * stills ask Vimeo for the size the screen needs instead of always the 1280px one.
 * Non-Vimeo sources pass through unchanged.
 */
export function vimeoThumbLoader({ src, width }: ImageLoaderProps) {
  // Past 1920px Vimeo just sends its largest still, so don't ask for more
  return /i\.vimeocdn\.com\/video\//.test(src) ? src.replace(/-d_\d+(x\d+)?/, `-d_${Math.min(width, 1920)}`) : src;
}

export const isVimeoThumb = (src: string) => src.includes("i.vimeocdn.com/video/");

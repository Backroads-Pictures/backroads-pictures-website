import type { ImageLoaderProps } from "next/image";

/**
 * Vimeo serves its thumbnails at any width (the "-d_1280" in the URL), so card
 * stills ask Vimeo for the size the screen needs instead of always the 1280px one.
 * Non-Vimeo sources pass through unchanged.
 */
export function vimeoThumbLoader({ src, width }: ImageLoaderProps) {
  return /i\.vimeocdn\.com\/video\//.test(src) ? src.replace(/-d_\d+(x\d+)?/, `-d_${width}`) : src;
}

export const isVimeoThumb = (src: string) => src.includes("i.vimeocdn.com/video/");

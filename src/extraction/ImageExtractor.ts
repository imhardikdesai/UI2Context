import { MIN_ICON_SIZE } from "../shared/constants";
import { isElementVisible, resolveHref } from "../shared/utils";
import type { ImageInfo } from "../shared/types";

export function extractImages(root: Element): ImageInfo[] {
  const images = Array.from(root.querySelectorAll<HTMLImageElement>("img")).filter((img) => isElementVisible(img));

  const result: ImageInfo[] = [];
  for (const img of images) {
    const alt = img.alt?.trim() || "";
    const width = img.naturalWidth || img.getBoundingClientRect().width;
    const height = img.naturalHeight || img.getBoundingClientRect().height;
    const isDecorative = !alt && (width < MIN_ICON_SIZE || height < MIN_ICON_SIZE);
    if (isDecorative) continue;

    const src = img.currentSrc || img.src || "";
    result.push({
      alt,
      src: src.startsWith("data:") ? "[embedded image]" : resolveHref(src, location.href),
      width: Math.round(width) || undefined,
      height: Math.round(height) || undefined,
    });
  }
  return result;
}

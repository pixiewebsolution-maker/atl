// Tells whether the page behind a point on screen is dark, so text floating over the page (the
// company name above the navbar logo) can switch between dark and white. Elements inside `skip`
// (the header itself) are ignored. Photos are judged by their average brightness, worked out once
// per image on a tiny canvas.

const imageCache = new Map<string, number | null>();

function luminance(r: number, g: number, b: number) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function parseColor(value: string): [number, number, number, number] | null {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

// Average brightness of an image, or null when it is mostly transparent (look further down).
function imageLuminance(img: HTMLImageElement): number | null {
  const src = img.currentSrc || img.src;
  if (imageCache.has(src)) return imageCache.get(src)!;
  if (!img.complete || !img.naturalWidth) return 0.3;
  let result: number | null = 0.3;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 8;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (ctx) {
      ctx.drawImage(img, 0, 0, 8, 8);
      const d = ctx.getImageData(0, 0, 8, 8).data;
      let sum = 0;
      let weight = 0;
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3] / 255;
        sum += luminance(d[i], d[i + 1], d[i + 2]) * a;
        weight += a;
      }
      result = weight < 16 ? null : sum / weight;
    }
  } catch {
    // An image from another site can't be read; most of those are photos, so call it dark.
  }
  imageCache.set(src, result);
  return result;
}

function luminanceAt(x: number, y: number, skip: Element | null): number {
  for (const el of document.elementsFromPoint(x, y)) {
    if (skip?.contains(el)) continue;
    const style = getComputedStyle(el);
    if (Number(style.opacity) < 0.5 || style.visibility === "hidden") continue;
    if (el instanceof HTMLImageElement) {
      const lum = imageLuminance(el);
      if (lum !== null) return lum;
      continue;
    }
    if (el instanceof HTMLVideoElement || el instanceof HTMLIFrameElement) return 0.3;
    const bg = parseColor(style.backgroundColor);
    if (bg && bg[3] >= 0.5) return luminance(bg[0], bg[1], bg[2]);
    if (style.backgroundImage.includes("url(")) return 0.3;
  }
  return 1; // the page's white background
}

/** True when most of the given points sit over a dark part of the page. */
export function isDarkBehind(points: [number, number][], skip: Element | null) {
  const dark = points.filter(([x, y]) => luminanceAt(x, y, skip) < 0.5).length;
  return dark * 2 > points.length;
}

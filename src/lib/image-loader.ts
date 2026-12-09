/**
 * Static hosting has no image optimiser: serve the file as-is, prefixed with
 * the base path. The width query keeps Next's srcset entries distinct.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}

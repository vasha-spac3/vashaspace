import type { ImgHTMLAttributes } from "react";
export default function OptimizedImage({
  src,
  alt = "",
  sizes = "(max-width:760px) 90vw, 33vw",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const match = src?.match(/(.*\/media\/property-\d+)-\d+\.webp$/);
  if (!match) return <img src={src} alt={alt} {...props} />;
  const prefix = match[1];
  const set = (ext: string) =>
    [480, 800, 1200, 1800].map((w) => `${prefix}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={1800}
        height={1200}
        sizes={sizes}
        {...props}
      />
    </picture>
  );
}

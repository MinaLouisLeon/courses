// A product photo with WebP and JPEG, 400 and 800 pixels wide (milestone 1's responsive images, now a component).
import type { Product } from "../lib/types.ts";

interface Props {
  product: Pick<Product, "id">;
  size?: 400 | 800;
  sizes?: string;
  /** The first big image on a page loads at once; the rest wait until they're near the screen. */
  priority?: boolean;
  alt?: string;
  className?: string;
}

export function ProductImage({ product, size = 400, sizes = "(min-width: 1200px) 300px, (min-width: 576px) 50vw, 100vw", priority = false, alt = "", className }: Props) {
  const base = `/images/products/${product.id}`;
  return (
    <picture>
      <source type="image/webp" srcSet={`${base}-400.webp 400w, ${base}-800.webp 800w`} sizes={sizes} />
      <img
        src={`${base}-${size}.jpg`}
        srcSet={`${base}-400.jpg 400w, ${base}-800.jpg 800w`}
        sizes={sizes}
        alt={alt}
        width={size}
        height={size * 0.75}
        className={className}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
    </picture>
  );
}

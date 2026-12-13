/** Official product render (transparent WebP in /public/images/products). */
export function ProductImage({ id, className = "", alt = "", eager = false }: { id: string; className?: string; alt?: string; eager?: boolean }) {
  return (
    <img
      src={`/images/products/${id}.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

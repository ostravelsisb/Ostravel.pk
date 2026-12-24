/** Local photo from /public/images, stored as <name>-800.webp and <name>-1600.webp. */
export default function ResponsiveImage({ name, alt, className, sizes = "100vw", priority = false }) {
  return (
    <img
      src={`/images/${name}-1600.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}-1600.webp 1600w`}
      sizes={sizes}
      width="1600"
      height="900"
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}

/** Font Awesome icon (decorative by default). `name` is the fa-* class, e.g. "fa-headset". */
export function Icon({
  name,
  brand = false,
  className = "",
  label,
}: {
  name: string;
  brand?: boolean;
  className?: string;
  /** give a label only when the icon is the sole content of a control */
  label?: string;
}) {
  return (
    <i
      className={`${brand ? "fa-brands" : "fa-solid"} ${name} ${className}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}

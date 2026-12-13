import { useLang } from "../i18n";

/** Font Awesome icon (decorative unless `label` is given). `name` is the fa-* class. */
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

/**
 * Direction-aware arrow: "forward" points left in Persian (RTL) and right in English (LTR).
 * kind="arrow" for CTAs, kind="chevron" for list rows / slider controls.
 */
export function DirIcon({
  to = "forward",
  kind = "arrow",
  className = "",
  label,
}: {
  to?: "forward" | "back";
  kind?: "arrow" | "chevron";
  className?: string;
  label?: string;
}) {
  const { dir } = useLang();
  const pointsLeft = (dir === "rtl") === (to === "forward");
  return <Icon name={`fa-${kind}-${pointsLeft ? "left" : "right"}`} className={className} label={label} />;
}

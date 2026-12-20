import { useLang } from "../../i18n";

/**
 * English title revealed under a Persian menu label on hover/focus (desktop panels only).
 * The client asked to see the English names "for one or two menu levels". Never shifts layout:
 * - `row`: a line under the link label, wrapping within the row (reserved, only fades in)
 * - `stack`: a reserved line under a heading
 * - `swap`: cross-fades with the secondary line it shares a slot with (product rail)
 * aria-hidden, so screen readers don't read every item twice. Persian UI only.
 */
export function EnHint({ text, variant = "row" }: { text: string; variant?: "row" | "stack" | "swap" }) {
  const { lang } = useLang();
  if (lang !== "fa") return null;
  return (
    <span aria-hidden="true" className={`en-hint en-hint--${variant} latin ltr`}>
      {text}
    </span>
  );
}

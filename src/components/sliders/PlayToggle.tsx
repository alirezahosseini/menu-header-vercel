import type { useCarousel } from "../../hooks/useCarousel";
import { ui, useLang } from "../../i18n";
import { Icon } from "../Icon";

/** Pause / play control for auto-advancing content (WCAG 2.2.2). Hidden when autoplay is
 *  impossible anyway (prefers-reduced-motion). */
export function PlayToggle({ c, dark = false }: { c: ReturnType<typeof useCarousel>; dark?: boolean }) {
  const { t } = useLang();
  if (!c.autoplay && !c.userPaused) return null;
  return (
    <button
      type="button"
      onClick={c.togglePlay}
      className={`grid size-10 place-items-center rounded-full border text-sm transition-colors ${
        dark ? "border-white/15 text-white hover:bg-white/10" : "border-storm-200 text-storm-700 hover:bg-white"
      }`}
    >
      <Icon name={c.userPaused ? "fa-play" : "fa-pause"} label={t(c.userPaused ? ui.play : ui.pause)} />
    </button>
  );
}

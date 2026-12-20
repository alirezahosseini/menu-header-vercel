import type { MenuItem, NavGroup } from "../../data/menu";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { EnHint } from "./EnHint";
import { FeatureCard } from "./FeatureCard";

type Mega = Extract<MenuItem, { type: "mega" }>;

/**
 * Full-width mega panel for link-based sections. Rendered right after its trigger in the DOM
 * (Tab goes trigger → panel) but positioned against the sticky header. Closed panels are
 * `visibility:hidden`: out of the tab order and a11y tree, still in the HTML for crawlers.
 */
export function MegaPanel({ item, open, onNavigate }: { item: Mega; open: boolean; onNavigate: () => void }) {
  const { t, href } = useLang();
  const grid = item.cols === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <div
      id={`panel-${item.id}`}
      data-state={open ? "open" : "closed"}
      className="nav-panel absolute inset-x-0 top-full px-4 pt-2 lg:px-6"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) onNavigate();
      }}
    >
      <div className="panel-card mx-auto grid max-h-[calc(100dvh-120px)] max-w-[1312px] grid-cols-[minmax(0,1fr)_300px] gap-10 overflow-y-auto overscroll-contain rounded-3xl bg-white p-7 text-storm-20 shadow-panel ring-1 ring-white/10">
        <div>
          <div className="mb-6 flex items-end justify-between gap-6 border-b border-storm-90 pb-5">
            <div>
              <h2 className="text-[1.15rem] font-extrabold text-storm-10">{t(item.label)}</h2>
              <p className="mt-1 text-sm text-muted">{t(item.intro)}</p>
            </div>
            <a
              href={href(item.all.href)}
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-storm-40 transition-colors hover:bg-okr-90"
            >
              {t(item.all.label)}
              <DirIcon className="text-xs" />
            </a>
          </div>

          <div className={`grid ${grid} gap-x-6 gap-y-8`}>
            {item.groups.map((g) => (
              <GroupBlock key={g.title.en} group={g} panelId={item.id} />
            ))}
          </div>
        </div>

        <FeatureCard feature={item.feature} icon={item.icon} idPrefix={item.id} />
      </div>
    </div>
  );
}

function GroupBlock({ group, panelId }: { group: NavGroup; panelId: string }) {
  const { t, href } = useLang();
  const id = `${panelId}-${group.title.en.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const heading = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-storm-90 text-[0.8rem] text-storm-40 ring-1 ring-storm-90 transition-colors group-hover/h:bg-okr-50 group-hover/h:text-storm-10 group-hover/h:ring-okr-50">
        <Icon name={group.icon} />
      </span>
      <span className="grid">
        <span className="text-[0.95rem] font-bold text-storm-30 transition-colors group-hover/h:text-storm-40">{t(group.title)}</span>
        <EnHint text={group.title.en} variant="stack" />
      </span>
    </>
  );
  return (
    <section aria-labelledby={id}>
      <h3 id={id} className="mb-2">
        {group.href ? (
          <a href={href(group.href)} data-new={group.isNew || undefined} className="mega-head group/h flex items-center gap-3 rounded-lg px-1 py-1">
            {heading}
          </a>
        ) : (
          <span className="mega-head flex items-center gap-3 px-1 py-1">{heading}</span>
        )}
      </h3>
      <ul className="group-list space-y-0.5 border-s border-storm-90 ms-5 ps-2">
        {group.items.map((l) => (
          <li key={l.href + l.label.en}>
            <a href={href(l.href)} data-new={l.isNew || undefined} className="mega-link">
              <span className="min-w-0 flex-1">
                <span className="block">{t(l.label)}</span>
                <EnHint text={l.label.en} />
              </span>
              <DirIcon kind="chevron" className="mega-arrow" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
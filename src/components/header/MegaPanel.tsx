import type { Feature, MenuItem, NavGroup, NavLink } from "../../data/menu";
import { Icon } from "../Icon";

type Mega = Extract<MenuItem, { type: "mega" }>;

/**
 * Full-width mega panel. It is rendered in the DOM right after its trigger (so Tab moves from
 * the trigger straight into the panel), but positioned against the sticky <header>.
 * Closed panels use `visibility:hidden`: out of the tab order and the a11y tree, but the
 * links stay in the HTML for crawlers.
 */
export function MegaPanel({ item, open, onNavigate }: { item: Mega; open: boolean; onNavigate: () => void }) {
  const columns = toColumns(item.groups);
  const grid = item.cols === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <div
      id={`panel-${item.id}`}
      data-state={open ? "open" : "closed"}
      className="nav-panel absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain border-t border-storm-100 bg-white shadow-panel"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) onNavigate();
      }}
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)_300px] gap-10 px-6 pb-8 pt-7">
        <div>
          {/* Panel header: sheet icon + title + intro + "view all" (the top-level trigger is a
              button, so the section landing page lives here) */}
          <div className="mb-6 flex items-center justify-between gap-6 border-b border-storm-100 pb-5">
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-lg text-brand-600">
                <Icon name={item.icon} />
              </span>
              <div>
                <h2 className="text-[1.05rem] font-bold text-storm-900">{item.label}</h2>
                <p className="mt-0.5 text-sm leading-6 text-muted">{item.intro}</p>
              </div>
            </div>
            <a
              href={item.all.href}
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
            >
              {item.all.label}
              <Icon name="fa-arrow-left" className="text-xs transition-transform group-hover:-translate-x-1" />
            </a>
          </div>

          <div className={`grid ${grid} gap-x-6 gap-y-7`}>
            {columns.map((col, i) => (
              <div key={i} className={col[0].span === 2 ? "col-span-2" : undefined}>
                {col.map((g) => (
                  <GroupBlock key={g.title} group={g} showEn={!!item.showEn} panelId={item.id} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <FeatureCard feature={item.feature} icon={item.icon} />
      </div>
    </div>
  );
}

/** Groups flagged `stack` share the previous group's column. */
function toColumns(groups: NavGroup[]) {
  const cols: NavGroup[][] = [];
  for (const g of groups) {
    if (g.stack && cols.length) cols[cols.length - 1].push(g);
    else cols.push([g]);
  }
  return cols;
}

function GroupHeading({ group, small = false, id }: { group: NavGroup; small?: boolean; id: string }) {
  const content = (
    <>
      {group.en && (
        <span className="ltr inline-block text-[0.7rem] font-medium uppercase tracking-wide text-muted">{group.en}</span>
      )}
      <span
        className={`block font-bold transition-colors ${small ? "text-[0.85rem] text-storm-700" : "text-[0.95rem] text-storm-900"}`}
      >
        {group.title}
      </span>
    </>
  );
  const Tag = small ? "h4" : "h3";
  return (
    <Tag id={id} className="px-3">
      {group.href ? (
        <a href={group.href} data-new={group.isNew || undefined} className="group/h block rounded-md hover:[&>span:last-child]:text-brand-700">
          {content}
        </a>
      ) : (
        content
      )}
    </Tag>
  );
}

function GroupBlock({ group, showEn, panelId }: { group: NavGroup; showEn: boolean; panelId: string }) {
  const id = `${panelId}-${slug(group.title)}`;
  const twoCol = group.span === 2 && group.subgroups?.length;

  return (
    <section aria-labelledby={id} className="mb-6 last:mb-0">
      <GroupHeading group={group} id={id} />
      {group.items.length > 0 &&
        (twoCol ? (
          <div className="mt-2 grid grid-cols-2 gap-x-6">
            <LinkList links={group.items} showEn={showEn} />
            <div className="space-y-4 border-s border-storm-100 ps-6">
              {group.subgroups!.map((sg) => (
                <SubGroup key={sg.title} group={sg} showEn={showEn} panelId={panelId} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-2">
            <LinkList links={group.items} showEn={showEn} />
          </div>
        ))}
      {!twoCol &&
        group.subgroups?.map((sg) => (
          <div key={sg.title} className="mt-4">
            <SubGroup group={sg} showEn={showEn} panelId={panelId} />
          </div>
        ))}
    </section>
  );
}

function SubGroup({ group, showEn, panelId }: { group: NavGroup; showEn: boolean; panelId: string }) {
  const id = `${panelId}-${slug(group.title)}`;
  return (
    <section aria-labelledby={id}>
      <GroupHeading group={group} small id={id} />
      <div className="mt-1.5">
        <LinkList links={group.items} showEn={showEn} />
      </div>
    </section>
  );
}

function LinkList({ links, showEn }: { links: NavLink[]; showEn: boolean }) {
  return (
    <ul className="space-y-0.5">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <a href={l.href} data-new={l.isNew || undefined} className="mega-link">
            <span>{l.label}</span>
            {showEn && l.en ? (
              <span className="ltr text-xs font-medium text-muted">{l.en}</span>
            ) : (
              <Icon name="fa-chevron-left" className="mega-arrow" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

function FeatureCard({ feature, icon }: { feature: Feature; icon: string }) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl bg-storm-800 p-6 text-white">
      <Icon name={icon} className="pointer-events-none absolute -bottom-6 -end-4 text-[8.5rem] text-white/[0.05]" />
      <span className="text-xs font-bold text-brand-400">{feature.eyebrow}</span>
      <p className="mt-2 text-lg font-bold leading-8">{feature.title}</p>

      {feature.kind === "cta" && (
        <>
          <p className="mt-2 text-sm leading-7 text-storm-200">{feature.text}</p>
          <a
            href={feature.cta.href}
            className="relative mt-auto inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-brand-500 px-5 text-sm font-bold text-storm-900 transition-colors hover:bg-brand-400"
          >
            {feature.cta.label}
            <Icon name="fa-arrow-left" className="text-xs" />
          </a>
        </>
      )}

      {feature.kind === "warranty" && (
        <form action={feature.action} method="get" className="relative mt-auto pt-5" aria-label="استعلام وضعیت گارانتی">
          <label htmlFor="warranty-serial" className="mb-2 block text-sm text-storm-200">
            {feature.text}
          </label>
          <div className="flex gap-2">
            <input
              id="warranty-serial"
              name="serial"
              required
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              placeholder="FGT60F…"
              className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3 font-mono text-sm text-white placeholder:text-storm-300 focus:border-brand-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="استعلام"
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500 text-storm-900 transition-colors hover:bg-brand-400"
            >
              <Icon name="fa-magnifying-glass" />
            </button>
          </div>
        </form>
      )}

      {feature.kind === "contact" && (
        <div className="relative mt-auto space-y-3 pt-5">
          <a href={`tel:${feature.phone.tel}`} className="flex items-center gap-3 text-2xl font-bold text-white hover:text-brand-300">
            <Icon name="fa-phone" className="text-base text-brand-400" />
            <span className="ltr">{feature.phone.label}</span>
          </a>
          <a
            href={feature.cta.href}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white transition-colors hover:border-brand-400 hover:text-brand-300"
          >
            {feature.cta.label}
            <Icon name="fa-arrow-left" className="text-xs" />
          </a>
        </div>
      )}
    </div>
  );
}

function slug(s: string) {
  return s.replace(/\s+/g, "-");
}
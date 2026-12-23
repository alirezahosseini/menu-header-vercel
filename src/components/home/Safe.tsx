import { useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useLang, type T } from "../../i18n";
import { btn, container } from "./Section";

const text = {
  one: { fa: "این بخش در گاوصندوق است", en: "This section is in the safe" },
  many: { fa: "این بخش‌ها در گاوصندوق هستند", en: "These sections are in the safe" },
  lead: { fa: "برای دیدن طراحی، رمز را وارد کنید. یک رمز همه بخش‌ها را باز می‌کند.", en: "Enter the password to see the design. One password opens every section." },
  label: { fa: "رمز", en: "Password" },
  open: { fa: "باز کردن", en: "Open" },
  wrong: { fa: "رمز درست نیست. دوباره امتحان کنید.", en: "That password isn't right. Try again." },
} satisfies Record<string, T>;

/** Safe-deposit boxes in place of sections that are not to be seen yet. The wheels turn as the password is typed. */
export function Safe({ titles, opening, onOpen }: { titles: T[]; opening: boolean; onOpen: (password: string) => Promise<boolean> }) {
  const { t } = useLang();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState("");
  const [wrong, setWrong] = useState(0); // counts, so every wrong try shakes the doors again

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (opening) return;
    if (await onOpen(typed)) return;
    setWrong((n) => n + 1);
    input.current?.select();
  };

  return (
    <section aria-labelledby={`${id}-title`} className="on-dark overflow-x-clip bg-storm-10 py-16 text-white sm:py-24">
      <div className={`${container} grid gap-10 ${titles.length === 1 ? "items-center lg:grid-cols-2 lg:gap-16" : "lg:gap-14"}`}>
        <div className={titles.length === 1 ? "" : "grid items-end gap-x-16 gap-y-8 lg:grid-cols-2"}>
          <div>
            <h2 id={`${id}-title`} className="text-[1.75rem] font-extrabold leading-[1.5] sm:text-[2.35rem]">{t(titles.length === 1 ? text.one : text.many)}</h2>
            <p className="mt-3 max-w-xl text-lg leading-9 text-storm-90">{t(text.lead)}</p>
          </div>
          <form onSubmit={submit} className={titles.length === 1 ? "mt-8" : ""}>
            <label htmlFor={id} className="font-bold">{t(text.label)}</label>
            <div className="mt-2 flex max-w-md gap-2">
              <input
                ref={input}
                id={id}
                type="text"
                dir="ltr"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                value={typed}
                aria-invalid={wrong > 0}
                aria-describedby={`${id}-error`}
                onChange={(e) => setTyped(e.target.value)}
                className="safe-input latin"
              />
              <button type="submit" className={`${btn.primary} shrink-0`}>{t(text.open)}</button>
            </div>
            <p id={`${id}-error`} role="alert" className="mt-2 min-h-8 leading-8 text-okr-50">{wrong > 0 && !opening && t(text.wrong)}</p>
          </form>
        </div>
        <ul
          key={wrong}
          data-wrong={wrong > 0 || undefined}
          data-opening={opening || undefined}
          className={`safe-wall ${titles.length === 1 ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}
          style={{ "--turn": `${typed.length * 50}deg` } as CSSProperties}
        >
          {titles.map((title, i) => (
            <li key={title.en} className="safe-box" style={{ "--i": i } as CSSProperties} onClick={() => input.current?.focus()}>
              <div className="safe-door">
                <h3 className="safe-plate">{t(title)}</h3>
                <svg viewBox="0 0 100 100" aria-hidden="true" className="safe-wheel">
                  <circle cx="50" cy="50" r="44" className="fill-storm-10" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 7.95" />
                  <path d="M50 20v60M24 35l52 30M24 65l52-30" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="50" cy="50" r="12" fill="currentColor" />
                </svg>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

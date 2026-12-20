import { useState, type FormEvent } from "react";
import { contact } from "../../data/home";
import { site } from "../../data/menu";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";
import { SampleTag, container } from "./Section";

/** Home Page sheet A139 (phone / email / office address) + the header sheet's newsletter
 *  («با تازه‌ترین‌های مانتکو همراه باشید.»). Demo only: the form sends nothing. */
export default function ContactStrip() {
  const { t } = useLang();
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
    if (!input.checkValidity() || !input.value.trim()) {
      setState("error");
      input.focus();
      return;
    }
    setState("done");
  };

  const items = [
    { icon: "fa-phone", label: contact.phone, value: <a href={`tel:${site.phone.tel}`} className="ltr font-bold hover:underline">{t(site.phone.label)}</a> },
    {
      icon: "fa-envelope",
      label: contact.email,
      value: (
        <span className="flex flex-wrap items-center gap-2">
          <a href={`mailto:${contact.emailValue}`} className="latin font-bold hover:underline">{contact.emailValue}</a>
          <SampleTag dark />
        </span>
      ),
    },
    { icon: "fa-location-dot", label: contact.address, value: <span className="font-bold">{t(contact.addressValue)}</span> },
  ];

  return (
    <section aria-labelledby="contact-title" className="on-dark border-b border-white/[0.06] bg-storm-10 py-12 text-white">
      <div className={`${container} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center`}>
        <div>
          <h2 id="contact-title" className="sr-only">{t(contact.title)}</h2>
          <ul className="grid gap-6 sm:grid-cols-3">
            {items.map((it) => (
              <li key={it.label.en} className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-okr-50 text-storm-10">
                  <Icon name={it.icon} />
                </span>
                <div className="min-w-0 text-sm leading-7">
                  <p className="text-storm-90/70">{t(it.label)}</p>
                  {it.value}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <label htmlFor="newsletter-email" className="font-bold">
            {t(contact.newsletter)}
          </label>
          <p id="newsletter-hint" className="mt-1 text-sm text-storm-90/70">{t(contact.newsletterHint)}</p>
          {state === "done" ? (
            <p role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.06] p-3 text-sm font-semibold">
              <Icon name="fa-circle-check" className="text-okr-50" />
              {t(contact.subscribed)}
            </p>
          ) : (
            <>
              <div className="mt-4 flex gap-2">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  required
                  placeholder="name@company.ir"
                  aria-describedby={`newsletter-hint${state === "error" ? " newsletter-error" : ""}`}
                  aria-invalid={state === "error" || undefined}
                  onInput={() => state === "error" && setState("idle")}
                  className="h-12 min-w-0 flex-1 rounded-full border border-white/15 bg-storm-10 px-4 text-white placeholder:text-storm-90/60 focus:border-okr-50"
                />
                <button type="submit" className="h-12 shrink-0 rounded-full bg-okr-50 px-5 font-bold text-storm-10 hover:bg-okr-40">
                  {t(contact.subscribe)}
                </button>
              </div>
              {state === "error" && (
                <p id="newsletter-error" className="mt-2 text-sm font-semibold text-okr-50">
                  {t(contact.invalidEmail)}
                </p>
              )}
            </>
          )}
        </form>
      </div>
    </section>
  );
}

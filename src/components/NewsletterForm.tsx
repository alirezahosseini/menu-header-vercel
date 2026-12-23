import { useState, type FormEvent } from "react";
import { contact } from "../data/home";
import { useLang } from "../i18n";
import { Icon } from "./Icon";

/** The header sheet's newsletter («با تازه‌ترین‌های مانتکو همراه باشید.»). Demo only: sends nothing. */
export function NewsletterForm({ className = "" }: { className?: string }) {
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

  return (
    <form onSubmit={submit} noValidate className={className}>
      <label htmlFor="newsletter-email" className="font-bold text-white">{t(contact.newsletter)}</label>
      <p id="newsletter-hint" className="mt-1 text-sm leading-7 text-storm-90/70">{t(contact.newsletterHint)}</p>
      {state === "done" ? (
        <p role="status" className="mt-4 flex min-h-13 items-center gap-2 font-semibold text-white">
          <Icon name="fa-circle-check" className="text-okr-50" />
          {t(contact.subscribed)}
        </p>
      ) : (
        <>
          <div className="mt-4 flex h-13 items-center rounded-full bg-white/[0.08] p-1 ps-5 focus-within:outline-2 focus-within:outline-okr-50">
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
              className="h-full min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-storm-90/60"
            />
            <button type="submit" className="ms-3 h-full shrink-0 rounded-full bg-okr-50 px-5 font-bold text-storm-10 transition-colors hover:bg-okr-40">
              {t(contact.subscribe)}
            </button>
          </div>
          {state === "error" && <p id="newsletter-error" className="mt-2 text-sm font-semibold text-okr-50">{t(contact.invalidEmail)}</p>}
        </>
      )}
    </form>
  );
}

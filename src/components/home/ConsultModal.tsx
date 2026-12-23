import { flushSync } from "react-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { consultForm as F } from "../../data/home";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";

type Errors = Partial<Record<"product_type" | "challenge" | "name" | "phone", string>>;

/**
 * «درخواست مشاوره» modal (header sheet Q–S; fields and options from manetco-core forms.php,
 * form "consultation"). Opens from any link to /consulting/ or any element with data-consult,
 * so the header CTA, hero, panels and section CTAs all open it, prefilled if they carry choices. Native <dialog>: focus is
 * trapped, Escape closes, focus returns to the opener. Demo only: nothing is sent.
 */
export default function ConsultModal() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element).closest<HTMLElement>('[data-consult], a[href$="/consulting/"]');
      if (!el || !ref.current) return;
      e.preventDefault();
      setErrors({});
      flushSync(() => setDone(false)); // the form is back in the page before it is filled
      const form = formRef.current;
      form?.reset();
      // Choices made on the page come along: data-note, data-product and data-challenge (option index)
      const { note, product, challenge } = el.dataset;
      if (form && note) (form.elements.namedItem("description") as HTMLTextAreaElement).value = note;
      const tick = (name: string, i?: string) => {
        const box = i && form?.querySelectorAll<HTMLInputElement>(`[name="${name}[]"]`)[+i];
        if (box) box.checked = true;
      };
      tick("product_type", product);
      tick("challenge", challenge);
      ref.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => ref.current?.close();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!fd.getAll("product_type[]").length) next.product_type = t(F.pickOne);
    if (!fd.getAll("challenge[]").length) next.challenge = t(F.pickOne);
    if (!String(fd.get("name") ?? "").trim()) next.name = t(F.required);
    const phone = String(fd.get("phone") ?? "").replace(/[\s-]/g, "").replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
    if (!phone) next.phone = t(F.required);
    else if (!/^\+?\d{8,13}$/.test(phone)) next.phone = t(F.badPhone);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"] input`)?.focus();
      return;
    }
    setDone(true);
  };

  const err = (k: keyof Errors) => errors[k] && <p id={`cf-${k}-err`} className="mt-1.5 text-sm font-semibold text-danger-50">{errors[k]}</p>;

  const group = (key: "product_type" | "challenge", legend: typeof F.productType, opts: typeof F.productTypes) => (
    <fieldset data-field={key} aria-describedby={`cf-${key}-hint${errors[key] ? ` cf-${key}-err` : ""}`}>
      <legend className="font-bold text-storm-10">
        {t(legend)} <span aria-hidden="true" className="text-danger-50">*</span>
      </legend>
      <p id={`cf-${key}-hint`} className="text-sm text-storm-40">{t(F.multiHint)}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {opts.map((o) => (
          <label key={o.en} className="consult-check">
            <input type="checkbox" name={`${key}[]`} value={o.fa} onChange={() => errors[key] && setErrors((x) => ({ ...x, [key]: undefined }))} />
            <span>
              <Icon name="fa-check" className="text-[0.65rem]" />
            </span>
            {t(o)}
          </label>
        ))}
      </div>
      {err(key)}
    </fieldset>
  );

  const field = (key: "name" | "phone" | "company", label: typeof F.name, req: boolean, props: Record<string, string>) => (
    <div data-field={key}>
      <label htmlFor={`cf-${key}`} className="font-bold text-storm-10">
        {t(label)} {req ? <span aria-hidden="true" className="text-danger-50">*</span> : <span className="text-sm font-normal text-storm-40">({t(F.optional)})</span>}
      </label>
      <input
        id={`cf-${key}`}
        name={key}
        required={req}
        aria-invalid={(key !== "company" && !!errors[key]) || undefined}
        aria-describedby={key !== "company" && errors[key] ? `cf-${key}-err` : undefined}
        onInput={() => key !== "company" && errors[key] && setErrors((x) => ({ ...x, [key]: undefined }))}
        className="consult-input mt-2"
        {...props}
      />
      {key !== "company" && err(key)}
    </div>
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby="cf-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="consult-dialog"
      dir={lang === "fa" ? "rtl" : "ltr"}
    >
      <div className="flex items-start justify-between gap-4 border-b border-storm-90 px-5 py-4 sm:px-7">
        <div>
          <h2 id="cf-title" className="flex items-center gap-2 text-xl font-extrabold text-storm-10">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-okr-50 text-sm text-storm-10">
              <Icon name="fa-comments" />
            </span>
            {t(F.title)}
          </h2>
          {!done && <p className="mt-2 text-sm leading-7 text-storm-40">{t(F.intro)}</p>}
        </div>
        <button type="button" onClick={close} className="grid size-10 shrink-0 place-items-center rounded-full border border-storm-90 text-storm-30 hover:bg-storm-90">
          <Icon name="fa-xmark" label={t(F.close)} />
        </button>
      </div>

      {done ? (
        <div role="status" className="grid place-items-center px-6 py-12 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-okr-90 text-2xl text-storm-20">
            <Icon name="fa-check" />
          </span>
          <p className="mt-5 text-lg font-extrabold text-storm-10">{t(F.doneTitle)}</p>
          <p className="mt-2 max-w-sm leading-7 text-storm-40">{t(F.doneText)}</p>
          <button type="button" onClick={close} className="mt-6 h-11 rounded-full bg-storm-20 px-6 font-bold text-white hover:bg-storm-30">
            {t(F.close)}
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate className="grid gap-6 overflow-y-auto px-5 py-6 sm:px-7">
          {group("product_type", F.productType, F.productTypes)}
          {group("challenge", F.challenge, F.challenges)}
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", F.name, true, { autoComplete: "name", maxLength: "80" })}
            {field("phone", F.phone, true, { type: "tel", inputMode: "tel", autoComplete: "tel", dir: "ltr", maxLength: "20", placeholder: "0912 000 0000" })}
          </div>
          {field("company", F.company, false, { autoComplete: "organization", maxLength: "120" })}
          <div>
            <label htmlFor="cf-description" className="font-bold text-storm-10">
              {t(F.description)} <span className="text-sm font-normal text-storm-40">({t(F.optional)})</span>
            </label>
            <textarea id="cf-description" name="description" rows={3} maxLength={2000} className="consult-input mt-2 h-auto py-3 leading-7" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-storm-90 pt-5">
            <p className="text-xs text-storm-40">{lang === "fa" ? "نسخه نمایشی: اطلاعات ارسال نمی‌شود." : "Demo: nothing is sent."}</p>
            <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-full bg-okr-50 px-7 font-bold text-storm-10 hover:bg-okr-40">
              {t(F.submit)}
              <Icon name="fa-paper-plane" className="text-sm" />
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}

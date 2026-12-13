/** Manetco lockup (ماهان شبکه / MANETCO) on the brand-orange tile. */
export function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const h = size === "md" ? "h-12 px-4" : "h-11 px-3.5";
  return (
    <span className={`flex ${h} items-center rounded-2xl rounded-es-[26px] bg-brand-500 shadow-[inset_0_-2px_0_rgb(0_0_0/0.1)]`}>
      <img
        src="/images/manetco-logo-ink.png"
        alt=""
        width={283}
        height={96}
        className={size === "md" ? "h-8 w-auto" : "h-7 w-auto"}
      />
    </span>
  );
}

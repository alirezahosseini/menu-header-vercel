import { LOGO_BASE64 } from "./icons";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
}

/** 
 * Brand logo component using the provided Manetco logo.
 * variant="light" = white logo for dark backgrounds
 * variant="dark" = espresso-tinted logo for light backgrounds
 */
export function Logo({ className = "", variant = "light" }: LogoProps) {
  return (
    <img
      src={LOGO_BASE64}
      alt="ماهان شبکه جنوب"
      className={`${className} ${variant === "dark" ? "brightness-0" : ""}`}
      draggable={false}
    />
  );
}

/** Compact wordmark for tight spaces */
export function LogoMark({ className = "", variant = "light" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span 
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-[16px] font-black lg:h-9 lg:w-9 ${
          variant === "dark" 
            ? "bg-espresso text-gold" 
            : "bg-gold/15 text-gold"
        }`}
      >
        م
      </span>
      <span className="leading-none">
        <span className={`block text-[14px] font-extrabold tracking-[-0.03em] lg:text-[15px] ${
          variant === "dark" ? "text-espresso" : "text-cream"
        }`}>
          ماهان شبکه جنوب
        </span>
        <span className={`mono-label mt-0.5 block text-[8.5px] ${
          variant === "dark" ? "text-mocha" : "text-cream/50"
        }`}>
          Manetco
        </span>
      </span>
    </span>
  );
}

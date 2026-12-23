import { useEffect, useState } from "react";

/* Keeps designs out of casual view while the page is shown around; it is not real security.
   SHA-256 of the password in lower case, letters and digits only. */
const HASH = "f3e40ad5e56171b055f5c7b161149506646cb6ac076ad203f692cc90f6e5f505";
const KEY = "design-safe";
const DOORS = 1100; // ms the doors take to open (index.css)

const load = () => import("../components/home/lockedSections");
type Sections = Awaited<ReturnType<typeof load>>;

async function matches(text: string) {
  const plain = text
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const sum = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(plain));
  return [...new Uint8Array(sum)].map((b) => b.toString(16).padStart(2, "0")).join("") === HASH;
}

const remembered = () => {
  try { return sessionStorage.getItem(KEY) === HASH; } catch { return false; }
};

/** One password opens every safe on the page, until the browser tab is closed. */
export function useSafe() {
  const [known, setKnown] = useState(remembered);
  const [opening, setOpening] = useState(false);
  const [sections, setSections] = useState<Sections | null>(null);

  useEffect(() => {
    if (known && !sections) load().then(setSections);
  }, [known, sections]);

  const unlock = async (text: string) => {
    if (!(await matches(text))) return false;
    const [loaded] = await Promise.all([
      load(),
      new Promise((r) => setTimeout(r, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DOORS)),
      setOpening(true),
    ]);
    try { sessionStorage.setItem(KEY, HASH); } catch { /* private mode: asks again after a reload */ }
    setSections(loaded);
    setKnown(true);
    return true;
  };

  return { locked: !known, opening, sections, unlock };
}

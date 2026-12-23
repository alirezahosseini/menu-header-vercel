import { Fragment } from "react";

/* A whole Latin phrase with its digits: XGS 116, DS1825+, File Sharing, ISO/IEC 27001, L1 / L2 / L3.
   Phrases stay in one run: isolating each word would reverse their order inside Persian text. */
const LATIN = /((?:[A-Za-zÀ-ɏ0-9+/&-]|\.(?=\d))*[A-Za-zÀ-ɏ](?:[A-Za-zÀ-ɏ0-9+/&-]|\.(?=\d))*(?: (?:\/ )?(?:[A-Za-zÀ-ɏ0-9+/&-]|\.(?=\d))+)*)/;

/** Persian text whose Latin model names keep Latin digits and their own direction. */
export function Mixed({ children }: { children: string }) {
  return children.split(LATIN).map((part, i) => (i % 2 ? <span key={i} className="latin ltr">{part}</span> : <Fragment key={i}>{part}</Fragment>));
}

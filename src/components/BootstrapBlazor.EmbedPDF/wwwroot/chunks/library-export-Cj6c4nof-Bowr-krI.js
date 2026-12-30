import { a1 as s, g as p, al as l } from "./init-AprdfuJS.js";
import { PlatformToken as n } from "@embedpdf/core";
function m() {
  const a = s(), e = p();
  return async (t, o, i) => {
    try {
      const r = l(await a.exportLibrary(t), o, "application/pdf");
      await e.capability(n).saveFile(r, { kind: i });
    } catch (r) {
      console.error("[embedpdf] library export failed:", r);
    }
  };
}
export {
  m as u
};
//# sourceMappingURL=library-export-Cj6c4nof-Bowr-krI.js.map

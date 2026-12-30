import { ae as s, d as p, aA as n, ap as l } from "./wasm-url-asset-wNdOun8T.js";
function f() {
  const r = s(), e = p();
  return async (t, o, i) => {
    try {
      const a = n(await r.exportLibrary(t), o, "application/pdf");
      await e.capability(l).saveFile(a, { kind: i });
    } catch (a) {
      console.error("[embedpdf] library export failed:", a);
    }
  };
}
export {
  f as u
};
//# sourceMappingURL=library-export-Cj6c4nof-DqpjKiMY.js.map

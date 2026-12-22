import { b2 as s, a6 as t, B as i, b3 as o, b4 as u, a3 as l } from "./wasm-url-asset-CRJPhqvi.js";
const p = s(t, {
  read: (e) => ({
    pendingCount: e.getPendingCount(),
    applying: e.isApplying(),
    lastResult: e.getLastResult()
  }),
  empty: {
    pendingCount: 0,
    applying: !1,
    lastResult: null
  }
});
function r() {
  return i(t);
}
const g = o(p), c = Object.freeze([]);
function R(e) {
  const n = u();
  return l(
    (a) => a.tryCapability(t, n ?? void 0)?.listPending(void 0) ?? c
  );
}
export {
  g as a,
  R as b,
  r as u
};
//# sourceMappingURL=redaction-BNCzaO4b.js.map

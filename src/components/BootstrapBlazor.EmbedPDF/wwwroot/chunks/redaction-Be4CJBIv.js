import { b7 as s, a8 as t, E as i, b8 as o, b9 as u, a5 as l } from "./wasm-url-asset-wNdOun8T.js";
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
//# sourceMappingURL=redaction-Be4CJBIv.js.map

import { b4 as s, a8 as t, E as i, b5 as o, b6 as u, a5 as l } from "./wasm-url-asset-8CA_KhYU.js";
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
//# sourceMappingURL=redaction-C_1Cma5N.js.map

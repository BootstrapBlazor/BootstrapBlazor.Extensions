import { E as s, i as a } from "./init-BYWqN7Ch.js";
function o(i, r = {}) {
  s.defaultEngineProvider = (n) => {
    const e = { ...n };
    return r.wasmUrl && !e.wasmUrl && !e.wasmBinary && !e.assetsUrl && (e.wasmUrl = r.wasmUrl), { engine: () => i(e) };
  };
}
const t = a, l = { init: t };
export {
  l as E,
  o as r
};
//# sourceMappingURL=surface-BhXbVEDQ.js.map

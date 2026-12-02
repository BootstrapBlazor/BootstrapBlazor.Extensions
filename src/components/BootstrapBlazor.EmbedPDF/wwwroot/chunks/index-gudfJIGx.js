import { bx as m, by as w } from "./wasm-url-asset-sqnq1cad.js";
async function x(e) {
  let t = p(await e), [s, r, { QuickJSWASMModule: n }] = await Promise.all([t.importModuleLoader().then(p), t.importFFI(), import("./module-6F3E5H7Y-CZSA4oPd.js").then(p)]), o = await s();
  o.type = "sync";
  let i = new r(o);
  return new n(o, i);
}
function p(e) {
  return e && "default" in e && e.default ? e.default && "default" in e.default && e.default.default ? e.default.default : e.default : e;
}
var k = { type: "sync", importFFI: () => import("./ffi-B1Y4jedD.js").then((e) => e.QuickJSFFI), importModuleLoader: () => import("./emscripten-module.browser-VTL2UBYQ-Bukliz-p.js").then((e) => e.default) }, E = k;
let y;
function M() {
  return y ?? (y = x(E)), y;
}
function g(e) {
  for (const [t, s] of Object.entries(e))
    if (!Number.isSafeInteger(s) || s <= 0)
      throw new RangeError(`ScriptBudget.${t} must be a positive safe integer`);
  return e;
}
function f(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function A(e) {
  return e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e) || Array.isArray(e) && e.every((t) => typeof t == "string");
}
function B(e) {
  if (!f(e) || !f(e.event)) return !1;
  const t = e.event, s = (r) => Array.isArray(r) && r.every(f);
  return typeof t.rc != "boolean" || !A(t.value) || typeof t.change != "string" || !Number.isSafeInteger(t.selStart) || !Number.isSafeInteger(t.selEnd) || !s(e.formEffects) || !s(e.uiEffects) || !s(e.diagnostics) ? !1 : e.error === void 0 ? !0 : f(e.error) && (e.error.kind === "exception" || e.error.kind === "budget" || e.error.kind === "invalid-output") && typeof e.error.message == "string" && (e.error.stack === void 0 || typeof e.error.stack == "string");
}
function S(e) {
  if (f(e)) {
    const t = typeof e.name == "string" ? `${e.name}: ` : "";
    if (typeof e.message == "string") return `${t}${e.message}`;
  }
  return String(e);
}
function J(e) {
  if (!e) return !1;
  const t = e.message.toLowerCase();
  return t.includes("interrupted") || t.includes("out of memory") || t.includes("stack overflow");
}
function d(e, t, s) {
  const r = e.event.target ? e.fields.find((n) => {
    const o = n.ref, i = e.event.target;
    return o.kind === "objectNumber" && i.kind === "objectNumber" ? o.objectNumber === i.objectNumber : o.kind === "fqn" && i.kind === "fqn" ? o.name === i.name : !1;
  }) : void 0;
  return {
    event: {
      rc: !1,
      value: e.event.value ?? r?.value ?? null,
      change: e.event.change ?? "",
      selStart: e.event.selStart ?? 0,
      selEnd: e.event.selEnd ?? 0
    },
    formEffects: [],
    annotEffects: [],
    uiEffects: [],
    diagnostics: [],
    error: { kind: t, message: s }
  };
}
class l {
  constructor(t, s) {
    this.hasBooted = !1, this.isDisposed = !1, this.runtime = t, this.context = s;
  }
  static create(t, s = {}) {
    const r = t.newRuntime();
    r.setMemoryLimit(m.maxMemoryBytes), r.setMaxStackSize(m.maxStackBytes);
    const n = r.newContext();
    try {
      const o = n.evalCode(
        s.preludeSource ?? w,
        "embedpdf-acrojs-prelude.js",
        { type: "global" }
      );
      if (o.error) {
        const i = S(n.dump(o.error));
        throw o.error.dispose(), new Error(`Failed to install the AcroJS prelude: ${i}`);
      }
      return o.value.dispose(), new l(r, n);
    } catch (o) {
      throw n.dispose(), r.dispose(), o;
    }
  }
  get destroyed() {
    return this.isDisposed;
  }
  boot(t, s, r = m) {
    if (this.assertActive(), this.hasBooted) throw new Error("The document JavaScript name tree has already booted");
    return this.hasBooted = !0, this.invoke("__acrojsBoot", t, s, g(r));
  }
  run(t, s, r = m) {
    return this.assertActive(), this.invoke("__acrojsRun", t, s, g(r));
  }
  destroy() {
    this.isDisposed || (this.isDisposed = !0, this.context.dispose(), this.runtime.dispose());
  }
  assertActive() {
    if (this.isDisposed) throw new Error("The script sandbox has been disposed");
  }
  poison() {
    try {
      this.destroy();
    } catch {
    }
  }
  invoke(t, s, r, n) {
    this.runtime.setMemoryLimit(n.maxMemoryBytes), this.runtime.setMaxStackSize(n.maxStackBytes);
    const o = Date.now() + n.maxExecutionMs;
    let i = !1;
    this.runtime.setInterruptHandler(() => (i = Date.now() >= o, i));
    let u;
    try {
      const a = `globalThis.${t}(${JSON.stringify(s)},${JSON.stringify(
        r
      )},${JSON.stringify({ maxEffects: n.maxEffects })})`, c = this.context.evalCode(a, "embedpdf-acrojs-event.js", { type: "global" });
      if (c.error) {
        u = this.context.dump(c.error), c.error.dispose();
        const b = d(r, i ? "budget" : "invalid-output", S(u));
        return this.poison(), b;
      }
      u = this.context.dump(c.value), c.value.dispose();
    } catch (a) {
      const c = d(
        r,
        i ? "budget" : "invalid-output",
        a instanceof Error ? a.message : String(a)
      );
      return this.poison(), c;
    } finally {
      this.isDisposed || this.runtime.removeInterruptHandler();
    }
    if (!B(u)) {
      const a = d(r, "invalid-output", "AcroJS returned an invalid output");
      return this.poison(), a;
    }
    if (i || J(u.error)) {
      const a = d(
        r,
        "budget",
        i ? "Script execution exceeded its time budget" : u.error.message
      );
      return this.poison(), a;
    }
    const h = new TextEncoder().encode(JSON.stringify(u)).byteLength;
    if (h > n.maxOutputBytes) {
      const a = d(
        r,
        "budget",
        `Script output used ${h} bytes; limit is ${n.maxOutputBytes}`
      );
      return this.poison(), a;
    }
    return u;
  }
}
async function N(e = {}) {
  return l.create(await M(), e);
}
export {
  l as QuickJsSandbox,
  N as createQuickJsSandbox
};
//# sourceMappingURL=index-gudfJIGx.js.map

import { aj as O, aW as T, i as n, u as q, aJ as w, aX as E, a2 as G, aD as K, aY as Q, h as N, x as C, w as B, S as W, a0 as X, aK as Y } from "./wasm-url-asset-wNdOun8T.js";
function _(t, e) {
  const i = t.split(/[,，、،]/).map((a) => a.trim()).filter((a) => a !== "");
  if (i.length === 0) return null;
  const o = /* @__PURE__ */ new Set();
  for (const a of i) {
    const c = /^(\d+)(?:\s*[-–]\s*(\d+))?$/.exec(a);
    if (!c) return null;
    const d = Number(c[1]), u = c[2] === void 0 ? d : Number(c[2]);
    if (d < 1 || d > u || u > e) return null;
    for (let m = d; m <= u; m += 1) o.add(m);
  }
  return [...o].sort((a, c) => a - c);
}
function z(t, e, i, o) {
  if (t !== "all") {
    if (t === "current") {
      const a = e[i];
      return a ? [a.ref] : null;
    }
    return _(o, e.length)?.map((a) => e[a - 1].ref) ?? null;
  }
}
function L(t) {
  t.current?.cancel.abort(), t.current?.prepared?.destroy(), t.current = null;
}
function Z() {
  const t = O(T);
  return t.isOpen ? /* @__PURE__ */ n(H, { onClose: t.close }) : null;
}
function H({ onClose: t }) {
  const e = q(), i = w(), o = w(), a = w(), c = E(), d = G(), u = K(), m = Q((s) => s.currentPageIndex), [p, b] = N("all"), [y, $] = N(""), [R, F] = N(!0), [r, g] = N({ kind: "choosing" }), v = C(null), D = C(null), S = C(null), x = c.getPrintQuality(d ?? void 0), f = z(p, u, m, y);
  B(() => () => L(v), []);
  const A = (s) => {
    g({ kind: "printing" }), s.print().then(t, (h) => {
      console.warn("[embedpdf] print failed", h), g({ kind: "failed" });
    });
  }, J = (s) => {
    L(v);
    const h = {
      cancel: new AbortController(),
      prepared: null
    }, { signal: k } = h.cancel;
    v.current = h, g({
      kind: "preparing",
      progress: null
    }), c.preparePrint(d ?? void 0, {
      ...s ? { pages: s } : {},
      includeAnnotations: R,
      signal: k,
      onProgress: (l) => {
        k.aborted || g({
          kind: "preparing",
          progress: l
        });
      }
    }).then((l) => {
      if (k.aborted) return l.destroy();
      h.prepared = l, l.needsTap ? g({
        kind: "ready",
        prepared: l
      }) : A(l);
    }, (l) => {
      if (!k.aborted) {
        if (Y(l, "operation-cancelled")) return t();
        console.warn("[embedpdf] preparing the printout failed", l), g({ kind: "failed" });
      }
    });
  };
  B(() => {
    r.kind === "preparing" && r.progress === null && D.current?.focus(), r.kind === "ready" && S.current?.focus();
  }, [r]);
  const P = r.kind === "choosing" || r.kind === "failed", M = r.kind === "preparing" ? r.progress && r.progress.pagesRendered > 0 ? e("print.preparingPage", { params: {
    page: Math.min(r.progress.pagesRendered + 1, r.progress.pageCount),
    total: r.progress.pageCount
  } }) : e("print.preparing") : r.kind === "ready" ? e("print.ready") : r.kind === "failed" ? e("print.failed") : null, j = x?.kind !== "images" ? null : x.dpi < 300 ? e("print.lowResolution", { params: { dpi: x.dpi } }) : e("print.images", { params: { dpi: x.dpi } });
  return /* @__PURE__ */ n(X, {
    labelledBy: i,
    onClose: () => {
      r.kind !== "printing" && t();
    },
    className: "border-border bg-surface w-96 rounded-lg border p-4 shadow-xl",
    children: /* @__PURE__ */ n("form", {
      onSubmit: (s) => {
        s.preventDefault(), r.kind === "ready" ? A(r.prepared) : P && f !== null && J(f);
      },
      children: [
        /* @__PURE__ */ n("h2", {
          id: i,
          className: "text-fg text-base font-semibold",
          children: e("print.title")
        }),
        P ? /* @__PURE__ */ n(W, { children: [
          /* @__PURE__ */ n("fieldset", {
            className: "mt-3",
            children: [/* @__PURE__ */ n("legend", {
              className: "text-fg-secondary text-sm font-medium",
              children: e("print.pages")
            }), /* @__PURE__ */ n("div", {
              className: "mt-1 flex flex-col gap-1",
              children: [
                /* @__PURE__ */ n(I, {
                  name: a,
                  checked: p === "all",
                  onChoose: () => b("all"),
                  label: e("print.allPages")
                }),
                /* @__PURE__ */ n(I, {
                  name: a,
                  checked: p === "current",
                  onChoose: () => b("current"),
                  label: e("print.currentPage")
                }),
                /* @__PURE__ */ n("div", {
                  className: "flex items-center gap-2",
                  children: [/* @__PURE__ */ n(I, {
                    name: a,
                    checked: p === "range",
                    onChoose: () => b("range"),
                    label: e("print.range"),
                    controls: o
                  }), /* @__PURE__ */ n("input", {
                    id: o,
                    type: "text",
                    inputMode: "numeric",
                    "aria-label": e("print.rangeLabel"),
                    "aria-invalid": p === "range" && f === null,
                    placeholder: e("print.rangePlaceholder"),
                    value: y,
                    onFocus: () => b("range"),
                    onChange: (s) => $(s.target.value),
                    className: "border-border bg-surface text-fg focus:border-accent focus:ring-accent min-w-0 flex-1 rounded-md border px-1.5 py-1 text-sm tabular-nums outline-none focus:ring-1 aria-[invalid=true]:border-red-600"
                  })]
                }),
                p === "range" && f === null && y.trim() !== "" ? /* @__PURE__ */ n("p", {
                  className: "text-xs text-red-600",
                  children: e("print.rangeInvalid", { params: { total: u.length } })
                }) : null
              ]
            })]
          }),
          /* @__PURE__ */ n("label", {
            className: "mt-3 flex cursor-pointer items-center gap-2 text-sm",
            children: [/* @__PURE__ */ n("input", {
              type: "checkbox",
              className: "accent-accent",
              checked: R,
              onChange: (s) => F(s.target.checked)
            }), /* @__PURE__ */ n("span", {
              className: "text-fg",
              children: e("print.annotations")
            })]
          }),
          j ? /* @__PURE__ */ n("p", {
            className: "text-fg-muted mt-3 text-xs",
            children: j
          }) : null
        ] }) : /* @__PURE__ */ n(U, {
          progress: r.kind === "preparing" ? r.progress : null,
          done: r.kind !== "preparing"
        }),
        /* @__PURE__ */ n("p", {
          role: "status",
          className: "text-fg-muted mt-2 min-h-5 text-sm",
          children: M
        }),
        /* @__PURE__ */ n("div", {
          className: "mt-3 flex justify-end gap-2",
          children: [/* @__PURE__ */ n("button", {
            ref: D,
            type: "button",
            disabled: r.kind === "printing",
            onClick: t,
            className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm",
            children: e("print.cancel")
          }), /* @__PURE__ */ n("button", {
            ref: S,
            type: "submit",
            disabled: P ? f === null : r.kind !== "ready",
            className: "bg-accent text-on-accent hover:bg-accent-hover rounded-md px-3 py-1.5 text-sm disabled:opacity-60",
            children: e("print.print")
          })]
        })
      ]
    })
  });
}
function U({ progress: t, done: e }) {
  const i = e ? 1 : t && t.pagesRendered > 0 ? t.pagesRendered / t.pageCount : null;
  return /* @__PURE__ */ n("div", {
    "aria-hidden": "true",
    className: "bg-hover mt-4 h-1.5 overflow-hidden rounded-full",
    children: /* @__PURE__ */ n("div", {
      className: `bg-accent h-full rounded-full transition-[width] ${i === null ? "w-full animate-pulse" : ""}`,
      style: i === null ? void 0 : { width: `${i * 100}%` }
    })
  });
}
function I({ name: t, checked: e, onChoose: i, label: o, controls: a }) {
  return /* @__PURE__ */ n("label", {
    className: "text-fg flex cursor-pointer items-center gap-2 text-sm",
    children: [/* @__PURE__ */ n("input", {
      type: "radio",
      name: t,
      className: "accent-accent",
      checked: e,
      onChange: i,
      "aria-controls": a
    }), o]
  });
}
export {
  Z as PrintDialog
};
//# sourceMappingURL=print-dialog-EnTOmlgu-PZ486O8Y.js.map

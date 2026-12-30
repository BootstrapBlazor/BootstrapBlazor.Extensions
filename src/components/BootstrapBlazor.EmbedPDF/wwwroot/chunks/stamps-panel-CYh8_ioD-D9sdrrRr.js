import { u as F, g as H, a1 as O, a2 as R, a3 as W, a4 as q, X as K, a5 as U, a6 as V, k as b, v as k, a7 as X, a8 as _, a9 as G, aa as J, l as r, S as M, T as f, m as d, W as Q, ab as Y, ac as Z } from "./init-AprdfuJS.js";
import { u as ee } from "./library-export-Cj6c4nof-Bowr-krI.js";
import { PlatformToken as re } from "@embedpdf/core";
const m = "all";
function oe() {
  const t = F(), c = H(), s = O(), p = ee(), { standard: E, sidebar: T, libraries: S } = R(), l = W({ kind: T ?? ["stamps"] }), w = q(), { activeToolId: L } = K(), { locale: I } = U(), z = V("stamps"), [A, h] = b(null), [g, u] = b(null), [x, o] = b(null), [P, v] = b(m), y = z.props?.libraryId;
  k(() => {
    typeof y == "string" && v(y);
  }, [y]), k(() => {
    let e = !0;
    return u("loading"), X(s).then(() => Promise.all([_(s, G(I), E), J(s, S ?? [])])).catch((a) => {
      console.error("[embedpdf] stamp libraries failed:", a), e && o(t("demo.stampsError"));
    }).finally(() => e && u(null)), () => {
      e = !1;
    };
  }, [s, I]), k(() => {
    L !== "stamp" && h(null);
  }, [L]);
  const $ = (e) => {
    o(null), h(e.id), s.armAsset(e.id).catch((a) => {
      console.error("[embedpdf] arm stamp failed:", a), h(null), o(t("demo.stampsArmError"));
    });
  }, j = (e) => {
    o(null), u("importing"), s.importLibrary(e, { name: e.name.replace(/\.pdf$/i, "") }).then(({ library: a }) => v(a.id)).catch((a) => {
      console.error("[embedpdf] stamp library import failed:", a), o(t("demo.stampsImportError"));
    }).finally(() => u(null));
  }, B = () => {
    o(null), c.capability(re).pickFile({
      kind: "stamp-library",
      accept: Z
    }).then((e) => e && j(e)).catch((e) => {
      console.error("[embedpdf] picking a stamp library failed:", e), o(t("demo.stampsImportError"));
    });
  }, D = (e, a) => p(e, `${a || "stamps"}.pdf`, "stamp-library"), n = l.length === 1 ? l[0].id : l.some((e) => e.id === P) ? P : m, i = n === m ? null : l.find((e) => e.id === n) ?? null, N = n === m ? w : w.filter((e) => e.libraryId === n), C = (e) => e === "embedpdf-standard" || (S ?? []).some((a) => a.id === e);
  return /* @__PURE__ */ r("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: [
      l.length > 0 && /* @__PURE__ */ r("div", {
        className: "border-border-subtle flex items-center gap-1 border-b p-2",
        children: [l.length > 1 ? /* @__PURE__ */ r("select", {
          value: n,
          onChange: (e) => v(e.target.value),
          "aria-label": t("panels.stamps"),
          className: "border-border bg-surface text-fg min-w-0 flex-1 rounded border px-2 py-1.5 text-sm",
          children: [/* @__PURE__ */ r("option", {
            value: m,
            children: t("demo.stampsAll")
          }), l.map((e) => /* @__PURE__ */ r("option", {
            value: e.id,
            children: e.name
          }, e.id))]
        }) : /* @__PURE__ */ r("span", {
          className: "text-fg-muted min-w-0 flex-1 truncate px-1 text-xs font-semibold uppercase tracking-wide",
          children: l[0].name
        }), i && /* @__PURE__ */ r(M, { children: [/* @__PURE__ */ r(f, {
          label: t("demo.stampsExportLibrary"),
          onClick: () => D(i.id, i.name),
          className: "text-fg-muted hover:text-fg grid h-7 w-7 shrink-0 place-items-center rounded",
          children: /* @__PURE__ */ r(d, {
            name: "download",
            size: 14
          })
        }), !C(i.id) && /* @__PURE__ */ r(f, {
          label: t("demo.stampsRemoveLibrary"),
          onClick: () => void s.deleteLibrary(i.id),
          className: "text-fg-muted hover:text-fg grid h-7 w-7 shrink-0 place-items-center rounded",
          children: /* @__PURE__ */ r(d, {
            name: "trash",
            size: 14
          })
        })] })]
      }),
      /* @__PURE__ */ r("div", {
        className: "min-h-0 flex-1 overflow-y-auto p-3",
        children: g === "loading" && N.length === 0 ? /* @__PURE__ */ r("div", {
          className: "flex flex-col items-center gap-3 px-4 py-10 text-center",
          children: [/* @__PURE__ */ r("div", { className: "border-border-subtle border-t-accent h-6 w-6 animate-spin rounded-full border-2" }), /* @__PURE__ */ r("p", {
            className: "text-fg-muted text-sm",
            children: t("demo.stampsLoading")
          })]
        }) : N.length === 0 ? /* @__PURE__ */ r("div", {
          className: "flex flex-col items-center gap-3 px-4 py-10 text-center",
          children: [/* @__PURE__ */ r(d, {
            name: "rubberStamp",
            size: 32,
            className: "text-fg-muted"
          }), /* @__PURE__ */ r("p", {
            className: "text-fg-muted text-sm",
            children: t("demo.stampsEmpty")
          })]
        }) : /* @__PURE__ */ r("ul", {
          className: "grid grid-cols-2 gap-3",
          children: N.map((e) => /* @__PURE__ */ r("li", {
            className: "group relative",
            children: [/* @__PURE__ */ r(te, {
              asset: e,
              armed: A === e.id,
              onArm: () => $(e)
            }), !C(e.libraryId) && /* @__PURE__ */ r(f, {
              label: t("demo.stampsRemoveStamp"),
              onClick: () => void s.deleteAsset(e.id),
              className: "bg-surface border-border text-fg-muted hover:text-fg absolute end-1 top-1 grid h-5 w-5 place-items-center rounded-full border opacity-0 shadow-sm focus:opacity-100 group-hover:opacity-100",
              children: /* @__PURE__ */ r(d, {
                name: "x",
                size: 12
              })
            })]
          }, e.id))
        })
      }),
      (x || A) && /* @__PURE__ */ r("div", {
        className: `border-border-subtle shrink-0 border-t px-3 py-2 text-xs ${x ? "text-red-600" : "text-fg-muted"}`,
        children: x ?? t("demo.stampsArmedHint")
      }),
      /* @__PURE__ */ r("div", {
        className: "border-border-subtle shrink-0 border-t p-3",
        children: /* @__PURE__ */ r(Q, {
          content: { label: t("demo.stampsImportHint") },
          children: (e) => /* @__PURE__ */ r("button", {
            ...e,
            type: "button",
            disabled: g != null,
            onClick: B,
            className: "border-border text-fg hover:bg-hover flex w-full items-center justify-center gap-2 rounded-md border px-3 py-1.5 text-sm disabled:opacity-40",
            children: [/* @__PURE__ */ r(d, {
              name: "rubberStampPlus",
              size: 16
            }), t(g === "importing" ? "demo.stampsImporting" : "demo.stampsImport")]
          })
        })
      })
    ]
  });
}
function te({ asset: t, armed: c, onArm: s }) {
  const p = Y(t.id);
  return /* @__PURE__ */ r(f, {
    label: t.label,
    onClick: s,
    "aria-pressed": c,
    className: `flex aspect-square w-full items-center justify-center rounded-md border p-2 ${c ? "border-accent bg-accent-light ring-accent ring-2" : "border-border-subtle hover:border-border hover:bg-hover"}`,
    children: p ? /* @__PURE__ */ r("img", {
      src: p,
      alt: t.label,
      className: "max-h-full max-w-full object-contain"
    }) : /* @__PURE__ */ r("span", {
      className: "text-fg truncate text-sm",
      children: t.label
    })
  });
}
export {
  oe as StampsPanel
};
//# sourceMappingURL=stamps-panel-CYh8_ioD-D9sdrrRr.js.map

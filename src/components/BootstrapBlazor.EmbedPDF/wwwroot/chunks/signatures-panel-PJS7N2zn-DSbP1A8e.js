import { u as E, ae as T, aq as w, ar as P, as as V, at as v, a3 as R, aj as z, h as y, au as j, w as A, ak as $, i as e, k as h, j as N, _ as D, av as q, aw as S, ao as F, ap as H, ax as O, ay as _ } from "./wasm-url-asset-8CA_KhYU.js";
import { l as B, v as M } from "./signature-result-CiEN5nQw-3Y00fjuW.js";
const K = (n) => n.kind === "fqn" ? n.name : `#${n.objectNumber}`;
function J() {
  const n = E(), i = T(), o = w(), m = P(), l = V(), r = v((s) => s.target), f = v((s) => s.busy), { activeToolId: d } = R(), c = z("signature-maker"), [b, p] = y(null), [u, a] = y(null), [k, I] = y(null);
  j((s) => s.onInvalidationPredicted, (s) => I(o.getSignature(s.field)?.fieldName ?? K(s.field))), j((s) => s.onValidated, (s) => {
    s.verdicts.some((g) => g.invalidationPredicted) || I(null);
  }), A(() => {
    $(i);
  }, [i]), A(() => {
    d !== "stamp" && p(null);
  }, [d]);
  const t = (s) => {
    if (a(null), r) {
      o.placeMark({ assetId: s.id }, { field: r }).then((g) => {
        g.status === "signed" && B(o, g.result) && (console.error("[embedpdf] verification information not added:", M(g.result)), a(n("demo.signedWithoutValidationInfo")));
      }).catch((g) => {
        console.error("[embedpdf] placing the mark failed:", g), a(n("demo.signError"));
      });
      return;
    }
    p(s.id), i.armAsset(s.id).catch((g) => {
      console.error("[embedpdf] arm mark failed:", g), p(null), a(n("demo.stampsArmError"));
    });
  }, x = (m.libraries ?? "many") === "many" || l.length === 0, C = (m.kinds ?? ["signature", "initials"]).includes("initials");
  return /* @__PURE__ */ e("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: [
      /* @__PURE__ */ e("div", {
        className: "min-h-0 flex-1 overflow-y-auto p-3",
        children: [l.length === 0 ? /* @__PURE__ */ e("div", {
          className: "flex flex-col items-center gap-3 px-4 py-8 text-center",
          children: [/* @__PURE__ */ e(h, {
            name: "signature",
            size: 32,
            className: "text-fg-muted"
          }), /* @__PURE__ */ e("p", {
            className: "text-fg-muted text-sm",
            children: n("demo.signaturesEmpty")
          })]
        }) : /* @__PURE__ */ e("ul", {
          className: "flex flex-col gap-3",
          children: l.map((s) => /* @__PURE__ */ e(U, {
            row: s,
            armedId: b,
            wantsInitials: C,
            onPick: t,
            onAddInitials: () => c.open({
              exclusive: "modal",
              props: { libraryId: s.libraryId }
            })
          }, s.libraryId))
        }), /* @__PURE__ */ e(W, {})]
      }),
      k && /* @__PURE__ */ e("div", {
        className: "border-border-subtle shrink-0 border-t px-3 py-2 text-xs text-amber-700",
        children: n("demo.signaturesInvalidating", { params: { field: k } })
      }),
      (u || r || b) && /* @__PURE__ */ e("div", {
        className: `border-border-subtle shrink-0 border-t px-3 py-2 text-xs ${u ? "text-red-600" : "text-fg-muted"}`,
        children: u ?? n(r ? f ? "demo.signSigning" : "demo.signaturesTargetHint" : "demo.signaturesArmedHint")
      }),
      x ? /* @__PURE__ */ e("div", {
        className: "border-border-subtle shrink-0 border-t p-3",
        children: /* @__PURE__ */ e("button", {
          type: "button",
          onClick: () => c.open({ exclusive: "modal" }),
          className: "border-border text-fg hover:bg-hover flex w-full items-center justify-center gap-2 rounded-md border px-3 py-1.5 text-sm",
          children: [/* @__PURE__ */ e(h, {
            name: "plus",
            size: 16
          }), n("demo.signaturesNew")]
        })
      }) : null
    ]
  });
}
function U({ row: n, armedId: i, wantsInitials: o, onPick: m, onAddInitials: l }) {
  const r = E(), f = T(), [d, c] = y(null), b = async () => {
    const a = await f.exportLibrary(n.libraryId).catch(() => null);
    a && F(a, `${n.name || "signature"}.pdf`, "application/pdf");
  }, p = () => {
    const a = d?.trim();
    c(null), a && a !== n.name && f.updateLibrary(n.libraryId, { name: a });
  }, u = "text-fg-muted hover:text-fg grid h-6 w-6 shrink-0 place-items-center rounded";
  return /* @__PURE__ */ e("li", {
    className: "border-border-subtle rounded-md border p-2",
    children: [/* @__PURE__ */ e("div", {
      className: "flex items-center gap-1",
      children: [
        d !== null ? /* @__PURE__ */ e("input", {
          autoFocus: !0,
          value: d,
          onChange: (a) => c(a.target.value),
          onBlur: p,
          onKeyDown: (a) => {
            a.key === "Enter" && p(), a.key === "Escape" && c(null);
          },
          className: "border-border bg-surface text-fg min-w-0 flex-1 rounded border px-1.5 py-0.5 text-sm"
        }) : /* @__PURE__ */ e("span", {
          className: "text-fg min-w-0 flex-1 truncate text-sm font-medium",
          children: n.name
        }),
        /* @__PURE__ */ e(N, {
          label: r("demo.signaturesRename"),
          onClick: () => c(n.name),
          className: u,
          children: /* @__PURE__ */ e(h, {
            name: "pencilMarker",
            size: 13
          })
        }),
        /* @__PURE__ */ e(N, {
          label: r("demo.signaturesExport"),
          onClick: b,
          className: u,
          children: /* @__PURE__ */ e(h, {
            name: "download",
            size: 13
          })
        }),
        /* @__PURE__ */ e(N, {
          label: r("demo.signaturesRemove"),
          onClick: () => void f.deleteLibrary(n.libraryId),
          className: u,
          children: /* @__PURE__ */ e(h, {
            name: "trash",
            size: 13
          })
        })
      ]
    }), /* @__PURE__ */ e("div", {
      className: "mt-2 grid grid-cols-[2fr_1fr] gap-2",
      children: [n.signatures.map((a) => /* @__PURE__ */ e(L, {
        asset: a,
        label: r("demo.signatureLabel"),
        armed: i === a.id,
        onPick: () => m(a)
      }, a.id)), o ? n.initials ? /* @__PURE__ */ e(L, {
        asset: n.initials,
        label: r("demo.initialsLabel"),
        armed: i === n.initials.id,
        onPick: () => m(n.initials)
      }) : /* @__PURE__ */ e(N, {
        label: r("demo.signaturesAddInitials"),
        onClick: l,
        className: "border-border-subtle text-fg-muted hover:bg-hover flex h-16 items-center justify-center rounded-md border border-dashed text-xs",
        children: /* @__PURE__ */ e(h, {
          name: "plus",
          size: 14
        })
      }) : null]
    })]
  });
}
function L({ asset: n, label: i, armed: o, onPick: m }) {
  const l = H(n.id);
  return /* @__PURE__ */ e(N, {
    label: i,
    onClick: m,
    "aria-pressed": o,
    className: `flex h-16 items-center justify-center rounded-md border p-1 ${o ? "border-accent bg-accent-light ring-accent ring-2" : "border-border-subtle hover:border-border hover:bg-hover"}`,
    children: l ? /* @__PURE__ */ e("img", {
      src: l,
      alt: i,
      className: "max-h-full max-w-full object-contain"
    }) : /* @__PURE__ */ e("span", {
      className: "text-fg-muted text-xs",
      children: i
    })
  });
}
function W() {
  const n = E(), i = w(), o = D(q, (t) => t.getSnapshot()), m = v((t) => t.signatures), l = v((t) => t.target), r = v((t) => t.verdictsPending), f = v((t) => t.validationFailed), [d, c] = y(!1), b = o?.signatures ?? [], p = (t) => r ? null : m.find((x) => x.index === t.index)?.verdict ?? null, u = (t) => n(t ? O[S(t)] : f && !d ? "demo.signaturesValidationFailed" : r || d ? "demo.signaturesValidating" : "demo.signaturesSigned"), a = (t) => t ? _[S(t)] : "text-fg-muted", k = (t) => !!l && (l.kind === "fqn" ? l.name === t.fieldName : l.objectNumber === (t.field.kind === "objectNumber" ? t.field.objectNumber : -1)), I = () => {
    c(!0), i.validate().catch((t) => console.error("[embedpdf] signature validation failed:", t)).finally(() => c(!1));
  };
  return /* @__PURE__ */ e("div", {
    className: "mt-4",
    children: [/* @__PURE__ */ e("div", {
      className: "flex items-center justify-between",
      children: [/* @__PURE__ */ e("span", {
        className: "text-fg-muted text-xs font-semibold uppercase tracking-wide",
        children: n("demo.signaturesInDocument")
      }), b.some((t) => t.signed) ? /* @__PURE__ */ e("button", {
        type: "button",
        disabled: d,
        onClick: I,
        className: "text-accent text-xs hover:underline disabled:opacity-60",
        children: n(d ? "demo.signaturesValidating" : f ? "demo.signaturesRetry" : "demo.signaturesValidate")
      }) : null]
    }), b.length === 0 ? /* @__PURE__ */ e("p", {
      className: "text-fg-muted mt-1 text-xs",
      children: n("demo.signaturesNone")
    }) : /* @__PURE__ */ e("ul", {
      className: "mt-1 flex flex-col gap-1",
      children: b.map((t) => {
        const x = p(t);
        return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("button", {
          type: "button",
          onClick: () => t.signed ? i.requestInspection(t.field) : i.setTarget(t.field),
          className: `hover:bg-hover flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm ${k(t) ? "bg-accent-light" : ""}`,
          children: [
            /* @__PURE__ */ e(h, {
              name: t.signed ? "check" : "signature",
              size: 14,
              className: t.signed ? "text-green-600" : "text-fg-muted"
            }),
            /* @__PURE__ */ e("span", {
              className: "text-fg min-w-0 flex-1 truncate",
              children: t.fieldName
            }),
            /* @__PURE__ */ e("span", {
              className: `shrink-0 text-end text-xs ${t.signed ? a(x) : "text-fg-muted"}`,
              ...t.signed && x ? { "data-epdf-signature-headline": S(x) } : {},
              children: t.signed ? u(x) : n("demo.signaturesUnsigned")
            })
          ]
        }) }, t.index);
      })
    })]
  });
}
export {
  J as SignaturesPanel
};
//# sourceMappingURL=signatures-panel-PJS7N2zn-DSbP1A8e.js.map

import { u as P, a1 as A, ad as C, ae as V, af as R, ag as v, X as z, a6 as w, k, ah as T, v as L, a7 as O, l as t, m as h, T as N, p as $, P as D, ai as E, ab as H, aj as q, ak as B } from "./init-AprdfuJS.js";
import { l as F, v as M } from "./signature-result-CiEN5nQw-3Y00fjuW.js";
import { u as _ } from "./library-export-Cj6c4nof-Bowr-krI.js";
import { SignatureToken as K } from "@embedpdf/plugin-signature";
const U = (n) => n.kind === "fqn" ? n.name : `#${n.objectNumber}`;
function Z() {
  const n = P(), r = A(), d = C(), m = V(), o = R(), i = v((a) => a.target), p = v((a) => a.busy), { activeToolId: u } = z(), l = w("signature-maker"), [x, g] = k(null), [b, c] = k(null), [s, y] = k(null);
  T((a) => a.onInvalidationPredicted, (a) => y(d.getSignature(a.field)?.fieldName ?? U(a.field))), T((a) => a.onValidated, (a) => {
    a.verdicts.some((f) => f.invalidationPredicted) || y(null);
  }), L(() => {
    O(r);
  }, [r]), L(() => {
    u !== "stamp" && g(null);
  }, [u]);
  const I = (a) => {
    if (c(null), i) {
      d.placeMark({ assetId: a.id }, { field: i }).then((f) => {
        f.status === "signed" && F(d, f.result) && (console.error("[embedpdf] verification information not added:", M(f.result)), c(n("demo.signedWithoutValidationInfo")));
      }).catch((f) => {
        console.error("[embedpdf] placing the mark failed:", f), c(n("demo.signError"));
      });
      return;
    }
    g(a.id), r.armAsset(a.id).catch((f) => {
      console.error("[embedpdf] arm mark failed:", f), g(null), c(n("demo.stampsArmError"));
    });
  }, S = (m.libraries ?? "many") === "many" || o.length === 0, e = (m.kinds ?? ["signature", "initials"]).includes("initials");
  return /* @__PURE__ */ t("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: [
      /* @__PURE__ */ t("div", {
        className: "min-h-0 flex-1 overflow-y-auto p-3",
        children: [o.length === 0 ? /* @__PURE__ */ t("div", {
          className: "flex flex-col items-center gap-3 px-4 py-8 text-center",
          children: [/* @__PURE__ */ t(h, {
            name: "signature",
            size: 32,
            className: "text-fg-muted"
          }), /* @__PURE__ */ t("p", {
            className: "text-fg-muted text-sm",
            children: n("demo.signaturesEmpty")
          })]
        }) : /* @__PURE__ */ t("ul", {
          className: "flex flex-col gap-3",
          children: o.map((a) => /* @__PURE__ */ t(W, {
            row: a,
            armedId: x,
            wantsInitials: e,
            onPick: I,
            onAddInitials: () => l.open({
              exclusive: "modal",
              props: { libraryId: a.libraryId }
            })
          }, a.libraryId))
        }), /* @__PURE__ */ t(X, {})]
      }),
      s && /* @__PURE__ */ t("div", {
        className: "border-border-subtle shrink-0 border-t px-3 py-2 text-xs text-amber-700",
        children: n("demo.signaturesInvalidating", { params: { field: s } })
      }),
      (b || i || x) && /* @__PURE__ */ t("div", {
        className: `border-border-subtle shrink-0 border-t px-3 py-2 text-xs ${b ? "text-red-600" : "text-fg-muted"}`,
        children: b ?? n(i ? p ? "demo.signSigning" : "demo.signaturesTargetHint" : "demo.signaturesArmedHint")
      }),
      S ? /* @__PURE__ */ t("div", {
        className: "border-border-subtle shrink-0 border-t p-3",
        children: /* @__PURE__ */ t("button", {
          type: "button",
          onClick: () => l.open({ exclusive: "modal" }),
          className: "border-border text-fg hover:bg-hover flex w-full items-center justify-center gap-2 rounded-md border px-3 py-1.5 text-sm",
          children: [/* @__PURE__ */ t(h, {
            name: "plus",
            size: 16
          }), n("demo.signaturesNew")]
        })
      }) : null
    ]
  });
}
function W({ row: n, armedId: r, wantsInitials: d, onPick: m, onAddInitials: o }) {
  const i = P(), p = A(), [u, l] = k(null), x = _(), g = () => x(n.libraryId, `${n.name || "signature"}.pdf`, "signature"), b = () => {
    const s = u?.trim();
    l(null), s && s !== n.name && p.updateLibrary(n.libraryId, { name: s });
  }, c = "text-fg-muted hover:text-fg grid h-6 w-6 shrink-0 place-items-center rounded";
  return /* @__PURE__ */ t("li", {
    className: "border-border-subtle rounded-md border p-2",
    children: [/* @__PURE__ */ t("div", {
      className: "flex items-center gap-1",
      children: [
        u !== null ? /* @__PURE__ */ t("input", {
          autoFocus: !0,
          value: u,
          onChange: (s) => l(s.target.value),
          onBlur: b,
          onKeyDown: (s) => {
            s.key === "Enter" && b(), s.key === "Escape" && l(null);
          },
          className: "border-border bg-surface text-fg min-w-0 flex-1 rounded border px-1.5 py-0.5 text-sm"
        }) : /* @__PURE__ */ t("span", {
          className: "text-fg min-w-0 flex-1 truncate text-sm font-medium",
          children: n.name
        }),
        /* @__PURE__ */ t(N, {
          label: i("demo.signaturesRename"),
          onClick: () => l(n.name),
          className: c,
          children: /* @__PURE__ */ t(h, {
            name: "pencilMarker",
            size: 13
          })
        }),
        /* @__PURE__ */ t(N, {
          label: i("demo.signaturesExport"),
          onClick: g,
          className: c,
          children: /* @__PURE__ */ t(h, {
            name: "download",
            size: 13
          })
        }),
        /* @__PURE__ */ t(N, {
          label: i("demo.signaturesRemove"),
          onClick: () => void p.deleteLibrary(n.libraryId),
          className: c,
          children: /* @__PURE__ */ t(h, {
            name: "trash",
            size: 13
          })
        })
      ]
    }), /* @__PURE__ */ t("div", {
      className: "mt-2 grid grid-cols-[2fr_1fr] gap-2",
      children: [n.signatures.map((s) => /* @__PURE__ */ t(j, {
        asset: s,
        label: i("demo.signatureLabel"),
        armed: r === s.id,
        onPick: () => m(s)
      }, s.id)), d ? n.initials ? /* @__PURE__ */ t(j, {
        asset: n.initials,
        label: i("demo.initialsLabel"),
        armed: r === n.initials.id,
        onPick: () => m(n.initials)
      }) : /* @__PURE__ */ t(N, {
        label: i("demo.signaturesAddInitials"),
        onClick: o,
        className: "border-border-subtle text-fg-muted hover:bg-hover flex h-16 items-center justify-center rounded-md border border-dashed text-xs",
        children: /* @__PURE__ */ t(h, {
          name: "plus",
          size: 14
        })
      }) : null]
    })]
  });
}
function j({ asset: n, label: r, armed: d, onPick: m }) {
  const o = H(n.id);
  return /* @__PURE__ */ t(N, {
    label: r,
    onClick: m,
    "aria-pressed": d,
    className: `flex h-16 items-center justify-center rounded-md border p-1 ${d ? "border-accent bg-accent-light ring-accent ring-2" : "border-border-subtle hover:border-border hover:bg-hover"}`,
    children: o ? /* @__PURE__ */ t("img", {
      src: o,
      alt: r,
      className: "max-h-full max-w-full object-contain"
    }) : /* @__PURE__ */ t("span", {
      className: "text-fg-muted text-xs",
      children: r
    })
  });
}
function X() {
  const n = P(), r = C(), d = $(), m = D(K, (e) => e.getSnapshot()), o = v((e) => e.signatures), i = v((e) => e.target), p = v((e) => e.verdictsPending), u = v((e) => e.validationFailed), [l, x] = k(!1), g = m?.signatures ?? [], b = (e) => p ? null : o.find((a) => a.index === e.index)?.verdict ?? null, c = (e) => n(e ? q[E(e)] : u && !l ? "demo.signaturesValidationFailed" : p || l ? "demo.signaturesValidating" : "demo.signaturesSigned"), s = (e) => e ? B[E(e)] : "text-fg-muted", y = (e) => !!i && (i.kind === "fqn" ? i.name === e.fieldName : i.objectNumber === (e.field.kind === "objectNumber" ? e.field.objectNumber : -1)), I = (e) => {
    r.reveal(e.field), e.signed ? (r.requestInspection(e.field), d()) : r.setTarget(e.field);
  }, S = () => {
    x(!0), r.validate().catch((e) => console.error("[embedpdf] signature validation failed:", e)).finally(() => x(!1));
  };
  return /* @__PURE__ */ t("div", {
    className: "mt-4",
    children: [/* @__PURE__ */ t("div", {
      className: "flex items-center justify-between",
      children: [/* @__PURE__ */ t("span", {
        className: "text-fg-muted text-xs font-semibold uppercase tracking-wide",
        children: n("demo.signaturesInDocument")
      }), g.some((e) => e.signed) ? /* @__PURE__ */ t("button", {
        type: "button",
        disabled: l,
        onClick: S,
        className: "text-accent text-xs hover:underline disabled:opacity-60",
        children: n(l ? "demo.signaturesValidating" : u ? "demo.signaturesRetry" : "demo.signaturesValidate")
      }) : null]
    }), g.length === 0 ? /* @__PURE__ */ t("p", {
      className: "text-fg-muted mt-1 text-xs",
      children: n("demo.signaturesNone")
    }) : /* @__PURE__ */ t("ul", {
      className: "mt-1 flex flex-col gap-1",
      children: g.map((e) => {
        const a = b(e);
        return /* @__PURE__ */ t("li", { children: /* @__PURE__ */ t("button", {
          type: "button",
          onClick: () => I(e),
          className: `hover:bg-hover flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm ${y(e) ? "bg-accent-light" : ""}`,
          children: [
            /* @__PURE__ */ t(h, {
              name: e.signed ? "check" : "signature",
              size: 14,
              className: e.signed ? "text-green-600" : "text-fg-muted"
            }),
            /* @__PURE__ */ t("span", {
              className: "text-fg min-w-0 flex-1 truncate",
              children: e.fieldName
            }),
            /* @__PURE__ */ t("span", {
              className: `shrink-0 text-end text-xs ${e.signed ? s(a) : "text-fg-muted"}`,
              ...e.signed && a ? { "data-epdf-signature-headline": E(a) } : {},
              children: e.signed ? c(a) : n("demo.signaturesUnsigned")
            })
          ]
        }) }, e.index);
      })
    })]
  });
}
export {
  Z as SignaturesPanel
};
//# sourceMappingURL=signatures-panel-Bm5Zy7vX-KRkyjWs-.js.map

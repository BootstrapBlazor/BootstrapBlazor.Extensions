import { u as G, K as W, a6 as J, ac as H, af as S, k as f, _ as X, v as Z, ah as z, aB as ee, l as t, m as te, aj as ne, aC as ae, aD as ie, ai as se } from "./init-Db3s0oLR.js";
import { saveFile as de } from "@embedpdf/web";
import { certificateSubject as oe } from "@embedpdf/plugin-signature";
import { isPluginError as re } from "@embedpdf/core";
import { FormToken as le } from "@embedpdf/plugin-form";
const ce = (e) => e ? se[z(e)] : "demo.verdictIndeterminate", me = (e, i) => {
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? e : s.toLocaleDateString(i, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}, ue = {
  "signed-by": "demo.inspectSigner",
  "certificate-holder": "demo.inspectCertificateHolder",
  "timestamp-authority": "demo.inspectTimestampAuthority",
  "stated-in-pdf": "demo.inspectStatedName"
}, ge = {
  valid: "demo.integrityValid",
  invalid: "demo.integrityInvalid",
  indeterminate: "demo.integrityIndeterminate"
}, pe = {
  valid: "demo.cryptographyValid",
  invalid: "demo.cryptographyInvalid",
  unsupported: "demo.cryptographyUnsupported"
}, fe = {
  signature: "demo.qualifiedSignature",
  seal: "demo.qualifiedSeal"
}, he = {
  trusted: "demo.trustTrusted",
  untrusted: "demo.trustUntrusted",
  unknown: "demo.trustUnknown"
}, xe = (e, i) => i !== void 0 && Object.prototype.hasOwnProperty.call(e, i) ? e[i] ?? null : null, be = (e, i) => e.length === i.length && e.every((s, d) => s === i[d]), ve = (e) => (e ?? []).filter((i, s) => s === 0 || !be(i, e[s - 1])), ye = (e) => {
  try {
    const i = oe(e);
    return i.commonName ?? i.organization;
  } catch {
    return null;
  }
}, Ne = {
  "no-timestamp": "demo.longTermNoTimestamp",
  untrusted: "demo.longTermUntrusted",
  "no-answer": "demo.longTermNoAnswer",
  revoked: "demo.longTermRevoked"
}, we = (e) => re(e) && e.cause?.code === "Network" ? "demo.longTermAddUnreachable" : "demo.longTermAddFailed", _ = (e, i) => {
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? e : s.toLocaleString(i);
}, P = (e) => e === "valid" ? "text-green-600" : e === "invalid" ? "text-red-600" : e === "valid-untrusted" ? "text-amber-600" : "text-fg-muted";
function Re() {
  const e = G(), i = W(), s = J("signature-inspector"), d = H(), A = S((a) => a.status);
  S((a) => a.signatures);
  const g = S((a) => a.verdictsPending), p = S((a) => a.validationFailed), [h, x] = f(!1), [B, $] = f(null), [C, O] = f(!1), [V, q] = f(null), m = s.props?.field, o = m ? d.getSignature(m) : null, n = m && !g ? d.getVerdict(m) : null, b = o?.widget ?? null, M = X(le), v = (b && M?.getWidget(b)?.rect) ?? null, F = v && v.width > 0 && v.height > 0 ? v : null, j = () => {
    x(!0), d.validate().catch((a) => console.error("[embedpdf] signature validation failed:", a)).finally(() => x(!1));
  };
  if (Z(() => {
    !s.isOpen || !o?.signed || d.listVerdicts() || d.hasPendingVerdicts() || d.hasValidationFailed() || j();
  }, [s.isOpen, o?.index]), !s.isOpen || !m || !o || A !== "ready") return null;
  const r = n?.longTerm ?? null, k = r?.missing[0] ?? null, K = r ? r.enabled ? r.expiresAt ? e("demo.longTermUntil", { params: { date: me(r.expiresAt, i) } }) : null : k ? e(Ne[k.reason], { params: { name: k.certificate ?? e("demo.longTermUnnamed") } }) : null : null, Q = () => {
    O(!0), q(null), d.addValidationInfo(m).catch((a) => {
      console.error("[embedpdf] adding verification information failed:", a), q(e(we(a)));
    }).finally(() => O(!1));
  }, y = n ? z(n) : null, U = h || g && !p, E = n?.trust === "trusted" ? n.path : null, N = !!E && B === o.index, I = (a, c) => {
    const T = xe(a, c);
    return T ? e(T) : "—";
  }, w = n?.modifications.verdict ?? null, R = n?.qualification ?? null, D = R?.signature === "qualified" && R.kind ? fe[R.kind] : null, u = n?.timestamp ?? null, Y = ee(o, u), l = (a, c, T = "text-fg") => /* @__PURE__ */ t("div", {
    className: "flex items-baseline justify-between gap-3 text-xs",
    children: [/* @__PURE__ */ t("span", {
      className: "text-fg-muted",
      children: a
    }), /* @__PURE__ */ t("span", {
      className: `text-end ${T}`,
      children: c
    })]
  }), L = /* @__PURE__ */ t("div", {
    className: "border-border bg-elevated w-72 rounded-lg border p-3 text-sm shadow-xl",
    children: [
      /* @__PURE__ */ t("div", {
        className: "flex items-center justify-between",
        children: [/* @__PURE__ */ t("span", {
          className: "text-fg font-semibold",
          children: e("demo.inspectTitle")
        }), /* @__PURE__ */ t("button", {
          type: "button",
          onClick: s.close,
          className: "text-fg-muted hover:bg-hover grid h-6 w-6 place-items-center rounded",
          "aria-label": e("demo.cancel"),
          children: /* @__PURE__ */ t(te, {
            name: "x",
            size: 14
          })
        })]
      }),
      /* @__PURE__ */ t("p", {
        className: `mt-1 text-sm font-medium ${y ? ne[y] : "text-fg-muted"}`,
        ...y && !U ? { "data-epdf-signature-headline": y } : {},
        children: e(U ? "demo.signaturesValidating" : p ? "demo.signaturesValidationFailed" : ce(n))
      }),
      /* @__PURE__ */ t("div", {
        className: "mt-2 flex flex-col gap-1",
        children: [
          ae(o, n).map(({ kind: a, name: c }) => /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            "data-signature-name": a,
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted",
              children: e(ue[a])
            }), /* @__PURE__ */ t("span", {
              className: "text-fg wrap-anywhere min-w-0 text-end",
              children: c
            })]
          }, a)),
          o.signer.reason ? l(e("demo.inspectReason"), o.signer.reason) : null,
          o.signer.location ? l(e("demo.inspectLocation"), o.signer.location) : null,
          o.signer.signedAt ? l(e("demo.inspectTime"), _(o.signer.signedAt, i)) : null,
          u ? /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted",
              children: e("demo.inspectTimestamp")
            }), /* @__PURE__ */ t("span", {
              className: "text-end",
              children: [
                /* @__PURE__ */ t("span", {
                  className: P(u.summary),
                  children: u.stampedAt ? _(u.stampedAt, i) : "—"
                }),
                Y ? /* @__PURE__ */ t("span", {
                  className: "text-fg-muted block",
                  children: Y
                }) : null,
                u.qualification?.timestamp === "qualified" ? /* @__PURE__ */ t("span", {
                  className: "block text-green-600",
                  "data-timestamp-qualified": !0,
                  children: e("demo.qualifiedTimestamp")
                }) : null
              ]
            })]
          }) : null
        ]
      }),
      /* @__PURE__ */ t("div", {
        className: "border-border-subtle mt-2 flex flex-col gap-1 border-t pt-2",
        children: [
          l(e("demo.inspectIntegrity"), I(ge, n?.integrity), P(n?.integrity === "valid" ? "valid" : n?.integrity === "invalid" ? "invalid" : null)),
          l(e("demo.inspectCryptography"), I(pe, n?.cryptography)),
          /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            "data-signature-trust": !0,
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted shrink-0",
              children: e("demo.inspectTrust")
            }), /* @__PURE__ */ t("span", {
              className: "min-w-0 text-end",
              children: [/* @__PURE__ */ t("span", {
                className: "text-fg",
                children: I(he, n?.trust)
              }), n?.trust === "trusted" && n.trustedThrough ? /* @__PURE__ */ t("span", {
                className: "text-fg-muted wrap-anywhere block",
                "data-signature-trust-source": !0,
                children: n.trustedThrough.name
              }) : null]
            })]
          }),
          D ? /* @__PURE__ */ t("p", {
            className: "text-end text-xs text-green-600",
            "data-signature-qualified": n.qualification.kind,
            children: e(D)
          }) : null,
          (n?.trustGaps ?? []).map((a, c) => /* @__PURE__ */ t("p", {
            className: "text-xs text-amber-600",
            "data-signature-trust-gap": !0,
            children: e("demo.trustGap", { params: { source: a.source.name } })
          }, c)),
          E ? /* @__PURE__ */ t("div", {
            className: "text-xs",
            children: [/* @__PURE__ */ t("button", {
              type: "button",
              "aria-expanded": N,
              onClick: () => $(N ? null : o.index),
              className: "text-accent hover:underline",
              children: e(N ? "demo.inspectHideCertificates" : "demo.inspectShowCertificates")
            }), N ? /* @__PURE__ */ t("ol", {
              className: "mt-1 flex flex-col gap-0.5",
              "data-signature-certificates": !0,
              children: ve(E).map((a, c) => /* @__PURE__ */ t("li", {
                className: "text-fg wrap-anywhere",
                children: ye(a) ?? e("demo.longTermUnnamed")
              }, c))
            }) : null]
          }) : null,
          n?.revocation === "good" && n.revocationAnswered ? l(e("demo.inspectRevocation"), e("demo.revocationGood")) : n?.revocation === "revoked" ? l(e("demo.inspectRevocation"), e("demo.revocationRevoked"), "text-red-600") : null,
          l(e("demo.inspectChanges"), w === "unchanged" ? n?.modifications.undone ? e("demo.verdictRestored") : e("demo.verdictUnchanged") : w === "permitted" ? e("demo.verdictPermitted") : w === "forbidden" ? e("demo.verdictForbidden") : "—", w === "forbidden" ? "text-red-600" : "text-fg"),
          n?.modifications.laterRevisions ? l(e("demo.inspectLaterRevisions"), String(n.modifications.laterRevisions)) : null,
          r ? /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            "data-long-term": !0,
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted shrink-0",
              children: e("demo.inspectLongTerm")
            }), /* @__PURE__ */ t("span", {
              className: "text-end",
              children: [/* @__PURE__ */ t("span", {
                className: r.enabled ? "text-green-600" : "text-fg",
                children: e(r.enabled ? "demo.longTermEnabled" : "demo.longTermNotEnabled")
              }), K ? /* @__PURE__ */ t("span", {
                className: "text-fg-muted block",
                children: K
              }) : null]
            })]
          }) : null
        ]
      }),
      r && !r.enabled && d.canAddValidationInfo() ? /* @__PURE__ */ t("div", {
        className: "mt-2",
        children: [/* @__PURE__ */ t("button", {
          type: "button",
          disabled: C,
          onClick: Q,
          className: "border-border text-fg hover:bg-hover w-full rounded-md border px-2 py-1 text-xs disabled:opacity-60",
          children: e(C ? "demo.longTermAdding" : "demo.longTermAdd")
        }), V ? /* @__PURE__ */ t("p", {
          className: "mt-1 text-xs text-red-600",
          children: V
        }) : null]
      }) : null,
      /* @__PURE__ */ t("div", {
        className: "mt-3 flex justify-end gap-2",
        children: [/* @__PURE__ */ t("button", {
          type: "button",
          disabled: h,
          onClick: j,
          className: "border-border text-fg hover:bg-hover rounded-md border px-2 py-1 text-xs disabled:opacity-60",
          children: e(p ? "demo.signaturesRetry" : "demo.signaturesValidate")
        }), /* @__PURE__ */ t(Te, { field: m })]
      })
    ]
  });
  return b?.page && F ? /* @__PURE__ */ t(ie, {
    anchor: {
      page: b.page,
      bounds: F
    },
    placement: "bottom",
    gap: 8,
    children: L
  }) : /* @__PURE__ */ t("div", {
    className: "absolute end-4 top-4 z-40",
    children: L
  });
}
function Te({ field: e }) {
  const i = G(), s = H(), d = s.getSignature(e), [A, g] = f(!1);
  if (!d || d.revisionIndex === null) return null;
  const p = d.revisionIndex, h = async () => {
    g(!0);
    try {
      de(await s.readRevision({ revisionIndex: p }), `${d.fieldName}-signed.pdf`, "application/pdf");
    } catch (x) {
      console.error("[embedpdf] signed revision download failed:", x);
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ t("button", {
    type: "button",
    disabled: A,
    onClick: () => void h(),
    className: "border-border text-fg hover:bg-hover rounded-md border px-2 py-1 text-xs disabled:opacity-60",
    children: i("demo.inspectDownload")
  });
}
export {
  Re as SignatureInspector
};
//# sourceMappingURL=signature-inspector-yw4iI31Z-CxtfaP6P.js.map

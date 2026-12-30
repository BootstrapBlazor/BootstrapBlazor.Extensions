import { u as z, K as W, a6 as J, ad as $, ag as S, k as x, _ as X, v as Z, ai as B, aE as ee, l as t, m as te, ak as ne, aF as ae, aG as ie, aj as se, g as de, V as oe, al as re } from "./init-AprdfuJS.js";
import { certificateSubject as le } from "@embedpdf/plugin-signature";
import { isPluginError as ce, PlatformToken as me } from "@embedpdf/core";
import { FormToken as ue } from "@embedpdf/plugin-form";
const ge = (e) => e ? se[B(e)] : "demo.verdictIndeterminate", pe = (e, i) => {
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? e : s.toLocaleDateString(i, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}, fe = {
  "signed-by": "demo.inspectSigner",
  "certificate-holder": "demo.inspectCertificateHolder",
  "timestamp-authority": "demo.inspectTimestampAuthority",
  "stated-in-pdf": "demo.inspectStatedName"
}, he = {
  valid: "demo.integrityValid",
  invalid: "demo.integrityInvalid",
  indeterminate: "demo.integrityIndeterminate"
}, xe = {
  valid: "demo.cryptographyValid",
  invalid: "demo.cryptographyInvalid",
  unsupported: "demo.cryptographyUnsupported"
}, be = {
  signature: "demo.qualifiedSignature",
  seal: "demo.qualifiedSeal"
}, ve = {
  trusted: "demo.trustTrusted",
  untrusted: "demo.trustUntrusted",
  unknown: "demo.trustUnknown"
}, ye = (e, i) => i !== void 0 && Object.prototype.hasOwnProperty.call(e, i) ? e[i] ?? null : null, Ne = (e, i) => e.length === i.length && e.every((s, o) => s === i[o]), we = (e) => (e ?? []).filter((i, s) => s === 0 || !Ne(i, e[s - 1])), Te = (e) => {
  try {
    const i = le(e);
    return i.commonName ?? i.organization;
  } catch {
    return null;
  }
}, ke = {
  "no-timestamp": "demo.longTermNoTimestamp",
  untrusted: "demo.longTermUntrusted",
  "no-answer": "demo.longTermNoAnswer",
  revoked: "demo.longTermRevoked"
}, Se = (e) => ce(e) && e.cause?.code === "Network" ? "demo.longTermAddUnreachable" : "demo.longTermAddFailed", G = (e, i) => {
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? e : s.toLocaleString(i);
}, H = (e) => e === "valid" ? "text-green-600" : e === "invalid" ? "text-red-600" : e === "valid-untrusted" ? "text-amber-600" : "text-fg-muted";
function Oe() {
  const e = z(), i = W(), s = J("signature-inspector"), o = $(), A = S((a) => a.status);
  S((a) => a.signatures);
  const m = S((a) => a.verdictsPending), p = S((a) => a.validationFailed), [f, b] = x(!1), [E, h] = x(null), [V, F] = x(!1), [q, K] = x(null), u = s.props?.field, d = u ? o.getSignature(u) : null, n = u && !m ? o.getVerdict(u) : null, v = d?.widget ?? null, M = X(ue), y = (v && M?.getWidget(v)?.rect) ?? null, j = y && y.width > 0 && y.height > 0 ? y : null, U = () => {
    b(!0), o.validate().catch((a) => console.error("[embedpdf] signature validation failed:", a)).finally(() => b(!1));
  };
  if (Z(() => {
    !s.isOpen || !d?.signed || o.listVerdicts() || o.hasPendingVerdicts() || o.hasValidationFailed() || U();
  }, [s.isOpen, d?.index]), !s.isOpen || !u || !d || A !== "ready") return null;
  const r = n?.longTerm ?? null, I = r?.missing[0] ?? null, D = r ? r.enabled ? r.expiresAt ? e("demo.longTermUntil", { params: { date: pe(r.expiresAt, i) } }) : null : I ? e(ke[I.reason], { params: { name: I.certificate ?? e("demo.longTermUnnamed") } }) : null : null, Q = () => {
    F(!0), K(null), o.addValidationInfo(u).catch((a) => {
      console.error("[embedpdf] adding verification information failed:", a), K(e(Se(a)));
    }).finally(() => F(!1));
  }, N = n ? B(n) : null, Y = f || m && !p, R = n?.trust === "trusted" ? n.path : null, w = !!R && E === d.index, C = (a, c) => {
    const k = ye(a, c);
    return k ? e(k) : "—";
  }, T = n?.modifications.verdict ?? null, O = n?.qualification ?? null, L = O?.signature === "qualified" && O.kind ? be[O.kind] : null, g = n?.timestamp ?? null, P = ee(d, g), l = (a, c, k = "text-fg") => /* @__PURE__ */ t("div", {
    className: "flex items-baseline justify-between gap-3 text-xs",
    children: [/* @__PURE__ */ t("span", {
      className: "text-fg-muted",
      children: a
    }), /* @__PURE__ */ t("span", {
      className: `text-end ${k}`,
      children: c
    })]
  }), _ = /* @__PURE__ */ t("div", {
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
        className: `mt-1 text-sm font-medium ${N ? ne[N] : "text-fg-muted"}`,
        ...N && !Y ? { "data-epdf-signature-headline": N } : {},
        children: e(Y ? "demo.signaturesValidating" : p ? "demo.signaturesValidationFailed" : ge(n))
      }),
      /* @__PURE__ */ t("div", {
        className: "mt-2 flex flex-col gap-1",
        children: [
          ae(d, n).map(({ kind: a, name: c }) => /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            "data-signature-name": a,
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted",
              children: e(fe[a])
            }), /* @__PURE__ */ t("span", {
              className: "text-fg wrap-anywhere min-w-0 text-end",
              children: c
            })]
          }, a)),
          d.signer.reason ? l(e("demo.inspectReason"), d.signer.reason) : null,
          d.signer.location ? l(e("demo.inspectLocation"), d.signer.location) : null,
          d.signer.signedAt ? l(e("demo.inspectTime"), G(d.signer.signedAt, i)) : null,
          g ? /* @__PURE__ */ t("div", {
            className: "flex items-baseline justify-between gap-3 text-xs",
            children: [/* @__PURE__ */ t("span", {
              className: "text-fg-muted",
              children: e("demo.inspectTimestamp")
            }), /* @__PURE__ */ t("span", {
              className: "text-end",
              children: [
                /* @__PURE__ */ t("span", {
                  className: H(g.summary),
                  children: g.stampedAt ? G(g.stampedAt, i) : "—"
                }),
                P ? /* @__PURE__ */ t("span", {
                  className: "text-fg-muted block",
                  children: P
                }) : null,
                g.qualification?.timestamp === "qualified" ? /* @__PURE__ */ t("span", {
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
          l(e("demo.inspectIntegrity"), C(he, n?.integrity), H(n?.integrity === "valid" ? "valid" : n?.integrity === "invalid" ? "invalid" : null)),
          l(e("demo.inspectCryptography"), C(xe, n?.cryptography)),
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
                children: C(ve, n?.trust)
              }), n?.trust === "trusted" && n.trustedThrough ? /* @__PURE__ */ t("span", {
                className: "text-fg-muted wrap-anywhere block",
                "data-signature-trust-source": !0,
                children: n.trustedThrough.name
              }) : null]
            })]
          }),
          L ? /* @__PURE__ */ t("p", {
            className: "text-end text-xs text-green-600",
            "data-signature-qualified": n.qualification.kind,
            children: e(L)
          }) : null,
          (n?.trustGaps ?? []).map((a, c) => /* @__PURE__ */ t("p", {
            className: "text-xs text-amber-600",
            "data-signature-trust-gap": !0,
            children: e("demo.trustGap", { params: { source: a.source.name } })
          }, c)),
          R ? /* @__PURE__ */ t("div", {
            className: "text-xs",
            children: [/* @__PURE__ */ t("button", {
              type: "button",
              "aria-expanded": w,
              onClick: () => h(w ? null : d.index),
              className: "text-accent hover:underline",
              children: e(w ? "demo.inspectHideCertificates" : "demo.inspectShowCertificates")
            }), w ? /* @__PURE__ */ t("ol", {
              className: "mt-1 flex flex-col gap-0.5",
              "data-signature-certificates": !0,
              children: we(R).map((a, c) => /* @__PURE__ */ t("li", {
                className: "text-fg wrap-anywhere",
                children: Te(a) ?? e("demo.longTermUnnamed")
              }, c))
            }) : null]
          }) : null,
          n?.revocation === "good" && n.revocationAnswered ? l(e("demo.inspectRevocation"), e("demo.revocationGood")) : n?.revocation === "revoked" ? l(e("demo.inspectRevocation"), e("demo.revocationRevoked"), "text-red-600") : null,
          l(e("demo.inspectChanges"), T === "unchanged" ? n?.modifications.undone ? e("demo.verdictRestored") : e("demo.verdictUnchanged") : T === "permitted" ? e("demo.verdictPermitted") : T === "forbidden" ? e("demo.verdictForbidden") : "—", T === "forbidden" ? "text-red-600" : "text-fg"),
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
              }), D ? /* @__PURE__ */ t("span", {
                className: "text-fg-muted block",
                children: D
              }) : null]
            })]
          }) : null
        ]
      }),
      r && !r.enabled && o.canAddValidationInfo() ? /* @__PURE__ */ t("div", {
        className: "mt-2",
        children: [/* @__PURE__ */ t("button", {
          type: "button",
          disabled: V,
          onClick: Q,
          className: "border-border text-fg hover:bg-hover w-full rounded-md border px-2 py-1 text-xs disabled:opacity-60",
          children: e(V ? "demo.longTermAdding" : "demo.longTermAdd")
        }), q ? /* @__PURE__ */ t("p", {
          className: "mt-1 text-xs text-red-600",
          children: q
        }) : null]
      }) : null,
      /* @__PURE__ */ t("div", {
        className: "mt-3 flex justify-end gap-2",
        children: [/* @__PURE__ */ t("button", {
          type: "button",
          disabled: f,
          onClick: U,
          className: "border-border text-fg hover:bg-hover rounded-md border px-2 py-1 text-xs disabled:opacity-60",
          children: e(p ? "demo.signaturesRetry" : "demo.signaturesValidate")
        }), /* @__PURE__ */ t(Ae, { field: u })]
      })
    ]
  });
  return v?.page && j ? /* @__PURE__ */ t(ie, {
    anchor: {
      page: v.page,
      bounds: j
    },
    placement: "bottom",
    gap: 8,
    children: _
  }) : /* @__PURE__ */ t("div", {
    className: "absolute end-4 top-4 z-40",
    children: _
  });
}
function Ae({ field: e }) {
  const i = z(), s = $(), o = de(), A = oe(), m = s.getSignature(e), [p, f] = x(!1);
  if (!m || m.revisionIndex === null) return null;
  const b = m.revisionIndex, E = async () => {
    f(!0);
    try {
      const h = re(await s.readRevision({ revisionIndex: b }), `${m.fieldName}-signed.pdf`, "application/pdf");
      await o.capability(me, A ?? void 0).saveFile(h, { kind: "signed-revision" });
    } catch (h) {
      console.error("[embedpdf] signed revision download failed:", h);
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ t("button", {
    type: "button",
    disabled: p,
    onClick: () => void E(),
    className: "border-border text-fg hover:bg-hover rounded-md border px-2 py-1 text-xs disabled:opacity-60",
    children: i("demo.inspectDownload")
  });
}
export {
  Oe as SignatureInspector
};
//# sourceMappingURL=signature-inspector-dJSTvt41-Oxw03rr8.js.map

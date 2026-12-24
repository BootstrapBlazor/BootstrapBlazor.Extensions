import { u as j, aj as T, aq as B, h as i, aH as L, ap as R, i as e, a0 as w, aI as A } from "./wasm-url-asset-8CA_KhYU.js";
import { l as E, v as D } from "./signature-result-CiEN5nQw-3Y00fjuW.js";
function P(t) {
  if (!A(t)) return null;
  const { details: n, cause: s } = t;
  return n?.authority ? s?.code === "Network" ? "demo.signTimestampUnreachable" : "demo.signTimestampRefused" : null;
}
function q() {
  const t = j(), n = T("signature-sign"), s = B(), [u, K] = i(""), [m, S] = i(""), [g, I] = i("approval"), [r, f] = i(null), [p, x] = i(null), [h, y] = i(null), c = L(), d = n.props?.field, a = n.props?.mark, v = R(a && "assetId" in a ? a.assetId : null);
  if (!n.isOpen || !d || !a) return null;
  const F = {
    ...u.trim() ? { reason: u.trim() } : {},
    ...m.trim() ? { location: m.trim() } : {}
  }, N = async (l) => {
    f(l), x(null);
    try {
      if (l === "sign") {
        const o = await s.sign({
          field: d,
          mark: a,
          signer: F,
          ...g !== "approval" && s.canCertify() ? { certify: { permission: Number(g.slice(-1)) } } : {}
        });
        if (E(s, o)) {
          console.error("[embedpdf] verification information not added:", D(o)), y(t("demo.signedWithoutValidationInfo"));
          return;
        }
      } else await s.fillField(d, a);
      n.close();
    } catch (o) {
      const k = P(o);
      x(k ? t(k) : o instanceof Error ? o.message : String(o));
    } finally {
      f(null);
    }
  }, b = "border-border bg-surface text-fg w-full rounded border px-2 py-1.5 text-sm", C = () => {
    y(null), n.close();
  };
  return h ? /* @__PURE__ */ e(w, {
    labelledBy: c,
    onClose: C,
    className: "border-border bg-surface w-96 rounded-lg border p-4 shadow-xl",
    children: [
      /* @__PURE__ */ e("h2", {
        id: c,
        className: "text-fg text-base font-semibold",
        children: t("demo.signTitle")
      }),
      /* @__PURE__ */ e("p", {
        className: "mt-3 text-sm text-amber-600",
        children: h
      }),
      /* @__PURE__ */ e("div", {
        className: "mt-4 flex justify-end",
        children: /* @__PURE__ */ e("button", {
          type: "button",
          onClick: C,
          className: "bg-accent text-on-accent rounded-md px-3 py-1.5 text-sm",
          children: t("panel.close")
        })
      })
    ]
  }) : /* @__PURE__ */ e(w, {
    labelledBy: c,
    onClose: () => {
      r == null && n.close();
    },
    className: "border-border bg-surface w-96 rounded-lg border p-4 shadow-xl",
    children: [
      /* @__PURE__ */ e("h2", {
        id: c,
        className: "text-fg text-base font-semibold",
        children: t("demo.signTitle")
      }),
      /* @__PURE__ */ e("div", {
        className: "border-border-subtle mt-3 flex h-24 items-center justify-center rounded-md border p-2",
        children: v ? /* @__PURE__ */ e("img", {
          src: v,
          alt: "",
          className: "max-h-full max-w-full object-contain"
        }) : /* @__PURE__ */ e("span", {
          className: "text-fg-muted text-sm",
          children: t("demo.signatureLabel")
        })
      }),
      /* @__PURE__ */ e("label", {
        className: "text-fg-muted mt-3 block text-xs",
        children: [t("demo.signReason"), /* @__PURE__ */ e("input", {
          value: u,
          onChange: (l) => K(l.target.value),
          className: b
        })]
      }),
      /* @__PURE__ */ e("label", {
        className: "text-fg-muted mt-2 block text-xs",
        children: [t("demo.signLocation"), /* @__PURE__ */ e("input", {
          value: m,
          onChange: (l) => S(l.target.value),
          className: b
        })]
      }),
      s.canCertify() ? /* @__PURE__ */ e("label", {
        className: "text-fg-muted mt-3 block text-xs",
        children: [t("demo.signKind"), /* @__PURE__ */ e("select", {
          value: g,
          onChange: (l) => I(l.target.value),
          className: b,
          children: [
            /* @__PURE__ */ e("option", {
              value: "approval",
              children: t("demo.signKindApproval")
            }),
            /* @__PURE__ */ e("option", {
              value: "certify-3",
              children: t("demo.signKindCertifyAnnotate")
            }),
            /* @__PURE__ */ e("option", {
              value: "certify-2",
              children: t("demo.signKindCertifyFill")
            }),
            /* @__PURE__ */ e("option", {
              value: "certify-1",
              children: t("demo.signKindCertifyLocked")
            })
          ]
        })]
      }) : null,
      p ? /* @__PURE__ */ e("p", {
        className: "mt-2 text-sm text-red-600",
        children: p
      }) : null,
      /* @__PURE__ */ e("div", {
        className: "mt-4 flex justify-end gap-2",
        children: [
          /* @__PURE__ */ e("button", {
            type: "button",
            disabled: r != null,
            onClick: n.close,
            className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm",
            children: t("demo.cancel")
          }),
          s.canFill(d) ? /* @__PURE__ */ e("button", {
            type: "button",
            disabled: r != null,
            onClick: () => void N("fill"),
            className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm disabled:opacity-60",
            children: t("demo.signFill")
          }) : null,
          s.canSign(d) ? /* @__PURE__ */ e("button", {
            type: "button",
            disabled: r != null,
            onClick: () => void N("sign"),
            className: "bg-accent text-on-accent rounded-md px-3 py-1.5 text-sm disabled:opacity-60",
            children: t(r === "sign" ? "demo.signSigning" : "demo.signButton")
          }) : null
        ]
      })
    ]
  });
}
export {
  q as SignDialog
};
//# sourceMappingURL=sign-dialog-BZ-u3DaO-PU7l5OEG.js.map

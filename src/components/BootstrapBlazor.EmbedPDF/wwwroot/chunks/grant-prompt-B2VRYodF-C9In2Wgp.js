import { V as x, aK as z, l as e, aL as F, aI as y, u as h, ar as N, k as p, Q as R, m as E, g as O, P as $ } from "./init-AprdfuJS.js";
import { PlatformToken as I } from "@embedpdf/core";
const P = [
  "displayName",
  "email",
  "title",
  "organization",
  "organizationalUnit"
], V = {
  displayName: "name",
  email: "email",
  title: "organization-title",
  organization: "organization",
  organizationalUnit: "off"
}, _ = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function b(t) {
  return P.filter((n) => {
    const a = t[n]?.trim();
    return a ? n === "email" ? a.length > 254 || !_.test(a) : a.length > 256 : !1;
  });
}
const S = (t) => P.filter((n) => t.fields[n] !== void 0), v = (t, n) => S(t).every((a) => t.fields[a] !== "required" || !!n[a]?.trim());
function D(t) {
  const n = {};
  for (const a of P) {
    const i = t[a]?.trim();
    i && (n[a] = i);
  }
  return n;
}
const A = "bg-surface border-border focus:border-accent focus:ring-accent text-fg placeholder:text-fg-muted block w-full rounded-md border px-3 py-2.5 text-sm focus:outline-none focus:ring-1 disabled:opacity-50", k = "border-border text-fg-secondary hover:bg-hover flex-1 cursor-pointer rounded-md border px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50", w = "bg-accent text-on-accent flex-1 cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";
function L({ request: t, answers: n, onChange: a, invalid: i, disabled: c }) {
  const s = h(), r = N(), d = S(t);
  return /* @__PURE__ */ e("div", {
    className: "flex flex-col gap-4",
    children: [
      /* @__PURE__ */ e("p", {
        className: "text-fg-secondary text-sm",
        children: s("grantPrompt.asks")
      }),
      t.purpose && /* @__PURE__ */ e("p", {
        className: "bg-surface-alt text-fg rounded-md p-3 text-sm",
        children: t.purpose
      }),
      d.map((o, m) => {
        const l = `${r}-${o}`, u = i.includes(o);
        return /* @__PURE__ */ e("div", { children: [
          /* @__PURE__ */ e("label", {
            className: "text-fg mb-1.5 block text-sm font-medium",
            htmlFor: l,
            children: [s(`grantPrompt.fields.${o}`), t.fields[o] === "optional" && /* @__PURE__ */ e("span", {
              className: "text-fg-muted font-normal",
              children: [
                " (",
                s("grantPrompt.optional"),
                ")"
              ]
            })]
          }),
          /* @__PURE__ */ e("input", {
            id: l,
            type: o === "email" ? "email" : "text",
            autoComplete: V[o],
            value: n[o] ?? "",
            onChange: (f) => a({
              ...n,
              [o]: f.target.value
            }),
            disabled: c,
            required: t.fields[o] === "required",
            "aria-invalid": u || void 0,
            "aria-describedby": u ? `${l}-invalid` : void 0,
            className: A,
            autoFocus: m === 0
          }),
          u && /* @__PURE__ */ e("p", {
            id: `${l}-invalid`,
            className: "mt-1 text-sm text-red-500",
            children: s(o === "email" ? "grantPrompt.invalidEmail" : "grantPrompt.invalid")
          })
        ] }, o);
      }),
      /* @__PURE__ */ e("div", {
        className: "text-fg-muted flex flex-col gap-1 text-xs",
        children: [
          t.fields.displayName !== void 0 && /* @__PURE__ */ e("p", { children: s("grantPrompt.shownOnChanges") }),
          /* @__PURE__ */ e("p", { children: s("grantPrompt.final") }),
          t.privacyUrl && /* @__PURE__ */ e(B, { uri: t.privacyUrl })
        ]
      })
    ]
  });
}
function B({ uri: t }) {
  const n = h(), a = x(), i = O().capability(I, a ?? void 0), c = $(I, (d) => d.isReplaced("openUri")), s = i.addressOf(t);
  if (s === null) return null;
  const r = "text-accent self-start underline";
  return c ? /* @__PURE__ */ e("button", {
    type: "button",
    role: "link",
    title: s,
    className: r,
    onClick: () => i.openUri(s),
    children: n("grantPrompt.privacy")
  }) : /* @__PURE__ */ e("a", {
    href: s,
    target: "_blank",
    rel: "noopener noreferrer",
    className: r,
    children: n("grantPrompt.privacy")
  });
}
function j() {
  const t = x(), n = z((i) => i.documents).find((i) => i.id === t), a = n?.openRequest;
  return !t || !n || !a ? null : /* @__PURE__ */ e("div", {
    className: "bg-app flex h-full w-full items-center justify-center overflow-auto p-8",
    children: /* @__PURE__ */ e("div", {
      className: "bg-surface border-border w-full max-w-sm rounded-xl border p-6 shadow-lg",
      children: a.kind === "passphrase" ? /* @__PURE__ */ e(M, {
        docId: t,
        name: n.name,
        passphraseProvided: a.passphraseProvided
      }) : /* @__PURE__ */ e(K, {
        docId: t,
        name: n.name,
        request: a.request
      })
    })
  });
}
function T({ title: t, name: n }) {
  return /* @__PURE__ */ e("div", {
    className: "flex flex-col items-center text-center",
    children: [
      /* @__PURE__ */ e("div", {
        className: "bg-accent-light mb-4 rounded-full p-4",
        children: /* @__PURE__ */ e(E, {
          name: "lock",
          size: 28,
          className: "text-accent"
        })
      }),
      /* @__PURE__ */ e("h3", {
        className: "text-fg text-lg font-semibold",
        children: t
      }),
      n && /* @__PURE__ */ e("p", {
        className: "text-fg-muted mt-1 text-sm",
        children: n
      })
    ]
  });
}
function M({ docId: t, name: n, passphraseProvided: a }) {
  const { retry: i, close: c } = y(), s = h(), r = N(), [d, o] = p("");
  return /* @__PURE__ */ e("form", {
    onSubmit: (l) => {
      l.preventDefault(), d && i(t, { passphrase: d }).catch(() => o(""));
    },
    children: [
      /* @__PURE__ */ e(T, {
        title: s("grantPrompt.passphraseTitle"),
        name: n
      }),
      /* @__PURE__ */ e("p", {
        className: "text-fg-secondary mt-4 text-center text-sm",
        children: s(a ? "grantPrompt.passphraseIncorrect" : "grantPrompt.passphraseRequired")
      }),
      /* @__PURE__ */ e("div", {
        className: "mt-5",
        children: [/* @__PURE__ */ e("label", {
          className: "text-fg mb-1.5 block text-sm font-medium",
          htmlFor: r,
          children: s("grantPrompt.passphraseLabel")
        }), /* @__PURE__ */ e("input", {
          id: r,
          type: "password",
          autoComplete: "off",
          value: d,
          onChange: (l) => o(l.target.value),
          className: A,
          autoFocus: !0
        })]
      }),
      /* @__PURE__ */ e("div", {
        className: "mt-6 flex gap-3",
        children: [/* @__PURE__ */ e("button", {
          type: "button",
          onClick: () => void c(t),
          className: k,
          children: s("grantPrompt.cancel")
        }), /* @__PURE__ */ e("button", {
          type: "submit",
          disabled: !d,
          className: w,
          children: s("grantPrompt.open")
        })]
      })
    ]
  });
}
function K({ docId: t, name: n, request: a }) {
  const { retry: i, close: c } = y(), s = h(), [r, d] = p({}), [o, m] = p(!1), l = o ? b(r) : a.invalid;
  return /* @__PURE__ */ e("form", {
    onSubmit: (f) => {
      f.preventDefault(), m(!0), !(!v(a, r) || b(r).length > 0) && i(t, { visitorIdentity: D(r) }).catch(() => {
      });
    },
    noValidate: !0,
    children: [
      /* @__PURE__ */ e(T, {
        title: s("grantPrompt.openTitle"),
        name: n
      }),
      /* @__PURE__ */ e("div", {
        className: "mt-5",
        children: /* @__PURE__ */ e(L, {
          request: a,
          answers: r,
          onChange: d,
          invalid: l,
          disabled: !1
        })
      }),
      /* @__PURE__ */ e("div", {
        className: "mt-6 flex gap-3",
        children: [/* @__PURE__ */ e("button", {
          type: "button",
          onClick: () => void c(t),
          className: k,
          children: s("grantPrompt.cancel")
        }), /* @__PURE__ */ e("button", {
          type: "submit",
          disabled: !v(a, r),
          className: w,
          children: s("grantPrompt.open")
        })]
      })
    ]
  });
}
function G() {
  const t = x(), n = F((g) => g.identityRequest), { identify: a, declineIdentity: i } = y(), c = h(), s = N(), [r, d] = p({}), [o, m] = p(!1), [l, u] = p(!1);
  if (!t || !n) return null;
  const f = o ? b(r) : n.invalid, C = () => {
    l || i(t);
  }, U = async (g) => {
    if (g.preventDefault(), m(!0), !(l || !v(n, r) || b(r).length > 0)) {
      u(!0);
      try {
        await a(t, D(r));
      } catch {
        m(!1);
      } finally {
        u(!1);
      }
    }
  };
  return /* @__PURE__ */ e(R, {
    labelledBy: s,
    onClose: C,
    className: "bg-surface border-border w-full max-w-sm rounded-xl border p-6 shadow-lg",
    children: /* @__PURE__ */ e("form", {
      onSubmit: (g) => void U(g),
      noValidate: !0,
      children: [
        /* @__PURE__ */ e("h3", {
          id: s,
          className: "text-fg text-lg font-semibold",
          children: c("grantPrompt.changeTitle")
        }),
        /* @__PURE__ */ e("div", {
          className: "mt-4",
          children: /* @__PURE__ */ e(L, {
            request: n,
            answers: r,
            onChange: d,
            invalid: f,
            disabled: l
          })
        }),
        /* @__PURE__ */ e("div", {
          className: "mt-6 flex gap-3",
          children: [/* @__PURE__ */ e("button", {
            type: "button",
            onClick: C,
            disabled: l,
            className: k,
            children: c("grantPrompt.notNow")
          }), /* @__PURE__ */ e("button", {
            type: "submit",
            disabled: l || !v(n, r),
            className: w,
            children: c(l ? "grantPrompt.saving" : "grantPrompt.continue")
          })]
        })
      ]
    })
  });
}
export {
  j as GrantPrompt,
  G as VisitorIdentityDialog
};
//# sourceMappingURL=grant-prompt-B2VRYodF-C9In2Wgp.js.map

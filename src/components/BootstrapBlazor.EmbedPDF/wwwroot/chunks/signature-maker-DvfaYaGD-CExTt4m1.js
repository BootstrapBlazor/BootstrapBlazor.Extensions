import { u as L, a6 as j, a1 as K, ae as z, k as l, ar as G, l as t, m as O, Q as W, A as C, v as R, aA as Y, aB as $, g as H, aC as J, aD as Q } from "./init-AprdfuJS.js";
import { INITIALS_MARK_NAME as E, SIGNATURES_LIBRARY_KIND as X, SIGNATURE_MARK_NAME as q } from "@embedpdf/plugin-signature";
import { PlatformToken as V } from "@embedpdf/core";
const Z = [], y = {
  width: 360,
  height: 120
};
function ee({ fileName: n, onPicked: o }) {
  const s = L(), c = H(), i = C(0), p = C(0), u = C(!1);
  return R(() => (u.current = !1, () => {
    u.current = !0;
  }), []), /* @__PURE__ */ t("button", {
    type: "button",
    onClick: () => {
      const d = ++i.current;
      c.capability(V).pickFile({
        kind: "signature",
        accept: "image/png,image/jpeg,application/pdf"
      }).then((m) => {
        !m || u.current || d < p.current || (p.current = d, o(m));
      }).catch((m) => {
        console.error("[embedpdf] picking a signature failed:", m);
      });
    },
    className: "border-border-subtle text-fg-muted hover:bg-hover flex h-24 cursor-pointer items-center justify-center rounded-md border border-dashed text-sm",
    children: n ?? s("demo.makerUploadHint")
  });
}
function _({ value: n, onChange: o, fonts: s }) {
  const c = L(), [i, p] = l("draw"), [u, h] = l([]), [d, m] = l(""), [f, S] = l(s[0]?.key ?? ""), [I, N] = l(null), [v, A] = l(0), g = C(null), b = C(null), [x, M] = l(null);
  R(() => {
    const e = i === "type" ? s.find((r) => r.key === f) : void 0;
    if (!e) return;
    let a = !0;
    return Y(e).then((r) => a && M(r), (r) => console.error("[embedpdf] loading the signature font failed:", r)), () => {
      a = !1;
    };
  }, [
    i,
    f,
    s
  ]), $(x ? [x] : Z), R(() => {
    const e = g.current;
    if (!e) return;
    const a = window.devicePixelRatio || 1;
    e.width = y.width * a, e.height = y.height * a;
    const r = e.getContext("2d");
    if (r) {
      r.setTransform(a, 0, 0, a, 0, 0), r.clearRect(0, 0, y.width, y.height), r.lineCap = "round", r.lineJoin = "round", r.lineWidth = 2.5, r.strokeStyle = getComputedStyle(e).color || "#000";
      for (const U of u)
        r.beginPath(), U.forEach((T, B) => B === 0 ? r.moveTo(T.x, T.y) : r.lineTo(T.x, T.y)), r.stroke();
    }
  }, [u, i]);
  const P = (e) => {
    const a = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - a.left,
      y: e.clientY - a.top
    };
  }, k = (e) => {
    h(e), o(e.length ? {
      kind: "ink",
      strokes: e,
      color: "#000000",
      strokeWidth: 2.5
    } : null);
  }, w = (e, a) => {
    m(e), S(a), o(e.trim() ? {
      kind: "text",
      text: e.trim(),
      fontFamily: a,
      color: "#000000",
      fontSize: 36
    } : null);
  }, D = (e) => {
    N(e.name), o(J(e) ? {
      kind: "pdf",
      source: e,
      pageIndex: 0
    } : {
      kind: "image",
      source: e
    });
  }, F = (e) => `rounded px-2 py-1 text-xs font-medium ${i === e ? "bg-accent text-on-accent" : "text-fg-muted hover:bg-hover"}`;
  return /* @__PURE__ */ t("div", {
    className: "flex flex-col gap-2",
    children: [/* @__PURE__ */ t("div", {
      className: "flex items-center gap-1",
      children: [
        /* @__PURE__ */ t("button", {
          type: "button",
          className: F("draw"),
          onClick: () => p("draw"),
          children: c("demo.makerDraw")
        }),
        s.length > 0 ? /* @__PURE__ */ t("button", {
          type: "button",
          className: F("type"),
          onClick: () => p("type"),
          children: c("demo.makerType")
        }) : null,
        /* @__PURE__ */ t("button", {
          type: "button",
          className: F("upload"),
          onClick: () => p("upload"),
          children: c("demo.makerUpload")
        }),
        /* @__PURE__ */ t("div", { className: "flex-1" }),
        n ? /* @__PURE__ */ t("button", {
          type: "button",
          onClick: () => {
            k([]), m(""), N(null), A(v + 1), o(null);
          },
          className: "text-fg-muted hover:text-fg text-xs",
          children: c("demo.makerClear")
        }) : null
      ]
    }), i === "draw" ? /* @__PURE__ */ t("canvas", {
      ref: g,
      style: {
        width: y.width,
        height: y.height,
        touchAction: "none"
      },
      className: "border-border-subtle bg-surface text-fg rounded-md border",
      onPointerDown: (e) => {
        e.currentTarget.setPointerCapture(e.pointerId), b.current = [P(e)], h((a) => [...a, b.current]);
      },
      onPointerMove: (e) => {
        b.current && (b.current.push(P(e)), h((a) => [...a.slice(0, -1), [...b.current]]));
      },
      onPointerUp: () => {
        if (!b.current) return;
        const e = b.current;
        b.current = null, h((a) => {
          const r = [...a.slice(0, -1), e];
          return k(r), r;
        });
      }
    }) : i === "type" ? /* @__PURE__ */ t("div", {
      className: "flex flex-col gap-2",
      children: [/* @__PURE__ */ t("input", {
        value: d,
        placeholder: c("demo.makerTypePlaceholder"),
        onChange: (e) => w(e.target.value, f),
        style: x ? {
          fontFamily: `"${x.family}", cursive`,
          fontSize: 22
        } : void 0,
        className: "border-border bg-surface text-fg w-full rounded border px-2 py-1.5 text-sm"
      }), /* @__PURE__ */ t("label", {
        className: "text-fg-muted flex items-center gap-2 text-xs",
        children: [c("demo.makerFont"), /* @__PURE__ */ t("select", {
          value: f,
          onChange: (e) => w(d, e.target.value),
          className: "border-border bg-surface text-fg rounded border px-2 py-1 text-xs",
          children: s.map((e) => /* @__PURE__ */ t("option", {
            value: e.key,
            children: e.label
          }, e.key))
        })]
      })]
    }) : /* @__PURE__ */ t(ee, {
      fileName: I,
      onPicked: D
    }, v)]
  });
}
function ae() {
  const n = L(), o = j("signature-maker"), s = K(), c = z(), [i, p] = l(""), [u, h] = l(null), [d, m] = l(null), [f, S] = l(!1), [I, N] = l(null), v = G(), A = o.props?.libraryId, g = A ? s.getLibrary(A) : null, b = (c.kinds ?? ["signature", "initials"]).includes("initials"), [x] = l(() => Q(c.fonts));
  if (!o.isOpen) return null;
  const M = g ? d != null : i.trim().length > 0 && u != null, P = async () => {
    S(!0), N(null);
    try {
      if (g) await s.createAsset({
        libraryId: g.id,
        name: E,
        label: n("demo.initialsLabel"),
        mark: d
      });
      else {
        const { library: k } = await s.createLibrary(i.trim(), { kind: X }), w = k.id;
        await s.createAsset({
          libraryId: w,
          name: q,
          label: n("demo.signatureLabel"),
          mark: u
        }), d && await s.createAsset({
          libraryId: w,
          name: E,
          label: n("demo.initialsLabel"),
          mark: d
        });
      }
      p(""), h(null), m(null), o.close();
    } catch (k) {
      console.error("[embedpdf] saving the signature failed:", k), N(n("demo.makerError"));
    } finally {
      S(!1);
    }
  };
  return /* @__PURE__ */ t(W, {
    labelledBy: v,
    onClose: () => {
      f || o.close();
    },
    className: "border-border bg-surface w-[26rem] rounded-lg border p-4 shadow-xl",
    children: [
      /* @__PURE__ */ t("div", {
        className: "flex items-center justify-between",
        children: [/* @__PURE__ */ t("h2", {
          id: v,
          className: "text-fg text-base font-semibold",
          children: n(g ? "demo.signaturesAddInitials" : "demo.makerTitle")
        }), /* @__PURE__ */ t("button", {
          type: "button",
          onClick: o.close,
          className: "text-fg-muted hover:bg-hover grid h-7 w-7 place-items-center rounded-md",
          "aria-label": n("demo.cancel"),
          children: /* @__PURE__ */ t(O, {
            name: "x",
            size: 16
          })
        })]
      }),
      g ? null : /* @__PURE__ */ t("label", {
        className: "text-fg-muted mt-3 block text-xs",
        children: [n("demo.makerName"), /* @__PURE__ */ t("input", {
          value: i,
          placeholder: n("demo.makerNamePlaceholder"),
          onChange: (k) => p(k.target.value),
          className: "border-border bg-surface text-fg mt-1 w-full rounded border px-2 py-1.5 text-sm"
        })]
      }),
      g ? null : /* @__PURE__ */ t("div", {
        className: "mt-3",
        children: [/* @__PURE__ */ t("p", {
          className: "text-fg mb-1 text-xs font-semibold uppercase tracking-wide",
          children: n("demo.signatureLabel")
        }), /* @__PURE__ */ t(_, {
          value: u,
          onChange: h,
          fonts: x
        })]
      }),
      b ? /* @__PURE__ */ t("div", {
        className: "mt-3",
        children: [/* @__PURE__ */ t("p", {
          className: "text-fg mb-1 text-xs font-semibold uppercase tracking-wide",
          children: [n("demo.initialsLabel"), g ? null : /* @__PURE__ */ t("span", {
            className: "text-fg-muted ms-1 font-normal normal-case tracking-normal",
            children: n("demo.makerOptional")
          })]
        }), /* @__PURE__ */ t(_, {
          value: d,
          onChange: m,
          fonts: x
        })]
      }) : null,
      I ? /* @__PURE__ */ t("p", {
        className: "mt-2 text-sm text-red-600",
        children: I
      }) : null,
      /* @__PURE__ */ t("div", {
        className: "mt-4 flex justify-end gap-2",
        children: [/* @__PURE__ */ t("button", {
          type: "button",
          disabled: f,
          onClick: o.close,
          className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm",
          children: n("demo.cancel")
        }), /* @__PURE__ */ t("button", {
          type: "button",
          disabled: f || !M,
          onClick: () => void P(),
          className: "bg-accent text-on-accent rounded-md px-3 py-1.5 text-sm disabled:opacity-60",
          children: n(f ? "demo.makerSaving" : "demo.makerSave")
        })]
      })
    ]
  });
}
export {
  ae as SignatureMakerModal
};
//# sourceMappingURL=signature-maker-DvfaYaGD-CExTt4m1.js.map

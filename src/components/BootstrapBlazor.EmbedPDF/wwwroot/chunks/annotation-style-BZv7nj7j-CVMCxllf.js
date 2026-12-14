import { u as p, h as Z, C as G, V as H, X as V, j as O, Y as X, x as z, Z as B, l as t, m as y, _ as j, k as L, v as D, T as W, $ as Y, a0 as U, W as J, A as Q } from "./init-BYWqN7Ch.js";
import { u as x } from "./labels-C6_i87Oj-t-RVxOlf.js";
import { observeOutsidePress as ee } from "@embedpdf/web";
import { orientationPatch as te, annotationKey as ne } from "@embedpdf/plugin-annotation";
import { RedactionToken as le } from "@embedpdf/plugin-redaction";
import { FontsToken as $ } from "@embedpdf/plugin-fonts";
import { isLocalEngine as ae } from "@embedpdf/core";
const re = [
  "#000000",
  "#5f6368",
  "#e44234",
  "#ff8b00",
  "#ffd500",
  "#00cc66",
  "#00b8d9",
  "#4a90e2",
  "#9b51e0",
  "#f272c8",
  "#a0522d",
  "#ffffff"
], oe = [
  "helvetica",
  "helvetica-bold",
  "times-roman",
  "courier"
], se = [
  ["not-embedded", "notEmbedded"],
  ["subset", "subset"],
  ["preview-and-print", "previewAndPrint"],
  ["unsupported-format", "unsupportedFormat"],
  ["no-unicode-map", "noUnicodeMap"]
], ie = [
  8,
  9,
  10,
  11,
  12,
  14,
  16,
  18,
  24,
  36,
  48,
  72
], de = [
  {
    key: "solid",
    make: () => ({ kind: "solid" })
  },
  {
    key: "dashed-6-2",
    make: () => ({
      kind: "dashed",
      dash: [6, 2]
    })
  },
  {
    key: "dashed-3-3",
    make: () => ({
      kind: "dashed",
      dash: [3, 3]
    })
  },
  {
    key: "dashed-1-2",
    make: () => ({
      kind: "dashed",
      dash: [1, 2]
    })
  },
  {
    key: "cloudy-1",
    make: () => ({
      kind: "cloudy",
      intensity: 1
    })
  },
  {
    key: "cloudy-2",
    make: () => ({
      kind: "cloudy",
      intensity: 2
    })
  }
], ce = (e) => e.kind === "cloudy" ? `cloudy-${e.intensity >= 2 ? 2 : 1}` : e.kind === "dashed" ? `dashed-${e.dash.join("-")}` : "solid", ue = (e) => {
  const a = e.cloudyIntensity;
  if (a) return {
    kind: "cloudy",
    intensity: a
  };
  const n = e.dashArray;
  return e.borderStyle === "dashed" ? {
    kind: "dashed",
    dash: n?.length ? n : [3, 3]
  } : { kind: "solid" };
}, me = (e) => ({
  borderStyle: e.kind === "dashed" ? "dashed" : "solid",
  dashArray: e.kind === "dashed" ? e.dash : null,
  cloudyIntensity: e.kind === "cloudy" ? e.intensity : null
}), T = (e, a) => e.find((n) => n.value === a), fe = {
  highlight: "highlight",
  underline: "underline",
  squiggly: "squiggly",
  strikeout: "strikethrough",
  square: "square",
  circle: "circle"
};
function b({ label: e, mixed: a, children: n }) {
  const r = p();
  return /* @__PURE__ */ t("section", {
    className: "mb-5",
    children: [/* @__PURE__ */ t("label", {
      className: "text-fg mb-2 block text-sm font-medium",
      children: [e, a && /* @__PURE__ */ t("span", {
        className: "text-fg-muted ms-1.5 text-xs font-normal",
        children: r("stylePanel.mixed")
      })]
    }), n]
  });
}
const F = (e) => e == null || e === "transparent" || /^#([0-9a-f]{8})$/i.test(e) && e.slice(-2).toLowerCase() === "00";
function I({ color: e, active: a, onSelect: n }) {
  const r = p(), s = F(e) ? {
    backgroundColor: "#fff",
    backgroundImage: "linear-gradient(45deg, transparent 40%, #ef4444 40%, #ef4444 60%, transparent 60%)",
    backgroundSize: "100% 100%"
  } : { backgroundColor: e };
  return /* @__PURE__ */ t(W, {
    label: F(e) ? r("stylePanel.transparent") : e,
    onClick: () => n(e),
    className: `border-border-strong h-5 w-5 rounded-full border ${a ? "outline-accent outline outline-2 outline-offset-2" : ""}`,
    style: s
  });
}
function he({ value: e, onSelect: a, allowTransparent: n }) {
  const r = (s) => s.toLowerCase() === (e ?? "").toLowerCase();
  return /* @__PURE__ */ t("div", {
    className: "grid grid-cols-6 gap-x-1 gap-y-3",
    children: [re.map((s) => /* @__PURE__ */ t(I, {
      color: s,
      active: r(s),
      onSelect: a
    }, s)), n && /* @__PURE__ */ t(I, {
      color: "transparent",
      active: F(e ?? null),
      onSelect: a
    })]
  });
}
function M({ value: e, min: a, max: n, step: r, onChange: s }) {
  return /* @__PURE__ */ t("input", {
    type: "range",
    className: "accent-accent mb-1.5 h-1 w-full cursor-pointer",
    value: e,
    min: a,
    max: n,
    step: r,
    onChange: (i) => s(parseFloat(i.target.value))
  });
}
function K(e, a) {
  const n = Q(null);
  return D(() => {
    const r = n.current;
    return e && r ? ee(r, a) : void 0;
  }, [e, a]), n;
}
function P({ trigger: e, children: a }) {
  const [n, r] = L(!1);
  return /* @__PURE__ */ t("div", {
    ref: K(n, () => r(!1)),
    className: "relative w-full",
    children: [/* @__PURE__ */ t("button", {
      type: "button",
      onClick: () => r((s) => !s),
      className: "border-border bg-surface text-fg flex w-full items-center justify-between gap-2 rounded border px-3 py-1.5",
      children: [e, /* @__PURE__ */ t(y, {
        name: "chevronDown",
        size: 16,
        className: "text-fg-secondary shrink-0"
      })]
    }), n && /* @__PURE__ */ t("div", {
      className: "border-border bg-elevated absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded border p-1 shadow-lg",
      children: a(() => r(!1))
    })]
  });
}
function S({ selected: e, title: a, disabled: n, hint: r, onClick: s, children: i }) {
  return /* @__PURE__ */ t(J, {
    content: a ? { label: a } : null,
    options: { inMenu: !0 },
    children: (o) => /* @__PURE__ */ t("button", {
      ...o,
      type: "button",
      "aria-label": a,
      disabled: n,
      onClick: s,
      className: `flex w-full flex-col items-start rounded px-2 py-1.5 text-start text-sm ${n ? "text-fg-muted cursor-not-allowed" : "hover:bg-hover"} ${e ? "bg-selected" : ""} ${e && !n ? "text-accent" : ""} ${!e && !n ? "text-fg" : ""}`,
      children: [i, r && /* @__PURE__ */ t("span", {
        className: "text-fg-muted text-xs",
        children: r
      })]
    })
  });
}
function R(e) {
  if (e.kind === "cloudy") {
    const a = e.intensity >= 2 ? 5 : 3, n = Math.ceil(80 / (a * 2)), r = 80 / n, s = a + 1, i = a * 2 + 2, o = [`M 0 ${s}`];
    for (let d = 0; d < n; d++) o.push(`A ${a} ${a} 0 0 1 ${r * (d + 1)} ${s}`);
    return /* @__PURE__ */ t("svg", {
      width: "80",
      height: i,
      viewBox: `0 0 80 ${i}`,
      children: /* @__PURE__ */ t("path", {
        d: o.join(" "),
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinejoin: "round",
        strokeLinecap: "round"
      })
    });
  }
  return /* @__PURE__ */ t("svg", {
    width: "80",
    height: "8",
    viewBox: "0 0 80 8",
    children: /* @__PURE__ */ t("line", {
      x1: "0",
      y1: "4",
      x2: "80",
      y2: "4",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeDasharray: e.kind === "dashed" ? e.dash.join(" ") : void 0
    })
  });
}
function be({ value: e, styles: a, onChange: n }) {
  const r = x(), s = de.filter((i) => T(a, i.make().kind));
  return /* @__PURE__ */ t(P, {
    trigger: /* @__PURE__ */ t("span", {
      className: "text-fg-secondary",
      children: R(e)
    }),
    children: (i) => s.map((o) => {
      const d = o.make();
      return /* @__PURE__ */ t(S, {
        selected: ce(e) === o.key,
        title: r(T(a, d.kind)),
        onClick: () => {
          n(d), i();
        },
        children: /* @__PURE__ */ t("span", {
          className: "text-fg-secondary",
          children: R(d)
        })
      }, o.key);
    })
  });
}
const ge = {
  square: /* @__PURE__ */ t("path", { d: "M68 -4 L76 -4 L76 4 L68 4 Z" }),
  circle: /* @__PURE__ */ t("circle", {
    cx: "72",
    cy: "0",
    r: "4"
  }),
  diamond: /* @__PURE__ */ t("path", { d: "M72 -5 L77 0 L72 5 L67 0 Z" }),
  "open-arrow": /* @__PURE__ */ t("path", {
    d: "M67 -5 L77 0 L67 5",
    fill: "none"
  }),
  "closed-arrow": /* @__PURE__ */ t("path", { d: "M67 -5 L77 0 L67 5 Z" }),
  "r-open-arrow": /* @__PURE__ */ t("path", {
    d: "M77 -5 L67 0 L77 5",
    fill: "none"
  }),
  "r-closed-arrow": /* @__PURE__ */ t("path", { d: "M77 -5 L67 0 L77 5 Z" }),
  butt: /* @__PURE__ */ t("path", {
    d: "M72 -5 L72 5",
    fill: "none"
  }),
  slash: /* @__PURE__ */ t("path", {
    d: "M67 -5 L77 5",
    fill: "none"
  })
}, pe = {
  square: 68,
  circle: 68,
  diamond: 67,
  "open-arrow": 76,
  "closed-arrow": 67,
  "r-open-arrow": 67,
  "r-closed-arrow": 67,
  butt: 72,
  slash: 72
};
function A({ name: e, side: a }) {
  const n = ge[e], r = pe[e] ?? 77;
  return /* @__PURE__ */ t("svg", {
    width: "80",
    height: "20",
    viewBox: "0 0 80 20",
    className: "text-fg",
    children: /* @__PURE__ */ t("g", {
      transform: a === "start" ? "rotate(180 40 10)" : void 0,
      children: [/* @__PURE__ */ t("line", {
        x1: "4",
        y1: "10",
        x2: r,
        y2: "10",
        stroke: "currentColor",
        strokeWidth: "1.5"
      }), n && /* @__PURE__ */ t("g", {
        transform: "translate(0, 10)",
        fill: "currentColor",
        stroke: "currentColor",
        strokeWidth: "1.5",
        children: n
      })]
    })
  });
}
function _({ side: e, value: a, options: n, onChange: r }) {
  const s = x();
  return /* @__PURE__ */ t(P, {
    trigger: /* @__PURE__ */ t(A, {
      name: a,
      side: e
    }),
    children: (i) => n.map((o) => /* @__PURE__ */ t(S, {
      selected: a === o.value,
      title: s(o),
      onClick: () => {
        r(o.value), i();
      },
      children: /* @__PURE__ */ t(A, {
        name: o.value,
        side: e
      })
    }, o.value))
  });
}
function ye({ value: e, standard: a, onChange: n }) {
  const r = x(), s = p(), i = Y(), o = j($), d = U($, (c) => c.getFontList(), null), l = B((c) => ae(c.engine));
  D(() => {
    o?.ensureLoaded().catch(() => {
    });
  }, [o]);
  const m = (c) => {
    const h = c.weight >= 600 ? c.italic ? "boldItalic" : "bold" : c.italic ? "italic" : null, g = h ? `${c.familyName} ${s(`stylePanel.fontStyles.${h}`)}` : c.familyName, E = se.find(([w]) => c.restrictions.includes(w))?.[1];
    return {
      value: c.name,
      label: i.find((w) => w.key === c.name)?.label ?? g,
      ...c.canChoose ? {} : { reason: s(`stylePanel.fontRestrictions.${E ?? "other"}`) }
    };
  }, f = (c) => (d?.fonts ?? []).filter((h) => h.source === c && (h.canChoose && !h.builtIn || h.name === e)).map(m), k = [
    {
      title: s("stylePanel.fontGroups.document"),
      options: f("document")
    },
    {
      title: s(l ? "stylePanel.fontGroups.yours" : "stylePanel.fontGroups.server"),
      options: f("engine")
    },
    {
      title: s("stylePanel.fontGroups.standard"),
      options: a.filter((c) => oe.includes(c.value)).map((c) => ({
        value: c.value,
        label: r(c)
      }))
    }
  ].filter((c) => c.options.length > 0), v = T(a, e);
  return /* @__PURE__ */ t(P, {
    trigger: /* @__PURE__ */ t("span", {
      className: "text-fg truncate text-sm",
      children: k.flatMap((c) => c.options).find((c) => c.value === e)?.label ?? (v ? r(v) : e)
    }),
    children: (c) => k.map((h) => /* @__PURE__ */ t("div", {
      role: "group",
      "aria-label": h.title,
      children: [k.length > 1 && /* @__PURE__ */ t("div", {
        className: "text-fg-muted px-2 pb-1 pt-2 text-xs font-medium",
        children: h.title
      }), h.options.map((g) => /* @__PURE__ */ t(S, {
        selected: g.value === e,
        disabled: g.reason !== void 0,
        hint: g.reason,
        onClick: () => {
          n(g.value), c();
        },
        children: g.label
      }, g.value))]
    }, h.title))
  });
}
function xe({ value: e, onChange: a }) {
  const [n, r] = L(!1), s = K(n, () => r(!1)), [i, o] = L(null), d = () => {
    if (i === null) return;
    const l = parseInt(i, 10);
    o(null), Number.isFinite(l) && l > 0 && l !== e && a(l);
  };
  return /* @__PURE__ */ t("div", {
    ref: s,
    className: "relative w-full",
    children: [
      /* @__PURE__ */ t("input", {
        type: "number",
        min: 1,
        value: i ?? e,
        onChange: (l) => o(l.target.value),
        onBlur: d,
        onKeyDown: (l) => {
          l.key === "Enter" ? (l.preventDefault(), d(), r(!1)) : l.key === "Escape" && (o(null), r(!1));
        },
        onClick: () => r(!0),
        className: "border-border bg-surface text-fg w-full rounded border px-2 py-1.5 pe-7 text-sm"
      }),
      /* @__PURE__ */ t("button", {
        type: "button",
        tabIndex: -1,
        onClick: () => r((l) => !l),
        className: "absolute inset-y-0 end-1 flex items-center",
        children: /* @__PURE__ */ t(y, {
          name: "chevronDown",
          size: 16,
          className: "text-fg-secondary"
        })
      }),
      n && /* @__PURE__ */ t("div", {
        className: "border-border bg-elevated absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded border p-1 shadow-lg",
        children: ie.map((l) => /* @__PURE__ */ t(S, {
          selected: l === e,
          onClick: () => {
            o(null), a(l), r(!1);
          },
          children: l
        }, l))
      })
    ]
  });
}
function ke({ value: e, options: a, name: n, onChange: r }) {
  const s = x();
  return /* @__PURE__ */ t("select", {
    value: e,
    "aria-label": n,
    onChange: (i) => r(i.target.value),
    className: "border-border bg-surface text-fg w-full rounded border px-3 py-1.5 text-sm",
    children: a.map((i) => /* @__PURE__ */ t("option", {
      value: i.value,
      children: s(i)
    }, i.value))
  });
}
function C({ active: e, title: a, onClick: n, keepFocus: r, children: s }) {
  return /* @__PURE__ */ t(W, {
    label: a,
    "aria-pressed": e,
    onClick: n,
    onMouseDown: r ? (i) => i.preventDefault() : void 0,
    className: `flex h-9 w-9 items-center justify-center rounded border transition-colors ${e ? "border-accent bg-accent text-on-accent" : "border-border bg-surface text-fg hover:bg-hover"}`,
    children: s
  });
}
const ve = (e) => e.key === "bold" || e.key === "italic" || e.key === "underline";
function we({ specs: e, values: a, mixed: n, onToggle: r }) {
  const s = p(), i = x();
  return /* @__PURE__ */ t(b, {
    label: s("demo.formatLabel"),
    mixed: e.some((o) => n.includes(o.key)),
    children: /* @__PURE__ */ t("div", {
      className: "flex gap-2",
      children: e.map((o) => {
        const d = a[o.key] === !0 && !n.includes(o.key);
        return /* @__PURE__ */ t(C, {
          title: i(o),
          active: d,
          keepFocus: !0,
          onClick: () => r(o.key, !d),
          children: /* @__PURE__ */ t(y, {
            name: o.key,
            size: 18
          })
        }, o.key);
      })
    })
  });
}
function Ne({ spec: e, values: a, mixed: n, onChange: r, onChangeEach: s }) {
  const i = p(), o = x(), d = a[e.key];
  switch (e.key) {
    case "color":
    case "fontColor":
    case "interiorColor":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t(he, {
          value: d,
          allowTransparent: e.allowsNone,
          onSelect: (l) => r({ [e.key]: l === "transparent" ? null : l })
        })
      });
    case "opacity": {
      const l = d ?? 1;
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: [/* @__PURE__ */ t(M, {
          value: l,
          min: e.min,
          max: e.max,
          step: e.step,
          onChange: (m) => r({ opacity: m })
        }), /* @__PURE__ */ t("span", {
          className: "text-fg-muted text-xs",
          children: [Math.round(l * 100), "%"]
        })]
      });
    }
    case "strokeWidth": {
      const l = d ?? e.min;
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: [/* @__PURE__ */ t(M, {
          value: l,
          min: e.min,
          max: e.max,
          step: e.step,
          onChange: (m) => r({ strokeWidth: m })
        }), /* @__PURE__ */ t("span", {
          className: "text-fg-muted text-xs",
          children: `${l}px`
        })]
      });
    }
    case "fontSize":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t(xe, {
          value: d ?? 12,
          onChange: (l) => r({ fontSize: l })
        })
      });
    case "borderStyle":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t(be, {
          value: ue(a),
          styles: e.options,
          onChange: (l) => r(me(l))
        })
      });
    case "lineEndings": {
      const l = d ?? {
        start: "none",
        end: "none"
      };
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t("div", {
          className: "grid grid-cols-2 gap-3",
          children: [/* @__PURE__ */ t("div", { children: [/* @__PURE__ */ t("div", {
            className: "text-fg-muted mb-1.5 text-xs",
            children: i("stylePanel.lineStart")
          }), /* @__PURE__ */ t(_, {
            side: "start",
            value: l.start,
            options: e.options,
            onChange: (m) => s((f) => ({ lineEndings: {
              ...f.lineEndings,
              start: m
            } }))
          })] }), /* @__PURE__ */ t("div", { children: [/* @__PURE__ */ t("div", {
            className: "text-fg-muted mb-1.5 text-xs",
            children: i("stylePanel.lineEnd")
          }), /* @__PURE__ */ t(_, {
            side: "end",
            value: l.end,
            options: e.options,
            onChange: (m) => s((f) => ({ lineEndings: {
              ...f.lineEndings,
              end: m
            } }))
          })] })]
        })
      });
    }
    case "fontFamily":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t(ye, {
          value: d ?? "helvetica",
          standard: e.options,
          onChange: (l) => r({ fontFamily: l })
        })
      });
    case "subtype":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t("div", {
          className: "flex gap-2",
          children: e.options.map((l) => /* @__PURE__ */ t(C, {
            title: o(l),
            active: !n && d === l.value,
            onClick: () => r({ subtype: l.value }),
            children: /* @__PURE__ */ t(y, {
              name: fe[l.value] ?? "palette",
              size: 18
            })
          }, l.value))
        })
      });
    case "orientation":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t("div", {
          className: "flex gap-2",
          children: e.options.map((l) => /* @__PURE__ */ t(C, {
            title: o(l),
            active: !n && d === l.value,
            onClick: () => s((m) => te(m, Number(l.value))),
            children: /* @__PURE__ */ t("span", {
              className: "text-xs tabular-nums",
              children: o(l)
            })
          }, l.value))
        })
      });
    case "textAlign": {
      const l = {
        left: "alignLeft",
        center: "alignCenter",
        right: "alignRight"
      };
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t("div", {
          className: "flex gap-2",
          children: e.options.map((m) => {
            const f = m.value;
            return /* @__PURE__ */ t(C, {
              title: o(m),
              active: d === f,
              onClick: () => r({ textAlign: f }),
              children: /* @__PURE__ */ t(y, {
                name: l[f],
                size: 18
              })
            }, f);
          })
        })
      });
    }
    case "bold":
    case "italic":
    case "underline":
      return null;
    case "blendMode":
      return /* @__PURE__ */ t(b, {
        label: o(e),
        mixed: n,
        children: /* @__PURE__ */ t(ke, {
          value: d ?? "normal",
          options: e.options,
          name: o(e),
          onChange: (l) => r({ blendMode: l })
        })
      });
    case "link":
      return null;
    default:
      return null;
  }
}
function Ce() {
  const e = p();
  return /* @__PURE__ */ t("div", {
    className: "text-fg-muted flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center",
    children: [/* @__PURE__ */ t(y, {
      name: "palette",
      size: 40,
      className: "text-fg-disabled"
    }), /* @__PURE__ */ t("p", {
      className: "max-w-[180px] text-sm",
      children: e("stylePanel.empty")
    })]
  });
}
const Le = {
  bold: (e) => ({ weight: e ? 700 : 400 }),
  italic: (e) => ({ italic: e }),
  underline: (e) => ({ decoration: e ? ["underline"] : [] })
};
function Ie() {
  const e = p(), a = Z(), n = G(), r = H() ?? void 0, s = V((u) => u.activeToolId) ?? "pointer", i = O(), o = O(s), d = X(s), l = z((u) => u.selected), m = B(() => n.resolveCommand(`tool:${s}`, r)?.label ?? null, Object.is), f = i.properties.length > 0, { properties: k, values: v, mixed: c } = f ? i : o, h = k.filter((u) => u.control !== "flag" && u.control !== "text"), g = (u) => f ? a.selection.update(u) : a.tools.updateDefaults(s, u), E = (u) => f ? a.selection.update((N) => u(N)) : a.tools.updateDefaults(s, u(d)), w = (u, N) => {
    if (f) return void a.text.toggleFormat(u);
    const q = d.richText?.body;
    a.tools.updateDefaults(s, { richText: { body: {
      ...q,
      ...Le[u](N)
    } } });
  };
  return h.length === 0 ? /* @__PURE__ */ t(Ce, {}) : /* @__PURE__ */ t("div", {
    className: "flex-1 overflow-y-auto p-4",
    children: [
      /* @__PURE__ */ t("p", {
        className: "text-fg-muted mb-4 text-[11px] font-semibold uppercase tracking-wide",
        children: f ? e("stylePanel.selected", { params: { count: l.length } }) : m === null ? e("stylePanel.defaults") : e("stylePanel.toolDefaults", { params: { tool: m } })
      }),
      h.map((u) => u.key === "bold" ? /* @__PURE__ */ t(we, {
        specs: h.filter((N) => ve(N)),
        values: v,
        mixed: c,
        onToggle: w
      }, "format") : /* @__PURE__ */ t(Ne, {
        spec: u,
        values: v,
        mixed: c.includes(u.key),
        onChange: g,
        onChangeEach: E
      }, u.key)),
      /* @__PURE__ */ t(Se, {})
    ]
  });
}
function Se() {
  const e = p(), a = j(le), n = z((l) => l.selected), r = n.length === 1 && n[0].subtype === "redact" ? n[0] : null, [s, i] = L(null);
  if (D(() => i(null), [r?.ref && ne(r.ref)]), !a || !r || r.subtype !== "redact") return null;
  const o = s ?? r.overlayText ?? "", d = () => {
    s !== null && (a.updateLabel(r.ref, { overlayText: s.length > 0 ? s : null }), i(null));
  };
  return /* @__PURE__ */ t("div", {
    className: "border-border-subtle mt-4 border-t pt-4",
    children: [
      /* @__PURE__ */ t("p", {
        className: "text-fg-muted mb-2 text-[11px] font-semibold uppercase tracking-wide",
        children: e("demo.redactLabelTitle")
      }),
      /* @__PURE__ */ t("input", {
        type: "text",
        value: o,
        placeholder: e("demo.redactLabelPlaceholder"),
        onChange: (l) => i(l.target.value),
        onBlur: d,
        onKeyDown: (l) => l.key === "Enter" && d(),
        className: "border-border bg-surface text-fg w-full rounded-md border px-2 py-1.5 text-sm"
      }),
      /* @__PURE__ */ t("label", {
        className: "text-fg mt-2 flex items-center gap-2 text-sm",
        children: [/* @__PURE__ */ t("input", {
          type: "checkbox",
          checked: r.repeat,
          onChange: (l) => void a.updateLabel(r.ref, { repeat: l.target.checked })
        }), e("demo.redactLabelRepeat")]
      })
    ]
  });
}
export {
  Ie as AnnotationStylePanel
};
//# sourceMappingURL=annotation-style-BZv7nj7j-CVMCxllf.js.map

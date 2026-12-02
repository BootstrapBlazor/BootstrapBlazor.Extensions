import { a4 as k, ax as g, a8 as v, h as e, u as C, j as y, av as z, n as _, C as B, ay as K, az as P, aA as I, x as G, aB as W, g as O, r as j, i as V } from "./wasm-url-asset-sqnq1cad.js";
import { u as J } from "./labels-C6_i87Oj-BpJCC3cf.js";
const M = "border-border bg-surface text-fg w-full rounded-md border px-2 py-1.5 text-sm", U = Object.freeze([]), Y = /* @__PURE__ */ new Set([
  "purpose",
  "format",
  "assignment"
]), q = (o) => !Y.has(o.key);
function H({ field: o }) {
  const t = k(g), r = v(g, (s) => s.getFieldSettings(o.ref), null), c = v(g, (s) => s.listGroups(), U);
  if (!t || !r || !t.canDesign()) return null;
  const a = (s) => void t.update(o.ref, s).catch(() => {
  }), i = (s) => c.find((n) => n.id === s)?.label ?? s;
  return /* @__PURE__ */ e("div", { children: r.properties.filter(q).map((s) => /* @__PURE__ */ e(Q, {
    fieldKey: JSON.stringify(o.ref),
    spec: s,
    value: r.values[s.key],
    onChange: (n) => a({ [s.key]: n }),
    ...s.key === "groupId" ? { optionLabel: i } : {}
  }, `${s.key}:${s.control}`)) });
}
function Q({ fieldKey: o, spec: t, value: r, onChange: c, optionLabel: a = (i) => i }) {
  const i = C(), s = J();
  switch (t.control) {
    case "flag":
      return /* @__PURE__ */ e("label", {
        className: "text-fg mb-2 flex items-center gap-2 text-sm",
        children: [/* @__PURE__ */ e("input", {
          type: "checkbox",
          checked: r === !0,
          onChange: (n) => c(n.target.checked)
        }), s(t)]
      });
    case "text": {
      const n = "trimmed" in t;
      return /* @__PURE__ */ e(D, {
        label: s(t),
        children: /* @__PURE__ */ e(S, {
          value: typeof r == "string" ? r : "",
          ..."maxLength" in t ? { maxLength: t.maxLength } : {},
          ...n ? { fit: (l) => l.trim() } : {},
          onCommit: (l) => c(n && l === "" ? null : l)
        }, o)
      });
    }
    case "number":
      return /* @__PURE__ */ e(D, {
        label: s(t),
        children: /* @__PURE__ */ e(S, {
          type: "number",
          min: t.min,
          placeholder: i("demo.fieldNone"),
          value: typeof r == "number" ? String(r) : "",
          onCommit: (n) => c(n === "" ? null : Math.max(t.min, Number(n)))
        }, o)
      });
    case "choice":
      return t.free ? /* @__PURE__ */ e(D, {
        label: s(t),
        children: [/* @__PURE__ */ e(S, {
          list: `${o}-choices`,
          value: typeof r == "string" ? r : "",
          onCommit: c
        }, o), /* @__PURE__ */ e("datalist", {
          id: `${o}-choices`,
          children: t.options.map((n) => /* @__PURE__ */ e("option", { value: n }, n))
        })]
      }) : /* @__PURE__ */ e(D, {
        label: s(t),
        children: /* @__PURE__ */ e("select", {
          className: M,
          value: typeof r == "string" ? r : "",
          onChange: (n) => c(n.target.value === "" ? null : n.target.value),
          children: [/* @__PURE__ */ e("option", {
            value: "",
            children: i("demo.fieldNone")
          }), t.options.map((n) => /* @__PURE__ */ e("option", {
            value: n,
            children: a(n)
          }, n))]
        })
      });
    case "choices": {
      const n = new Set(Array.isArray(r) ? r : []);
      return /* @__PURE__ */ e(D, {
        label: s(t),
        children: t.options.map((l) => /* @__PURE__ */ e("label", {
          className: "text-fg mb-1 flex items-center gap-2 text-sm",
          children: [/* @__PURE__ */ e("input", {
            type: "checkbox",
            checked: n.has(l),
            onChange: (m) => c(t.options.filter((u) => u === l ? m.target.checked : n.has(u)))
          }), l]
        }, l))
      });
    }
    case "options":
      return /* @__PURE__ */ e(D, {
        label: s(t),
        children: /* @__PURE__ */ e(X, {
          options: Array.isArray(r) ? r : [],
          onCommit: c
        }, o)
      });
  }
}
function D({ label: o, children: t }) {
  return /* @__PURE__ */ e("section", {
    className: "mb-3",
    children: [/* @__PURE__ */ e("span", {
      className: "text-fg mb-1 block text-sm font-medium",
      children: o
    }), t]
  });
}
function S({ value: o, onCommit: t, fit: r, ...c }) {
  const [a, i] = O(null);
  j(() => i(null), [o]);
  const s = () => {
    if (a === null) return;
    const n = r ? r(a) : a;
    if (n === o) {
      r && i(null);
      return;
    }
    r && i(n), t(n);
  };
  return /* @__PURE__ */ e("input", {
    ...c,
    className: M,
    value: a ?? o,
    onChange: (n) => i(n.target.value),
    onBlur: s,
    onKeyDown: (n) => n.key === "Enter" && s()
  });
}
function X({ options: o, onCommit: t }) {
  const r = C(), c = o.map((i) => ({
    label: i.label,
    value: i.value
  })), a = (i, s) => t(s === null ? c.filter((n, l) => l !== i) : c.map((n, l) => l === i ? s : n));
  return /* @__PURE__ */ e("div", { children: [c.map((i, s) => /* @__PURE__ */ e("div", {
    className: "mb-1 flex gap-1",
    children: [
      /* @__PURE__ */ e(S, {
        "aria-label": r("demo.fieldOptionLabel"),
        value: i.label,
        onCommit: (n) => a(s, {
          ...i,
          label: n
        })
      }),
      /* @__PURE__ */ e(S, {
        "aria-label": r("demo.fieldOptionValue"),
        value: i.value,
        onCommit: (n) => a(s, {
          ...i,
          value: n
        })
      }),
      /* @__PURE__ */ e(V, {
        label: r("demo.fieldOptionRemove"),
        className: "text-fg-muted hover:text-fg px-1",
        onClick: () => a(s, null),
        children: "×"
      })
    ]
  }, `${s}:${i.value}`)), /* @__PURE__ */ e("button", {
    type: "button",
    className: "text-accent text-sm",
    onClick: () => {
      const i = `Option ${c.length + 1}`;
      t([...c, {
        label: i,
        value: i
      }]);
    },
    children: r("demo.fieldOptionAdd")
  })] });
}
const E = {
  text: {
    icon: "formTextfield",
    labelKey: "commands.form.textfield"
  },
  checkbox: {
    icon: "formCheckbox",
    labelKey: "commands.form.checkbox"
  },
  radio: {
    icon: "formRadio",
    labelKey: "commands.form.radio"
  },
  combobox: {
    icon: "formSelect",
    labelKey: "commands.form.select"
  },
  listbox: {
    icon: "formListbox",
    labelKey: "commands.form.listbox"
  },
  pushbutton: {
    icon: "formButton",
    labelKey: "commands.form.button"
  },
  signature: {
    icon: "signature",
    labelKey: "commands.form.signature"
  }
}, Z = [], ee = [], F = (o) => o.ref.kind === "objectNumber" ? o.ref.objectNumber : -1;
function A() {
  const o = k(B), t = k(K), r = P(), c = v(g, (a) => a.isDesigning(), !1);
  return {
    select(a) {
      c || t?.activateTool(I), o?.selection.select([a.ref]), r.reveal(a.page, { rect: a.rect });
    },
    /** Several widgets as the selection (a group just copied), so one drag moves them all. */
    selectAll(a) {
      const [i] = a;
      i && (c || t?.activateTool(I), o?.selection.select(a.map((s) => s.ref)), r.reveal(i.page, { rect: i.rect }));
    },
    clear() {
      o?.selection.select([]);
    }
  };
}
const L = 10;
function ie() {
  const o = k(g), t = v(g, (r) => r.getSelectedField(), null);
  return o ? t ? /* @__PURE__ */ e(ne, { field: t }) : /* @__PURE__ */ e(te, {}) : null;
}
function te() {
  const o = C(), t = A(), r = z(), c = k(g), a = v(g, (s) => s.list(), Z), i = _(() => {
    const s = new Map(r.map((m) => [m.ref.objectNumber, m.index])), n = a.flatMap((m) => {
      const u = c?.getWidgets(m.ref)[0], d = u ? s.get(u.page.objectNumber) : void 0;
      return u && d !== void 0 ? [{
        field: m,
        place: u,
        index: d
      }] : [];
    });
    n.sort((m, u) => m.index - u.index || m.place.rect.y - u.place.rect.y || m.place.rect.x - u.place.rect.x);
    const l = /* @__PURE__ */ new Map();
    for (const m of n) l.set(m.index, [...l.get(m.index) ?? [], m]);
    return [...l];
  }, [
    a,
    c,
    r
  ]);
  return i.length === 0 ? /* @__PURE__ */ e("div", {
    className: "flex flex-col items-center gap-3 px-4 py-10 text-center",
    children: [/* @__PURE__ */ e(y, {
      name: "formDesign",
      size: 32,
      className: "text-fg-muted"
    }), /* @__PURE__ */ e("p", {
      className: "text-fg-muted text-sm",
      children: o("formDesign.empty")
    })]
  }) : /* @__PURE__ */ e("div", {
    className: "min-h-0 flex-1 overflow-y-auto p-2",
    children: i.map(([s, n]) => /* @__PURE__ */ e("section", {
      className: "mb-3",
      children: [/* @__PURE__ */ e("h3", {
        className: "text-fg-muted px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide",
        children: o("formDesign.page", { params: { page: s + 1 } })
      }), /* @__PURE__ */ e("ul", {
        className: "flex flex-col",
        children: n.map(({ field: l, place: m }) => {
          const u = E[l.kind];
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("button", {
            type: "button",
            onClick: () => t.select(m),
            className: "hover:bg-hover flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start",
            children: [
              /* @__PURE__ */ e(y, {
                name: u?.icon ?? "formTextfield",
                size: 16,
                className: "text-fg-muted shrink-0"
              }),
              /* @__PURE__ */ e("span", {
                className: "text-fg min-w-0 flex-1 truncate text-sm",
                children: l.name
              }),
              u && /* @__PURE__ */ e("span", {
                className: "sr-only",
                children: o(u.labelKey)
              })
            ]
          }) }, l.name);
        })
      })]
    }, s))
  });
}
function ne({ field: o }) {
  const t = C(), r = A(), c = E[o.kind];
  return /* @__PURE__ */ e("div", {
    className: "min-h-0 flex-1 overflow-y-auto p-4",
    children: [
      /* @__PURE__ */ e("button", {
        type: "button",
        onClick: r.clear,
        className: "text-accent mb-3 flex items-center gap-1 text-sm",
        children: [/* @__PURE__ */ e(y, {
          name: "chevronLeft",
          size: 14
        }), t("formDesign.allFields")]
      }),
      /* @__PURE__ */ e("p", {
        className: "text-fg mb-4 flex items-center gap-2 text-sm font-semibold",
        children: [/* @__PURE__ */ e(y, {
          name: c?.icon ?? "formTextfield",
          size: 16,
          className: "text-fg-muted shrink-0"
        }), /* @__PURE__ */ e("span", {
          className: "min-w-0 truncate",
          children: o.name
        })]
      }),
      /* @__PURE__ */ e("p", {
        className: "text-fg-muted mb-3 text-[11px] font-semibold uppercase tracking-wide",
        children: t("demo.fieldSettingsTitle")
      }),
      /* @__PURE__ */ e(H, { field: o }),
      (o.kind === "radio" || o.kind === "checkbox") && /* @__PURE__ */ e(se, { field: o }),
      /* @__PURE__ */ e(oe, { field: o })
    ]
  });
}
const $ = "border-border bg-surface text-fg w-full rounded-md border px-2 py-1.5 text-sm";
function oe({ field: o }) {
  const t = C(), r = W(), c = k(g), a = z().length, i = v(g, (b) => b.canRepeat(o.ref), !1), [s, n] = O("1"), [l, m] = O(String(a)), [u, d] = O(!1), [p, x] = O(null);
  if (j(() => {
    n("1"), m(String(a)), x(null);
  }, [JSON.stringify(o.ref), a]), !c || !i || a < 2) return null;
  const f = Number(s), h = Number(l), N = Number.isInteger(f) && Number.isInteger(h) && f >= 1 && h <= a && f <= h, w = async () => {
    if (!(!N || u)) {
      d(!0), x(null);
      try {
        await c.repeat(o.ref, { pages: f === 1 && h === a ? "all" : Array.from({ length: h - f + 1 }, (b, T) => f - 1 + T) }), x({
          kind: "done",
          from: f,
          to: h
        });
      } catch (b) {
        const T = b?.details?.limit;
        x({ kind: T === void 0 ? "failed" : "too-many" });
      } finally {
        d(!1);
      }
    }
  }, R = p?.kind === "done" ? t("formDesign.repeated", { params: {
    from: p.from,
    to: p.to
  } }) : p?.kind === "too-many" ? t("formDesign.repeatTooMany") : p?.kind === "failed" ? t("formDesign.repeatFailed") : "";
  return /* @__PURE__ */ e("section", {
    className: "border-border-subtle mt-4 border-t pt-4",
    "data-epdf-form-repeat": "",
    children: [
      /* @__PURE__ */ e("p", {
        className: "text-fg-muted mb-2 text-[11px] font-semibold uppercase tracking-wide",
        children: t("formDesign.repeatTitle")
      }),
      /* @__PURE__ */ e("div", {
        className: "mb-2 flex gap-2",
        children: [/* @__PURE__ */ e("label", {
          htmlFor: `${r}-from`,
          className: "min-w-0 flex-1",
          children: [/* @__PURE__ */ e("span", {
            className: "text-fg mb-1 block text-sm font-medium",
            children: t("formDesign.repeatFrom")
          }), /* @__PURE__ */ e("input", {
            id: `${r}-from`,
            type: "number",
            inputMode: "numeric",
            min: 1,
            max: a,
            step: 1,
            className: $,
            value: s,
            onChange: (b) => n(b.target.value),
            onKeyDown: (b) => b.key === "Enter" && void w()
          })]
        }), /* @__PURE__ */ e("label", {
          htmlFor: `${r}-to`,
          className: "min-w-0 flex-1",
          children: [/* @__PURE__ */ e("span", {
            className: "text-fg mb-1 block text-sm font-medium",
            children: t("formDesign.repeatTo")
          }), /* @__PURE__ */ e("input", {
            id: `${r}-to`,
            type: "number",
            inputMode: "numeric",
            min: 1,
            max: a,
            step: 1,
            className: $,
            value: l,
            onChange: (b) => m(b.target.value),
            onKeyDown: (b) => b.key === "Enter" && void w()
          })]
        })]
      }),
      /* @__PURE__ */ e("button", {
        type: "button",
        disabled: !N || u,
        onClick: () => void w(),
        className: "text-accent flex items-center gap-1 text-sm disabled:cursor-not-allowed disabled:opacity-50",
        children: [/* @__PURE__ */ e(y, {
          name: "duplicate",
          size: 14
        }), t("formDesign.repeat")]
      }),
      /* @__PURE__ */ e("p", {
        role: "status",
        className: "text-fg-muted mt-2 min-h-5 text-sm",
        children: R
      })
    ]
  });
}
function se({ field: o }) {
  const t = C(), r = A(), c = k(g), a = v(g, (d) => d.getWidgets(o.ref), ee), i = G((d) => d.selected), s = (d) => i.some((p) => p.ref.kind === "objectNumber" && p.ref.objectNumber === F(d)), n = o.kind === "radio", l = z(), m = async () => {
    if (!c) return;
    const { widget: d } = await c.addWidget(o.ref);
    r.select(d);
  }, u = async () => {
    if (!c) return;
    const d = new Map(l.map((f) => [f.ref.objectNumber, f.size])), p = (f, h) => a.some((N) => {
      const w = d.get(N.page.objectNumber);
      return !!w && N.rect[f] + N.rect[h] + L > w[h];
    }) && a.every((N) => N.rect[f] - L >= 0) ? -10 : L, { widgets: x } = await c.duplicate([o.ref], { offset: {
      x: p("x", "width"),
      y: p("y", "height")
    } });
    r.selectAll(x);
  };
  return /* @__PURE__ */ e("section", {
    className: "border-border-subtle mt-4 border-t pt-4",
    children: [
      /* @__PURE__ */ e("p", {
        className: "text-fg-muted mb-2 text-[11px] font-semibold uppercase tracking-wide",
        children: t(n ? "formDesign.buttons" : "formDesign.boxes")
      }),
      /* @__PURE__ */ e("ul", {
        className: "mb-2 flex flex-col",
        children: a.map((d, p) => {
          const x = o.widgets.find((f) => f.objectNumber === F(d));
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("button", {
            type: "button",
            "aria-pressed": s(d),
            onClick: () => r.select(d),
            className: `hover:bg-hover flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm ${s(d) ? "bg-selected text-accent" : "text-fg"}`,
            children: [/* @__PURE__ */ e(y, {
              name: n ? "formRadio" : "formCheckbox",
              size: 14,
              className: "shrink-0"
            }), /* @__PURE__ */ e("span", {
              className: "min-w-0 flex-1 truncate",
              children: n && x && "exportValue" in x ? x.exportValue : t("formDesign.box", { params: { number: p + 1 } })
            })]
          }) }, F(d));
        })
      }),
      /* @__PURE__ */ e("button", {
        type: "button",
        onClick: () => void m().catch(() => {
        }),
        className: "text-accent flex items-center gap-1 text-sm",
        children: [/* @__PURE__ */ e(y, {
          name: "plus",
          size: 14
        }), t(n ? "formDesign.addButton" : "formDesign.addBox")]
      }),
      n && /* @__PURE__ */ e("button", {
        type: "button",
        onClick: () => void u().catch(() => {
        }),
        className: "text-accent mt-2 flex items-center gap-1 text-sm",
        children: [/* @__PURE__ */ e(y, {
          name: "duplicate",
          size: 14
        }), t("formDesign.duplicateGroup")]
      })
    ]
  });
}
export {
  ie as FormDesignPanel
};
//# sourceMappingURL=form-design-panel-B4qGH4r--T0yv-8g7.js.map

var Mi = (e) => {
  throw TypeError(e);
};
var wr = (e, t, n) => t.has(e) || Mi("Cannot " + n);
var I = (e, t, n) => (wr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ge = (e, t, n) => t.has(e) ? Mi("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), de = (e, t, n, o) => (wr(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n), te = (e, t, n) => (wr(e, t, "access private method"), n);
import { formatShortcut as Sl, modesOf as Ml, barsInMode as Mu, modeCommandOf as Mo, panelCommandOf as Tt, createLayout as Ou, EXPANDED_MIN_WIDTH_PX as Pu, barsAt as Cu, menuOf as Ol, compileBar as Pl, sameShortcut as Tu, normalizeBar as _a, stripGroupsOf as Eu, sameStripGroups as Nu, layoutToolbar as Au, groupMenuView as Hn, VIEW_MODE_COMMAND as Cl, resolveLayout as Iu, tabsOf as Lu, edgeStackOf as Ru, hostOf as Du, sizeOf as $u, omittedCommandsOf as zu, validateLayout as Fu, floatStackOf as Bu, barsInPanel as Ku, panelPresentationsOf as Uu, hideWhenIdleOf as Hu, panelWidthFieldsOf as ju, hasVisibleUnits as Gu, commandOfUnit as Wu, didYouMean as Vu } from "@embedpdf/core-ui";
import { browserPlatform as qu, browserTextMeasurer as Yu, browserPrinter as Xu, browserClock as Zu, observeAnchoredFit as Ju, sameAnchoredFit as Qu, projectAnchoredTarget as ep, scrollbarLayout as Oi, attachScrollbar as tp, paintDefault as jn, stageViewProjector as np, createStageSurface as op, pageSurfaceLayout as rp, makePageContext as ap, stagePageDemand as ip, paint as qe, ZOOM_BOX_DASH as sp, zoomBoxPaint as lp, pageLayersOf as Go, rectInPixels as Gt, SNAPSHOT_BOX_DASH as cp, snapshotBoxPaint as dp, pictureLayerOptionsOf as Tl, partsDrawnTwice as up, whenPresented as pp, bindPaintedImage as fp, toolCursorsOf as mp, wireSelectionClipboard as hp, mixAccent as gp, svgPoints as bp, quadInPixels as vp, attachSelectionHandle as wp, samePageBounds as yp, sameSelectionEndpoints as _p, createFontMounts as xp, fontProgramsOf as kp, sameSelectionAnchor as Sp, sameRotationAnchor as Mp, loadAppearanceUrls as El, editingTextKeyOf as Op, pictureOrPainting as Nl, shownAppearance as Al, rasterInFrame as Pp, ghostOpacity as xa, recordAccentStyleOf as Cp, recordOutlineStyleOf as Tp, recordPlaceholderStyleOf as Ep, frameInPixels as jr, annotationDrawingOf as Np, layerTextBoxesOf as Ap, bakedAppearanceOf as Ip, lookFrameOf as Lp, registerRendererBehaviors as Rp, sceneViewBox as Dp, svgShapesOf as Il, freeTextBoxOf as $p, loadObjectUrl as zp, PREVIEW_Z_INDEX as Fp, chromeInPixels as Bp, previewZIndexOf as Kp, annotationChromePaint as Up, createTextBoxEditorFollower as Hp, createShownUrls as Ll, enrichCommentThreads as jp, objectUrlOf as Gp, isolateWheel as Wp, ariaRequiredOf as Wo, createOptimisticSelection as Vp, formFocusRingStyleOf as qp, fieldControlFor as Yp, formColorsOf as Xp, FORM_BUTTON_FILL as ka, listBoxControlStyleOf as Zp, FORM_CONTROL_FILL as Jp, toggleSaysRequired as Qp, pressToggle as ef, createTextFieldEditor as tf, textFieldEditorStyleOf as nf, autocompleteOf as of, fieldPlaceholderStyleOf as rf, bindFieldFocus as af, bindPressFocus as sf, widgetBoxStyleOf as Pi, claimClick as lf, isolatePointerDown as Sa, fieldControlPlaceOf as cf, createFieldControlPress as df, isClickClaimed as uf, runsActionOnClick as pf, navigableLinksOf as ff, linkAnchorOf as mf, linkActivateContextOf as hf, sendLinkEvent as to, hoverLink as gf, isModifiedClick as bf, bindCommandShortcuts as Ci, isMacPlatform as Vo, createSurfaceFocusFollower as vf, copySelection as wf, copyImage as yf, deepActiveElementOf as Rn, moveFocusInto as _f, attachFocusTrap as xf, observeClientGeometry as qo, directionOf as Ma, anchoredViewOf as Rl, fitAnchoredRect as kf, indexedDbByteStore as Sf, observeOutsidePress as Oa, computeReleaseVelocity as Mf, observeContentLength as Of, attachToolbarFocus as Pf, toolbarMeasureKey as Ti, TOOLBAR_ITEM_ATTRIBUTE as Dl, focusablesIn as Cf, attachMenuKeys as Pa, observeLength as $l, observeOwnLength as Tf, createToolbarLengths as Ef, ownLengthOf as Nf, isUnavailable as Af, searchHighlightsOf as If, createClickDetector as Lf, observeWidth as Ca, isFromTextField as Rf, observeHeight as Df, vibrationFeedback as $f } from "@embedpdf/web";
import { ShellToken as U, shellState as zf, shellPlugin as Ff } from "@embedpdf/plugin-shell";
import { interactionState as Bf, InteractionToken as Yo, interactionPlugin as Kf, feedbackPlugin as Uf } from "@embedpdf/plugin-interaction";
import { createScrollHandler as Hf, createZoomDragHandler as jf, stageState as Ei, ZoomMode as yr, StageToken as pt, stagePlugin as Ni } from "@embedpdf/plugin-stage";
import { RenderToken as pn, SNAPSHOT_TOOL as _r, renderPlugin as Gf } from "@embedpdf/plugin-render";
import { standInFor as Wf, documentsState as Ai, DocumentsToken as Ce, documentState as Ii, shallowEqual as Gn, VIEWER_DEFAULTS as Vf, viewerSettingsOf as qf, isLocalEngine as zl, createKernel as Yf, createSyncFollower as Fl, createAppFunctionsFollower as Bl, toPageRef as Oo, annotationKey as Po, PlatformToken as At, createCapabilityToken as Xf, mergeSettings as Zf, isPluginError as Li, isReadMember as Jf, PluginError as Dn, isPdf as Qf } from "@embedpdf/core";
import { SignatureToken as Ht, signatureState as em, SIGNATURES_LIBRARY_KIND as tm, signerRowsOf as nm, signaturePlugin as om } from "@embedpdf/plugin-signature";
import { CommandsToken as Re, resolvedCommandsEqual as rm, unknownCommandWarning as am, boundCommandOf as im, unregisteredCommand as sm, commandsPlugin as lm } from "@embedpdf/plugin-commands";
import { RedactionToken as yt, redactionPlugin as cm } from "@embedpdf/plugin-redaction";
import { measurementState as dm, NO_PAGE_SCALE as um, MeasurementToken as Ct, measurementPlugin as pm } from "@embedpdf/plugin-measurement";
import { StampToken as Le, stampState as fm, persistStampLibraries as mm, restoreStampLibraries as hm, stampPlugin as gm } from "@embedpdf/plugin-stamp";
import { i18nState as bm, I18nToken as Xo, negotiateLocale as Zo, i18nPlugin as vm } from "@embedpdf/plugin-i18n";
import { LinkToken as Co, linkPlugin as wm } from "@embedpdf/plugin-link";
import { HistoryToken as no, historyPlugin as ym } from "@embedpdf/plugin-history";
import { FormToken as Wt, formState as _m, formPlugin as xm } from "@embedpdf/plugin-form";
import { annotationKey as Qt, AnnotationToken as Oe, annotationPlugin as km } from "@embedpdf/plugin-annotation";
import { armSelectionHandle as Sm, selectionHandleViewOf as Ri, SelectionToken as Wn, selectionState as Mm, selectionHandleEndpointsOf as Om, selectionHandleGeometry as Pm, HANDLE_BAR as oo, HANDLE_PAD as Dt, HANDLE_HEAD as _n, selectionPlugin as Cm } from "@embedpdf/plugin-selection";
import { outlineState as Tm, OutlineToken as Jo, outlinePlugin as Em } from "@embedpdf/plugin-outline";
import { attachmentState as Nm, AttachmentToken as Qo, attachmentPlugin as Am } from "@embedpdf/plugin-attachment";
import { PageEditToken as er, pageEditState as Im, pageEditPlugin as Lm } from "@embedpdf/plugin-page-edit";
import { LOCALES as Rm, loadDefaultLibrary as Dm } from "@embedpdf/default-stamps/library";
import { InteractionToken as Gr } from "@embedpdf/plugin-interaction/contract";
import { InteractionToken as Ta } from "@embedpdf/plugin-interaction/contract/host";
import { StageToken as $m } from "@embedpdf/plugin-stage/contract";
import { CommandsToken as Ea } from "@embedpdf/plugin-commands/contract/host";
import { resolvedCommandsEqual as zm, unregisteredCommand as Fm } from "@embedpdf/plugin-commands/contract";
import { fontProgramFamily as Bm } from "@embedpdf/core-fonts";
import { DEFAULT_SIGNATURE_FONTS as Km, loadSignatureFont as Um } from "@embedpdf/default-signature-fonts/library";
import { RenderToken as je } from "@embedpdf/plugin-render/contract/host";
import { SelectionToken as en } from "@embedpdf/plugin-selection/contract/host";
import { hasLiveDrawing as Hm, scene as jm, MITER_LIMIT as Kl } from "@embedpdf/core-annotation";
import { AnnotationToken as Ot, previewBucket as Gm } from "@embedpdf/plugin-annotation/contract/host";
import { annotationState as Wm, AnnotationToken as Ul } from "@embedpdf/plugin-annotation/contract";
import { FontsToken as Vm } from "@embedpdf/plugin-fonts/contract";
import { FormToken as xe } from "@embedpdf/plugin-form/contract/host";
import { SignatureToken as Wr } from "@embedpdf/plugin-signature/contract";
import { createHoverPump as qm, ActionsToken as Ym } from "@embedpdf/plugin-actions/contract";
import { LinkToken as Hl } from "@embedpdf/plugin-link/contract/host";
import { searchState as Xm, SearchToken as fn, searchPlugin as Zm } from "@embedpdf/plugin-search";
import { ActionsToken as Jm, actionsPlugin as Qm } from "@embedpdf/plugin-actions";
import { FontsToken as eh, fontsPlugin as th } from "@embedpdf/plugin-fonts";
import { MetadataToken as nh, metadataPlugin as oh } from "@embedpdf/plugin-metadata";
var Vn, A, jl, vt, Di, Gl, Wl, xr, bo, Cn, Vl, Na, Vr, qr, ql, To = {}, Eo = [], rh = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, qn = Array.isArray;
function Ve(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Aa(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function De(e, t, n) {
  var o, r, a, s = {};
  for (a in t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : s[a] = t[a];
  if (arguments.length > 2 && (s.children = arguments.length > 3 ? Vn.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (a in e.defaultProps) s[a] === void 0 && (s[a] = e.defaultProps[a]);
  return Tn(e, s, o, r, null);
}
function Tn(e, t, n, o, r) {
  var a = { type: e, props: t, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: r ?? ++jl, __i: -1, __u: 0 };
  return r == null && A.vnode != null && A.vnode(a), a;
}
function ah() {
  return { current: null };
}
function D(e) {
  return e.children;
}
function Te(e, t) {
  this.props = e, this.context = t;
}
function sn(e, t) {
  if (t == null) return e.__ ? sn(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? sn(e) : null;
}
function ih(e) {
  if (e.__P && e.__d) {
    var t = e.__v, n = t.__e, o = [], r = [], a = Ve({}, t);
    a.__v = t.__v + 1, A.vnode && A.vnode(a), Ia(e.__P, a, t, e.__n, e.__P.namespaceURI, 32 & t.__u ? [n] : null, o, n ?? sn(t), !!(32 & t.__u), r), a.__v = t.__v, a.__.__k[a.__i] = a, Ql(o, a, r), t.__e = t.__ = null, a.__e != n && Yl(a);
  }
}
function Yl(e) {
  if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
    if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
  }), Yl(e);
}
function Yr(e) {
  (!e.__d && (e.__d = !0) && vt.push(e) && !No.__r++ || Di != A.debounceRendering) && ((Di = A.debounceRendering) || Gl)(No);
}
function No() {
  try {
    for (var e, t = 1; vt.length; ) vt.length > t && vt.sort(Wl), e = vt.shift(), t = vt.length, ih(e);
  } finally {
    vt.length = No.__r = 0;
  }
}
function Xl(e, t, n, o, r, a, s, l, d, c, p) {
  var f, u, m, g, h, w, b, v = o && o.__k || Eo, _ = t.length;
  for (d = sh(n, t, v, d, _), f = 0; f < _; f++) (m = n.__k[f]) != null && (u = m.__i != -1 && v[m.__i] || To, m.__i = f, w = Ia(e, m, u, r, a, s, l, d, c, p), g = m.__e, m.ref && u.ref != m.ref && (u.ref && La(u.ref, null, m), p.push(m.ref, m.__c || g, m)), h == null && g != null && (h = g), (b = !!(4 & m.__u)) || u.__k === m.__k ? (d = Zl(m, d, e, b), b && u.__e && (u.__e = null)) : typeof m.type == "function" && w !== void 0 ? d = w : g && (d = g.nextSibling), m.__u &= -7);
  return n.__e = h, d;
}
function sh(e, t, n, o, r) {
  var a, s, l, d, c, p = n.length, f = p, u = 0;
  for (e.__k = new Array(r), a = 0; a < r; a++) (s = t[a]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? s = e.__k[a] = Tn(null, s, null, null, null) : qn(s) ? s = e.__k[a] = Tn(D, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? s = e.__k[a] = Tn(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : e.__k[a] = s, d = a + u, s.__ = e, s.__b = e.__b + 1, l = null, (c = s.__i = lh(s, n, d, f)) != -1 && (f--, (l = n[c]) && (l.__u |= 2)), l == null || l.__v == null ? (c == -1 && (r > p ? u-- : r < p && u++), typeof s.type != "function" && (s.__u |= 4)) : c != d && (c == d - 1 ? u-- : c == d + 1 ? u++ : (c > d ? u-- : u++, s.__u |= 4))) : e.__k[a] = null;
  if (f) for (a = 0; a < p; a++) (l = n[a]) != null && (2 & l.__u) == 0 && (l.__e == o && (o = sn(l)), tc(l, l));
  return o;
}
function Zl(e, t, n, o) {
  var r, a;
  if (typeof e.type == "function") {
    for (r = e.__k, a = 0; r && a < r.length; a++) r[a] && (r[a].__ = e, t = Zl(r[a], t, n, o));
    return t;
  }
  e.__e != t && (o && (t && e.type && !t.parentNode && (t = sn(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
  do
    t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function Fe(e, t) {
  return t = t || [], e == null || typeof e == "boolean" || (qn(e) ? e.some(function(n) {
    Fe(n, t);
  }) : t.push(e)), t;
}
function lh(e, t, n, o) {
  var r, a, s, l = e.key, d = e.type, c = t[n], p = c != null && (2 & c.__u) == 0;
  if (c === null && l == null || p && l == c.key && d == c.type) return n;
  if (o > (p ? 1 : 0)) {
    for (r = n - 1, a = n + 1; r >= 0 || a < t.length; ) if ((c = t[s = r >= 0 ? r-- : a++]) != null && (2 & c.__u) == 0 && l == c.key && d == c.type) return s;
  }
  return -1;
}
function $i(e, t, n) {
  t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || rh.test(t) ? n : n + "px";
}
function ro(e, t, n, o, r) {
  var a, s;
  e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) n && t in n || $i(e.style, t, "");
    if (n) for (t in n) o && n[t] == o[t] || $i(e.style, t, n[t]);
  }
  else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(Vl, "$1")), s = t.toLowerCase(), t = s in e || t == "onFocusOut" || t == "onFocusIn" ? s.slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + a] = n, n ? o ? n[Cn] = o[Cn] : (n[Cn] = Na, e.addEventListener(t, a ? qr : Vr, a)) : e.removeEventListener(t, a ? qr : Vr, a);
  else {
    if (r == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      e[t] = n ?? "";
      break e;
    } catch {
    }
    typeof n == "function" || (n == null || n === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
  }
}
function zi(e) {
  return function(t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t[bo] == null) t[bo] = Na++;
      else if (t[bo] < n[Cn]) return;
      return n(A.event ? A.event(t) : t);
    }
  };
}
function Ia(e, t, n, o, r, a, s, l, d, c) {
  var p, f, u, m, g, h, w, b, v, _, P, S, x, M, O, E, R = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (d = !!(32 & n.__u), a = [l = t.__e = n.__e]), (p = A.__b) && p(t);
  e: if (typeof R == "function") {
    f = s.length;
    try {
      if (v = t.props, _ = R.prototype && R.prototype.render, P = (p = R.contextType) && o[p.__c], S = p ? P ? P.props.value : p.__ : o, n.__c ? b = (u = t.__c = n.__c).__ = u.__E : (_ ? t.__c = u = new R(v, S) : (t.__c = u = new Te(v, S), u.constructor = R, u.render = dh), P && P.sub(u), u.state || (u.state = {}), u.__n = o, m = u.__d = !0, u.__h = [], u._sb = []), _ && u.__s == null && (u.__s = u.state), _ && R.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ve({}, u.__s)), Ve(u.__s, R.getDerivedStateFromProps(v, u.__s))), g = u.props, h = u.state, u.__v = t, m) _ && R.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), _ && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (_ && R.getDerivedStateFromProps == null && v !== g && u.componentWillReceiveProps != null && u.componentWillReceiveProps(v, S), t.__v == n.__v || !u.__e && u.shouldComponentUpdate != null && u.shouldComponentUpdate(v, u.__s, S) === !1) {
          t.__v != n.__v && (u.props = v, u.state = u.__s, u.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(F) {
            F && (F.__ = t);
          }), Eo.push.apply(u.__h, u._sb), u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(v, u.__s, S), _ && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(g, h, w);
        });
      }
      if (u.context = S, u.props = v, u.__P = e, u.__e = !1, x = A.__r, M = 0, _) u.state = u.__s, u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), Eo.push.apply(u.__h, u._sb), u._sb = [];
      else do
        u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++M < 25);
      u.state = u.__s, u.getChildContext != null && (o = Ve(Ve({}, o), u.getChildContext())), _ && !m && u.getSnapshotBeforeUpdate != null && (w = u.getSnapshotBeforeUpdate(g, h)), O = p != null && p.type === D && p.key == null ? ec(p.props.children) : p, l = Xl(e, qn(O) ? O : [O], t, n, o, r, a, s, l, d, c), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), b && (u.__E = u.__ = null);
    } catch (F) {
      if (s.length = f, t.__v = null, d || a != null) {
        if (F.then) {
          for (t.__u |= d ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          a != null && (a[a.indexOf(l)] = null), t.__e = l;
        } else if (a != null) for (E = a.length; E--; ) Aa(a[E]);
      } else t.__e = n.__e;
      t.__k == null && (t.__k = n.__k || []), F.then || Jl(t), A.__e(F, t, n);
    }
  } else a == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : l = t.__e = ch(n.__e, t, n, o, r, a, s, d, c);
  return (p = A.diffed) && p(t), 128 & t.__u ? void 0 : l;
}
function Jl(e) {
  e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(Jl));
}
function Ql(e, t, n) {
  for (var o = 0; o < n.length; o++) La(n[o], n[++o], n[++o]);
  A.__c && A.__c(t, e), e.some(function(r) {
    try {
      e = r.__h, r.__h = [], e.some(function(a) {
        a.call(r);
      });
    } catch (a) {
      A.__e(a, r.__v);
    }
  });
}
function ec(e) {
  return typeof e != "object" || e == null || e.__b > 0 ? e : qn(e) ? e.map(ec) : e.constructor !== void 0 ? null : Ve({}, e);
}
function ch(e, t, n, o, r, a, s, l, d) {
  var c, p, f, u, m, g, h, w = n.props || To, b = t.props, v = t.type;
  if (v == "svg" ? r = "http://www.w3.org/2000/svg" : v == "math" ? r = "http://www.w3.org/1998/Math/MathML" : r || (r = "http://www.w3.org/1999/xhtml"), a != null) {
    for (c = 0; c < a.length; c++) if ((m = a[c]) && "setAttribute" in m == !!v && (v ? m.localName == v : m.nodeType == 3)) {
      e = m, a[c] = null;
      break;
    }
  }
  if (e == null) {
    if (v == null) return document.createTextNode(b);
    e = document.createElementNS(r, v, b.is && b), l && (A.__m && A.__m(t, a), l = !1), a = null;
  }
  if (v == null) w === b || l && e.data == b || (e.data = b);
  else {
    if (a = v == "textarea" && b.defaultValue != null ? null : a && Vn.call(e.childNodes), !l && a != null) for (w = {}, c = 0; c < e.attributes.length; c++) w[(m = e.attributes[c]).name] = m.value;
    for (c in w) m = w[c], c == "dangerouslySetInnerHTML" ? f = m : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || ro(e, c, null, m, r);
    for (c in b) m = b[c], c == "children" ? u = m : c == "dangerouslySetInnerHTML" ? p = m : c == "value" ? g = m : c == "checked" ? h = m : l && typeof m != "function" || w[c] === m || ro(e, c, m, w[c], r);
    if (p) l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = [];
    else if (f && (e.innerHTML = ""), Xl(t.type == "template" ? e.content : e, qn(u) ? u : [u], t, n, o, v == "foreignObject" ? "http://www.w3.org/1999/xhtml" : r, a, s, a ? a[0] : n.__k && sn(n, 0), l, d), a != null) for (c = a.length; c--; ) Aa(a[c]);
    l && v != "textarea" || (c = "value", v == "progress" && g == null ? e.removeAttribute("value") : g != null && (g !== e[c] || v == "progress" && !g || v == "option" && g != w[c]) && ro(e, c, g, w[c], r), c = "checked", h != null && h != e[c] && ro(e, c, h, w[c], r));
  }
  return e;
}
function La(e, t, n) {
  try {
    if (typeof e == "function") {
      var o = typeof e.__u == "function";
      o && e.__u(), o && t == null || (e.__u = e(t));
    } else e.current = t;
  } catch (r) {
    A.__e(r, n);
  }
}
function tc(e, t, n) {
  var o, r;
  if (A.unmount && A.unmount(e), (o = e.ref) && (o.current && o.current != e.__e || La(o, null, t)), (o = e.__c) != null) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (a) {
      A.__e(a, t);
    }
    o.base = o.__P = o.__n = null;
  }
  if (o = e.__k) for (r = 0; r < o.length; r++) o[r] && tc(o[r], t, n || typeof e.type != "function");
  n || Aa(e.__e), e.__c = e.__ = e.__e = void 0;
}
function dh(e, t, n) {
  return this.constructor(e, n);
}
function jt(e, t, n) {
  var o, r, a, s;
  t == document && (t = document.documentElement), A.__ && A.__(e, t), r = (o = typeof n == "function") ? null : n && n.__k || t.__k, a = [], s = [], Ia(t, e = (!o && n || t).__k = De(D, null, [e]), r || To, To, t.namespaceURI, !o && n ? [n] : r ? null : t.firstChild ? Vn.call(t.childNodes) : null, a, !o && n ? n : r ? r.__e : t.firstChild, o, s), Ql(a, e, s), e.props.children = null;
}
function nc(e, t) {
  jt(e, t, nc);
}
function uh(e, t, n) {
  var o, r, a, s, l = Ve({}, e.props);
  for (a in e.type && e.type.defaultProps && (s = e.type.defaultProps), t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : l[a] = t[a] === void 0 && s != null ? s[a] : t[a];
  return arguments.length > 2 && (l.children = arguments.length > 3 ? Vn.call(arguments, 2) : n), Tn(e.type, l, o || e.key, r || e.ref, null);
}
function ye(e) {
  function t(n) {
    var o, r;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
      return r;
    }, this.componentWillUnmount = function() {
      o = null;
    }, this.shouldComponentUpdate = function(a) {
      this.props.value != a.value && o.forEach(function(s) {
        s.__e = !0, Yr(s);
      });
    }, this.sub = function(a) {
      o.add(a);
      var s = a.componentWillUnmount;
      a.componentWillUnmount = function() {
        o && o.delete(a), s && s.call(a);
      };
    }), n.children;
  }
  return t.__c = "__cC" + ql++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(n, o) {
    return n.children(o);
  }).contextType = t, t;
}
Vn = Eo.slice, A = { __e: function(e, t, n, o) {
  for (var r, a, s; t = t.__; ) if ((r = t.__c) && !r.__) try {
    if ((a = r.constructor) && a.getDerivedStateFromError != null && (r.setState(a.getDerivedStateFromError(e)), s = r.__d), r.componentDidCatch != null && (r.componentDidCatch(e, o || {}), s = r.__d), s) return r.__E = r;
  } catch (l) {
    e = l;
  }
  throw e;
} }, jl = 0, Te.prototype.setState = function(e, t) {
  var n;
  n = this.__s != null && this.__s != this.state ? this.__s : this.__s = Ve({}, this.state), typeof e == "function" && (e = e(Ve({}, n), this.props)), e && Ve(n, e), e != null && this.__v && (t && this._sb.push(t), Yr(this));
}, Te.prototype.forceUpdate = function(e) {
  this.__v && (this.__e = !0, e && this.__h.push(e), Yr(this));
}, Te.prototype.render = D, vt = [], Gl = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Wl = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, No.__r = 0, xr = Math.random().toString(8), bo = "__d" + xr, Cn = "__a" + xr, Vl = /(PointerCapture)$|Capture$/i, Na = 0, Vr = zi(!1), qr = zi(!0), ql = 0;
var Et, ue, kr, Fi, ln = 0, oc = [], he = A, Bi = he.__b, Ki = he.__r, Ui = he.diffed, Hi = he.__c, ji = he.unmount, Gi = he.__;
function mn(e, t) {
  he.__h && he.__h(ue, e, ln || t), ln = 0;
  var n = ue.__H || (ue.__H = { __: [], __h: [] });
  return e >= n.__.length && n.__.push({}), n.__[e];
}
function C(e) {
  return ln = 1, Nt(ac, e);
}
function Nt(e, t, n) {
  var o = mn(Et++, 2);
  if (o.t = e, !o.__c && (o.__ = [n ? n(t) : ac(void 0, t), function(l) {
    var d = o.__N ? o.__N[0] : o.__[0], c = o.t(d, l);
    d !== c && (o.__N = [c, o.__[1]], o.__c.setState({}));
  }], o.__c = ue, !ue.__f)) {
    var r = function(l, d, c) {
      if (!o.__c.__H) return !0;
      var p = !1, f = o.__c.props !== l;
      if (o.__c.__H.__.some(function(m) {
        if (m.__N) {
          p = !0;
          var g = m.__[0];
          m.__ = m.__N, m.__N = void 0, g !== m.__[0] && (f = !0);
        }
      }), a) {
        var u = a.call(this, l, d, c);
        return p ? u || f : u;
      }
      return !p || f;
    };
    ue.__f = !0;
    var a = ue.shouldComponentUpdate, s = ue.componentWillUpdate;
    ue.componentWillUpdate = function(l, d, c) {
      if (this.__e) {
        var p = a;
        a = void 0, r(l, d, c), a = p;
      }
      s && s.call(this, l, d, c);
    }, ue.shouldComponentUpdate = r;
  }
  return o.__N || o.__;
}
function T(e, t) {
  var n = mn(Et++, 3);
  !he.__s && Da(n.__H, t) && (n.__ = e, n.u = t, ue.__H.__h.push(n));
}
function L(e, t) {
  var n = mn(Et++, 4);
  !he.__s && Da(n.__H, t) && (n.__ = e, n.u = t, ue.__h.push(n));
}
function k(e) {
  return ln = 5, z(function() {
    return { current: e };
  }, []);
}
function Ra(e, t, n) {
  ln = 6, L(function() {
    if (typeof e == "function") {
      var o = e(t());
      return function() {
        e(null), o && typeof o == "function" && o();
      };
    }
    if (e) return e.current = t(), function() {
      return e.current = null;
    };
  }, n == null ? n : n.concat(e));
}
function z(e, t) {
  var n = mn(Et++, 7);
  return Da(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function Ye(e, t) {
  return ln = 8, z(function() {
    return e;
  }, t);
}
function Y(e) {
  var t = ue.context[e.__c], n = mn(Et++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(ue)), t.props.value) : e.__;
}
function rc(e, t) {
  he.useDebugValue && he.useDebugValue(t ? t(e) : e);
}
function et() {
  var e = mn(Et++, 11);
  if (!e.__) {
    for (var t = ue.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function ph() {
  for (var e; e = oc.shift(); ) {
    var t = e.__H;
    if (e.__P && t) try {
      t.__h.some(vo), t.__h.some(Xr), t.__h = [];
    } catch (n) {
      t.__h = [], he.__e(n, e.__v);
    }
  }
}
he.__b = function(e) {
  ue = null, Bi && Bi(e);
}, he.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Gi && Gi(e, t);
}, he.__r = function(e) {
  Ki && Ki(e), Et = 0;
  var t = (ue = e.__c).__H;
  t && (kr === ue ? (t.__h = [], ue.__h = [], t.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
  })) : (t.__h.some(vo), t.__h.some(Xr), t.__h = [], Et = 0)), kr = ue;
}, he.diffed = function(e) {
  Ui && Ui(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (oc.push(t) !== 1 && Fi === he.requestAnimationFrame || ((Fi = he.requestAnimationFrame) || fh)(ph)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u, n.u = void 0);
  })), kr = ue = null;
}, he.__c = function(e, t) {
  t.some(function(n) {
    try {
      n.__h.some(vo), n.__h = n.__h.filter(function(o) {
        return !o.__ || Xr(o);
      });
    } catch (o) {
      t.some(function(r) {
        r.__h && (r.__h = []);
      }), t = [], he.__e(o, n.__v);
    }
  }), Hi && Hi(e, t);
}, he.unmount = function(e) {
  ji && ji(e);
  var t, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      vo(o);
    } catch (r) {
      t = r;
    }
  }), n.__H = void 0, t && he.__e(t, n.__v));
};
var Wi = typeof requestAnimationFrame == "function";
function fh(e) {
  var t, n = function() {
    clearTimeout(o), Wi && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(n, 35);
  Wi && (t = requestAnimationFrame(n));
}
function vo(e) {
  var t = ue, n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), ue = t;
}
function Xr(e) {
  var t = ue;
  e.__c = e.__(), ue = t;
}
function Da(e, t) {
  return !e || e.length !== t.length || t.some(function(n, o) {
    return n !== e[o];
  });
}
function ac(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ic(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Zr(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function Je(e, t) {
  var n = t(), o = C({ t: { __: n, u: t } }), r = o[0].t, a = o[1];
  return L(function() {
    r.__ = n, r.u = t, Sr(r) && a({ t: r });
  }, [e, n, t]), T(function() {
    return Sr(r) && a({ t: r }), e(function() {
      Sr(r) && a({ t: r });
    });
  }, [e]), n;
}
function Sr(e) {
  try {
    return !((t = e.__) === (n = e.u()) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
  } catch {
    return !0;
  }
  var t, n;
}
function sc(e) {
  e();
}
function lc(e) {
  return e;
}
function cc() {
  return [!1, sc];
}
var $a = L;
function Jr(e, t) {
  this.props = e, this.context = t;
}
function tt(e, t) {
  function n(r) {
    var a = this.props.ref;
    return a != r.ref && a && (typeof a == "function" ? a(null) : a.current = null), t ? !t(this.props, r) || a != r.ref : Zr(this.props, r);
  }
  function o(r) {
    return this.shouldComponentUpdate = n, De(e, r);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.__f = o.prototype.isReactComponent = !0, o.type = e, o;
}
(Jr.prototype = new Te()).isPureReactComponent = !0, Jr.prototype.shouldComponentUpdate = function(e, t) {
  return Zr(this.props, e) || Zr(this.state, t);
};
var Vi = A.__b;
A.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Vi && Vi(e);
};
var mh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function dc(e) {
  function t(n) {
    var o = ic({}, n);
    return delete o.ref, e(o, n.ref || null);
  }
  return t.$$typeof = mh, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var qi = function(e, t) {
  return e == null ? null : Fe(Fe(e).map(t));
}, hh = { map: qi, forEach: qi, count: function(e) {
  return e ? Fe(e).length : 0;
}, only: function(e) {
  var t = Fe(e);
  if (t.length !== 1) throw "Children.only";
  return t[0];
}, toArray: Fe }, gh = A.__e;
A.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  gh(e, t, n, o);
};
var Yi = A.unmount;
function uc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = ic({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return uc(o, t, n);
  })), e;
}
function pc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return pc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function En() {
  this.__u = 0, this.o = null, this.__b = null;
}
function fc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function mc(e) {
  var t, n, o, r = null;
  function a(s) {
    if (t || (t = e()).then(function(l) {
      l && (r = l.default || l), o = !0;
    }, function(l) {
      n = l, o = !0;
    }), n) throw n;
    if (!o) throw t;
    return r ? De(r, s) : null;
  }
  return a.displayName = "Lazy", a.__f = !0, a;
}
function Pn() {
  this.i = null, this.l = null;
}
A.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Yi && Yi(e);
}, (En.prototype = new Te()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = fc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = pc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, En.prototype.componentWillUnmount = function() {
  this.o = [];
}, En.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = uc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && De(D, null, e.fallback);
  return r && (r.__u &= -33), [De(D, null, t.__a ? null : e.children), r];
};
var Xi = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
function bh(e) {
  return this.getChildContext = function() {
    return e.context;
  }, e.children;
}
function vh(e) {
  var t = this, n = e.h;
  if (t.componentWillUnmount = function() {
    jt(null, t.v), t.v = null, t.h = null;
  }, t.h && t.h !== n && t.componentWillUnmount(), !t.v) {
    for (var o = t.__v; o !== null && !o.__m && o.__ !== null; ) o = o.__;
    t.h = n, t.v = { nodeType: 1, parentNode: n, childNodes: [], __k: { __m: o.__m }, contains: function() {
      return !0;
    }, namespaceURI: n.namespaceURI, insertBefore: function(r, a) {
      this.childNodes.push(r), t.h.insertBefore(r, a);
    }, removeChild: function(r) {
      this.childNodes.splice(this.childNodes.indexOf(r) >>> 1, 1), t.h.removeChild(r);
    } };
  }
  jt(De(bh, { context: t.context }, e.__v), t.v);
}
function za(e, t) {
  var n = De(vh, { __v: e, h: t });
  return n.containerInfo = t, n;
}
(Pn.prototype = new Te()).__a = function(e) {
  var t = this, n = fc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), Xi(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, Pn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = Fe(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, Pn.prototype.componentDidUpdate = Pn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    Xi(e, n, t);
  });
};
var hc = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, wh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, yh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, _h = /[A-Z0-9]/g, xh = typeof document < "u", kh = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Sh(e, t, n) {
  return t.__k == null && (t.textContent = ""), jt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Mh(e, t, n) {
  return nc(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Te.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Te.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Zi = A.event;
A.event = function(e) {
  return Zi && (e = Zi(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Fa, Oh = { configurable: !0, get: function() {
  return this.class;
} }, Ji = A.vnode;
A.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || xh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || kh(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : yh.test(s) && (s = d) : d = s = "oninput" : a && wh.test(s) ? s = s.replace(_h, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = Fe(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = Fe(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", Oh)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = hc, Ji && Ji(e);
};
var Qi = A.__r;
A.__r = function(e) {
  Qi && Qi(e), Fa = e.__c;
};
var es = A.diffed;
A.diffed = function(e) {
  es && es(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Fa = null;
};
var Ph = { ReactCurrentDispatcher: { current: { readContext: function(e) {
  return Fa.__n[e.__c].props.value;
}, useCallback: Ye, useContext: Y, useDebugValue: rc, useDeferredValue: lc, useEffect: T, useId: et, useImperativeHandle: Ra, useInsertionEffect: $a, useLayoutEffect: L, useMemo: z, useReducer: Nt, useRef: k, useState: C, useSyncExternalStore: Je, useTransition: cc } } }, Ch = "18.3.1";
function Th(e) {
  return De.bind(null, e);
}
function tr(e) {
  return !!e && e.$$typeof === hc;
}
function Eh(e) {
  return tr(e) && e.type === D;
}
function Nh(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Ah(e) {
  return tr(e) ? uh.apply(null, arguments) : e;
}
function Ih(e) {
  return !!e.__k && (jt(null, e), !0);
}
function Lh(e) {
  return e && (e.base || e.nodeType === 1 && e) || null;
}
var Rh = function(e, t) {
  return e(t);
}, Dh = function(e, t) {
  var n = A.debounceRendering;
  A.debounceRendering = function(r) {
    return r();
  };
  var o = e(t);
  return A.debounceRendering = n, o;
}, $h = tr, zh = { useState: C, useId: et, useReducer: Nt, useEffect: T, useLayoutEffect: L, useInsertionEffect: $a, useTransition: cc, useDeferredValue: lc, useSyncExternalStore: Je, startTransition: sc, useRef: k, useImperativeHandle: Ra, useMemo: z, useCallback: Ye, useContext: Y, useDebugValue: rc, version: "18.3.1", Children: hh, render: Sh, hydrate: Mh, unmountComponentAtNode: Ih, createPortal: za, createElement: De, createContext: ye, createFactory: Th, cloneElement: Ah, createRef: ah, Fragment: D, isValidElement: tr, isElement: $h, isFragment: Eh, isMemo: Nh, findDOMNode: Lh, Component: Te, PureComponent: Jr, memo: tt, forwardRef: dc, flushSync: Dh, unstable_batchedUpdates: Rh, StrictMode: D, Suspense: En, SuspenseList: Pn, lazy: mc, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Ph };
function Fh(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function ts(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function ns(e, t) {
  this.props = e, this.context = t;
}
(ns.prototype = new Te()).isPureReactComponent = !0, ns.prototype.shouldComponentUpdate = function(e, t) {
  return ts(this.props, e) || ts(this.state, t);
};
var os = A.__b;
A.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), os && os(e);
};
var Bh = A.__e;
A.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  Bh(e, t, n, o);
};
var rs = A.unmount;
function gc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = Fh({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return gc(o, t, n);
  })), e;
}
function bc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return bc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function Mr() {
  this.__u = 0, this.o = null, this.__b = null;
}
function vc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function ao() {
  this.i = null, this.l = null;
}
A.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), rs && rs(e);
}, (Mr.prototype = new Te()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = vc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = bc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, Mr.prototype.componentWillUnmount = function() {
  this.o = [];
}, Mr.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = gc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && De(D, null, e.fallback);
  return r && (r.__u &= -33), [De(D, null, t.__a ? null : e.children), r];
};
var as = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
(ao.prototype = new Te()).__a = function(e) {
  var t = this, n = vc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), as(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, ao.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = Fe(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, ao.prototype.componentDidUpdate = ao.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    as(e, n, t);
  });
};
var Kh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Uh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Hh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, jh = /[A-Z0-9]/g, Gh = typeof document < "u", Wh = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Vh(e, t, n) {
  return t.__k == null && (t.textContent = ""), jt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Te.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Te.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var is = A.event;
A.event = function(e) {
  return is && (e = is(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var qh = { configurable: !0, get: function() {
  return this.class;
} }, ss = A.vnode;
A.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || Gh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Wh(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Hh.test(s) && (s = d) : d = s = "oninput" : a && Uh.test(s) ? s = s.replace(jh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = Fe(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = Fe(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", qh)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = Kh, ss && ss(e);
};
var ls = A.__r;
A.__r = function(e) {
  ls && ls(e), e.__c;
};
var cs = A.diffed;
A.diffed = function(e) {
  cs && cs(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value);
};
function Yh(e) {
  return !!e.__k && (jt(null, e), !0);
}
function Xh(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Vh(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Yh(e);
    }
  };
}
var Zh = 0;
function i(e, t, n, o, r, a) {
  t || (t = {});
  var s, l, d = t;
  if ("ref" in d) for (l in d = {}, t) l == "ref" ? s = t[l] : d[l] = t[l];
  var c = { type: e, props: d, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Zh, __i: -1, __u: 0, __source: r, __self: a };
  if (typeof e == "function" && (s = e.defaultProps)) for (l in s) d[l] === void 0 && (d[l] = s[l]);
  return A.vnode && A.vnode(c), c;
}
const ds = /* @__PURE__ */ new Set();
function wc() {
  try {
    return !1;
  } catch {
    return !0;
  }
}
function nr(e, t) {
  !wc() || ds.has(e) || (ds.add(e), console.warn(`[embedpdf] ${t}`));
}
const yc = ye(null), Jh = ye(null);
function ft() {
  const e = Y(yc);
  if (!e) throw new Error("useKernel must be used within <Viewer>/<EmbedPDF>");
  return e;
}
const Xe = (e, t) => e === t || e.length === t.length && e.every((n, o) => n === t[o]);
function pe(e, t = Object.is) {
  const n = ft(), o = k(null), r = () => {
    const a = e(n);
    return o.current && t(o.current.v, a) ? o.current.v : (o.current = { v: a }, a);
  };
  return Je(n.subscribe, r);
}
function Qh() {
  return pe((e) => e.documents.getActiveId());
}
function Me() {
  const e = Qe(), t = Qh();
  return e ?? t;
}
function Qe() {
  return Y(Jh);
}
function eg({ fallback: e = null, locked: t, error: n, children: o }) {
  const r = Ao();
  return r.status === "ready" ? /* @__PURE__ */ i(D, { children: o }) : r.status === "locked" && t ? /* @__PURE__ */ i(D, { children: t(r) }) : r.status === "error" && n ? /* @__PURE__ */ i(D, { children: n(r) }) : /* @__PURE__ */ i(D, { children: e });
}
function H(e) {
  const t = ft(), n = re(e);
  return n || (t.scopeOf(e) === "document" ? Wf(t, e) : t.capability(e));
}
function re(e) {
  const t = Qe();
  return pe((n) => n.tryCapability(e, t ?? void 0));
}
function j(e, t, n = Object.is) {
  const o = ft(), r = Qe(), a = re(e) ?? o.capability(e, r ?? void 0), s = k(null), l = () => {
    const d = t(a);
    return s.current && n(s.current.v, d) ? s.current.v : (s.current = { v: d }, d);
  };
  return Je(o.subscribe, l);
}
function se(e, t, n, o = Object.is) {
  const r = ft(), a = re(e), s = k(null), l = () => {
    let d;
    if (a === null)
      d = n;
    else
      try {
        d = t(a);
      } catch {
        d = n;
      }
    return s.current && o(s.current.v, d) ? s.current.v : (s.current = { v: d }, d);
  };
  return Je(r.subscribe, l);
}
function Ba(e, t, n) {
  const o = re(e), r = k(n);
  r.current = n;
  const a = k(t);
  a.current = t, T(() => {
    if (o)
      return a.current(o)((s) => r.current(s));
  }, [o]);
}
function Ka() {
  return H(Ce);
}
function _c(e, t, n, o) {
  const r = Qe();
  return pe((a) => {
    const s = a.tryCapability(e, r ?? void 0), l = s ? t(s) : n;
    return o ? o(l) : l;
  }, Gn);
}
function Ao(e) {
  return _c(Ce, Ii.read, Ii.empty, e);
}
function or(e) {
  return _c(Ce, Ai.read, Ai.empty, e);
}
const tg = Object.freeze([]);
function ng() {
  const e = Me();
  return pe(
    (t) => e ? t.documents.listPages(e) : tg
  );
}
function It(e) {
  return pe((t) => {
    const n = t.getSettings();
    return e ? e(n) : n;
  }, Gn);
}
const og = typeof document > "u" ? T : L, rg = dc(function({
  engine: t,
  plugins: n,
  initialDocuments: o,
  fallback: r,
  renderError: a,
  onReady: s,
  identity: l,
  scope: d,
  sync: c,
  annotationNamePrefix: p,
  accent: f,
  page: u,
  openUri: m,
  saveFile: g,
  pickFile: h,
  alert: w,
  printer: b,
  fetch: v,
  children: _
}, P) {
  const S = k({ engine: t, plugins: n, initialDocuments: o }), [x] = C(Fl), [M] = C(Bl), O = k(Vf), E = k(!1);
  wc() && !E.current && (S.current.engine !== t || S.current.plugins !== n) && (E.current = !0, console.warn(
    "[embedpdf] <Viewer> engine/plugins are init-only. A changed identity is ignored — pass stable references (module scope, useState, or useMemo). An inline `plugins={[...]}` array recreates its identity every render."
  ));
  const [R, F] = C({ phase: "booting", kernel: null }), ee = k(s), le = R.phase === "error" ? null : R.kernel;
  return og(() => {
    ee.current = s, O.current = qf({
      identity: l,
      scope: d,
      sync: x(c),
      annotationNamePrefix: p,
      ...M({ openUri: m, saveFile: g, pickFile: h, alert: w, printer: b, fetch: v }),
      accent: f,
      page: u
    }), le?.updateSettings(O.current);
  }), Ra(
    P,
    () => R.phase === "ready" ? R.kernel : null,
    [R]
  ), T(() => {
    const ne = S.current, _e = typeof ne.engine == "function", ke = _e ? ne.engine() : ne.engine;
    zl(ke) && ke.warmup();
    let ve;
    try {
      ve = Yf({
        engine: ke,
        plugins: ne.plugins,
        settings: O.current,
        clock: Zu(),
        printer: Xu(),
        measurer: Yu(),
        platform: qu()
      });
    } catch (G) {
      F({ phase: "error", error: G }), _e && ke.destroy();
      return;
    }
    let at = !0;
    return F({ phase: "booting", kernel: ve }), ve.start().then(
      () => {
        at && (ee.current?.(ve), F({ phase: "ready", kernel: ve }), ve.documents.openAll(ne.initialDocuments ?? []));
      },
      (G) => {
        at && F({ phase: "error", error: G });
      }
    ), () => {
      at = !1, ve.destroy().then(() => {
        _e && ke.destroy();
      });
    };
  }, []), R.phase === "error" ? /* @__PURE__ */ i(D, { children: a ? a(R.error) : null }) : R.kernel ? /* @__PURE__ */ i(yc.Provider, { value: R.kernel, children: R.phase === "ready" ? _ : r ?? null }) : null;
}), xc = ye(null), ag = xc.Provider;
function Ke() {
  const e = Y(xc);
  if (!e) throw new Error("usePage must be used inside <PageView> or a <Stage> page");
  return e;
}
const Ua = ye(null), ig = Ua.Provider, kc = ye(null), sg = kc.Provider;
function lg() {
  return Y(Ua);
}
function Sc() {
  const e = Y(Ua);
  if (!e)
    throw new Error(
      "No ViewProjector in scope: mount anchored UI under <Stage> (overlay slot) or <PageView>."
    );
  return e;
}
function rr(e) {
  const t = Y(kc);
  return !e.anchor?.bounds || t && !t.has(e.anchor.page.objectNumber) ? null : /* @__PURE__ */ i(cg, { ...e });
}
function cg({
  anchor: e,
  placement: t = "top",
  gap: n = 8,
  pinned: o = !1,
  children: r
}) {
  const { projector: a, subscribe: s } = Sc(), [l, d] = C(null), [c, p] = C(null), [, f] = Nt((g) => g + 1, 0);
  if (L(() => s ? s(f) : void 0, [s]), L(() => {
    a.space === "client" && f();
  }, [a, e]), L(() => {
    if (l)
      return Ju(
        l,
        a.space,
        (g) => p((h) => Qu(h, g) ? h : g)
      );
  }, [l, a.space]), T(() => {
    if (!l) return;
    const g = (h) => h.stopPropagation();
    return l.addEventListener("pointerdown", g), () => l.removeEventListener("pointerdown", g);
  }, [l]), !e?.bounds) return null;
  const u = ep(
    a,
    { ...e, bounds: e.bounds },
    { placement: t, gap: n, pinned: o },
    c
  );
  if (!u) return null;
  const m = /* @__PURE__ */ i(
    "div",
    {
      ref: d,
      "data-placement": u.placement,
      style: {
        position: a.space === "client" ? "fixed" : "absolute",
        left: u.left,
        top: u.top,
        // Its own width, wherever it sits: the size the placement measured.
        width: "max-content",
        transform: u.transform,
        pointerEvents: "auto"
      },
      children: r
    }
  );
  return a.space === "client" ? typeof document > "u" ? null : za(m, document.body) : m;
}
const Mc = ye(null);
function dg({ token: e, children: t }) {
  return /* @__PURE__ */ i(Mc.Provider, { value: e, children: t });
}
function Vt(e) {
  const t = Y(Mc);
  return e ?? t ?? $m;
}
const ug = Object.freeze({
  scrollLeft: 0,
  scrollTop: 0,
  scrollWidth: 0,
  scrollHeight: 0,
  clientWidth: 0,
  clientHeight: 0,
  scrollableX: !1,
  scrollableY: !1
});
function pg(e) {
  const t = Oc(Vt(e)), n = Qe();
  return pe(
    (o) => o.tryCapability(t, n ?? void 0)?.getScrollMetrics() ?? ug
  );
}
const Oc = (e) => e;
function Qr({
  axis: e,
  token: t,
  autoHide: n = 1200,
  minThumbSize: o = 24,
  trackPress: r = "page",
  className: a,
  style: s,
  thumbClassName: l,
  thumbStyle: d
}) {
  const c = Vt(t), p = H(Oc(c)), f = pg(c), u = e === "y", m = u ? f.scrollableY : f.scrollableX, g = k(null), [h, w] = C(0), [b, v] = C(!1), [_, P] = C(!1), [S, x] = C(!0), M = Oi(f, u, h, o), O = n === !1 ? 0 : n;
  T(() => {
    if (!O) return;
    x(!0);
    const ne = setTimeout(() => x(!1), O);
    return () => clearTimeout(ne);
  }, [f, O]);
  const E = !O || S || _ || b;
  T(() => {
    const ne = g.current;
    if (!ne) return;
    const _e = () => w(u ? ne.clientHeight : ne.clientWidth), ke = new ResizeObserver(_e);
    return ke.observe(ne), _e(), () => ke.disconnect();
  }, [u, m]);
  const R = {
    stage: p,
    vertical: u,
    layout: M,
    // Fresh geometry for paging steps — read from the capability, never a stale render.
    liveLayout: () => Oi(p.getScrollMetrics(), u, h, o),
    trackPress: r
  }, F = k(R);
  if (F.current = R, T(
    () => g.current ? tp(g.current, { bar: () => F.current, onDragging: v }) : void 0,
    [m]
  ), !m) return null;
  const ee = u ? { position: "absolute", top: 0, right: 0, bottom: 0, width: 12 } : { position: "absolute", left: 0, right: 0, bottom: 0, height: 12 }, le = u ? {
    position: "absolute",
    left: 2,
    right: 2,
    top: M.thumbPosition,
    height: M.thumbLength
  } : {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: M.thumbPosition,
    width: M.thumbLength
  };
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      role: "scrollbar",
      "aria-orientation": u ? "vertical" : "horizontal",
      "aria-valuemin": 0,
      "aria-valuemax": Math.round(M.maxOffset),
      "aria-valuenow": Math.round(M.offset),
      "data-embedpdf-scrollbar": "",
      "data-axis": e,
      "data-state": E ? "visible" : "hidden",
      "data-dragging": b ? "" : void 0,
      className: a,
      style: {
        ...ee,
        touchAction: "none",
        userSelect: "none",
        opacity: E ? 1 : 0,
        transition: "opacity 200ms",
        // a hidden overlay bar must not eat the clicks under it
        pointerEvents: E ? "auto" : "none",
        ...s
      },
      onPointerEnter: () => P(!0),
      onPointerLeave: () => P(!1),
      children: /* @__PURE__ */ i(
        "div",
        {
          "data-embedpdf-scrollbar-thumb": "",
          className: l,
          style: {
            ...le,
            borderRadius: 6,
            background: jn("scrollbar-thumb"),
            ...d
          }
        }
      )
    }
  );
}
function fg({
  documentId: e,
  page: t,
  frame: n,
  stage: o,
  render: r,
  chrome: a
}) {
  const s = k(null), l = t.transform, d = It((m) => m.page), c = rp(l, n, { x: t.screenX, y: t.screenY }), p = t.ref.objectNumber, f = z(() => Oo(p), [p]), u = z(
    () => ap(
      e,
      // the hosting lens — per-view raster planning keys tile state by it,
      // so a thumbnail rail and the main view never fight over one plan
      o.getLensId(),
      f,
      t.pageIndex,
      n,
      l,
      () => s.current.getBoundingClientRect(),
      () => ip(o, p, l.deviceWidth)
    ),
    [e, f, p, t.pageIndex, n, l, o]
  );
  return /* @__PURE__ */ i("div", { style: { position: "absolute", ...c.outer }, children: /* @__PURE__ */ i(ag, { value: u, children: [
    /* @__PURE__ */ i(
      "div",
      {
        style: {
          position: "absolute",
          ...c.shadow,
          boxShadow: qe("page-shadow", d.shadow)
        }
      }
    ),
    /* @__PURE__ */ i(
      "div",
      {
        ref: s,
        style: {
          position: "absolute",
          ...c.content,
          background: qe("page-background", d.background),
          transform: c.turn ?? void 0,
          // A stacking context of its own: what a layer raises (a preview above the fields)
          // stays inside the page, under the next page and the overlays.
          isolation: "isolate",
          // We render our own selection highlights — suppress native text/image
          // selection (and the double-click image grab) on the whole page subtree.
          userSelect: "none",
          WebkitUserSelect: "none"
        },
        children: r(u)
      }
    ),
    a?.(u)
  ] }) });
}
function mg({ token: e }) {
  const n = j(e, (a) => a.getZoomBox()), o = j(e, (a) => a.getSettings().zoomBox), r = It((a) => a.accent);
  return n ? /* @__PURE__ */ i(
    "svg",
    {
      "aria-hidden": !0,
      width: n.width,
      height: n.height,
      style: {
        position: "absolute",
        left: n.x,
        top: n.y,
        overflow: "visible",
        pointerEvents: "none"
      },
      children: /* @__PURE__ */ i(
        "rect",
        {
          width: n.width,
          height: n.height,
          strokeWidth: 1,
          strokeDasharray: sp,
          style: lp(o, r)
        }
      )
    }
  ) : null;
}
function Pc({
  children: e,
  pageChrome: t,
  overlay: n,
  tool: o,
  onToolChange: r,
  token: a,
  className: s,
  style: l
}) {
  const d = Vt(a), c = H(d), p = re(Ta);
  T(() => {
    o === void 0 || !p || p.getActiveToolId() !== o && p.activateTool(o);
  }, [o, p]), Ba(
    Gr,
    (O) => O.onToolChanged,
    (O) => r?.(O.toolId)
  );
  const f = j(d, (O) => O.getSettings().interaction), u = j(d, (O) => O.getSettings().panFallback), m = j(d, (O) => O.getSettings().zoomGestures), g = f && !!p, h = pe(() => p?.getCursor() ?? "default"), w = k(null), b = Me(), v = j(d, (O) => O.listVisiblePages()), _ = j(
    d,
    (O) => O.getSettings().pageFrame,
    (O, E) => O.top === E.top && O.right === E.right && O.bottom === E.bottom && O.left === E.left
  ), P = z(() => np(() => c), [c]), S = z(
    () => ({ projector: P, revision: v }),
    [P, v]
  ), x = v.map((O) => O.ref.objectNumber).join(","), M = z(
    () => new Set(x ? x.split(",").map(Number) : []),
    [x]
  );
  return L(() => {
    const O = w.current, E = op(O, c, {
      hub: g ? p : null,
      source: c.getLensId(),
      zoomGestures: m
    }), R = g && p ? p.registerHandler(Hf(c, p, { panFallback: u }), {
      source: c.getLensId()
    }) : null, F = g && p ? p.registerHandler(jf(c, p), { source: c.getLensId() }) : null;
    return () => {
      F?.(), R?.(), E();
    };
  }, [c, p, g, m, u]), /* @__PURE__ */ i(
    "div",
    {
      ref: w,
      className: s,
      style: {
        position: "relative",
        overflow: "hidden",
        touchAction: "none",
        ...g ? { cursor: h } : null,
        ...l
      },
      children: /* @__PURE__ */ i(dg, { token: d, children: [
        v.map((O) => /* @__PURE__ */ i(
          fg,
          {
            documentId: b ?? "",
            page: O,
            frame: _,
            stage: c,
            render: e,
            chrome: t
          },
          O.ref.objectNumber
        )),
        /* @__PURE__ */ i(mg, { token: d }),
        /* @__PURE__ */ i(sg, { value: M, children: /* @__PURE__ */ i(ig, { value: S, children: n }) })
      ] })
    }
  );
}
function us(e) {
  return H(Vt(e));
}
function cn(e, t) {
  const n = Vt(t), o = Qe();
  return pe((r) => {
    const a = r.tryCapability(n, o ?? void 0), s = a ? Ei.read(a) : Ei.empty;
    return e ? e(s) : s;
  }, Gn);
}
function Cc(e, t) {
  $a(() => Go(e).paint(t), [e, t]);
}
function hg(e) {
  const t = Go(e);
  return Je(t.subscribe, t.painted, t.painted);
}
function $e(e) {
  const { ensure: t } = e, n = function(r) {
    const a = Qe();
    return pe((s) => {
      const l = s.tryCapability(e.token, a ?? void 0), d = l ? e.read(l) : e.empty;
      return r ? r(d) : d;
    }, Gn);
  };
  return t ? function(r) {
    const a = Qe(), s = pe(
      (l) => l.tryCapability(e.token, a ?? void 0),
      Object.is
    );
    return T(() => {
      s && t(s).catch(() => {
      });
    }, [s]), n(r);
  } : n;
}
function hn(e) {
  return function(n) {
    return pe((o) => {
      const r = o.settingsOf(e).getSettings();
      return n ? n(r) : r;
    }, Gn);
  };
}
const gg = hn(pn), bg = Object.freeze({ status: "idle", slow: !1 });
function vg() {
  const e = Ke();
  return se(
    pn,
    (t) => t.getPictureState(e.ref, e.view),
    bg
  );
}
let ps = !1;
function Tc(e = {}) {
  const t = Ke(), n = j(je, (o) => o.getPicturePainter());
  return n?.paints(t.view) ? /* @__PURE__ */ i(wg, { painter: n }) : /* @__PURE__ */ i(yg, { ...e });
}
function wg({ painter: e }) {
  const t = Ke(), n = k(null), o = H(je), r = k(null);
  return L(() => {
    const a = o.reportPicture(t.view, t.ref);
    return r.current = { picture: e.paint(n.current, t, a), page: t }, () => {
      r.current?.picture.destroy(), r.current = null, a.close();
    };
  }, [o, e, t.ref]), L(() => {
    const a = r.current;
    !a || a.page === t || (a.page = t, a.picture.update(t));
  }, [t]), /* @__PURE__ */ i(
    "div",
    {
      ref: n,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none"
      }
    }
  );
}
function yg({
  annotations: e,
  formFields: t,
  tiles: n = !0,
  thumbnail: o = !1
}) {
  const r = Ke(), a = H(je), s = j(je, (h) => h.getPaintSettings()), l = k(null), d = k(null), c = { annotations: e, formFields: t }, p = hg(r.ref), f = j(je, (h) => h.getLayerRights()), u = Tl(p, c, f);
  up(p, c).length > 0 && nr(
    "render-layer-draws-what-a-layer-paints",
    "<RenderLayer annotations> or <RenderLayer formFields> draws what an <AnnotationLayer> or a <FormLayer> on the page paints too, so it shows twice. Leave the prop out: the picture leaves out what a layer paints."
  );
  const m = o ? { thumbnail: !0 } : {}, g = j(
    je,
    (h) => h.getSourceKey(r.ref, { scale: r.transform.renderScale, ...m, ...u })
  );
  return L(() => {
    const h = a.reportPicture(r.view, r.ref);
    d.current = h;
    const w = pp(l.current, () => h.shown());
    return () => {
      w(), h.close(), d.current === h && (d.current = null);
    };
  }, [a, r.view, r.ref]), T(() => {
    if (Go(r.ref).painted() !== p) return;
    const h = new AbortController();
    let w;
    return (async () => {
      try {
        const v = await (await a.renderSource(r.ref, {
          scale: r.transform.renderScale,
          ...m,
          ...u,
          view: r.view,
          signal: h.signal
        })).objectUrl().abortWith(h.signal);
        if (h.signal.aborted) {
          v.revoke();
          return;
        }
        w = v.revoke, l.current && (l.current.src = v.url);
      } catch (b) {
        h.signal.aborted || d.current?.failed(b);
      }
    })(), () => {
      h.abort(), w?.();
    };
  }, [a, r.ref, g, p]), /* @__PURE__ */ i(D, { children: [
    /* @__PURE__ */ i(
      "img",
      {
        ref: l,
        alt: "",
        draggable: !1,
        style: {
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none"
        }
      }
    ),
    n && !o && s.tiles ? /* @__PURE__ */ i(_g, { parts: c }) : null
  ] });
}
function _g({ parts: e }) {
  const t = Ke(), n = H(je), o = t.getViewDemand?.() ?? {
    desiredDeviceWidth: t.transform.deviceWidth
  }, r = z(() => n.createViewDemand(t.view), [n, t.view]);
  T(() => () => r.destroy(), [r]), L(() => {
    const d = Go(t.ref).painted(), c = Tl(d, e, n.getLayerRights());
    r.setDemand(t.ref, o, c);
  });
  const a = j(je, () => r.getPlan(t.ref));
  if (T(() => () => r.release(t.ref), [r, t.ref]), a.paint.length === 0) return null;
  const s = t.transform, l = s.viewScale;
  return /* @__PURE__ */ i(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: s.contentWidth,
        height: s.contentHeight,
        pointerEvents: "none",
        // Stacking contract: tile <img>s carry zIndex ranks (coarse under
        // fine) that exist only while generations are mixed — mid-zoom. This
        // container must be a stacking context so those ranks stay internal;
        // without it they join the Stage's context and paint above every
        // z-auto sibling (annotations, page chrome, menus) exactly while
        // zooming. The old scaled container created one implicitly via its
        // transform; `isolation` is the explicit, no-side-effect way.
        isolation: "isolate"
      },
      children: a.paint.map((d) => /* @__PURE__ */ i(
        xg,
        {
          source: d,
          view: {
            x: d.rect.x * l,
            y: d.rect.y * l,
            width: d.rect.width * l,
            height: d.rect.height * l
          },
          onPainted: () => r.markPainted(t.ref, d.key),
          onUnpainted: () => r.markUnpainted(t.ref, d.key)
        },
        d.key
      ))
    }
  );
}
function xg({
  source: e,
  view: t,
  onPainted: n,
  onUnpainted: o
}) {
  const r = k(null);
  return L(() => {
    if (r.current)
      return fp(r.current, e.handle, { onPainted: n, onUnpainted: o });
  }, [e.handle]), /* @__PURE__ */ i(
    "img",
    {
      ref: r,
      alt: "",
      draggable: !1,
      onLoad: (a) => {
        const s = a.currentTarget.naturalWidth;
        if (s > 0 && !ps) {
          const l = Math.round(e.rect.width * e.scale);
          Math.abs(s - l) > 1 && (ps = !0, console.warn(
            `[render] tile bitmap ${s}px wide does not match its rect (expected ~${l}px) — stale raster identity? key=${e.key}`
          ));
        }
      },
      style: {
        position: "absolute",
        left: t.x,
        top: t.y,
        width: t.width,
        height: t.height,
        zIndex: e.z
      }
    }
  );
}
function kg() {
  return se(pn, (e) => e.getSnapshot(), null);
}
function Sg({ children: e, gap: t = 8, placement: n = "bottom" }) {
  const o = kg(), r = z(
    () => o && { page: o.page, bounds: o.rect },
    [o]
  );
  return r ? /* @__PURE__ */ i(rr, { anchor: r, placement: n, gap: t, children: e }) : null;
}
function Mg() {
  const e = Ke(), t = se(je, (d) => d.getSnapshotBox(e.ref), null), n = gg((d) => d.snapshot.box), o = It((d) => d.accent);
  if (!t) return null;
  const { left: r, top: a, width: s, height: l } = Gt(t, e.transform);
  return /* @__PURE__ */ i(
    "svg",
    {
      "aria-hidden": !0,
      width: s,
      height: l,
      style: { position: "absolute", left: r, top: a, overflow: "visible", pointerEvents: "none" },
      children: /* @__PURE__ */ i(
        "rect",
        {
          width: s,
          height: l,
          strokeWidth: 1,
          strokeDasharray: cp,
          style: dp(n, o)
        }
      )
    }
  );
}
function Og() {
  return H(er);
}
const Pg = $e(Im);
function $x() {
  return H(Jo);
}
const Cg = $e(Tm);
function zx() {
  return H(Qo);
}
const Ec = $e(Nm), Tg = $e(Bf);
function Eg(e) {
  const t = re(Ta), n = e && JSON.stringify(e), o = k(e);
  o.current = e, T(() => {
    const r = o.current;
    if (!(!r || !t))
      return t.setToolCursor(r.toolId, mp(r.cursors)), () => t.setToolCursor(r.toolId, null);
  }, [t, n]);
}
function Ng() {
  const e = Ke(), t = H(en), n = j(
    en,
    (l) => l.listSegments(e.ref),
    Xe
  ), o = j(en, (l) => l.isHighlightVisible()), r = Ac((l) => l.color), a = It((l) => l.accent);
  if (T(() => {
    t.ensureLoaded(e.ref);
  }, [t, e.ref]), !o) return null;
  const s = qe("text-selection", r ?? gp("text-selection", a));
  return /* @__PURE__ */ i(
    "svg",
    {
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
        pointerEvents: "none"
      },
      children: n.map((l, d) => (
        // Page space → the page layer's pixels, which ride the page's CSS
        // rotation: mapping the four corners is exact, for turned text too.
        /* @__PURE__ */ i(
          "polygon",
          {
            points: bp(vp(l.quad, e.transform)),
            style: { fill: s }
          },
          d
        )
      ))
    }
  );
}
const Nc = $e(Mm), Ac = hn(Wn);
function Ag({ children: e, gap: t = 8, placement: n = "top" }) {
  const o = Nc((a) => a.isSelecting), r = j(Wn, (a) => a.getAnchor(), yp);
  return o || !r ? null : /* @__PURE__ */ i(rr, { anchor: r, placement: n, gap: t, children: e });
}
function Ig({ token: e } = {}) {
  const t = Vt(e), n = H(en), o = re(t), r = lg();
  (!r || r.projector.space !== "overlay") && nr(
    "selection-handles-outside-stage",
    "<SelectionHandles> renders nothing here: mount it in the <Stage> overlay slot (a <PageView> has no camera to project the handles through)."
  );
  const a = Nc((v) => v.isSelecting), s = j(en, (v) => v.isHighlightVisible()), l = Ac((v) => v.handles), d = It((v) => v.accent), c = j(
    en,
    (v) => Om(v.getSnapshot()),
    _p
  );
  pe(() => o?.listVisiblePages() ?? null);
  const [p, f] = C(null), u = k(
    null
  );
  u.current = o && c ? { stage: o, endpoints: c } : null;
  const m = z(() => {
    const v = {}, _ = (P) => (S) => {
      v[P]?.(), delete v[P], S && (v[P] = wp(S, {
        arm: () => {
          const x = u.current;
          if (!x) return null;
          const M = Sm(
            n,
            Ri(x.stage),
            x.endpoints,
            P
          );
          return M ? (f(P), {
            // the point the user grabbed: the bar's midpoint
            base: M.base,
            session: {
              move: M.drag.move,
              end: () => {
                M.drag.end(), f(null);
              }
            }
          }) : null;
        }
      }));
    };
    return { start: _("start"), end: _("end") };
  }, [n]);
  if (!o || !c || !s || a && !p) return null;
  const g = Ri(o), h = qe("text-selection-handle", l.color ?? d), w = qe("text-selection-handle-shadow", l.shadow), b = (v) => {
    const _ = Pm(g, c[v], v);
    if (!_) return null;
    const P = Dt + (v === "start" ? _n : 0), S = Dt + oo / 2;
    return /* @__PURE__ */ i(
      "div",
      {
        ref: m[v],
        style: {
          position: "absolute",
          left: _.bar.from.x - S,
          top: _.bar.from.y - P,
          width: oo + 2 * Dt,
          height: _.length + _n + 2 * Dt,
          // Upright text carries no transform — pixel-identical to an
          // axis-aligned box (the geometry's float-noise guard decides).
          ..._.upright ? null : {
            transform: `rotate(${_.rotation}deg)`,
            transformOrigin: `${S}px ${P}px`
          },
          touchAction: "none",
          cursor: "grab",
          pointerEvents: "auto"
        },
        children: [
          /* @__PURE__ */ i(
            "div",
            {
              style: {
                position: "absolute",
                left: Dt,
                top: P,
                width: oo,
                height: _.length,
                background: h,
                borderRadius: oo / 2
              }
            }
          ),
          /* @__PURE__ */ i(
            "div",
            {
              style: {
                position: "absolute",
                left: S - _n / 2,
                top: v === "start" ? Dt : Dt + _.length,
                width: _n,
                height: _n,
                borderRadius: "50%",
                background: h,
                boxShadow: w
              }
            }
          )
        ]
      },
      v
    );
  };
  return /* @__PURE__ */ i(D, { children: [
    b("start"),
    b("end")
  ] });
}
function Lg({ prefetch: e, onRefused: t, target: n } = {}) {
  const o = re(Wn), r = k(t);
  return r.current = t, T(() => {
    const a = n ? n.current : void 0;
    if (!(!o || a === null))
      return hp(o, {
        ...e === void 0 ? {} : { prefetch: e },
        ...a ? { target: a } : {},
        onRefused: () => r.current?.()
      });
  }, [o, e, n]), null;
}
function ar(e) {
  const [t] = C(() => xp());
  T(() => () => t.release(), [t]), T(() => t.mount(e));
}
const Rg = $e(Wm), Ic = hn(Ul), Ha = Number.parseInt(Ch, 10) >= 19 ? { inert: !0 } : { inert: "true" };
function Lc({ shapes: e }) {
  return ar(kp(e)), /* @__PURE__ */ i(D, { children: Dc(e) });
}
const Rc = (e) => e.replace(/-([a-z])/g, (t, n) => n.toUpperCase());
function Dg(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Rc(t), n])
  );
}
function $g(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Rc(t), n])
  );
}
function Dc(e) {
  return e.map(
    (t, n) => zh.createElement(
      t.tag,
      {
        key: n,
        ...Dg(t.attributes),
        ...t.style ? { style: $g(t.style) } : {}
      },
      t.children ? Dc(t.children) : t.text
    )
  );
}
function zg({ children: e, gap: t = 15, placement: n = "top" }) {
  const { projector: o } = Sc(), r = se(
    Ot,
    (a) => {
      const s = a.selection.getAnchor();
      if (!s) return null;
      const l = o.viewEnv(s.page);
      return l ? a.getSelectionAnchorIn(l) : s;
    },
    null,
    Sp
  );
  return r ? /* @__PURE__ */ i(
    rr,
    {
      anchor: {
        page: r.page,
        bounds: r.bounds,
        ...r.rotationHandle ? { avoid: [r.rotationHandle] } : {}
      },
      placement: n,
      gap: t,
      children: e
    }
  ) : null;
}
function Fg({
  children: e,
  gap: t = 16,
  placement: n = "right"
}) {
  const o = se(
    Ul,
    (a) => a.selection.getRotationAnchor(),
    null,
    Mp
  ), r = Ic((a) => a.chrome.readout);
  return !o || !e && !r.enabled ? null : /* @__PURE__ */ i(
    rr,
    {
      anchor: { page: o.page, bounds: { ...o.at, width: 0, height: 0 } },
      placement: n,
      gap: t,
      children: e ? e(o) : /* @__PURE__ */ i(
        "div",
        {
          style: {
            pointerEvents: "none",
            whiteSpace: "nowrap",
            borderRadius: 4,
            padding: "2px 6px",
            fontFamily: jn("font-mono"),
            fontSize: 12,
            background: qe("readout-background", r.background),
            color: qe("readout-color", r.color)
          },
          children: [
            o.angle,
            "°"
          ]
        }
      )
    }
  );
}
const Bg = ye(1);
function Kg({
  item: e,
  page: t,
  interactive: n = !1,
  inert: o = !1,
  children: r
}) {
  const a = jr(e.frame, t.transform);
  return /* @__PURE__ */ i(
    "div",
    {
      ...o ? Ha : {},
      style: {
        position: "absolute",
        left: a.left,
        top: a.top,
        width: a.width,
        height: a.height,
        transform: a.transform,
        transformOrigin: "center",
        // On the frame: a turned frame groups what is inside it, so blending on
        // an inner element would stop blending with the page.
        mixBlendMode: e.blend,
        // An interactive renderer takes the pointer: the layer's own `none` ends here.
        pointerEvents: n ? "auto" : "none",
        // A preview and a drawing in progress rise above the form's fields.
        zIndex: Kp(e.source)
      },
      children: r
    }
  );
}
function Ug({ item: e }) {
  const t = Dp(e.box);
  return t ? /* @__PURE__ */ i(
    "svg",
    {
      viewBox: t,
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
        pointerEvents: "none",
        // A ghost is see-through as a whole, so its fill and stroke don't stack.
        ...e.source === "ghost" ? { opacity: xa(e.ghostOpacity ?? 0.5) } : {}
      },
      children: /* @__PURE__ */ i(Lc, { shapes: Il(jm(e), { miterLimit: Kl }) })
    }
  ) : null;
}
function Hg({ url: e, box: t }) {
  return /* @__PURE__ */ i(
    "img",
    {
      src: e,
      alt: "",
      draggable: !1,
      style: {
        position: "absolute",
        left: t.left,
        top: t.top,
        width: t.width,
        height: t.height,
        // The AP box is sized in content units; a global `img { max-width: 100% }`
        // reset would otherwise clamp it to the containing block and distort the
        // aspect. This bites specifically when the box is wider than that block —
        // a landscape stamp whose unrotated box overhangs a view-rotated (portrait)
        // page — so honour the explicit size.
        maxWidth: "none",
        maxHeight: "none",
        pointerEvents: "none",
        // The turn the engine took out of the raster, put back about its middle.
        transform: t.transform,
        transformOrigin: "center"
      }
    }
  );
}
function jg({ page: e }) {
  const t = j(
    Ot,
    (l) => l.getImageGhost(e.ref)
  ), n = t?.preview ?? null, [o, r] = C(null), a = t ? Gm(t.box.width * e.transform.renderScale) : 0;
  if (T(() => {
    if (!n || !a) {
      r(null);
      return;
    }
    return zp(() => n(a), r);
  }, [n, a]), !t || !o) return null;
  const s = Gt(t.box, e.transform);
  return /* @__PURE__ */ i(
    "img",
    {
      src: o,
      alt: "",
      draggable: !1,
      style: {
        position: "absolute",
        left: s.left,
        top: s.top,
        width: s.width,
        height: s.height,
        // Same explicit-size rule as BakedImage: never let a global img reset
        // clamp the box and distort the aspect.
        maxWidth: "none",
        maxHeight: "none",
        pointerEvents: "none",
        // Above the form's fields: over a field, the mark shows in it as the fill draws it.
        zIndex: Fp,
        opacity: xa(t.opacity),
        ...t.rot ? { transform: `rotate(${t.rot}deg)`, transformOrigin: "center" } : {}
      }
    }
  );
}
function $c() {
  const e = Ic((o) => o.chrome), t = It((o) => o.accent), n = z(() => Up(e, t), [e, t]);
  return { chrome: e, painted: n };
}
function Gg({
  at: e,
  size: t,
  rotation: n,
  shape: o,
  style: r
}) {
  return o === "circle" ? /* @__PURE__ */ i("circle", { cx: e.x, cy: e.y, r: t / 2, strokeWidth: 1.5, style: r }) : /* @__PURE__ */ i(
    "rect",
    {
      x: e.x - t / 2,
      y: e.y - t / 2,
      width: t,
      height: t,
      strokeWidth: 1.5,
      style: r,
      ...n ? { transform: `rotate(${n} ${e.x} ${e.y})` } : {}
    }
  );
}
function Wg({
  page: e,
  components: t
}) {
  const n = e.transform.viewScale, o = e.transform.rotation, r = e.transform.zoom, a = j(
    Ot,
    (u) => u.listChromeNodes(e.ref, n, o, r),
    Xe
  ), { chrome: s, painted: l } = $c(), d = t?.Handle, c = t?.RotationHandle, p = [], f = Bp(a, e.transform).map((u, m) => {
    switch (u.kind) {
      case "handle":
        return d ? (p.push(
          /* @__PURE__ */ i(
            d,
            {
              at: u.at,
              size: s.handles.size,
              rotation: u.rotation,
              kind: u.role,
              active: u.active
            },
            m
          )
        ), null) : /* @__PURE__ */ i(
          Gg,
          {
            at: u.at,
            size: s.handles.size,
            rotation: u.rotation,
            shape: s.handles.shape,
            style: l.handle
          },
          m
        );
      case "guide":
        return /* @__PURE__ */ i(
          "line",
          {
            x1: u.from.x,
            y1: u.from.y,
            x2: u.to.x,
            y2: u.to.y,
            shapeRendering: "crispEdges",
            style: l.guide
          },
          m
        );
      case "turned-outline":
        return /* @__PURE__ */ i("polygon", { points: u.points, fill: "none", style: l.outline }, m);
      case "rotation-guides":
        return /* @__PURE__ */ i("g", { children: u.lines.map((g, h) => /* @__PURE__ */ i(
          "line",
          {
            x1: g.from.x,
            y1: g.from.y,
            x2: g.to.x,
            y2: g.to.y,
            opacity: g.opacity,
            style: l.rotationGuide
          },
          h
        )) }, m);
      case "rotation-handle":
        return c ? (p.push(
          /* @__PURE__ */ i(
            c,
            {
              at: u.at,
              from: u.from,
              size: s.rotationHandle.size,
              rotation: 0,
              active: !1
            },
            m
          )
        ), null) : /* @__PURE__ */ i("g", { children: [
          s.rotationHandle.stalk && /* @__PURE__ */ i(
            "line",
            {
              x1: u.from.x,
              y1: u.from.y,
              x2: u.at.x,
              y2: u.at.y,
              strokeWidth: 1,
              style: { stroke: l.rotationHandle.stroke }
            }
          ),
          /* @__PURE__ */ i(
            "circle",
            {
              cx: u.at.x,
              cy: u.at.y,
              r: s.rotationHandle.size / 2,
              strokeWidth: 1.5,
              style: l.rotationHandle
            }
          )
        ] }, m);
      // The box dragged to select keeps its own look (a see-through accent
      // fill, always dashed); the selection outline follows the settings.
      case "marquee":
        return /* @__PURE__ */ i(
          "rect",
          {
            x: u.box.left,
            y: u.box.top,
            width: u.box.width,
            height: u.box.height,
            strokeWidth: 1,
            strokeDasharray: "4 3",
            style: l.marquee
          },
          m
        );
      case "outline":
        return /* @__PURE__ */ i(
          "rect",
          {
            x: u.box.left,
            y: u.box.top,
            width: u.box.width,
            height: u.box.height,
            fill: "none",
            style: l.outline
          },
          m
        );
    }
  });
  return /* @__PURE__ */ i(D, { children: [
    /* @__PURE__ */ i("svg", { style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }, children: f }),
    p.length > 0 && /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: p })
  ] });
}
function Vg(e, t) {
  const n = H(Ot), [o, r] = C(null), [a] = C(() => Hp());
  return T(
    () => a.follow(o, n, e, t),
    [a, n, o, e, t]
  ), T(() => () => a.detach(), [a]), r;
}
function qg({ item: e, page: t }) {
  const { painted: n } = $c();
  ar(e.programs);
  const o = $p(e, t.transform, n.textOutline), r = Vg(e, o.scale);
  return /* @__PURE__ */ i("div", { ref: r, suppressContentEditableWarning: !0, style: o.style });
}
function Yg(e, t, n) {
  const o = k(t);
  o.current = t;
  const [, r] = C(0);
  T(() => {
    if (!n) return;
    const a = Rp(e, n, () => o.current());
    return r((s) => s + 1), a;
  }, [e, n]);
}
function Xg({ renderers: e, components: t } = {}) {
  const n = Ke(), o = H(Ot);
  se(Gr, (b) => b.getActiveToolId(), "");
  const r = re(Gr), a = n.transform.zoom, s = n.transform.rotation, l = It((b) => b.accent), d = j(
    Ot,
    (b) => b.listPageItems(n.ref, { zoom: a, rotation: s }),
    Xe
  ), c = j(
    Ot,
    (b) => b.listTextItems(n.ref, { zoom: a, rotation: s }),
    Xe
  ), [p, f] = C(null), [u] = C(Ll);
  T(() => () => u.release(), [u]), Yg(o, () => r?.getActiveToolId() ?? "", e), Cc(n.ref, "annotations");
  const m = k(e);
  e && m.current && e !== m.current && Xe(e, m.current) && nr(
    "annotation-renderers-inline",
    "<AnnotationLayer renderers> was given a new array with the same entries — define it outside render (module scope or useMemo), because entry identity keys the behavior registration."
  ), m.current = e;
  const g = j(
    Ot,
    (b) => b.getAppearanceEpoch(n.ref)
  ), h = se(
    je,
    (b) => b.getAppearanceScale(n.transform.renderScale),
    n.transform.renderScale
  );
  T(
    () => El(
      u,
      (b) => o.renderAppearances(n.ref, h, b),
      Qt,
      f
    ),
    [u, o, n.ref, h, g]
  );
  const w = Op(c, Qt);
  return /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: [
    d.map((b) => {
      const v = b.annotation?.appearanceState ?? null, _ = Nl({
        pending: b.source !== "baked",
        picture: p && Al(p, b.id, v),
        version: b.pictureVersion ?? 0,
        loaded: p !== null,
        paint: () => Hm(b) ? b : null
      }), P = _?.kind === "painting" ? (
        // shapes, cloudy, markup: all painted via scene()
        /* @__PURE__ */ i(Ug, { item: b })
      ) : _?.kind === "picture" && b.raster ? /* @__PURE__ */ i(Hg, { url: _.picture.url, box: Pp(b.raster, b.frame) }) : null, S = b.source === "ghost" ? { opacity: xa(b.ghostOpacity ?? 0.5) } : null, x = b.accent || b.outline || b.placeholder ? /* @__PURE__ */ i(D, { children: [
        P,
        b.accent ? /* @__PURE__ */ i("div", { style: { ...Cp(b.accent), ...S } }) : null,
        b.outline ? /* @__PURE__ */ i(
          "div",
          {
            "data-epdf-outline": "",
            style: { ...Tp(b.outline, l), ...S }
          }
        ) : null,
        b.placeholder ? /* @__PURE__ */ i(
          "span",
          {
            "aria-hidden": "true",
            "data-epdf-placeholder": "",
            style: {
              ...Ep(
                b.placeholder,
                // A ghost has no record yet: its text style is the field's to be.
                b.annotation ?? b.text ?? null,
                b.frame.box,
                jr(b.frame, n.transform)
              ),
              ...S
            },
            children: b.placeholder.text
          }
        ) : null
      ] }) : P, M = (ee, le) => /* @__PURE__ */ i(Kg, { item: b, page: n, ...le, children: ee }, b.id), O = b.annotation;
      if (!O) return M(x);
      const E = (ee, le) => {
        const ne = jr(b.frame, n.transform), _e = ee.scale !== !1, ke = ee.component, ve = /* @__PURE__ */ i(
          ke,
          {
            annotation: O,
            frame: Lp(ne, _e),
            native: x,
            appearance: p && Ip(p, b.id, v),
            hovered: b.hovered ?? !1,
            selected: b.selected,
            interactive: le
          }
        );
        return _e ? /* @__PURE__ */ i(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              width: ne.design.width,
              height: ne.design.height,
              transform: `scale(${ne.scale})`,
              transformOrigin: "0 0"
            },
            children: /* @__PURE__ */ i(Bg.Provider, { value: ne.scale, children: ve })
          }
        ) : ve;
      }, R = w !== null && Qt(O.ref) === w, F = Np(O, o, e, R);
      switch (F.kind) {
        case "owned": {
          const ee = F.entry.component;
          return /* @__PURE__ */ i(
            ee,
            {
              annotation: O,
              item: b,
              page: n,
              native: M(x),
              hovered: b.hovered ?? !1,
              selected: b.selected,
              interactive: !0
            },
            b.id
          );
        }
        case "look":
          return M(E(F.entry, F.interactive), {
            interactive: F.interactive,
            inert: F.inert
          });
        case "native":
          return M(x, { inert: F.inert });
      }
    }),
    Ap(c, d, e, Qt).map((b) => /* @__PURE__ */ i(qg, { item: b, page: n }, b.id)),
    /* @__PURE__ */ i(jg, { page: n }),
    /* @__PURE__ */ i(Wg, { page: n, components: t })
  ] });
}
function Zg() {
  return H(Oe);
}
const Jg = {};
function Qg(e) {
  return se(
    Oe,
    (t) => t.tools.getDefaults(e),
    Jg
  );
}
const eb = { properties: [], values: {}, mixed: [] };
function Fx(e) {
  return se(
    Oe,
    (t) => e === void 0 ? t.selection.getProperties() : t.tools.getProperties(e),
    eb
  );
}
function Bx() {
  return H(Oe).comments;
}
const tb = [], nb = [];
function Kx() {
  const e = Me(), t = se(
    Oe,
    (o) => o.comments.listThreads(),
    nb
  ), n = pe(
    (o) => e ? o.documents.listPages(e) : tb
  );
  return z(() => jp(t, n), [t, n]);
}
function ja() {
  return H(Le);
}
const ob = $e(fm);
function rb(e) {
  const t = e?.kind === void 0 ? void 0 : [].concat(e.kind).join("\0");
  return j(
    Le,
    (n) => n.listLibraries(t === void 0 ? void 0 : { kind: t.split("\0") }),
    Xe
  );
}
function zc(e) {
  const t = e?.libraryId, n = e?.kind, o = e?.category;
  return j(
    Le,
    (r) => r.listAssets({ libraryId: t, kind: n, category: o }),
    Xe
  );
}
function ab(e) {
  const t = ja(), [n, o] = C(null);
  return T(() => {
    const r = e ? t.getAssetPreview(e) : null;
    if (!r) {
      o(null);
      return;
    }
    const a = Gp(r);
    return o(a.url), () => {
      a.revoke(), o(null);
    };
  }, [t, e]), n;
}
function Ux() {
  return H(Ct);
}
const ib = $e(dm);
function sb(e) {
  const t = Qe();
  return pe((n) => e === null ? null : n.tryCapability(Ct, t ?? void 0)?.getPageScale(e) ?? um);
}
function lb({
  ariaLabel: e,
  required: t = !1,
  disabled: n,
  multi: o,
  options: r,
  selected: a,
  onSelect: s,
  onFocus: l,
  onBlur: d,
  style: c
}) {
  const [p] = C(() => Vp(a)), f = Je(p.subscribe, p.get, p.get), u = k(null);
  return T(() => u.current ? Wp(u.current) : void 0, []), T(() => p.setConfirmed(a), [p, a]), /* @__PURE__ */ i(
    "select",
    {
      ref: u,
      "aria-label": e,
      ...Wo(t),
      multiple: o,
      size: Math.max(2, r.length),
      disabled: n,
      value: o ? f : f[0] ?? "",
      onFocus: l,
      onBlur: d,
      onChange: (m) => p.choose(
        Array.from(m.currentTarget.selectedOptions).map((g) => g.value),
        s
      ),
      style: c,
      children: r.map((m, g) => /* @__PURE__ */ i("option", { value: m.value, children: m.label }, g))
    }
  );
}
function gn({ visible: e, color: t }) {
  return e ? /* @__PURE__ */ i("span", { "aria-hidden": "true", "data-embedpdf-form-focus-ring": "", style: qp(t) }) : null;
}
function cb() {
  const e = It((o) => o.accent), t = fs((o) => o.focus), n = fs((o) => o.fields);
  return z(() => Xp({ focus: t, fields: n }, e), [e, t, n]);
}
function db(e, t = !0) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current && t ? Sa(n.current, () => o.current?.()) : void 0,
    [t]
  ), n;
}
const Fc = ye(!1);
function ub(e, t) {
  const n = H(xe), o = k(t);
  return o.current = t, z(() => {
    const r = (a) => {
      const s = o.current;
      s && n.notifyWidgetEvent(e, s, a);
    };
    return {
      onPointerEnter: () => r("cursorEnter"),
      onPointerLeave: () => r("cursorExit"),
      // The press, from the box's native listener (`useIsolated`).
      onPress: () => r("mouseDown"),
      onPointerUp: () => r("mouseUp"),
      // React focus and blur bubble, so the inner control's focus reaches the
      // box; blur fires after the control's own commit, so a blur script
      // always sees the committed value.
      onFocus: () => r("focus"),
      onBlur: () => r("blur")
    };
  }, [n, e]);
}
function bn(e) {
  const t = H(xe), n = k(e);
  return n.current = e, Ye(() => {
    const o = n.current;
    o && t.activateWidget(o);
  }, [t]);
}
function Lt({
  item: e,
  page: t,
  colors: n,
  edge: o = !0,
  focusable: r = !0,
  custom: a = !1,
  onClick: s,
  children: l,
  ...d
}) {
  const c = H(xe), p = Y(Fc), { onPress: f, ...u } = ub(e.fieldRef, e.annotationRef), m = db(f, !p), g = Gt(e.box, t.transform), h = e.annotationRef, w = j(xe, (_) => _.getLayerMode() === "fill"), b = !e.disabled && !p && w, v = e.control === "toggle" && e.kind === "radio";
  return T(
    () => m.current && h && b ? af(m.current, c, h, { radio: v, custom: a, focusable: r }) : void 0,
    [m, c, h, b, v, a, r]
  ), T(
    () => m.current && !a ? sf(m.current) : void 0,
    [m, a]
  ), p ? /* @__PURE__ */ i(
    "div",
    {
      ref: m,
      ...d,
      onClick: (_) => {
        lf(_.nativeEvent), s?.(_);
      },
      style: {
        ...Pi(
          {
            look: e.look,
            accent: e.accent,
            yours: e.yours,
            required: e.required,
            empty: e.empty
          },
          { left: 0, top: 0, width: g.width, height: g.height },
          n,
          { edge: o }
        ),
        ...d.style
      },
      children: l
    }
  ) : /* @__PURE__ */ i(
    "div",
    {
      ref: m,
      ...u,
      ...d,
      onFocus: (_) => {
        u.onFocus?.(_), d.onFocus?.(_);
      },
      onBlur: (_) => {
        u.onBlur?.(_), d.onBlur?.(_);
      },
      onClick: s,
      style: { ...Pi(e, g, n, { edge: o }), ...d.style },
      children: l
    }
  );
}
function ir({ item: e, page: t }) {
  const n = j(xe, (r) => r.getSettings().fields.placeholder), o = Gt(e.box, t.transform);
  return /* @__PURE__ */ i(
    "span",
    {
      "aria-hidden": "true",
      "data-epdf-placeholder": "",
      style: rf(e, o, n),
      children: e.placeholder
    }
  );
}
function Bc(e) {
  const [t, n] = C(!1);
  return T(() => {
    e || n(!1);
  }, [e]), [t && e, n];
}
const pb = tt(function({ item: t, page: n, colors: o }) {
  const r = H(xe), a = bn(t.annotationRef), s = z(
    () => tf(r, t.fieldRef, t.value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t.key]
  ), { focused: l, draft: d } = Je(
    s.subscribe,
    s.getState,
    s.getState
  );
  T(() => s.setValue(t.value), [s, t.value]);
  const c = Gt(t.box, n.transform);
  se(Vm, (u) => u.getPaintFontsEpoch(), 0);
  const p = t.annotationRef ? r.getTextEditorLayout(t.annotationRef, d) : null;
  ar(p ? p.programs : Hc);
  const f = {
    value: d,
    maxLength: t.maxLength ?? void 0,
    "aria-label": t.label,
    // What the field is for: the browser may offer the person's saved value, and a screen
    // reader hears what an empty box asks for.
    autoComplete: of(t.purpose),
    "aria-placeholder": t.placeholder ?? void 0,
    "aria-description": t.hint ?? void 0,
    ...Wo(t.required),
    disabled: t.disabled,
    onFocus: s.focus,
    onChange: (u) => s.input(u.target.value),
    onBlur: s.blur,
    onKeyDown: (u) => {
      s.keyDown(u.key, t.multiline) && u.currentTarget.blur();
    },
    style: nf(t, c, o, l, p)
  };
  return (
    // A click runs the widget's action too, as in Acrobat: the editor's
    // focus click bubbles here, a read-only field's lands here directly.
    /* @__PURE__ */ i(
      Lt,
      {
        item: t,
        page: n,
        colors: o,
        onClick: a,
        title: t.hint ?? void 0,
        children: [
          t.multiline ? /* @__PURE__ */ i("textarea", { ...f }) : /* @__PURE__ */ i("input", { ...f, type: t.password ? "password" : "text" }),
          t.placeholder !== null && d === "" ? /* @__PURE__ */ i(ir, { item: t, page: n }) : null
        ]
      }
    )
  );
}), fb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(xe), a = bn(t.annotationRef), [s, l] = C(!1), d = () => ef(r, t, a), c = t.kind === "radio" ? t.inGroup : null;
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: n,
      colors: o,
      role: t.kind === "checkbox" ? "checkbox" : "radio",
      "aria-checked": t.checked,
      "aria-label": t.label,
      "aria-posinset": c?.position,
      "aria-setsize": c?.size,
      ...Wo(Qp(t)),
      tabIndex: t.disabled ? -1 : 0,
      onClick: d,
      onFocus: () => l(!0),
      onBlur: () => l(!1),
      onKeyDown: (p) => {
        (p.key === " " || p.key === "Enter") && (p.preventDefault(), d());
      },
      style: { cursor: t.disabled ? "default" : "pointer", outline: "none" },
      children: /* @__PURE__ */ i(gn, { visible: s, color: o.focus })
    }
  );
}), mb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(xe), a = bn(t.annotationRef), [s, l] = C(!1);
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: n,
      colors: o,
      onClick: a,
      title: t.hint ?? void 0,
      children: [
        /* @__PURE__ */ i(
          "select",
          {
            value: t.selected[0] ?? "",
            "aria-label": t.label,
            "aria-description": t.hint ?? void 0,
            ...Wo(t.required),
            disabled: t.disabled,
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            onChange: (d) => void r.setValue(t.fieldRef, { value: d.currentTarget.value || null }),
            style: {
              ...Jp,
              opacity: 0,
              cursor: t.disabled ? "default" : "pointer",
              ...t.disabled ? { pointerEvents: "none" } : {}
            },
            children: [
              t.selected.length === 0 && /* @__PURE__ */ i("option", { value: "" }),
              t.options.map((d, c) => /* @__PURE__ */ i("option", { value: d.value, children: d.label }, c))
            ]
          }
        ),
        t.placeholder !== null ? /* @__PURE__ */ i(ir, { item: t, page: n }) : null,
        /* @__PURE__ */ i(gn, { visible: s, color: o.focus })
      ]
    }
  );
}), hb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(xe), a = bn(t.annotationRef), [s, l] = C(!1), d = Gt(t.box, n.transform), c = j(
    xe,
    (p) => t.annotationRef ? p.getWidgetFontCss(t.annotationRef) : null
  );
  return ar(c ? c.programs : Hc), /* @__PURE__ */ i(Lt, { item: t, page: n, colors: o, edge: !1, onClick: a, children: [
    /* @__PURE__ */ i(
      lb,
      {
        ariaLabel: t.label,
        required: t.required,
        disabled: t.disabled,
        multi: t.multi,
        options: t.options,
        selected: t.selected,
        onFocus: () => l(!0),
        onBlur: () => l(!1),
        onSelect: async (p) => {
          await r.setValue(t.fieldRef, { selectedValues: p });
        },
        style: Zp(t, d, o, c)
      }
    ),
    /* @__PURE__ */ i(gn, { visible: s, color: o.focus })
  ] });
}), gb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = bn(t.annotationRef), [a, s] = C(!1);
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: n,
      colors: o,
      edge: !1,
      style: { cursor: t.disabled ? "default" : "pointer" },
      children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            "aria-label": t.label,
            disabled: t.disabled,
            onClick: r,
            onFocus: () => s(!0),
            onBlur: () => s(!1),
            style: {
              ...ka,
              // The box is the event surface; a disabled button must not swallow the pointer.
              pointerEvents: t.disabled ? "none" : "auto"
            }
          }
        ),
        /* @__PURE__ */ i(gn, { visible: a && !t.disabled, color: o.focus })
      ]
    }
  );
}), bb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = re(Wr), a = t.fieldRef, s = se(
    Wr,
    (p) => p.getSignature(a)?.signed ?? t.signed,
    t.signed
  ), l = r !== null && (s || !t.disabled), [d, c] = Bc(l);
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: n,
      colors: o,
      focusable: l,
      style: { cursor: l ? "pointer" : "default" },
      children: [
        l ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            "aria-label": t.label,
            "data-signed": s ? "" : void 0,
            onClick: () => s ? r.requestInspection(a) : r.setTarget(a),
            onFocus: () => c(!0),
            onBlur: () => c(!1),
            style: ka
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(ir, { item: t, page: n }) : null,
        /* @__PURE__ */ i(gn, { visible: d, color: o.focus })
      ]
    }
  );
}), vb = tt(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = re(Wr), a = r !== null && !t.disabled, [s, l] = Bc(a);
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: n,
      colors: o,
      focusable: a,
      style: { cursor: a ? "pointer" : "default" },
      children: [
        a ? /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            "aria-label": t.label,
            "data-has-image": t.hasImage ? "" : void 0,
            onClick: () => r.setTarget(t.fieldRef),
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            style: ka
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(ir, { item: t, page: n }) : null,
        /* @__PURE__ */ i(gn, { visible: s, color: o.focus })
      ]
    }
  );
});
function Kc(e, t, n, o) {
  switch (e.control) {
    case "text":
      return /* @__PURE__ */ i(pb, { item: e, page: t, colors: n }, o);
    case "toggle":
      return /* @__PURE__ */ i(fb, { item: e, page: t, colors: n }, o);
    case "choice":
      return e.kind === "list" ? /* @__PURE__ */ i(hb, { item: e, page: t, colors: n }, o) : /* @__PURE__ */ i(mb, { item: e, page: t, colors: n }, o);
    case "button":
      return /* @__PURE__ */ i(gb, { item: e, page: t, colors: n }, o);
    case "signature":
      return /* @__PURE__ */ i(bb, { item: e, page: t, colors: n }, o);
    case "image":
      return /* @__PURE__ */ i(vb, { item: e, page: t, colors: n }, o);
  }
}
const wb = (e, t) => e === t ? !0 : !e || !t ? !1 : e.kind === "picture" ? t.kind === "picture" && e.picture === t.picture : t.kind === "painting" && e.painting === t.painting, yb = tt(function({
  item: t,
  control: n,
  page: o,
  colors: r,
  look: a
}) {
  const s = H(xe), l = bn(t.annotationRef), d = j(xe, (g) => g.isWidgetFocused(t.ref)), c = cf(t, o.transform), p = k({ form: s, field: t.fieldRef, activate: l });
  p.current = { form: s, field: t.fieldRef, activate: l };
  const f = z(
    () => df(
      (g) => p.current.form.setValue(p.current.field, g),
      () => p.current.activate()
    ),
    []
  ), u = n.component, m = /* @__PURE__ */ i("div", { style: c.nativeStyle, children: [
    a && Uc(a, t.rect, c.pictureStyle),
    /* @__PURE__ */ i(Fc.Provider, { value: !0, children: Kc(t, o, r) })
  ] });
  return /* @__PURE__ */ i(
    Lt,
    {
      item: t,
      page: o,
      colors: r,
      edge: !1,
      custom: !0,
      onClick: (g) => {
        !uf(g.nativeEvent) && pf(t) && f.click();
      },
      children: /* @__PURE__ */ i("div", { style: c.frameStyle, children: /* @__PURE__ */ i(
        u,
        {
          widget: t,
          frame: c.frame,
          native: m,
          setValue: f.setValue,
          focused: d
        }
      ) })
    }
  );
}, _b);
function _b(e, t) {
  return e.item === t.item && e.control === t.control && e.page === t.page && e.colors === t.colors && wb(e.look, t.look);
}
function xb({ controls: e }) {
  const t = Ke(), n = H(xe), o = cb(), r = j(xe, (f) => f.getLayerMode());
  Cc(t.ref, "formFields"), T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]);
  const a = j(
    xe,
    (f) => f.listWidgets(t.ref),
    Xe
  ), s = Mb(t), l = r === "design" ? kb : a, d = z(() => {
    const f = /* @__PURE__ */ new Map();
    if (e?.length)
      for (const u of l) {
        const m = Yp(u, e);
        m && f.set(Po(u.ref), m);
      }
    return f;
  }, [l, e]), c = z(
    () => d.size === 0 ? s : s.filter(({ key: f }) => !d.has(f)),
    [s, d]
  ), p = z(
    () => d.size === 0 ? Sb : new Map(s.map(({ key: f, look: u }) => [f, u])),
    [s, d]
  );
  return /* @__PURE__ */ i(
    "div",
    {
      style: { position: "absolute", inset: 0, pointerEvents: "none" },
      ...r === "show" ? Ha : {},
      children: [
        /* @__PURE__ */ i(Ob, { page: t, looks: c }),
        l.map((f) => {
          const u = `${f.key}:${f.annotObjectNumber}`, m = Po(f.ref), g = d.get(m);
          return g ? /* @__PURE__ */ i(
            yb,
            {
              item: f,
              control: g,
              page: t,
              colors: o,
              look: p.get(m) ?? null
            },
            u
          ) : Kc(f, t, o, u);
        })
      ]
    }
  );
}
const kb = Object.freeze([]), Sb = /* @__PURE__ */ new Map();
function Mb(e) {
  const t = H(xe), n = j(
    xe,
    (d) => d.listShownWidgets(e.ref),
    Xe
  ), o = j(xe, (d) => d.getAppearanceEpoch(e.ref)), r = se(
    je,
    (d) => d.getAppearanceScale(e.transform.renderScale),
    0
  ), [a, s] = C(null), [l] = C(Ll);
  return T(() => () => l.release(), [l]), T(() => {
    if (r)
      return El(
        l,
        (d) => t.renderAppearances(e.ref, r, d),
        Po,
        s
      );
  }, [l, t, e.ref, r, o]), z(
    () => n.map((d) => {
      const c = Po(d.ref);
      return {
        key: c,
        widget: d,
        look: Nl({
          pending: d.pending,
          picture: a && Al(a, c, d.appearanceState),
          version: d.pictureVersion,
          loaded: a !== null,
          paint: () => t.getWidgetPainting(d.ref)
        })
      };
    }),
    [t, n, a]
  );
}
const Ob = tt(function({
  page: t,
  looks: n
}) {
  return /* @__PURE__ */ i(D, { children: n.map(({ key: o, widget: r, look: a }) => {
    if (!a) return null;
    const s = Gt(r.rect, t.transform);
    return Uc(
      a,
      r.rect,
      {
        position: "absolute",
        left: s.left,
        top: s.top,
        width: s.width,
        height: s.height
      },
      o
    );
  }) });
});
function Uc(e, t, n, o) {
  if (e.kind === "painting") {
    const { x: r, y: a, width: s, height: l } = t;
    return /* @__PURE__ */ i(
      "svg",
      {
        viewBox: `${r} ${a} ${s} ${l}`,
        style: { ...n, overflow: "visible", pointerEvents: "none" },
        children: /* @__PURE__ */ i(Lc, { shapes: Il(e.painting.scene, { miterLimit: Kl }) })
      },
      o
    );
  }
  return /* @__PURE__ */ i(
    "img",
    {
      src: e.picture.url,
      alt: "",
      draggable: !1,
      style: {
        ...n,
        // A global `img { max-width: 100% }` reset would clamp it.
        maxWidth: "none",
        maxHeight: "none",
        pointerEvents: "none"
      }
    },
    o
  );
}
const Hc = Object.freeze([]);
$e(_m);
const fs = hn(Wt);
function Pb() {
  return H(Ht);
}
const Or = $e(em);
function io(e, t) {
  Ba(Ht, e, t);
}
function Hx() {
  const e = rb({ kind: tm }), t = zc();
  return z(() => nm(e, t), [e, t]);
}
function Cb({
  onPress: e,
  ...t
}) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current ? Sa(n.current, () => o.current()) : void 0,
    []
  ), /* @__PURE__ */ i("a", { ref: n, ...t });
}
function Tb() {
  const e = re(Hl), t = H(At);
  T(() => e?.registerUriOpener(t.openUri), [e, t]);
}
function Eb({ renderLink: e } = {}) {
  const t = Ke(), n = H(Co);
  Tb();
  const o = re(Vt()), r = re(Ym), a = z(() => r ? qm(r.dispatch) : null, [r]), s = j(Co, (f) => f.listLinks(t.ref), Xe), l = j(Hl, (f) => f.isNavigationEngaged()), d = j(At, (f) => f.isReplaced("openUri")), c = se(
    Ta,
    (f) => f.activeToolEnables("annotation-edit"),
    !1
  );
  if (T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]), !l || !s.length) return null;
  const p = ff(s, c);
  return p.length ? /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: p.map((f) => {
    const { box: u, href: m, label: g } = mf(
      f,
      t.transform,
      (v) => n.getLabel(v),
      { appOpensLinks: d }
    ), h = hf(f, t.ref, o), w = /* @__PURE__ */ i(
      Cb,
      {
        onPress: () => to(r, f, t.ref, "mouseDown"),
        href: m ?? void 0,
        target: "_blank",
        rel: "noopener noreferrer",
        role: "link",
        tabIndex: 0,
        title: g,
        "aria-label": g,
        onClick: (v) => {
          m && bf(v) || (v.preventDefault(), n.activate(f, h));
        },
        onKeyDown: (v) => {
          (v.key === "Enter" || v.key === " ") && (v.preventDefault(), n.activate(f, h));
        },
        onPointerEnter: () => gf(a, f, t.ref),
        onPointerLeave: () => a?.hover(null),
        onPointerUp: () => to(r, f, t.ref, "mouseUp"),
        onFocus: () => to(r, f, t.ref, "focus"),
        onBlur: () => to(r, f, t.ref, "blur"),
        style: {
          position: "absolute",
          left: u.left,
          top: u.top,
          width: u.width,
          height: u.height,
          cursor: "pointer",
          pointerEvents: "auto"
        }
      }
    ), b = e?.({ link: f, native: w }) ?? w;
    return /* @__PURE__ */ i(D, { children: b }, f.id);
  }) }) : null;
}
const Io = $e(bm);
function Z() {
  return j(Xo, (e) => e.getTranslator());
}
function Ee() {
  return H(Re);
}
const Nb = hn(Re);
function jc(e, t = {}) {
  return Sl(e, { isMac: t.isMac ?? Vo() });
}
function Ne(e) {
  const t = H(Re), n = Me() ?? void 0, o = pe(
    () => t.resolveCommand(e, n),
    rm
  );
  return o === null && nr(`useCommand:${e}`, `useCommand(): ${am(e, t.listCommandIds())}`), z(
    () => im(
      o ?? sm(e),
      (r) => t.execute(r, { documentId: n }),
      { isMac: Vo() }
    ),
    [o, t, n, e]
  );
}
function Ab(e) {
  const t = H(Ea), n = e?.isMac, o = e?.target, r = k(e?.onRefused);
  r.current = e?.onRefused, T(() => {
    const a = (s, l) => r.current?.(s, l);
    return o ? o.current ? Ci(t, { isMac: n, target: o.current, onRefused: a }) : void 0 : Ci(t, { isMac: n, onRefused: a });
  }, [t, n, o]);
}
function Ib() {
  return H(U);
}
function Lb(e, t) {
  Ba(U, e, t);
}
const Rb = $e(zf), ms = Object.freeze({});
function nt(e) {
  const t = re(U), n = se(U, (r) => r.isOpen(e), !1), o = se(
    U,
    (r) => r.getSurface(e)?.props ?? ms,
    ms
  );
  return z(
    () => ({
      isOpen: n,
      props: o,
      open: (r) => t?.open(e, r),
      close: () => t?.close(e),
      toggle: (r) => t?.toggle(e, r)
    }),
    [t, e, n, o]
  );
}
function jx(e, t, n = {}) {
  const o = re(U), r = se(
    U,
    (l) => l.getSurface(e)?.focusRequest ?? 0,
    0
  ), [a] = C(vf), s = n.select ?? !1;
  T(() => a.follow(t.current, o, r, { select: s }));
}
const Gc = (e, t, n) => new File([e], t, { type: n ?? "application/octet-stream" }), Db = "attachments", $b = "attachment-item", ut = (e) => e.tryGet(Qo), $t = (e) => ut(e)?.getSelected()[0] ?? null;
async function hs(e, t) {
  const n = ut(e);
  if (!n || !t) return;
  const { bytes: o, name: r, mimeType: a } = await n.download(t);
  await e.get(At).saveFile(Gc(o, r, a), { kind: "attachment" });
}
const gs = (e) => {
  const t = e.tryGet(Oe)?.selection.getSelected() ?? [], [n] = t;
  if (t.length !== 1 || n?.subtype !== "file-attachment") return null;
  const o = Qt(n.ref);
  return (ut(e)?.list() ?? []).find((r) => r.home.kind === "page" && Qt(r.home.ref) === o) ?? null;
}, bs = {
  categories: ["documents.download"],
  allowed: (e) => ut(e)?.canDownload() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-download"
}, vs = {
  categories: ["attachments.adding"],
  allowed: (e) => ut(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-attachments-modify"
}, zb = [
  {
    id: "attachment:add",
    labelKey: "commands.attachment.add",
    icon: "plus",
    ...vs,
    run: async (e) => {
      const t = ut(e);
      if (!t) return;
      const n = e.args?.files ?? [await e.get(At).pickFile({ kind: "attachment" })].filter((o) => o !== null);
      n.length !== 0 && (e.tryGet(U)?.open(Db), await t.create(n.map((o) => ({ data: o }))));
    }
  },
  {
    id: "attachment:save",
    labelKey: "commands.attachment.save",
    icon: "download",
    ...bs,
    enabled: (e) => $t(e) !== null,
    run: (e) => hs(e, $t(e))
  },
  {
    id: "attachment:go-to",
    labelKey: "commands.attachment.goTo",
    visible: (e) => $t(e)?.home.kind === "page",
    run: (e) => {
      const t = $t(e);
      t && ut(e)?.reveal(t);
    }
  },
  {
    id: "attachment:delete",
    labelKey: "commands.attachment.delete",
    icon: "trash",
    ...vs,
    allowed: (e) => {
      const t = ut(e), n = $t(e);
      return t ? n ? t.canDelete(n) : t.canCreate() : !0;
    },
    enabled: (e) => $t(e) !== null,
    run: async (e) => {
      const t = ut(e), n = $t(e);
      t && n && await t.delete(n);
    }
  },
  {
    id: "menu:attachment-item",
    labelKey: "commands.attachment.more",
    icon: "dots",
    menu: $b,
    categories: ["attachments"]
  },
  {
    id: "annotation:save-file",
    labelKey: "commands.annotate.saveFile",
    icon: "download",
    ...bs,
    visible: (e) => gs(e) !== null,
    run: (e) => hs(e, gs(e))
  }
], Fb = "comment-item", Bb = [
  "accepted",
  "rejected",
  "cancelled",
  "completed",
  "none"
], Kb = {
  none: "comments.statusNone",
  accepted: "comments.statusAccepted",
  rejected: "comments.statusRejected",
  cancelled: "comments.statusCancelled",
  completed: "comments.statusCompleted"
}, Ub = (e) => !!e.root.contents?.trim() || e.replies.length > 0, Hb = (e) => e.review.lastChange?.state ?? "none", Lo = (e) => e.tryGet(Oe)?.comments ?? null, $n = (e) => {
  const t = e.tryGet(Oe), [n] = t?.selection.getSelected() ?? [];
  return n ? t?.comments.getThread(n.ref) ?? null : null;
}, jb = (e) => {
  const t = $n(e);
  return t !== null && Ub(t) && !!Lo(e)?.canSetStatus(t.root.ref);
}, Gb = (e) => ({
  id: `comment:status-${e}`,
  labelKey: Kb[e],
  categories: ["comments.writing"],
  visible: jb,
  active: (t) => {
    const n = $n(t);
    return n !== null && Hb(n) === e;
  },
  run: async (t) => {
    const n = $n(t);
    n && await Lo(t)?.setStatus(n.root.ref, e);
  }
}), Wb = [
  ...Bb.map(Gb),
  {
    id: "comment:delete-thread",
    labelKey: "comments.deleteThread",
    icon: "trash",
    categories: ["comments.writing"],
    enabled: (e) => {
      const t = $n(e);
      return t !== null && !!Lo(e)?.canDeleteThread(t.root.ref);
    },
    run: async (e) => {
      const t = $n(e);
      t && await Lo(e)?.deleteThread(t.root.ref);
    }
  },
  {
    id: "menu:comment-item",
    labelKey: "commands.commentThread.more",
    icon: "dots",
    menu: Fb,
    categories: ["comments.writing"]
  }
], Vb = "mode";
function Ro(e) {
  return e.listOpenSurfaces().find((t) => t.exclusive === "mode")?.id ?? null;
}
function qb(e) {
  return Ml(e).map((t) => {
    const n = Mu(e, t).map((o) => e.bars[o]).find((o) => o.title !== void 0 || o.titleKey !== void 0);
    return {
      mode: t,
      title: n?.title,
      titleKey: n?.titleKey
    };
  });
}
const Yb = (e, t) => e.length === t.length && e.every((n, o) => n.mode === t[o].mode && n.title === t[o].title && n.titleKey === t[o].titleKey);
function Xb(e, t) {
  return e.filter((n) => !t(Mo(n.mode))).map((n) => {
    const o = Mo(n.mode);
    return {
      id: o,
      label: n.title ?? (n.titleKey === void 0 ? n.mode : void 0),
      labelKey: n.titleKey,
      run: (r) => {
        r.tryGet(U)?.toggle(o, { exclusive: Vb }), r.tryGet(Yo)?.activateTool("pointer");
      },
      active: (r) => r.tryGet(U)?.isOpen(o) ?? !1
    };
  });
}
const ea = "document:open", Ga = "application/pdf", Wc = `.pdf,${Ga}`, Wa = (e) => e.type === Ga || /\.pdf$/i.test(e.name);
function Vc(e) {
  if (!e || !Array.from(e.types).includes("Files")) return !1;
  const t = Array.from(e.items ?? []).filter((n) => n.kind === "file");
  return t.length === 0 || t.some((n) => n.type === Ga || n.type === "");
}
const Zb = (e) => {
  const t = e?.files;
  return Array.isArray(t) ? t : null;
}, Jb = (e) => e.get(At).pickFile({
  kind: "document",
  accept: Wc
}).then((t) => t ? [t] : []);
function Qb(e, t) {
  e.openAll(t.map((n) => ({
    name: n.name.replace(/\.pdf$/i, "") || n.name,
    source: async () => ({
      kind: "bytes",
      bytes: new Uint8Array(await n.arrayBuffer())
    })
  })));
}
const ev = {
  id: ea,
  labelKey: "commands.open",
  icon: "fileImport",
  shortcut: "Mod+O",
  categories: ["documents.open"],
  visible: (e) => e.tryGet(Ce)?.canOpenFiles() ?? !1,
  run: async (e) => {
    const t = e.tryGet(Ce);
    t && Qb(t, Zb(e.args) ?? await Jb(e));
  }
}, tv = "outline", ta = "outline-rename", qc = "outline-properties", nv = "outline-item", _t = (e) => e.tryGet(Jo), Nn = (e) => {
  const t = _t(e), [n] = t?.getSelected() ?? [];
  return n ? t?.get(n) ?? null : null;
}, xn = (e) => Nn(e) !== null, zt = {
  categories: ["outline.editing"],
  allowed: (e) => _t(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-outline-modify"
};
async function ws(e, t) {
  const n = _t(e);
  if (!n) return;
  const o = e.tryGet(U), r = Nn(e);
  o?.open(tv), o?.open(ta, { props: { after: r?.ref.objectNumber ?? null } });
  try {
    await n.create(t(r), { select: !0 });
  } catch (a) {
    throw o?.close(ta), a;
  }
}
const ov = [
  {
    id: "outline:add",
    labelKey: "commands.outline.add",
    icon: "plus",
    shortcut: "Mod+B",
    ...zt,
    run: (e) => ws(e, (t) => t ? {
      parent: t.parent,
      position: { after: t.ref }
    } : {})
  },
  {
    id: "outline:add-child",
    labelKey: "commands.outline.addChild",
    ...zt,
    enabled: xn,
    run: (e) => ws(e, (t) => t ? { parent: t.ref } : {})
  },
  {
    id: "outline:rename",
    labelKey: "commands.outline.rename",
    ...zt,
    enabled: xn,
    run: (e) => {
      const t = Nn(e);
      t && e.tryGet(U)?.open(ta, { props: { item: t.ref.objectNumber } });
    }
  },
  {
    id: "outline:set-destination",
    labelKey: "commands.outline.setDestination",
    ...zt,
    enabled: (e) => xn(e) && _t(e)?.getCurrentViewTarget() != null,
    run: async (e) => {
      const t = _t(e), n = Nn(e), o = t?.getCurrentViewTarget() ?? null;
      t && n && o && await t.update(n.ref, { target: o });
    }
  },
  {
    id: "outline:properties",
    labelKey: "commands.outline.properties",
    ...zt,
    enabled: xn,
    run: (e) => {
      const t = Nn(e);
      t && e.tryGet(U)?.open(qc, {
        exclusive: "modal",
        props: { item: t.ref.objectNumber }
      });
    }
  },
  {
    id: "outline:delete",
    labelKey: "commands.outline.delete",
    icon: "trash",
    ...zt,
    enabled: xn,
    run: async (e) => {
      const t = _t(e), n = t?.getSelected() ?? [];
      t && n.length > 0 && await t.delete(n);
    }
  },
  {
    id: "menu:outline-item",
    labelKey: "commands.outline.more",
    icon: "dots",
    menu: nv,
    ...zt
  },
  {
    id: "outline:expand-all",
    labelKey: "commands.outline.expandAll",
    icon: "chevronsDown",
    categories: ["outline"],
    run: (e) => _t(e)?.expandAll()
  },
  {
    id: "outline:collapse-all",
    labelKey: "commands.outline.collapseAll",
    icon: "chevronsUp",
    categories: ["outline"],
    run: (e) => _t(e)?.collapseAll()
  }
], rv = "page", av = "application/pdf", Ge = (e) => e.tryGet(er), xt = (e) => Ge(e)?.getSelected() ?? [], na = (e) => xt(e).length > 0, wo = (e) => e.tryGet(Ce)?.listPages(e.documentId ?? void 0) ?? [], Yc = (e) => e.args ?? {}, Ft = {
  categories: ["pages"],
  allowed: (e) => Ge(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-pages-assemble"
};
function ys(e) {
  const t = Yc(e).position;
  if (t) return t;
  const n = new Set(xt(e).map((r) => r.objectNumber)), o = wo(e).filter((r) => n.has(r.ref.objectNumber)).pop();
  return o ? { after: o.ref } : "end";
}
async function iv(e) {
  const t = Yc(e).files;
  if (t) return t.filter(Wa);
  const n = await e.get(At).pickFile({
    kind: "pages",
    accept: Wc
  });
  return n ? [n] : [];
}
function sv(e) {
  const t = e.documentId ?? void 0;
  return `${e.tryGet(Ce)?.get(t)?.name?.replace(/\.pdf$/i, "") || "document"}-pages.pdf`;
}
const _s = (e, t, n, o) => ({
  id: e,
  labelKey: t,
  icon: n,
  ...Ft,
  enabled: na,
  run: async (r) => {
    const a = xt(r);
    a.length > 0 && await Ge(r)?.rotateBy(a, o);
  }
}), lv = [
  _s("page:rotate-clockwise", "commands.pages.rotateClockwise", "pageRotateClockwise", 90),
  _s("page:rotate-counterclockwise", "commands.pages.rotateCounterclockwise", "pageRotateCounterClockwise", -90),
  {
    id: "page:delete",
    labelKey: "commands.pages.delete",
    icon: "trash",
    ...Ft,
    enabled: (e) => {
      const t = xt(e).length;
      return t > 0 && t < wo(e).length;
    },
    run: async (e) => {
      const t = xt(e);
      t.length > 0 && await Ge(e)?.delete(t);
    }
  },
  {
    id: "page:duplicate",
    labelKey: "commands.pages.duplicate",
    icon: "copy",
    ...Ft,
    enabled: na,
    run: async (e) => {
      const t = Ge(e), n = xt(e);
      if (!t || n.length === 0) return;
      const { pages: o } = await t.duplicate(n);
      t.select(o);
    }
  },
  {
    id: "page:insert-blank",
    labelKey: "commands.pages.insertBlank",
    icon: "filePlus",
    ...Ft,
    run: async (e) => {
      const t = Ge(e);
      if (!t) return;
      const { pages: n } = await t.insertBlank({ position: ys(e) });
      t.select(n);
    }
  },
  {
    id: "page:insert-file",
    labelKey: "commands.pages.insertFile",
    icon: "fileImport",
    ...Ft,
    run: async (e) => {
      const t = Ge(e);
      if (!t) return;
      let n = ys(e);
      const o = await iv(e), r = [];
      for (const a of o) {
        const { pages: s } = await t.insertFromBytes(new Uint8Array(await a.arrayBuffer()), { position: n });
        r.push(...s);
        const l = s[s.length - 1];
        l && (n = { after: l });
      }
      r.length > 0 && t.select(r);
    }
  },
  {
    id: "page:extract",
    labelKey: "commands.pages.extract",
    icon: "fileExport",
    categories: ["documents.download"],
    allowed: (e) => Ge(e)?.canExtract() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    enabled: na,
    run: async (e) => {
      const t = xt(e), n = Ge(e);
      if (!n || t.length === 0) return;
      const o = Gc(await n.extract(t), sv(e), av);
      await e.get(At).saveFile(o, { kind: "pages" });
    }
  },
  {
    id: "page:select-all",
    labelKey: "commands.pages.selectAll",
    categories: Ft.categories,
    enabled: (e) => xt(e).length < wo(e).length,
    run: (e) => Ge(e)?.select(wo(e).map((t) => t.ref))
  },
  {
    id: "menu:page",
    labelKey: "commands.pages.more",
    icon: "dots",
    menu: rv,
    ...Ft
  }
], Xc = "go-to-page", Zc = "shortcuts", xs = "redact-confirm", cv = "print", ks = "form-design", dv = "form-edit", Ss = (e) => e.tryGet(Wt)?.isDesigning() ?? !1, uv = "embedpdf-custom", $ = (e) => e.tryGet(pt), so = (e) => ($(e)?.getPageCount() ?? 0) > 1, we = (e) => e.tryGet(Yo), oe = (e) => e.tryGet(Oe), yo = (e) => e.tryGet(Wn), _o = (e) => e.tryGet(pn), lo = (e) => _o(e)?.getSnapshot() ?? null, pv = (e, t) => {
  const n = e.tryGet(Ce), o = e.documentId ?? void 0;
  return `${(n?.get(o)?.name ?? "document").replace(/\.pdf$/i, "")} p${(n?.listPages(o).findIndex((r) => r.ref.objectNumber === t.objectNumber) ?? -1) + 1}.png`;
}, ie = {
  allowed: (e) => oe(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, bt = {
  allowed: (e) => e.tryGet(Wt)?.canDesign() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-forms-modify"
}, Ms = {
  allowed: (e) => e.tryGet(Le)?.canPlace(e.documentId ?? void 0) ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, fv = (e, t) => e === t || !!e && !!t && e.start.page.objectNumber === t.start.page.objectNumber && e.start.index === t.start.index && e.end.page.objectNumber === t.end.page.objectNumber && e.end.index === t.end.index, kn = (e, t) => ({
  run: (n) => n.tryGet(Re)?.execute(Tt(e), { documentId: n.documentId ?? void 0 }),
  active: (n) => n.tryGet(U)?.isOpen(e) ?? !1,
  visible: (n) => (n.tryGet(Re)?.hasCommand(Tt(e)) ?? !1) && (t?.(n) ?? !0)
}), Pr = (e) => {
  const t = $(e)?.getCurrentPage();
  return t != null && (e.tryGet(Ct)?.canMeasure(t) ?? !1);
}, Cr = (e) => (oe(e)?.selection.getSelected().length ?? 0) > 0, Tr = (e) => {
  const t = oe(e);
  return (t?.selection.getSelected() ?? []).every(({ ref: n }) => t.isEditable(n));
}, Os = (e) => (oe(e)?.selection.getProperties().properties ?? []).some((t) => t.key === "orientation"), Er = (e) => new Set((oe(e)?.selection.getSelected() ?? []).map((t) => t.subtype)), Nr = (e) => {
  const t = oe(e)?.selection.getSelected() ?? [];
  return t.every((n) => n.subtype === "redact") ? t.map((n) => n.ref) : [];
}, co = (e) => {
  const t = oe(e)?.selection.getProperties();
  if (!(!t || !t.properties.some((n) => n.key === "link") || t.mixed.includes("link")))
    return t.values.link ?? null;
}, tn = {};
tn.stamp = { icon: "rubberStamp" };
const Jc = (e, t, n) => {
  if (!n) return null;
  const o = e.tryGet(Oe);
  if (!o) return null;
  const r = o.tools.getDefaults(t), a = (s) => r[s] ?? void 0;
  return {
    primary: a(n.primary),
    secondary: n.secondary ? a(n.secondary) : void 0
  };
}, Qc = {}, ed = (e, t, n, { feature: o, check: r, accent: a }) => (n && (tn[t] = {
  icon: n,
  ...a ? { accent: a } : {}
}), Qc[t] = o, {
  id: e,
  ...n ? { icon: n } : {},
  categories: [o],
  ...r,
  run: (s) => we(s)?.activateTool(t),
  active: (s) => we(s)?.getActiveToolId() === t,
  enabled: (s) => we(s) != null,
  iconAccent: (s) => Jc(s, t, a)
}), Q = (e, t, n, o, r) => ({
  ...ed(e, t, o, r),
  labelKey: n
}), Ar = (e, t, n, o, r) => ({
  id: e,
  labelKey: n,
  icon: o,
  categories: [r],
  ...ie,
  visible: (a) => yo(a)?.hasSelection() ?? !1,
  run: (a) => oe(a)?.createFromSelection(t),
  iconAccent: (a) => Jc(a, t, { primary: "color" })
}), mv = (e) => {
  const t = e?.page;
  return typeof t == "number" && Number.isFinite(t) ? Math.round(t) : null;
}, Sn = (e, t, n) => ({
  id: e,
  labelKey: n,
  run: (o) => $(o)?.zoomTo({ level: t }),
  enabled: (o) => $(o) != null
}), Ir = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => $(r)?.updateSettings({ spread: t }),
  active: (r) => $(r)?.getSettings().spread === t,
  enabled: (r) => $(r) != null,
  locked: (r) => $(r)?.getLock("spread") ?? null
}), Ps = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => $(r)?.updateSettings({
    flow: "continuous",
    layout: t
  }),
  active: (r) => {
    const a = $(r)?.getSettings();
    return a?.flow === "continuous" && a.layout === t;
  },
  enabled: (r) => $(r) != null,
  locked: (r) => $(r)?.getLock("flow") ?? $(r)?.getLock("layout") ?? null
}), Cs = [
  {
    id: "zoom:in",
    labelKey: "commands.zoom.in",
    icon: "zoomIn",
    shortcut: ["Mod+=", "Mod+NumpadAdd"],
    run: (e) => $(e)?.zoomIn(),
    enabled: (e) => $(e)?.canZoomIn() ?? !1
  },
  {
    id: "zoom:out",
    labelKey: "commands.zoom.out",
    icon: "zoomOut",
    shortcut: ["Mod+-", "Mod+NumpadSubtract"],
    run: (e) => $(e)?.zoomOut(),
    enabled: (e) => $(e)?.canZoomOut() ?? !1
  },
  {
    id: "zoom:fit-page",
    labelKey: "commands.zoom.fitPage",
    icon: "fitToPage",
    shortcut: "Mod+0",
    run: (e) => $(e)?.fitPage(),
    active: (e) => $(e)?.getZoomMode() === yr.FitPage,
    enabled: (e) => $(e) != null
  },
  {
    id: "zoom:fit-width",
    labelKey: "commands.zoom.fitWidth",
    icon: "fitToWidth",
    shortcut: "Mod+1",
    run: (e) => $(e)?.fitWidth(),
    active: (e) => $(e)?.getZoomMode() === yr.FitWidth,
    enabled: (e) => $(e) != null
  },
  {
    id: "zoom:automatic",
    labelKey: "commands.zoom.automatic",
    run: (e) => $(e)?.fitAutomatic(),
    active: (e) => $(e)?.getZoomMode() === yr.Automatic,
    enabled: (e) => $(e) != null
  },
  Sn("zoom:50", 0.5, "commands.zoom.p50"),
  Sn("zoom:100", 1, "commands.zoom.p100"),
  Sn("zoom:150", 1.5, "commands.zoom.p150"),
  Sn("zoom:200", 2, "commands.zoom.p200"),
  Sn("zoom:400", 4, "commands.zoom.p400"),
  {
    id: "menu:zoom",
    labelKey: "commands.zoom.menu",
    icon: "zoomIn",
    menu: "zoom"
  },
  {
    id: "page:next",
    labelKey: "commands.page.next",
    icon: "chevronRight",
    shortcut: "ArrowRight",
    run: (e) => $(e)?.nextPage(),
    enabled: (e) => $(e)?.canGoNext() ?? !1,
    visible: so
  },
  {
    id: "page:previous",
    labelKey: "commands.page.previous",
    icon: "chevronLeft",
    shortcut: "ArrowLeft",
    run: (e) => $(e)?.previousPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: so
  },
  {
    id: "page:first",
    labelKey: "commands.page.first",
    shortcut: "Home",
    run: (e) => $(e)?.goToFirstPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: so
  },
  {
    id: "page:last",
    labelKey: "commands.page.last",
    shortcut: "End",
    run: (e) => $(e)?.goToLastPage(),
    enabled: (e) => $(e)?.canGoNext() ?? !1,
    visible: so
  },
  {
    id: "page:go-to",
    labelKey: "commands.page.goTo",
    run: (e) => {
      const t = $(e);
      if (!t) return;
      const n = mv(e.args);
      if (n === null) {
        e.tryGet(U)?.open(Xc, { exclusive: "modal" });
        return;
      }
      t.goToPage(Math.min(Math.max(n, 1), t.getPageCount()) - 1);
    },
    enabled: (e) => ($(e)?.getPageCount() ?? 0) > 0
  },
  {
    id: "tool:pan",
    labelKey: "commands.pan",
    icon: "hand",
    run: (e) => we(e)?.activateTool("pan"),
    active: (e) => we(e)?.getActiveToolId() === "pan",
    enabled: (e) => we(e) != null
  },
  {
    id: "tool:pointer",
    labelKey: "commands.pointer",
    icon: "pointer",
    run: (e) => we(e)?.activateTool("pointer"),
    active: (e) => we(e)?.getActiveToolId() === "pointer",
    enabled: (e) => we(e) != null
  },
  {
    id: "tool:zoom",
    labelKey: "commands.zoom.marquee",
    icon: "zoomInArea",
    run: (e) => we(e)?.activateTool("zoom"),
    active: (e) => we(e)?.getActiveToolId() === "zoom",
    enabled: (e) => we(e) != null
  },
  {
    id: "tool:snapshot",
    labelKey: "commands.snapshot.tool",
    icon: "screenshot",
    categories: ["snapshots"],
    allowed: (e) => _o(e)?.canSnapshot() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-content-copy",
    run: (e) => we(e)?.activateTool(_r),
    active: (e) => we(e)?.getActiveToolId() === _r,
    enabled: (e) => we(e)?.hasTool(_r) ?? !1
  },
  {
    id: "menu:document",
    labelKey: "commands.menu",
    icon: "menu",
    menu: "document"
  },
  {
    id: "menu:view",
    labelKey: "commands.viewControls",
    icon: "viewSettings",
    menu: "view"
  },
  ...ov,
  ...zb,
  ...Wb,
  ...lv,
  ev,
  {
    id: "document:download",
    labelKey: "commands.download",
    icon: "download",
    shortcut: "Mod+S",
    categories: ["documents.download"],
    allowed: (e) => e.tryGet(Ce)?.canDownload() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: async (e) => {
      const { documentId: t, signal: n } = e;
      try {
        await e.tryGet(Ce)?.save(t ?? void 0, { signal: n });
      } catch (o) {
        throw console.warn("[embedpdf] download failed", o), o;
      }
    },
    enabled: (e) => e.tryGet(Ce)?.canDownload() ?? !1
  },
  {
    id: "document:print",
    labelKey: "commands.print",
    icon: "print",
    shortcut: "Mod+P",
    categories: ["documents.print"],
    allowed: (e) => e.tryGet(Ce)?.canPrint() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-print",
    modal: cv,
    enabled: (e) => e.tryGet(Ce)?.canPrint() ?? !1
  },
  Ir("view:single-page", "none", "commands.spread.none", "singlePage"),
  Ir("view:two-pages", "odd", "commands.spread.odd", "doublePage"),
  Ir("view:cover-page", "even", "commands.spread.even", "book2"),
  Ps("view:scroll-vertical", "vertical", "commands.scroll.vertical", "vertical"),
  Ps("view:scroll-horizontal", "horizontal", "commands.scroll.horizontal", "horizontal"),
  {
    id: "view:scroll-paged",
    labelKey: "commands.scroll.paged",
    icon: "pageByPage",
    run: (e) => $(e)?.updateSettings({ flow: "paged" }),
    active: (e) => $(e)?.getSettings().flow === "paged",
    enabled: (e) => $(e) != null,
    locked: (e) => $(e)?.getLock("flow") ?? null
  },
  {
    id: "view:rotate-clockwise",
    labelKey: "commands.rotate.clockwise",
    icon: "rotateClockwise",
    run: (e) => $(e)?.rotateViewBy(90),
    enabled: (e) => $(e) != null,
    locked: (e) => $(e)?.getLock("viewRotation") ?? null
  },
  {
    id: "view:rotate-counterclockwise",
    labelKey: "commands.rotate.counterclockwise",
    icon: "rotateCounterClockwise",
    run: (e) => $(e)?.rotateViewBy(-90),
    enabled: (e) => $(e) != null,
    locked: (e) => $(e)?.getLock("viewRotation") ?? null
  },
  {
    id: "mode:view",
    labelKey: "commands.mode.view",
    run: (e) => {
      const t = e.tryGet(U), n = t ? Ro(t) : null;
      n && t?.close(n), we(e)?.activateTool("pointer");
    },
    active: (e) => {
      const t = e.tryGet(U);
      return t ? Ro(t) === null : !0;
    }
  },
  Yt("mode:annotate", "commands.mode.annotate", { feature: "annotations" }),
  Yt("mode:shapes", "commands.mode.shapes", { feature: "shapes" }),
  Yt("mode:insert", "commands.mode.insert"),
  Yt("mode:form", "commands.mode.form", { feature: "forms.building" }),
  Yt("mode:redact", "commands.mode.redact", { feature: "redaction" }),
  Yt("mode:measure", "commands.mode.measure", { feature: "measurement" }),
  Q("tool:highlight", "highlight", "commands.annotate.highlight", "highlight", {
    feature: "annotations.highlight",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:underline", "underline", "commands.annotate.underline", "underline", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:squiggly", "squiggly", "commands.annotate.squiggly", "squiggly", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:ink", "ink", "commands.annotate.ink", "pencilMarker", {
    feature: "annotations.drawing",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:ink-highlight", "ink-highlight", "commands.annotate.inkHighlight", "inkHighlighter", {
    feature: "annotations.drawing",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:free-text", "free-text", "commands.annotate.text", "freeText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "fontColor" }
  }),
  Q("tool:insert-text", "insert-text", "commands.annotate.insertText", "insertText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:replace-text", "replace-text", "commands.annotate.replaceText", "replaceText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:callout", "free-text-callout", "commands.annotate.callout", "callout", {
    feature: "annotations.text",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Q("tool:note", "note", "commands.annotate.note", "message", {
    feature: "annotations.notes",
    check: ie
  }),
  Q("tool:link", "link", "commands.annotate.link", "link", {
    feature: "annotations.links",
    check: ie
  }),
  Q("tool:square", "square", "commands.shapes.rectangle", "square", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Q("tool:circle", "circle", "commands.shapes.circle", "circle", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Q("tool:line", "line", "commands.shapes.line", "line", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:arrow", "arrow", "commands.shapes.arrow", "lineArrow", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  Q("tool:polygon", "polygon", "commands.shapes.polygon", "polygon", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Q("tool:polyline", "polyline", "commands.shapes.polyline", "zigzag", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  {
    id: "tool:stamp",
    labelKey: "commands.insert.stamp",
    icon: "rubberStamp",
    categories: ["stamps"],
    ...Ms,
    ...kn("stamps", (e) => e.tryGet(Le) != null)
  },
  Q("tool:attachment", "attachment", "commands.insert.attachment", "paperclip", {
    feature: "attachments.adding",
    check: ie
  }),
  {
    id: "tool:signature",
    labelKey: "commands.insert.signature",
    icon: "signature",
    categories: ["signatures.signing"],
    ...Ms,
    ...kn("signatures", (e) => e.tryGet(Le) != null && e.tryGet(Ht) != null)
  },
  {
    id: "signature:status",
    labelKey: "panels.signatures",
    icon: "signature",
    categories: ["signatures.statusBar"],
    ...kn("signatures"),
    enabled: (e) => e.tryGet(Re)?.canExecute(Tt("signatures"), e.documentId ?? void 0) ?? !1,
    visible: (e) => (e.tryGet(Ht)?.listSignatures().length ?? 0) > 0
  },
  Q("tool:image", "image", "commands.insert.image", "photo", {
    feature: "stamps",
    check: ie
  }),
  {
    id: "form:design",
    labelKey: "commands.form.design",
    icon: "formDesign",
    categories: ["forms.building"],
    ...bt,
    run: (e) => {
      const t = we(e), n = e.tryGet(U);
      if (t) {
        if (Ss(e)) {
          t.activateTool("pointer"), n?.close(ks);
          return;
        }
        n && !n.isOpen("mode:form") && n.open("mode:form", { exclusive: "mode" }), t.activateTool(dv), n?.open(ks);
      }
    },
    active: Ss,
    enabled: (e) => we(e) != null
  },
  Q("tool:text-field", "form-text", "commands.form.textfield", "formTextfield", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:checkbox", "form-checkbox", "commands.form.checkbox", "formCheckbox", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:radio", "form-radio", "commands.form.radio", "formRadio", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:combo-box", "form-combobox", "commands.form.select", "formSelect", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:list-box", "form-listbox", "commands.form.listbox", "formListbox", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:button", "form-button", "commands.form.button", "formButton", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:signature-field", "form-signature", "commands.form.signature", "signature", {
    feature: "forms.building",
    check: bt
  }),
  Q("tool:redact", "redact", "commands.redact.mark", "redactArea", {
    feature: "redaction",
    check: {
      allowed: (e) => e.tryGet(yt)?.canMark() ?? !0,
      notAllowedKey: "commands.notAllowed.annotations-create"
    }
  }),
  {
    id: "redaction:apply",
    labelKey: "commands.redact.applyAll",
    icon: "redact",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(yt)?.canApply() ?? !0,
    modal: xs,
    enabled: (e) => {
      const t = e.tryGet(yt);
      return !!t && t.getPendingCount() > 0 && !t.isApplying();
    }
  },
  {
    id: "annotation:apply-redaction",
    labelKey: "commands.redact.apply",
    labelParams: (e) => ({ count: Nr(e).length }),
    icon: "check",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(yt)?.canApply() ?? !0,
    run: (e) => e.tryGet(U)?.open(xs, {
      exclusive: "modal",
      props: { refs: Nr(e) }
    }),
    visible: (e) => Nr(e).length > 0,
    enabled: (e) => {
      const t = e.tryGet(yt);
      return !!t && !t.isApplying();
    }
  },
  {
    ...Q("tool:distance", "distance", "measurement.distance", "distance", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: Pr
  },
  {
    ...Q("tool:perimeter", "perimeter", "measurement.perimeter", "perimeter", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: Pr
  },
  {
    ...Q("tool:area", "area", "measurement.area", "area", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: Pr
  },
  {
    id: "measurement:calibrate",
    labelKey: "measurement.calibrate",
    icon: "calibrate",
    categories: ["measurement"],
    allowed: (e) => e.tryGet(Ct)?.canCalibrate() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-annotate-modify",
    enabled: (e) => e.tryGet(Ct) != null,
    active: (e) => we(e)?.getActiveToolId() === "calibrate",
    run: (e) => e.tryGet(Ct)?.startCalibration()
  },
  {
    id: "annotation:cancel-creation",
    labelKey: "commands.annotate.cancelCreation",
    shortcut: "Escape",
    enabled: (e) => oe(e)?.draft.get() != null,
    run: (e) => oe(e)?.draft.cancel()
  },
  {
    id: "annotation:disarm-stamp",
    labelKey: "commands.annotate.disarmStamp",
    shortcut: "Escape",
    enabled: (e) => oe(e)?.stamps.isArmed() ?? !1,
    run: (e) => oe(e)?.stamps.disarm()
  },
  {
    id: "annotation:delete",
    labelKey: "commands.annotate.delete",
    icon: "trash",
    shortcut: ["Delete", "Backspace"],
    categories: ["annotations"],
    run: (e) => void oe(e)?.selection.delete(),
    visible: Cr,
    enabled: (e) => {
      const t = oe(e), n = t?.selection.getSelected() ?? [];
      return n.length > 0 && n.every(({ ref: o }) => t.canDelete(o) && t.isEditable(o));
    }
  },
  {
    id: "annotation:comment",
    labelKey: "commands.comment",
    icon: "comment",
    categories: ["comments"],
    ...kn("comments", (e) => Cr(e) && !Er(e).has("widget"))
  },
  {
    id: "annotation:style",
    labelKey: "commands.style",
    icon: "palette",
    categories: ["annotations"],
    ...kn("style", (e) => (oe(e)?.selection.getProperties().properties.length ?? 0) > 0)
  },
  {
    id: "annotation:stamp-from-selection",
    labelKey: "commands.annotate.stampFromSelection",
    icon: "rubberStampPlus",
    categories: ["stamps"],
    allowed: (e) => e.tryGet(Le)?.canCreateFromAnnotations(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      const t = oe(e), n = e.tryGet(Le), o = e.documentId;
      if (!t || !n || o == null) return;
      const r = t.selection.getSelected(), a = r[0]?.ref.page;
      if (a === void 0) return;
      const s = e.tryGet(Xo), l = s?.t("demo.stampsCustomLabel") ?? "Custom stamp", d = s?.t("demo.stampsCustomLibrary") ?? "My stamps", c = uv;
      (n.getLibrary(c) ? Promise.resolve(c) : n.createLibrary(d, {
        id: c,
        categories: ["custom"]
      }).then(({ library: p }) => p.id)).then((p) => n.createAssetFromAnnotations(a, r.map((f) => f.ref), {
        libraryId: p,
        label: `${l} ${n.listAssets({ libraryId: p }).length + 1}`
      }, { documentId: o })).then(async () => {
        const p = e.tryGet(U);
        p && (p.isOpen("stamps") || await e.tryGet(Re)?.execute(Tt("stamps"), { documentId: o }), p.updateSurfaceProps("stamps", { libraryId: c }));
      }).catch((p) => console.warn("[embedpdf] stamp from selection failed", p));
    },
    visible: (e) => e.tryGet(Le) != null && Cr(e) && !Er(e).has("widget") && !Er(e).has("redact") && new Set((oe(e)?.selection.getSelected() ?? []).map((t) => t.ref.page.objectNumber)).size === 1
  },
  {
    id: "annotation:duplicate",
    labelKey: "commands.annotate.duplicate",
    icon: "duplicate",
    shortcut: "Mod+D",
    categories: ["annotations"],
    allowed: (e) => {
      const t = oe(e);
      return (t?.selection.getSelected() ?? []).some(({ subtype: n }) => n !== "widget") ? t?.canCreate() ?? !0 : !0;
    },
    notAllowedKey: ie.notAllowedKey,
    run: (e) => void oe(e)?.selection.duplicate().catch(() => {
    }),
    visible: (e) => {
      const t = oe(e), n = t?.selection.getSelected() ?? [];
      return n.length > 0 && Tr(e) && n.every(({ ref: o }) => t.isMovable(o));
    },
    enabled: (e) => oe(e)?.selection.canDuplicate() ?? !1
  },
  {
    id: "annotation:rotate-counterclockwise",
    labelKey: "commands.annotate.rotateCounterclockwise",
    icon: "rotateCounterClockwise",
    categories: ["annotations"],
    run: (e) => void oe(e)?.selection.rotateBy(-90).catch(() => {
    }),
    visible: Os
  },
  {
    id: "annotation:rotate-clockwise",
    labelKey: "commands.annotate.rotateClockwise",
    icon: "rotateClockwise",
    categories: ["annotations"],
    run: (e) => void oe(e)?.selection.rotateBy(90).catch(() => {
    }),
    visible: Os
  },
  {
    id: "annotation:group",
    labelKey: "commands.annotate.group",
    icon: "group",
    categories: ["annotations"],
    run: (e) => void oe(e)?.selection.group(),
    visible: (e) => (oe(e)?.selection.canGroup() ?? !1) && Tr(e)
  },
  {
    id: "annotation:ungroup",
    labelKey: "commands.annotate.ungroup",
    icon: "ungroup",
    categories: ["annotations"],
    run: (e) => void oe(e)?.selection.ungroup(),
    visible: (e) => (oe(e)?.selection.canUngroup() ?? !1) && Tr(e)
  },
  {
    id: "selection:copy",
    labelKey: "commands.selection.copy",
    icon: "copy",
    categories: ["text.copy"],
    allowed: (e) => yo(e)?.canCopy() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-text-copy",
    visible: (e) => yo(e)?.hasSelection() ?? !1,
    run: (e) => {
      const t = yo(e);
      if (!t) return;
      const n = t.getRange();
      wf(t).then((o) => {
        o !== "" && fv(t.getRange(), n) && t.clear();
      }, () => {
      });
    }
  },
  Ar("selection:highlight", "highlight", "commands.annotate.highlight", "highlight", "annotations.highlight"),
  Ar("selection:underline", "underline", "commands.annotate.underline", "underline", "annotations.markup"),
  Ar("selection:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", "annotations.markup"),
  {
    id: "snapshot:copy",
    labelKey: "commands.snapshot.copy",
    icon: "copy",
    shortcut: "Mod+C",
    categories: ["snapshots"],
    visible: (e) => lo(e) != null,
    run: (e) => {
      const t = _o(e), n = t?.getSnapshot();
      !t || !n || yf(n.image).then(() => {
        t.getSnapshot() === n && t.clearSnapshot();
      }, () => {
      });
    }
  },
  {
    id: "snapshot:save",
    labelKey: "commands.snapshot.save",
    icon: "download",
    categories: ["snapshots"],
    visible: (e) => lo(e) != null,
    run: async (e) => {
      const t = lo(e);
      if (!t) return;
      const n = pv(e, t.page);
      try {
        const o = await (await t.image).blob(), r = new File([o], n, { type: "image/png" });
        await e.get(At).saveFile(r, { kind: "snapshot" });
      } catch (o) {
        throw console.warn("[embedpdf] snapshot save failed", o), o;
      }
    }
  },
  {
    id: "snapshot:clear",
    labelKey: "commands.snapshot.clear",
    icon: "x",
    shortcut: "Escape",
    categories: ["snapshots"],
    visible: (e) => lo(e) != null,
    run: (e) => _o(e)?.clearSnapshot()
  },
  {
    id: "annotation:link",
    labelKey: "commands.annotate.link",
    icon: "link",
    categories: ["annotations.links"],
    run: (e) => e.tryGet(U)?.toggle("link-editor"),
    active: (e) => e.tryGet(U)?.isOpen("link-editor") ?? !1,
    visible: (e) => co(e) === null
  },
  {
    id: "annotation:goto-link",
    labelKey: "commands.annotate.gotoLink",
    icon: "externalLink",
    run: (e) => {
      const t = co(e);
      t && e.tryGet(Co)?.activate(t);
    },
    visible: (e) => co(e) != null
  },
  {
    id: "annotation:remove-link",
    labelKey: "commands.annotate.removeLink",
    icon: "linkOff",
    categories: ["annotations.links"],
    run: (e) => oe(e)?.selection.updateLink(null),
    visible: (e) => co(e) != null
  },
  {
    id: "help:shortcuts",
    labelKey: "commands.shortcuts",
    shortcut: "?",
    modal: Zc,
    enabled: (e) => e.tryGet(U) != null
  },
  {
    id: "history:undo",
    labelKey: "commands.undo",
    icon: "arrowBackUp",
    shortcut: "Mod+z",
    run: (e) => e.tryGet(no)?.undo(),
    enabled: (e) => e.tryGet(no)?.canUndo() ?? !1
  },
  {
    id: "history:redo",
    labelKey: "commands.redo",
    icon: "arrowForwardUp",
    shortcut: ["Shift+Mod+z", "Mod+y"],
    run: (e) => e.tryGet(no)?.redo(),
    enabled: (e) => e.tryGet(no)?.canRedo() ?? !1
  }
];
function Yt(e, t, { feature: n } = {}) {
  return {
    id: e,
    labelKey: t,
    ...n ? { categories: [n] } : {},
    run: (o) => {
      o.tryGet(U)?.toggle(e, { exclusive: "mode" }), we(o)?.activateTool("pointer");
    },
    active: (o) => o.tryGet(U)?.isOpen(e) ?? !1
  };
}
function hv(e, t) {
  return e.flatMap((n) => {
    const o = `tool:${n.id}`;
    if (t(o)) return [];
    const r = n.extends, a = n.meta ?? {}, s = typeof a.icon == "string" ? a.icon : r && tn[r]?.icon;
    return [{
      ...ed(o, n.id, s || void 0, {
        feature: r && Qc[r] || "annotations",
        check: ie,
        ...r && tn[r]?.accent ? { accent: tn[r].accent } : {}
      }),
      label: typeof a.label == "string" ? a.label : n.id
    }];
  });
}
const Xt = {
  id: "style",
  items: ["panel:style"],
  importance: 4,
  dependent: !0
}, Zt = {
  id: "history",
  items: ["history:undo", "history:redo"],
  importance: 3,
  dependent: !0
}, td = {
  bars: {
    main: {
      place: "top",
      start: [
        {
          id: "document",
          items: ["menu:document"],
          importance: 5
        },
        {
          id: "view",
          items: [{
            command: "panel:thumbnails",
            importance: 5
          }, "menu:view"],
          importance: 3
        },
        {
          id: "zoom",
          items: [{
            custom: "zoom",
            command: "menu:zoom",
            variants: ["inline", "button"]
          }],
          importance: 3
        },
        {
          id: "tools",
          items: ["tool:pan", "tool:pointer"],
          importance: 2
        }
      ],
      center: [{
        id: "modes",
        items: [],
        shed: !0,
        collapse: "select",
        importance: 4,
        titleKey: "commands.mode.group"
      }],
      end: [{
        id: "panels",
        items: ["panel:search", "panel:comments"],
        importance: 5
      }]
    },
    annotate: {
      place: { with: "main" },
      mode: "annotate",
      titleKey: "commands.mode.annotate",
      center: [
        {
          id: "comment",
          items: ["tool:note", "tool:link"],
          importance: 4
        },
        {
          id: "markup",
          items: [
            "tool:highlight",
            "tool:strikeout",
            "tool:underline",
            "tool:squiggly"
          ],
          importance: 4
        },
        {
          id: "draw",
          items: ["tool:ink", "tool:ink-highlight"],
          importance: 3
        },
        {
          id: "text",
          items: [
            "tool:free-text",
            "tool:insert-text",
            "tool:replace-text",
            "tool:callout"
          ],
          importance: 2
        },
        Xt,
        Zt
      ]
    },
    shapes: {
      place: { with: "main" },
      mode: "shapes",
      titleKey: "commands.mode.shapes",
      center: [
        {
          id: "shapes",
          items: [
            "tool:square",
            "tool:circle",
            "tool:line",
            "tool:arrow"
          ],
          importance: 4
        },
        {
          id: "polygons",
          items: ["tool:polygon", "tool:polyline"],
          importance: 2
        },
        Xt,
        Zt
      ]
    },
    insert: {
      place: { with: "main" },
      mode: "insert",
      titleKey: "commands.mode.insert",
      center: [
        {
          id: "stamps",
          items: [
            "tool:stamp",
            {
              custom: "quick-stamps",
              command: "tool:stamp",
              importance: 3
            },
            "tool:attachment",
            "tool:signature",
            "tool:image"
          ],
          importance: 4
        },
        Xt,
        Zt
      ]
    },
    form: {
      place: { with: "main" },
      mode: "form",
      titleKey: "commands.mode.form",
      center: [
        {
          id: "design",
          items: ["form:design"],
          importance: 5
        },
        {
          id: "fields",
          items: [
            "tool:text-field",
            "tool:checkbox",
            "tool:radio"
          ],
          importance: 4
        },
        {
          id: "choices",
          items: ["tool:combo-box", "tool:list-box"],
          importance: 2
        },
        {
          id: "buttons",
          items: ["tool:button"],
          importance: 2
        },
        {
          id: "signatures",
          items: ["tool:signature-field"],
          importance: 2
        },
        Xt,
        Zt
      ]
    },
    redact: {
      place: { with: "main" },
      mode: "redact",
      titleKey: "commands.mode.redact",
      center: [
        {
          id: "redact",
          items: ["tool:redact", "panel:redaction"],
          importance: 4
        },
        Xt,
        Zt
      ]
    },
    measure: {
      place: { with: "main" },
      mode: "measure",
      titleKey: "commands.mode.measure",
      center: [
        {
          id: "measure",
          items: [
            "tool:distance",
            "tool:perimeter",
            "tool:area",
            "measurement:calibrate"
          ],
          importance: 5
        },
        {
          id: "scale",
          items: [{
            custom: "measurement-scale",
            command: "panel:measurement",
            variants: ["inline"]
          }],
          importance: 4
        },
        Xt
      ]
    },
    signatures: {
      place: { with: "main" },
      start: [{
        id: "status",
        items: [{
          custom: "signature-status",
          command: "signature:status",
          grow: !0
        }],
        importance: 5
      }]
    },
    pager: {
      place: { float: "bottom" },
      center: [{
        id: "pages",
        items: [
          "page:previous",
          { custom: "page-number" },
          "page:next"
        ],
        importance: 5
      }]
    },
    selection: {
      place: { at: "selection" },
      center: [{
        id: "selection",
        items: [
          "selection:copy",
          "selection:highlight",
          "selection:underline",
          "selection:strikeout"
        ],
        importance: 4
      }]
    },
    snapshot: {
      place: { at: "snapshot" },
      center: [{
        id: "snapshot",
        items: ["snapshot:copy", "snapshot:save"],
        importance: 4
      }]
    },
    annotation: {
      place: { at: "annotation" },
      center: [{
        id: "actions",
        items: [
          "annotation:comment",
          "annotation:style",
          "annotation:stamp-from-selection",
          "annotation:link",
          "annotation:goto-link",
          "annotation:save-file",
          "annotation:remove-link",
          "annotation:duplicate",
          "annotation:rotate-clockwise",
          "annotation:group",
          "annotation:ungroup"
        ],
        importance: 4
      }, {
        id: "danger",
        items: ["annotation:apply-redaction", "annotation:delete"],
        importance: 5
      }]
    },
    thumbnails: {
      place: { panel: "thumbnails" },
      start: [{
        id: "edit",
        items: [
          "page:insert-blank",
          "page:rotate-counterclockwise",
          "page:rotate-clockwise",
          "page:delete"
        ],
        importance: 4
      }, {
        id: "more",
        items: [
          "page:insert-file",
          "page:duplicate",
          "page:extract"
        ],
        importance: 1
      }],
      end: [Zt]
    },
    outline: {
      place: { panel: "outline" },
      start: [{
        id: "filter",
        items: [{
          custom: "outline-filter",
          variants: ["wide", "narrow"]
        }]
      }],
      end: [{
        id: "items",
        items: [
          "outline:add",
          "outline:expand-all",
          "outline:collapse-all"
        ]
      }]
    },
    attachments: {
      place: { panel: "attachments" },
      start: [{
        id: "count",
        items: [{ custom: "attachments-count" }],
        dependent: !0
      }],
      end: [{
        id: "files",
        items: ["attachment:add"]
      }]
    }
  },
  menus: {
    document: [[
      "document:open",
      "document:download",
      "document:print",
      "tool:snapshot"
    ], ["view:fullscreen"]],
    view: [
      {
        titleKey: "commands.spread.group",
        items: [
          "view:single-page",
          "view:two-pages",
          "view:cover-page"
        ]
      },
      {
        titleKey: "commands.scroll.group",
        items: [
          "view:scroll-vertical",
          "view:scroll-horizontal",
          "view:scroll-paged"
        ]
      },
      {
        titleKey: "commands.rotate.group",
        items: ["view:rotate-clockwise", "view:rotate-counterclockwise"]
      },
      ["view:fullscreen"]
    ],
    zoom: [
      {
        titleKey: "commands.zoom.level",
        items: [
          "zoom:50",
          "zoom:100",
          "zoom:150",
          "zoom:200",
          "zoom:400"
        ]
      },
      [
        "zoom:in",
        "zoom:out",
        "tool:zoom"
      ],
      [
        "zoom:fit-page",
        "zoom:fit-width",
        "zoom:automatic"
      ]
    ],
    "outline-item": [
      ["outline:add", "outline:add-child"],
      [
        "outline:rename",
        "outline:set-destination",
        "outline:properties"
      ],
      ["outline:delete"]
    ],
    "attachment-item": [["attachment:save", "attachment:go-to"], ["attachment:delete"]],
    "comment-item": [{
      titleKey: "comments.status",
      items: [
        "comment:status-accepted",
        "comment:status-rejected",
        "comment:status-cancelled",
        "comment:status-completed",
        "comment:status-none"
      ]
    }, ["comment:delete-thread"]],
    page: [
      ["page:rotate-clockwise", "page:rotate-counterclockwise"],
      [
        "page:insert-blank",
        "page:insert-file",
        "page:duplicate"
      ],
      ["page:extract"],
      ["page:delete"]
    ]
  },
  panels: {
    thumbnails: { side: "start" },
    outline: { side: "start" },
    attachments: { side: "start" },
    search: { side: "end" },
    comments: { side: "end" },
    style: { side: "end" },
    stamps: { side: "end" },
    signatures: { side: "end" },
    redaction: { side: "end" },
    measurement: { side: "end" },
    "form-design": { side: "end" }
  }
}, gv = Ou(td), bv = [
  "iconAccent",
  "allowed",
  "enabled",
  "active",
  "visible",
  "labelParams",
  "run"
], vv = [["label", "labelKey"], [
  "run",
  "menu",
  "panel",
  "modal"
]];
function wv(e, t) {
  const n = (a) => typeof a != "string" ? a : Object.prototype.hasOwnProperty.call(t.plugins, a) ? t.plugins[a] ?? null : null, o = ((a) => {
    const s = n(a);
    if (!s) throw new Error(`[embedpdf] the viewer has no plugin named "${String(a)}". Its plugins: ${Object.keys(t.plugins).join(", ")}.`);
    return e.get(s);
  }), r = ((a) => {
    const s = n(a);
    return s ? e.tryGet(s) : null;
  });
  return {
    documentId: e.documentId,
    appState: e.appState,
    ...e.args === void 0 ? {} : { args: e.args },
    ...e.signal ? { signal: e.signal } : {},
    get: o,
    tryGet: r,
    get viewer() {
      const a = t.viewer();
      if (!a) throw new Error("[embedpdf] the viewer is not live yet");
      return a;
    }
  };
}
function yv(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = (a) => {
    let s = n.get(a);
    return s || (s = wv(a, t), n.set(a, s)), s;
  }, r = { ...e };
  for (const a of bv) {
    const s = e[a];
    s && (r[a] = (l) => s(o(l)));
  }
  return r;
}
function _v(e, t) {
  const n = { ...e };
  for (const o of vv)
    if (o.some((r) => t[r] !== void 0))
      for (const r of o) delete n[r];
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
const Ts = (e) => e.shortcut === void 0 ? [] : [].concat(e.shortcut), xv = {
  commands: [],
  isYours: () => !1,
  over: (e) => e
};
function kv(e, t, n, o) {
  const r = /* @__PURE__ */ new Map();
  for (const c of t) r.set(c.id, yv(c, n));
  const a = [...r.values()].flatMap(Ts), s = (c) => a.some((p) => {
    try {
      return Tu(p, c, o);
    } catch {
      return !1;
    }
  }), l = (c) => {
    const p = Ts(c), f = p.filter((g) => !s(g)), u = f.length === p.length ? c : {
      ...c,
      shortcut: f
    }, m = r.get(c.id);
    return m ? _v(u, m) : u;
  }, d = new Set(e.map((c) => c.id));
  return {
    commands: [...e.map(l), ...[...r.values()].filter((c) => !d.has(c.id))],
    isYours: (c) => r.has(c) && !d.has(c),
    over: l
  };
}
const ot = ye({
  icons: {},
  viewerCommands: xv,
  stamp: {},
  signature: {},
  fonts: [],
  warnBeforeLeaving: !0
}), Sv = ot.Provider;
function Mv() {
  return Y(ot).layout;
}
function Ov() {
  const { size: e, touch: t } = Y(ot);
  return {
    size: e,
    touch: t
  };
}
function Pv() {
  return Y(ot).warnBeforeLeaving;
}
function nd() {
  const { onPanelResize: e } = Y(ot);
  return (t) => e?.(t);
}
const Va = {
  size: "expanded",
  width: Pu,
  touch: !1,
  dir: "ltr"
};
function xo(e, t, n) {
  const o = Cu(e, t).map(n).filter((a) => a !== null);
  if (o.length <= 1) return o[0] ?? null;
  const r = {};
  for (const a of [
    "start",
    "center",
    "end"
  ]) {
    const s = o.flatMap((l) => (l.sections[a] ?? []).map((d) => ({
      ...d,
      id: `${l.id}.${d.id}`
    })));
    s.length > 0 && (r[a] = s);
  }
  return {
    id: t,
    sections: r
  };
}
function Cv(e, t) {
  const n = (o) => Pl(e, o);
  return {
    data: e,
    env: t,
    bar: n,
    strip: (o) => xo(e, o, n),
    menu: (o) => Ol(e, o)
  };
}
const Yn = ye(Cv(td, Va)), Tv = Yn.Provider;
function rt() {
  return Y(Yn);
}
function mt() {
  return Y(Yn).env;
}
function Ev(e) {
  return Y(Yn).menu(e);
}
function qa(e) {
  return Y(Yn).strip(e) ?? void 0;
}
function Ya() {
  return Y(ot).viewerCommands;
}
function od() {
  return Y(ot).icons;
}
function rd() {
  return Y(ot).stamp;
}
function Gx() {
  return Y(ot).signature;
}
function Nv() {
  return Y(ot).fonts;
}
const Av = (e) => Array.isArray(e);
function Iv(e) {
  if (typeof e == "string") return [e];
  if (Av(e)) return e;
  const t = typeof e.paths == "string" ? [e.paths] : e.paths;
  return e.fill ? t.map((n) => typeof n == "string" ? {
    d: n,
    fill: !0
  } : n) : t;
}
const Es = [{
  d: "M5 4H19M20 5V19M19 20H5M4 19V5",
  stroke: "primary"
}, {
  d: "M3.1 3.1h1.8v1.8H3.1zM19.1 3.1h1.8v1.8h-1.8zM3.1 19.1h1.8v1.8H3.1zM19.1 19.1h1.8v1.8h-1.8z",
  stroke: "primary"
}], ad = {
  ruler: ["M3 8h18v8H3z", "M7 8v4M11 8v2M15 8v4M19 8v2"],
  distance: [{
    d: "M5 12H19",
    stroke: "primary",
    strokeDasharray: "2 2"
  }, {
    d: "M3.5 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3M20.5 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3",
    stroke: "primary",
    fill: "primary",
    fillOpacity: 0.25
  }],
  perimeter: Es,
  area: [
    {
      d: "M5 4H19V5H20V19H19V20H5V19H4V5H5Z",
      fill: "primary",
      fillOpacity: 0.08
    },
    {
      d: "M4.5 7.5L7.5 4.5M4.5 10.5L10.5 4.5M4.5 13.5L13.5 4.5M4.5 16.5L16.5 4.5M4.5 19.5L19.5 4.5M7.5 19.5L19.5 7.5M10.5 19.5L19.5 10.5M13.5 19.5L19.5 13.5M16.5 19.5L19.5 16.5",
      stroke: "primary",
      strokeWidth: 0.6,
      strokeOpacity: 0.5
    },
    ...Es
  ],
  alertTriangle: ["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"],
  alignBottom: [
    "M3 19v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z",
    "M11 17h2",
    "M9 14h6",
    "M10 11h4"
  ],
  alignCenter: [
    "M4 6l16 0",
    "M8 12l8 0",
    "M6 18l12 0"
  ],
  alignLeft: [
    "M4 6l16 0",
    "M4 12l10 0",
    "M4 18l14 0"
  ],
  alignMiddle: [
    "M3 19v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z",
    "M11 15h2",
    "M9 12h6",
    "M10 9h4"
  ],
  alignRight: [
    "M4 6l16 0",
    "M10 12l10 0",
    "M6 18l14 0"
  ],
  alignTop: [
    "M3 19v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z",
    "M11 13h2",
    "M9 10h6",
    "M10 7h4"
  ],
  arrowBackUp: ["M9 14l-4 -4l4 -4", "M5 10h11a4 4 0 1 1 0 8h-1"],
  arrowForwardUp: ["M15 14l4 -4l-4 -4", "M19 10h-11a4 4 0 1 0 0 8h1"],
  bold: ["M7 5h6a3.5 3.5 0 0 1 0 7h-6z", "M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7"],
  book: [
    "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0",
    "M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0",
    "M3 6l0 13",
    "M12 6l0 13",
    "M21 6l0 13"
  ],
  book2: [
    "M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12z",
    "M19 16h-12a2 2 0 0 0 -2 2",
    "M9 8h6"
  ],
  calibrate: [
    "M12 12m-7.5 0a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0",
    "M12 2.75V7M12 17V21.25M2.75 12H7M17 12H21.25",
    "M12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
  ],
  callout: [
    {
      d: "M20 6v4a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1",
      stroke: "primary",
      fill: "secondary"
    },
    {
      d: "M17 11v6h-9",
      stroke: "primary"
    },
    {
      d: "M8 15l-2 2l2 2",
      stroke: "primary"
    }
  ],
  check: ["M5 12l5 5l10 -10"],
  chevronDown: ["M6 9l6 6l6 -6"],
  chevronLeft: ["M15 6l-6 6l6 6"],
  chevronRight: ["M9 6l6 6l-6 6"],
  chevronsDown: ["M7 7l5 5l5 -5", "M7 13l5 5l5 -5"],
  chevronsUp: ["M7 11l5 -5l5 5", "M7 17l5 -5l5 5"],
  circle: [{
    d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
    stroke: "primary",
    fill: "secondary"
  }],
  circleCheck: ["M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", "M9 12l2 2l4 -4"],
  comment: [
    "M12 11v.01",
    "M8 11v.01",
    "M16 11v.01",
    "M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
  ],
  copy: ["M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z", "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"],
  deviceFloppy: [
    "M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2",
    "M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M14 4l0 4l-6 0l0 -4"
  ],
  dots: [
    "M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
  ],
  doublePage: ["M3 3m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1zm9 -1v18"],
  download: [
    "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",
    "M7 11l5 5l5 -5",
    "M12 4l0 12"
  ],
  duplicate: [
    "M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z",
    "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1",
    "M11 14h6",
    "M14 11v6"
  ],
  externalLink: [
    "M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6",
    "M11 13l9 -9",
    "M15 4h5v5"
  ],
  eye: ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],
  file: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"],
  fileExport: ["M14 3v4a1 1 0 0 0 1 1h4", "M11.5 21h-4.5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v5m-5 6h7m-3 -3l3 3l-3 3"],
  fileImport: ["M14 3v4a1 1 0 0 0 1 1h4", "M5 13v-8a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-5.5m-9.5 -2h7m-3 -3l3 3l-3 3"],
  filePlus: [
    "M14 3v4a1 1 0 0 0 1 1h4",
    "M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z",
    "M12 11l0 6",
    "M9 14l6 0"
  ],
  fitToPage: [
    "M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6",
    "M18 14v7",
    "M18 3v7",
    "M15 18l3 3l3 -3",
    "M15 6l3 -3l3 3"
  ],
  fitToWidth: [
    "M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6",
    "M10 18h-7",
    "M21 18h-7",
    "M6 15l-3 3l3 3",
    "M18 15l3 3l-3 3"
  ],
  formButton: ["M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-8", "M8 12h8"],
  formCheckbox: ["M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14", "M9 12l2 2l4 -4"],
  formDesign: [
    "M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2",
    "M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2",
    "M9 12l.01 0",
    "M13 12l2 0",
    "M9 16l.01 0",
    "M13 16l2 0"
  ],
  formListbox: [
    "M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14",
    "M11 8h6",
    "M11 12h6",
    "M11 16h6",
    "M7 8l0 .01",
    "M7 12l0 .01",
    "M7 16l0 .01"
  ],
  formRadio: [{
    d: "M9 12a2 2 0 1 0 6 0a2 2 0 1 0 -6 0",
    fill: !0
  }, "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"],
  formSelect: ["M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14", "M9 11l3 3l3 -3"],
  formTextfield: [
    "M12 3a3 3 0 0 0 -3 3v12a3 3 0 0 0 3 3",
    "M6 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3",
    "M13 7h7a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-7",
    "M5 7h-1a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1h1",
    "M17 12h.01",
    "M13 12h.01"
  ],
  freeText: [
    {
      d: "M4 7v-2h12v2",
      stroke: "primary"
    },
    {
      d: "M10 5v14",
      stroke: "primary"
    },
    {
      d: "M12 19h-4",
      stroke: "primary"
    },
    {
      d: "M15 13v-1h6v1",
      stroke: "primary"
    },
    {
      d: "M18 12v7",
      stroke: "primary"
    },
    {
      d: "M17 19h2",
      stroke: "primary"
    }
  ],
  fullscreen: [
    "M4 8v-2a2 2 0 0 1 2 -2h2",
    "M4 16v2a2 2 0 0 0 2 2h2",
    "M16 4h2a2 2 0 0 1 2 2v2",
    "M16 20h2a2 2 0 0 0 2 -2v-2"
  ],
  fullscreenExit: [
    "M4 8v-2c0 -.551 .223 -1.05 .584 -1.412",
    "M4 16v2a2 2 0 0 0 2 2h2",
    "M16 4h2a2 2 0 0 1 2 2v2",
    "M16 20h2c.545 0 1.04 -.218 1.4 -.572",
    "M3 3l18 18"
  ],
  group: [
    "M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M5 7v10",
    "M19 7v10",
    "M7 5h10",
    "M7 19h10",
    "M8 8H12.8V11.2H16V16H11.2V12.8H8V8Z"
  ],
  hand: [
    "M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5",
    "M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5",
    "M14 5.5a1.5 1.5 0 0 1 3 0v6.5",
    "M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"
  ],
  highlight: [
    {
      d: "M4 6h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2z",
      fill: "primary"
    },
    "M8 16v-8a4 4 0 1 1 8 0v8",
    "M8 10h8"
  ],
  horizontal: [
    "M7 8l-4 4l4 4",
    "M17 8l4 4l-4 4",
    "M3 12l18 0"
  ],
  inkHighlighter: [
    "M3 19h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4",
    "M12.5 5.5l4 4",
    "M4.5 13.5l4 4",
    {
      d: "M21 15v4h-8l4 -4l4 0",
      stroke: "primary",
      fill: "primary"
    }
  ],
  insertText: [
    {
      d: "M3 7v-2h12v2",
      stroke: "primary"
    },
    {
      d: "M9 5v14",
      stroke: "primary"
    },
    {
      d: "M7 19h4",
      stroke: "primary"
    },
    {
      d: "M18 15l2 2h-5",
      stroke: "primary"
    },
    {
      d: "M18 19l2 -2",
      stroke: "primary"
    }
  ],
  italic: [
    "M11 5l6 0",
    "M7 19l6 0",
    "M14 5l-4 14"
  ],
  line: [{
    d: "M20 4l-16 16",
    stroke: "primary"
  }],
  lineArrow: [{
    d: "M20 4l-16 16",
    stroke: "primary"
  }, {
    d: "M16 3h5v5",
    stroke: "primary"
  }],
  link: [
    "M9 15l6 -6",
    "M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464",
    "M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"
  ],
  linkOff: [
    "M9 15l3 -3m2 -2l1 -1",
    "M11 6l.463 -.536a5 5 0 0 1 7.072 7.071l-.534 .464",
    "M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463",
    "M3 3l18 18"
  ],
  listTree: [
    "M9 6h11",
    "M12 12h8",
    "M15 18h5",
    "M5 6v.01",
    "M8 12v.01",
    "M11 18v.01"
  ],
  lock: ["M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2z", "M7 11V7a5 5 0 0 1 10 0v4"],
  marqueeSelect: [
    "M17 20h6",
    "M20 17v6",
    "M4 13v-2",
    "M4 6v-1a1 1 0 0 1 1 -1h1",
    "M6 20h-1a1 1 0 0 1 -1 -1v-1",
    "M11 4h2",
    "M11 20h2",
    "M18 4h1a1 1 0 0 1 1 1v1",
    "M20 11v2"
  ],
  menu: ["M4 8l16 0", "M4 16l16 0"],
  message: [
    "M8 9h8",
    "M8 13h6",
    "M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12"
  ],
  pageByPage: [
    "M8 4m0 1a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1z",
    "M5 9l-3 3l3 3",
    "M19 9l3 3l-3 3"
  ],
  pageRotateClockwise: [
    "M5 9h7a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-7a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1z",
    "M9 4h5a5 5 0 0 1 5 5v4",
    "M16 10l3 3l3 -3"
  ],
  pageRotateCounterClockwise: [
    "M19 9h-7a1 1 0 0 0 -1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1z",
    "M15 4h-5a5 5 0 0 0 -5 5v4",
    "M8 10l-3 3l-3 -3"
  ],
  palette: [
    "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25",
    "M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
  ],
  paperclip: ["M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5"],
  pencilMarker: ["m9.109 16.275 8.856-8.097c.812-.743.87-2.014.127-2.826s-2.014-.869-2.826-.127L6.41 13.322l-.127 2.826zM13.79 6.575l2.7 2.952", {
    d: "M19.375 20.125c.569.063-4.05-.562-6.412-.437s-4.759 1.229-6.857 1.625c-1.764.687-3.404-.938-1.981-2.5",
    stroke: "primary"
  }],
  photo: [
    "M15 8h.01",
    "M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z",
    "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5",
    "M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"
  ],
  plus: ["M12 5l0 14", "M5 12l14 0"],
  pointer: ["M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563z"],
  polygon: [{
    d: "M13.163 2.168l8.021 5.828c.694 .504 .984 1.397 .719 2.212l-3.064 9.43a1.978 1.978 0 0 1 -1.881 1.367h-9.916a1.978 1.978 0 0 1 -1.881 -1.367l-3.064 -9.43a1.978 1.978 0 0 1 .719 -2.212l8.021 -5.828a1.978 1.978 0 0 1 2.326 0z",
    stroke: "primary",
    fill: "secondary"
  }],
  print: [
    "M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2",
    "M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4",
    "M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"
  ],
  redact: [
    "M7 4h10",
    "M12 4v8",
    "M-7 24l12 -12",
    "M-3 24l12 -12",
    "M1 24l12 -12",
    "M5 24l12 -12",
    "M9 24l12 -12",
    "M13 24l12 -12",
    "M17 24l12 -12",
    "M21 24l12 -12",
    "M25 24l12 -12"
  ],
  redactArea: [
    "M6 20h-1a2 2 0 0 1 -2 -2v-1",
    "M3 13v-3",
    "M3 6v-1a2 2 0 0 1 2 -2h1",
    "M10 3h3",
    "M17 3h1a2 2 0 0 1 2 2v1",
    "M12 10h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z",
    "M10 12l2 -2",
    "M10 16l6 -6",
    "M10 20l10 -10",
    "M12 22l10 -10",
    "M16 22l6 -6",
    "M20 22l2 -2"
  ],
  redactCombined: [
    "M6 20h-1a2 2 0 0 1 -2 -2v-1",
    "M3 13v-3",
    "M20 13v-3",
    "M3 6v-1a2 2 0 0 1 2 -2h1",
    "M10 3h3",
    "M17 3h1a2 2 0 0 1 2 2v1",
    "M8 8h8",
    "M12 8v7",
    "M6 19l12 -12",
    "M6 23l12 -12",
    "M10 23l12 -12",
    "M14 27l12 -12",
    "M14 23l12 -12"
  ],
  redactionSidebar: [
    "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z",
    "M15 4v16",
    "M7 8h5",
    "M7 11h5",
    "M7 14h4"
  ],
  replaceText: [
    {
      d: "M3 7v-2h12v2",
      stroke: "primary"
    },
    {
      d: "M9 5v14",
      stroke: "primary"
    },
    {
      d: "M7 19h4",
      stroke: "primary"
    },
    {
      d: "M20 14l2 2h-3",
      stroke: "primary"
    },
    {
      d: "M20 18l2 -2",
      stroke: "primary"
    },
    {
      d: "M19 16a3 3 0 1 0 2 5.236",
      stroke: "primary"
    }
  ],
  rotateClockwise: ["M4.05 11a8 8 0 1 1 .5 4m-.5 5v-5h5"],
  rotateCounterClockwise: ["M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5"],
  rubberStamp: ["M21 17.85h-18c0 -4.05 1.421 -4.05 3.79 -4.05c5.21 0 1.21 -4.59 1.21 -6.8a4 4 0 1 1 8 0c0 2.21 -4 6.8 1.21 6.8c2.369 0 3.79 0 3.79 4.05", "M5 21h14"],
  rubberStampPlus: [
    "M21 17.85h-18c0 -4.05 1.421 -4.05 3.79 -4.05c5.21 0 1.21 -4.59 1.21 -6.8a4 4 0 0 1 4.9 -4.1",
    "M16 10c0 1.2 -4 3.8 1.21 3.8c2.369 0 3.79 0 3.79 4.05",
    "M5 21h14",
    "M16 5h6",
    "M19 2v6"
  ],
  save: [
    "M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2",
    "M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M14 4l0 4l-6 0l0 -4"
  ],
  screenshot: [
    "M7 19a2 2 0 0 1 -2 -2",
    "M5 13v-2",
    "M5 7a2 2 0 0 1 2 -2",
    "M11 5h2",
    "M17 5a2 2 0 0 1 2 2",
    "M19 11v2",
    "M19 17v4",
    "M21 19h-4",
    "M13 19h-2"
  ],
  search: ["M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", "M21 21l-6 -6"],
  send: ["M10 14l11 -11", "M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5"],
  settings: ["M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z", "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"],
  sidebar: ["M4 18v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z", "M10 18v-12a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"],
  signature: ["M3 17c3.333 -3.333 5 -6 5 -8c0 -3 -1 -3 -2 -3s-2.032 1.085 -2 3c.034 2.048 1.658 4.877 2.5 6c1.5 2 2.5 2.5 3.5 1l2 -3c.333 2.667 1.333 4 3 4c.53 0 2.639 -2 3 -2c.517 0 1.517 .667 3 2"],
  singlePage: ["M5 3m0 1a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z"],
  square: [{
    d: "M3 3m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z",
    stroke: "primary",
    fill: "secondary"
  }],
  squares: ["M8 10a2 2 0 0 1 2 -2h9a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-9a2 2 0 0 1 -2 -2z", "M16 8v-3a2 2 0 0 0 -2 -2h-9a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h3"],
  squiggly: [
    "M8 16v-8a4 4 0 1 1 8 0v8",
    "M8 10h8",
    {
      d: "M4 20c1.5 -1.5 3.5 -1.5 5 0s3.5 1.5 5 0 3.5 -1.5 5 0",
      stroke: "primary"
    }
  ],
  strikethrough: ["M8 16v-8a4 4 0 1 1 8 0v8", {
    d: "M4 10h16",
    stroke: "primary"
  }],
  text: [
    "M6.5 15.5m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
    "M14 19v-10.5a3.5 3.5 0 0 1 7 0v10.5",
    "M14 13h7",
    "M10 12v7"
  ],
  trash: [
    "M4 7l16 0",
    "M10 11l0 6",
    "M14 11l0 6",
    "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12",
    "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"
  ],
  underline: [
    {
      d: "M4 20h16",
      stroke: "primary"
    },
    "M8 16v-8a4 4 0 1 1 8 0v8",
    "M8 10h8"
  ],
  ungroup: ["M4 5a1 1 0 0 1 1 -1h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1z", "M13 14a1 1 0 0 1 1 -1h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1z"],
  unlock: ["M7 11V7a5 5 0 0 1 9.9-1"],
  updateScale: [
    "M3.5 13.5L18.5 7.5L21.25 14.5L6.25 20.5L3.5 13.5Z",
    "M8 12.8L9 15.2M11.5 11.4L12.2 13.2M15 10L16 12.4",
    "M4 9.39849C4.10585 8.34804 4.487 7.34411 5.10497 6.48809C5.72294 5.63207 6.55584 4.95427 7.51957 4.52312C8.4833 4.09198 9.54373 3.92277 10.5938 4.03257C11.6438 4.14237 12.6463 4.5273 13.5 5.14849M11.5 6.00003L13.5 5.14849L12.7807 2.96999"
  ],
  vertical: [
    "M8 7l4 -4l4 4",
    "M8 17l4 4l4 -4",
    "M12 3l0 18"
  ],
  viewSettings: [
    "M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
    "M12 10.5v1.5",
    "M12 16v1.5",
    "M15.031 12.25l-1.299 .75",
    "M10.268 15l-1.3 .75",
    "M15 15.803l-1.285 -.773",
    "M10.285 12.97l-1.285 -.773",
    "M14 3v4a1 1 0 0 0 1 1h4",
    "M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
  ],
  widgetEdit: [
    "M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1",
    "M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415",
    "M16 5l3 3"
  ],
  x: ["M18 6l-12 12", "M6 6l12 12"],
  zigzag: [{
    d: "M12 2.4L21.36 11.76L2.64 12.24L12 21.6",
    stroke: "primary"
  }],
  zoomIn: [
    "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
    "M9 12h6",
    "M12 9v6"
  ],
  zoomInArea: [
    "M15 13v4",
    "M13 15h4",
    "M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
    "M22 22l-3 -3",
    "M6 18h-1a2 2 0 0 1 -2 -2v-1",
    "M3 11v-1",
    "M3 6v-1a2 2 0 0 1 2 -2h1",
    "M10 3h1",
    "M15 3h1a2 2 0 0 1 2 2v1"
  ],
  zoomOut: ["M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", "M9 12l6 0"]
}, id = ad, Lv = (e) => Object.prototype.hasOwnProperty.call(id, e);
function sd(e, t) {
  const n = Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
  return n !== void 0 ? Iv(n) : Lv(e) ? id[e] : null;
}
const Rv = /* @__PURE__ */ new Set(["chevronLeft", "chevronRight"]), dn = (e) => Rv.has(e) ? "rtl:-scale-x-100" : "";
function q({ name: e, size: t = 20, strokeWidth: n = 2, className: o, title: r, accent: a }) {
  const s = sd(e, od());
  return s ? /* @__PURE__ */ i("svg", {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: n,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: o,
    role: "img",
    "aria-hidden": r ? void 0 : !0,
    "aria-label": r,
    children: s.map((l, d) => {
      if (typeof l == "string") return /* @__PURE__ */ i("path", { d: l }, d);
      const c = l.fill === !0 ? "currentColor" : l.fill ? a?.[l.fill] : void 0, p = l.stroke ? a?.[l.stroke] : l.fill ? "none" : void 0;
      return /* @__PURE__ */ i("path", {
        d: l.d,
        fill: c ?? "none",
        stroke: p,
        strokeWidth: l.strokeWidth,
        strokeDasharray: l.strokeDasharray,
        strokeOpacity: l.strokeOpacity,
        fillOpacity: l.fillOpacity
      }, d);
    })
  }) : null;
}
const Ns = {
  code: "en",
  name: "English",
  translations: {
    measurement: {
      title: "Measurements",
      distance: "Distance",
      perimeter: "Perimeter",
      area: "Area",
      areaUnit: "Area unit",
      resetLabel: "Reset label position",
      calibrate: "Calibrate scale",
      scale: "Scale",
      custom: "Custom",
      unavailable: "Unavailable",
      instructions: "Drag to measure a distance, then click to place its dimension line. Click vertices for a perimeter or area and double-click to finish. Area boundaries must not cross; an unavailable preview cannot be finished. Press Escape to cancel. Drag the label itself to move it.",
      sessionOnly: "This engine keeps page calibration for this session only.",
      allPages: "Apply to all pages",
      recalculate: "Recalculate existing measurements",
      preset: "Scale preset",
      choosePreset: "Choose a preset",
      unit: "Unit",
      precision: "Precision",
      selection: "Selected measurements",
      report: "{updated} updated · {skipped} skipped · {failed} failed",
      knownLength: "Enter the real length represented by the line you just drew.",
      length: "Known length",
      apply: "Apply scale",
      applying: "Applying…"
    },
    commands: {
      zoom: {
        in: "Zoom In",
        out: "Zoom Out",
        fitPage: "Fit to Page",
        fitWidth: "Fit to Width",
        automatic: "Automatic",
        marquee: "Marquee Zoom",
        menu: "Zoom",
        level: "Zoom Level",
        p50: "50%",
        p100: "100%",
        p150: "150%",
        p200: "200%",
        p400: "400%"
      },
      pan: "Pan",
      pointer: "Pointer",
      comment: "Comment",
      style: "Style",
      menu: "Menu",
      viewControls: "View Controls",
      open: "Open",
      download: "Download",
      print: "Print",
      fullscreen: "Full Screen",
      spread: {
        group: "Page Layout",
        none: "Single Page",
        odd: "Two Page",
        even: "Cover Page"
      },
      scroll: {
        group: "Scrolling",
        vertical: "Vertical",
        horizontal: "Horizontal",
        paged: "Page by page"
      },
      rotate: {
        group: "Rotate",
        clockwise: "Rotate Clockwise",
        counterclockwise: "Rotate Counter-Clockwise"
      },
      mode: {
        measure: "Measure",
        group: "Mode",
        view: "View",
        annotate: "Annotate",
        shapes: "Shapes",
        insert: "Insert",
        form: "Form",
        redact: "Redact"
      },
      annotate: {
        cancelCreation: "Cancel drawing",
        disarmStamp: "Cancel stamp",
        highlight: "Highlight",
        strikeout: "Strikeout",
        underline: "Underline",
        squiggly: "Squiggly",
        ink: "Draw",
        inkHighlight: "Ink Highlighter",
        text: "Text",
        insertText: "Insert Text",
        replaceText: "Replace Text",
        callout: "Callout",
        note: "Comment",
        link: "Link",
        gotoLink: "Go to link",
        saveFile: "Save file",
        removeLink: "Remove link",
        delete: "Delete",
        duplicate: "Duplicate",
        rotateClockwise: "Rotate clockwise",
        rotateCounterclockwise: "Rotate counterclockwise",
        group: "Group",
        ungroup: "Ungroup",
        stampFromSelection: "Make stamp",
        strip: "Annotation actions"
      },
      selection: {
        copy: "Copy",
        strip: "Text selection actions"
      },
      snapshot: {
        tool: "Take a Snapshot",
        copy: "Copy",
        save: "Save Image",
        clear: "Clear Snapshot",
        strip: "Snapshot actions"
      },
      shapes: {
        rectangle: "Rectangle",
        circle: "Circle",
        line: "Line",
        arrow: "Arrow",
        polygon: "Polygon",
        polyline: "Polyline"
      },
      insert: {
        stamp: "Rubber Stamp",
        attachment: "Attach File",
        signature: "Signature",
        image: "Image"
      },
      form: {
        textfield: "Text Field",
        checkbox: "Checkbox",
        radio: "Radio Button",
        select: "Dropdown",
        listbox: "List Box",
        button: "Button",
        signature: "Signature Field",
        design: "Form design"
      },
      tool: {
        "signer-signature": "Signature field",
        "signer-name": "Name field",
        "signer-email": "Email field",
        "signer-organization": "Organization field",
        "signer-organization-title": "Title field",
        "signer-date-signed": "Date signed field",
        "signer-initials": "Initials field",
        "form-image": "Image field"
      },
      redact: {
        mark: "Mark for Redaction",
        applyAll: "Apply Redactions",
        apply: {
          one: "Apply Redaction",
          other: "Apply {count} Redactions"
        },
        clearAll: "Clear Marks"
      },
      undo: "Undo",
      redo: "Redo",
      page: {
        next: "Next Page",
        previous: "Previous Page",
        first: "First Page",
        last: "Last Page",
        goTo: "Go to Page"
      },
      find: "Find",
      shortcuts: "Keyboard Shortcuts",
      notAllowed: {
        default: "{label} isn't allowed",
        "annotations-create": "Adding annotations isn't allowed",
        "doc-annotate-modify": "Changing annotations isn't allowed",
        "doc-annotate-read": "Viewing annotations isn't allowed",
        "doc-attachments-modify": "Adding files isn’t allowed",
        "doc-content-copy": "Taking snapshots isn't allowed",
        "doc-download": "Downloading isn't allowed",
        "doc-forms-modify": "Editing form fields isn't allowed",
        "doc-outline-modify": "Changing the outline isn’t allowed",
        "doc-pages-assemble": "Changing pages isn’t allowed",
        "doc-print": "Printing isn't allowed",
        "doc-render-thumbnail": "Showing thumbnails isn't allowed",
        "doc-text-copy": "Copying isn't allowed",
        "doc-text-search": "Searching isn't allowed"
      },
      commentThread: { more: "More options" },
      attachment: {
        add: "Add file",
        save: "Save",
        goTo: "Go to page",
        delete: "Delete",
        more: "More options"
      },
      outline: {
        add: "Add item",
        addChild: "Add child item",
        rename: "Rename",
        setDestination: "Set destination to current view",
        properties: "Properties…",
        delete: "Delete",
        expandAll: "Expand all",
        collapseAll: "Collapse all",
        more: "More options"
      },
      pages: {
        rotateClockwise: "Rotate Page Clockwise",
        rotateCounterclockwise: "Rotate Page Counter-Clockwise",
        delete: "Delete Pages",
        duplicate: "Duplicate Pages",
        insertBlank: "Insert Blank Page",
        insertFile: "Insert from File…",
        extract: "Extract Pages",
        selectAll: "Select All Pages",
        more: "Page Options"
      },
      turnedOff: "{label} isn't available",
      locked: { default: "{label} can't be changed in this document" }
    },
    passwordPrompt: {
      title: "Password required",
      required: "This document is password protected. Enter the password to open it.",
      incorrect: "The password was incorrect. Please try again.",
      incorrectWarning: "Incorrect password",
      label: "Password",
      placeholder: "Enter password",
      cancel: "Cancel",
      open: "Open",
      opening: "Opening…"
    },
    grantPrompt: {
      passphraseTitle: "Passphrase required",
      passphraseRequired: "This link is protected. Enter the passphrase you were given to open the document.",
      passphraseIncorrect: "That passphrase didn’t work. Please try again.",
      passphraseLabel: "Passphrase",
      openTitle: "Before you open this document",
      changeTitle: "Before you make changes",
      asks: "The owner of this document asks who you are.",
      shownOnChanges: "Your name is shown on what you add.",
      final: "You can’t change your answers later.",
      privacy: "Privacy notice",
      optional: "optional",
      invalid: "Check this answer.",
      invalidEmail: "Enter a valid email address.",
      fields: {
        displayName: "Name",
        email: "Email",
        title: "Job title",
        organization: "Organization",
        organizationalUnit: "Department"
      },
      open: "Open",
      cancel: "Cancel",
      continue: "Continue",
      saving: "Saving…",
      notNow: "Not now"
    },
    dropToOpen: { label: "Drop a PDF to open it" },
    documentError: {
      title: "Couldn’t open document",
      unknown: "The document could not be opened.",
      notFound: "The file wasn’t found.",
      notAllowed: "You don’t have access to this document.",
      damaged: "This file isn’t a PDF, or it’s damaged.",
      unsupported: "This viewer can’t open this kind of document.",
      retry: "Try again",
      close: "Close document"
    },
    tabs: {
      close: "Close {name}",
      loading: "Loading",
      untitled: "Document {id}"
    },
    closeUnsaved: {
      title: "Close without saving?",
      body: "“{name}” has changes that weren’t downloaded. They’ll be lost.",
      cancel: "Cancel",
      close: "Close without saving"
    },
    viewOnly: {
      label: "View only",
      turnedOff: "The tools that change this document are turned off",
      notAllowed: "You can read this document, but not change it"
    },
    panel: {
      close: "Close",
      resize: "Resize {title}"
    },
    menu: { back: "Back" },
    shortcuts: {
      document: "Document",
      viewing: "Viewing",
      editing: "Editing",
      other: "Other"
    },
    goToPage: { go: "Go" },
    print: {
      title: "Print",
      pages: "Pages",
      allPages: "All pages",
      currentPage: "Current page",
      range: "Custom",
      rangeLabel: "Pages to print",
      rangePlaceholder: "e.g. 1-3, 5",
      rangeInvalid: "Use page numbers from 1 to {total}, such as 1-3, 5",
      annotations: "Print annotations",
      preparing: "Preparing…",
      preparingPage: "Preparing page {page} of {total}…",
      ready: "Ready to print.",
      images: "Pages print as images at {dpi} DPI.",
      lowResolution: "This document allows only low-resolution printing ({dpi} DPI).",
      failed: "The printout couldn’t be prepared.",
      cancel: "Cancel",
      print: "Print"
    },
    panels: {
      thumbnails: "Thumbnails",
      outline: "Outline",
      attachments: "Attachments",
      search: "Search",
      comments: "Comments",
      style: "Style",
      stamps: "Stamps",
      signatures: "Signatures",
      redaction: "Redactions",
      measurement: "Measurements",
      formDesign: "Form design",
      switch: "Switch panel"
    },
    annotation: {
      comment: "Comment",
      highlight: "Highlight",
      underline: "Underline",
      squiggly: "Squiggly",
      strikeout: "Strikethrough",
      square: "Square",
      circle: "Circle",
      line: "Line",
      polygon: "Polygon",
      polyline: "Polyline",
      ink: "Ink",
      freeText: "Text",
      stamp: "Stamp",
      caret: "Caret",
      redact: "Redact",
      fileAttachment: "Attachment",
      style: {
        kind: "Type",
        opacity: "Opacity",
        stroke: "Stroke",
        fill: "Fill",
        color: "Color",
        strokeWidth: "Stroke width",
        border: "Border",
        borderStyle: "Border style",
        borderColor: "Border color",
        borderWidth: "Border width",
        background: "Background",
        outline: "Outline",
        lineEndings: "Line endings",
        blendMode: "Blend mode",
        font: "Font",
        fontSize: "Font size",
        textColor: "Text color",
        bold: "Bold",
        italic: "Italic",
        underline: "Underline",
        align: "Align",
        alignment: "Alignment",
        orientation: "Orientation",
        label: "Label",
        labelFont: "Label font",
        labelSize: "Label size",
        labelColor: "Label color",
        icon: "Icon",
        link: "Link"
      },
      flags: {
        print: "Print",
        hidden: "Hidden",
        noView: "No view",
        toggleNoView: "Toggle no view",
        readOnly: "Read only",
        locked: "Locked",
        lockedContents: "Locked contents",
        noZoom: "No zoom",
        noRotate: "No rotate",
        invisible: "Invisible"
      },
      borderStyles: {
        solid: "Solid",
        dashed: "Dashed",
        cloudy: "Cloudy"
      },
      lineEndings: {
        none: "None",
        square: "Square",
        circle: "Circle",
        diamond: "Diamond",
        openArrow: "Open arrow",
        closedArrow: "Closed arrow",
        butt: "Butt",
        reverseOpenArrow: "Reverse open arrow",
        reverseClosedArrow: "Reverse closed arrow",
        slash: "Slash"
      },
      blendModes: {
        normal: "Normal",
        multiply: "Multiply",
        screen: "Screen",
        overlay: "Overlay",
        darken: "Darken",
        lighten: "Lighten",
        colorDodge: "Color dodge",
        colorBurn: "Color burn",
        hardLight: "Hard light",
        softLight: "Soft light",
        difference: "Difference",
        exclusion: "Exclusion",
        hue: "Hue",
        saturation: "Saturation",
        color: "Color",
        luminosity: "Luminosity"
      },
      fonts: {
        courier: "Courier",
        courierBold: "Courier Bold",
        courierBoldOblique: "Courier Bold Oblique",
        courierOblique: "Courier Oblique",
        helvetica: "Helvetica",
        helveticaBold: "Helvetica Bold",
        helveticaBoldOblique: "Helvetica Bold Oblique",
        helveticaOblique: "Helvetica Oblique",
        timesRoman: "Times Roman",
        timesBold: "Times Bold",
        timesBoldItalic: "Times Bold Italic",
        timesItalic: "Times Italic",
        symbol: "Symbol",
        zapfDingbats: "Zapf Dingbats"
      },
      alignments: {
        left: "Left",
        center: "Center",
        right: "Right"
      },
      orientations: {
        0: "0°",
        90: "90°",
        180: "180°",
        270: "270°"
      },
      noteIcons: {
        comment: "Comment",
        key: "Key",
        note: "Note",
        help: "Help",
        newParagraph: "New paragraph",
        paragraph: "Paragraph",
        insert: "Insert"
      },
      attachmentIcons: {
        pushPin: "Push pin",
        paperclip: "Paperclip",
        graph: "Graph",
        tag: "Tag"
      }
    },
    form: {
      purposes: {
        name: "Name",
        email: "Email",
        organization: "Organization",
        "organization-title": "Title",
        "date-signed": "Date signed",
        signature: "Signature",
        initials: "Initials"
      },
      hints: { "date-signed": "Filled in when you sign" },
      anyone: "Anyone",
      settings: {
        name: "Name",
        tooltip: "Tooltip",
        placeholder: "Placeholder",
        required: "Required",
        readOnly: "Read-only",
        noExport: "Don't export",
        group: "Filled in by",
        assignment: "Filled in by",
        purpose: "Purpose",
        format: "Format",
        defaultValue: "Default value",
        maxLength: "Maximum length",
        multiline: "Several lines",
        password: "Password",
        comb: "One character per box",
        radiosInUnison: "Buttons with one value turn on together",
        keepOneOn: "Keep one on",
        options: "Options",
        allowTyping: "Allow typing",
        multiSelect: "Several choices"
      }
    },
    thumbnails: { page: "Page {page}" },
    formDesign: {
      empty: "No fields yet. Pick a field tool to add one.",
      page: "Page {page}",
      allFields: "All fields",
      buttons: "Buttons",
      boxes: "Boxes",
      box: "Box {number}",
      addButton: "Add a button",
      addBox: "Add a box",
      duplicateGroup: "Duplicate group",
      repeatTitle: "On more pages",
      repeatFrom: "From page",
      repeatTo: "To page",
      repeat: "Repeat on these pages",
      repeated: "Now on pages {from} to {to}",
      repeatTooMany: "Too many pages for one step. Choose fewer pages.",
      repeatFailed: "Couldn't repeat the field on these pages."
    },
    stylePanel: {
      mixed: "(mixed)",
      transparent: "Transparent",
      lineStart: "Start",
      lineEnd: "End",
      empty: "Pick a draw tool or select an annotation to edit its style.",
      selected: {
        one: "{count} selected",
        other: "{count} selected"
      },
      toolDefaults: "{tool} defaults",
      defaults: "Defaults",
      fontGroups: {
        document: "In this document",
        yours: "Your fonts",
        server: "Server fonts",
        standard: "Standard"
      },
      fontStyles: {
        bold: "Bold",
        italic: "Italic",
        boldItalic: "Bold Italic"
      },
      fontRestrictions: {
        notEmbedded: "The document only names it",
        subset: "The document holds only the characters it uses",
        previewAndPrint: "Its licence allows viewing and printing only",
        unsupportedFormat: "New text can’t be written in this kind of font",
        noUnicodeMap: "It doesn’t say which characters it draws",
        other: "New text can’t be written in it"
      }
    },
    attachments: {
      loading: "Loading attachments…",
      failed: "The attachments couldn’t be read.",
      empty: "This document has no attached files",
      drop: "Drop files to attach them",
      dropHint: "Or drop files here",
      adding: "Adding…",
      onPage: "Page {page}",
      count: {
        one: "{count} file",
        other: "{count} files"
      }
    },
    outline: {
      filter: "Filter outline",
      loading: "Loading outline…",
      failed: "The outline couldn’t be read.",
      empty: "This document has no outline",
      noMatches: "No items match",
      incomplete: "Part of the outline couldn’t be read.",
      untitled: "Untitled",
      properties: {
        title: "Item properties",
        name: "Title",
        color: "Color",
        noColor: "None",
        customColor: "Custom color",
        bold: "Bold",
        italic: "Italic",
        open: "Expanded when the document opens",
        target: "Destination",
        targetNone: "None",
        targetView: "Current view",
        targetNamed: "Page action",
        targetKept: "Kept as it is",
        keptNote: "This item runs a script or opens another file. It can’t be changed here.",
        fit: "Fit",
        fitKept: "As it is",
        save: "Save",
        cancel: "Cancel"
      }
    },
    linkEditor: {
      toUrl: "Link to a URL",
      url: "URL",
      toPage: "Link to a page",
      page: "Page",
      urlPlaceholder: "https://…",
      pagePlaceholder: "Page number",
      add: "Add link",
      update: "Update link"
    },
    pageNumber: {
      page: "{current} / {total}",
      pages: "{first}–{last} / {total}",
      goToPage: "Go to page"
    },
    comments: {
      forbidden: "You don’t have access to comments on this document.",
      loading: "Loading comments…",
      error: "Comments failed to load.",
      retry: "Retry",
      empty: "No comments yet. Use the note tool to start a thread.",
      emptyReadOnly: "No comments on this document.",
      anonymous: "Guest",
      page: "Page {page}",
      count: {
        one: "{count} comment",
        other: "{count} comments"
      },
      reply: "Reply",
      replyPlaceholder: "Reply…",
      addPlaceholder: "Add a comment…",
      delete: "Delete comment",
      deleteThread: "Delete thread",
      edit: "Edit comment",
      status: "Status",
      statusNone: "No status",
      statusAccepted: "Accepted",
      statusRejected: "Rejected",
      statusCancelled: "Cancelled",
      statusCompleted: "Completed",
      markCompleted: "Mark as completed"
    },
    demo: {
      starting: "Starting viewer…",
      opening: "Opening document…",
      pageLoading: "Loading page {page}…",
      pageError: "This page couldn’t load.",
      pageForbidden: "You don’t have access to this page.",
      more: "More",
      searchPlaceholder: "Search document…",
      searchCaseSensitive: "Case sensitive",
      searchWholeWord: "Whole word",
      searchRegex: "Regular expression",
      searchSearching: "Searching…",
      searchResults: {
        one: "{count} result found",
        other: "{count} results found"
      },
      searchNoResults: "No results",
      searchPrevious: "Previous result",
      searchNext: "Next result",
      searchPage: "Page {page}",
      searchHitOf: "{current} of {total}",
      searchResult: "Result {index}",
      searchOptions: "Search options",
      empty: "Nothing here yet in this demo panel.",
      cancel: "Cancel",
      pageBadge: "p. {page}",
      redactionEmpty: "No pending redactions. Use the Redact tool to mark text or areas.",
      redactionArea: "Area mark",
      redactionText: "Text mark",
      redactionRemove: "Remove mark",
      redactConfirmTitle: {
        one: "Apply redaction?",
        other: "Apply redactions?"
      },
      redactConfirmBody: {
        one: "Permanently remove the content under {count} redaction mark. This cannot be undone.",
        other: "Permanently remove the content under {count} redaction marks. This cannot be undone."
      },
      redactConfirmCollateral: {
        one: "{count} other annotation will also be removed.",
        other: "{count} other annotations will also be removed."
      },
      redactApply: "Apply",
      redactApplying: "Applying…",
      formatLabel: "Format",
      fieldSettingsTitle: "Field",
      fieldOptionLabel: "Label",
      fieldOptionValue: "Value",
      fieldOptionAdd: "Add option",
      fieldOptionRemove: "Remove option",
      fieldNone: "None",
      redactLabelTitle: "Redaction label",
      redactLabelPlaceholder: "e.g. REDACTED",
      redactLabelRepeat: "Repeat label across region",
      stampsAll: "All stamps",
      stampsLoading: "Loading stamps…",
      stampsEmpty: "No stamps yet. Import a PDF to turn each of its pages into a stamp.",
      stampsRemoveStamp: "Remove stamp",
      stampsArmedHint: "Click a page to place the stamp.",
      stampsImport: "Import PDF…",
      stampsImporting: "Importing…",
      stampsImportHint: "Import a PDF as a stamp library — each page becomes one stamp.",
      stampsRemoveLibrary: "Remove library",
      stampsExportLibrary: "Export library as PDF",
      stampsCustomLibrary: "My stamps",
      stampsCustomLabel: "Custom stamp",
      stampsError: "The built-in stamps could not be loaded.",
      stampsArmError: "That stamp could not be armed.",
      stampsImportError: "That PDF could not be imported as a stamp library.",
      quickStampsLabel: "Quick stamps",
      signaturesEmpty: "No signatures yet. Create one to sign with.",
      signaturesNew: "New signature…",
      signaturesArmedHint: "Click a signature field to sign it, or anywhere on a page to place the mark.",
      signaturesTargetHint: "Pick a mark for the selected field.",
      signaturesInDocument: "In this document",
      signaturesNone: "This document has no signature fields.",
      signaturesValidate: "Validate",
      signaturesValidating: "Validating…",
      signaturesValidationFailed: "Validation failed",
      signaturesRetry: "Try again",
      signaturesSigned: "Signed",
      signaturesUnsigned: "Unsigned",
      signaturesRename: "Rename",
      signaturesRemove: "Remove",
      signaturesExport: "Export as PDF",
      signaturesAddInitials: "Add initials",
      signatureLabel: "Signature",
      initialsLabel: "Initials",
      makerTitle: "New signature",
      makerName: "Name",
      makerNamePlaceholder: "Your name",
      makerDraw: "Draw",
      makerType: "Type",
      makerUpload: "Upload",
      makerTypePlaceholder: "Type your name",
      makerFont: "Font",
      makerUploadHint: "Choose a PNG, JPEG, or one-page PDF",
      makerClear: "Clear",
      makerOptional: "(optional)",
      makerSave: "Save",
      makerSaving: "Saving…",
      makerError: "The signature could not be saved.",
      signTitle: "Sign this field",
      signReason: "Reason",
      signLocation: "Location",
      signKind: "What may change afterwards",
      signKindApproval: "Approval signature — form filling and more signatures stay valid",
      signKindCertifyAnnotate: "Certify — allow comments, form filling and signatures",
      signKindCertifyFill: "Certify — allow form filling and signatures only",
      signKindCertifyLocked: "Certify — allow no changes",
      signButton: "Sign",
      signSigning: "Signing…",
      signFill: "Place without signing",
      signError: "The field could not be signed.",
      signTimestampUnreachable: "The timestamp service did not answer. Try again.",
      signTimestampRefused: "The timestamp service refused the request.",
      signedWithoutValidationInfo: "Signed. The verification information could not be added.",
      inspectTitle: "Signature",
      inspectSigner: "Signed by",
      inspectCertificateHolder: "Certificate holder",
      inspectStatedName: "Name stated in PDF",
      inspectTimestampAuthority: "Timestamp authority",
      inspectReason: "Reason",
      inspectLocation: "Location",
      inspectTime: "Time",
      inspectTimestamp: "Timestamp",
      inspectIntegrity: "Document",
      inspectCryptography: "Signature",
      inspectTrust: "Signer",
      integrityValid: "Intact",
      integrityInvalid: "Modified",
      integrityIndeterminate: "Could not be checked",
      cryptographyValid: "Valid",
      cryptographyInvalid: "Invalid",
      cryptographyUnsupported: "Not supported",
      trustTrusted: "Trusted",
      trustUntrusted: "Not trusted",
      trustUnknown: "Not checked",
      trustGap: "{source} could not be used. The answer may change.",
      qualifiedSignature: "Qualified electronic signature",
      qualifiedSeal: "Qualified electronic seal",
      qualifiedTimestamp: "Qualified timestamp",
      inspectShowCertificates: "Show certificates",
      inspectHideCertificates: "Hide certificates",
      inspectChanges: "Changes since",
      inspectDownload: "Download signed version",
      verdictValid: "Valid",
      verdictValidUntrusted: "Valid, signer not trusted",
      verdictValidUnchecked: "Valid, signer not checked",
      verdictInvalid: "Invalid — modified after signing",
      verdictWillInvalidate: "Valid, invalid once saved",
      documentVerdictValid: "Signed, all signatures are valid",
      documentVerdictValidUntrusted: "Signed, at least one signer is not trusted",
      documentVerdictValidUnchecked: "Signed, at least one signer is not checked",
      documentVerdictInvalid: "At least one signature is invalid",
      documentVerdictWillInvalidate: "Signed and valid, invalid once saved",
      documentVerdictIndeterminate: "At least one signature could not be verified",
      documentCertifiedBy: "Certified by {name}",
      documentChangedAsAllowed: "Changed after the last signature, as allowed",
      signaturesInvalidating: "This change will invalidate {field} when the document is saved. Undo it to keep the signature.",
      verdictIndeterminate: "Could not be verified",
      verdictUnchanged: "None",
      verdictRestored: "Changed, then restored",
      inspectLaterRevisions: "Revisions after signing",
      verdictPermitted: "Permitted",
      verdictForbidden: "Not permitted",
      inspectRevocation: "Revocation",
      revocationGood: "Not revoked",
      revocationRevoked: "Revoked",
      inspectLongTerm: "Long-term validation",
      longTermEnabled: "Enabled",
      longTermNotEnabled: "Not enabled",
      longTermUntil: "Provable until {date}",
      longTermNoTimestamp: "No timestamp you trust",
      longTermUntrusted: "Not trusted: {name}",
      longTermNoAnswer: "No revocation answer: {name}",
      longTermRevoked: "Revoked: {name}",
      longTermUnnamed: "unnamed certificate",
      longTermAdd: "Add verification information",
      longTermAdding: "Adding…",
      longTermAddFailed: "The verification information could not be added.",
      longTermAddUnreachable: "A certificate authority did not answer. Try again."
    }
  }
}, As = {
  de: () => import("./de-C4VFIcNS-CL8BPvYW.js").then((e) => e.de),
  fr: () => import("./fr-7FliZDW4-DhVuIfsa.js").then((e) => e.fr),
  es: () => import("./es-Db7oaBEt-DYCkjba9.js").then((e) => e.es),
  it: () => import("./it-BAYQPCbT-CeZXxyV1.js").then((e) => e.it),
  nl: () => import("./nl-pKvBRBGA-deymP8jO.js").then((e) => e.nl),
  pt: () => import("./pt-l3x91BdW-DKdHzy_w.js").then((e) => e.pt),
  pl: () => import("./pl-g7iP6i_W-BgK7izUZ.js").then((e) => e.pl),
  sv: () => import("./sv-BhEI07Mf-D7psanyy.js").then((e) => e.sv),
  ja: () => import("./ja-zqwEUhlH-BomUY4Il.js").then((e) => e.ja),
  "zh-CN": () => import("./zh-cn-DHxYnm2O-Zjn6aK0H.js").then((e) => e.zhCN),
  "zh-TW": () => import("./zh-tw-B5JJy7IJ-osykxNSk.js").then((e) => e.zhTW),
  ko: () => import("./ko-CI3F0Ijt-BnqFPW_6.js").then((e) => e.ko),
  ar: () => import("./ar-CLDbXcp9-6fWO4YD7.js").then((e) => e.ar),
  he: () => import("./he-rpeH2lrV-BR4IPHcm.js").then((e) => e.he)
}, ld = () => typeof navigator < "u" ? navigator.languages ?? [] : [], Is = (e, t, n = "en") => Zo(t, e !== "auto" ? [e] : ld()) ?? n, Dv = (e) => [...e !== "auto" ? [e] : [], ...ld()];
function $v(e) {
  try {
    return new Intl.Locale(e).region;
  } catch {
    return;
  }
}
function zv(e, t, n) {
  const o = n.find((r) => $v(r) !== void 0 && Zo(t, [r]) === e);
  try {
    return Intl.getCanonicalLocales(o ?? e)[0];
  } catch {
    return;
  }
}
const Fv = (e, t) => e === void 0 ? "en" : Zo(t, [e]), oa = (e) => typeof e == "object" && e !== null;
function Do(e, t) {
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) {
    const a = o.split(".");
    let s = n;
    for (let c = 0; c < a.length - 1; c++) {
      const p = s[a[c]];
      s = s[a[c]] = oa(p) ? { ...p } : {};
    }
    const l = a[a.length - 1], d = s[l];
    s[l] = typeof r == "string" ? r : Do(oa(d) ? d : {}, r);
  }
  return n;
}
const uo = (e, t) => t ? {
  ...e,
  translations: Do(e.translations, t)
} : e, Lr = (e) => typeof e == "function", Bv = (e) => oa(e.default) ? e.default : e;
function Kv(e) {
  const t = e.filter((o) => !Lr(o)).reduce((o, r) => Do(o ?? {}, r), void 0);
  return e.some(Lr) ? {
    words: t,
    load: () => Promise.all(e.map((o) => Lr(o) ? o().then(Bv) : Promise.resolve(o))).then((o) => o.reduce(Do, {}))
  } : {
    words: t,
    load: void 0
  };
}
const Uv = /* @__PURE__ */ new Set([
  "Adlm",
  "Arab",
  "Aran",
  "Hebr",
  "Mand",
  "Mend",
  "Nkoo",
  "Rohg",
  "Samr",
  "Syrc",
  "Thaa",
  "Yezi"
]);
function Hv(e) {
  try {
    const { script: t } = new Intl.Locale(e).maximize();
    return t !== void 0 && Uv.has(t) ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
}
function jv(e) {
  try {
    return new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
  } catch {
    return e;
  }
}
function Gv(e = {}) {
  const t = ["en", ...Object.keys(As)], n = (d) => t.find((c) => c.toLowerCase() === d.toLowerCase()), o = /* @__PURE__ */ new Map();
  for (const [d, c] of Object.entries(e)) {
    const p = n(d) ?? d;
    o.set(p, [...o.get(p) ?? [], c]);
  }
  const r = new Map([...o].map(([d, c]) => [d, Kv(c)])), a = r.get("en"), s = [uo(Ns, a?.words)], l = {};
  if (a?.load) {
    const d = a.load;
    l.en = () => d().then((c) => uo(Ns, c));
  }
  for (const [d, c] of Object.entries(As)) {
    const p = r.get(d), f = p?.load, u = p?.words;
    l[d] = f ? () => Promise.all([c(), f()]).then(([m, g]) => uo(m, g)) : u ? () => c().then((m) => uo(m, u)) : c;
  }
  for (const [d, { words: c, load: p }] of r) {
    if (n(d) !== void 0) continue;
    const f = {
      code: d,
      name: jv(d),
      direction: Hv(d)
    };
    p ? l[d] = () => p().then((u) => ({
      ...f,
      translations: u
    })) : s.push({
      ...f,
      translations: c ?? {}
    });
  }
  return {
    locales: s,
    loaders: l,
    codes: [.../* @__PURE__ */ new Set([...t, ...o.keys()])]
  };
}
const cd = ye(void 0);
function Wv({ locale: e, children: t }) {
  const n = Io((a) => a.locale), o = Io((a) => a.locales), r = z(() => zv(n, o.map((a) => a.code), Dv(e)), [
    n,
    o,
    e
  ]);
  return /* @__PURE__ */ i(cd.Provider, {
    value: r,
    children: t
  });
}
function Wx() {
  return Y(cd);
}
const Vv = {
  top: !1,
  right: !1,
  bottom: !1,
  left: !1
}, po = 1;
function dd(e, t) {
  const n = e.right > 0 && e.left < t.width, o = e.bottom > 0 && e.top < t.height;
  return {
    top: n && e.top <= po && e.bottom > 0,
    right: o && e.right >= t.width - po && e.left < t.width,
    bottom: n && e.bottom >= t.height - po && e.top < t.height,
    left: o && e.left <= po && e.right > 0
  };
}
const qv = (e, t) => e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left, Yv = {
  top: "paddingTop",
  right: "paddingRight",
  bottom: "paddingBottom",
  left: "paddingLeft"
};
function ud(e, t = [
  "top",
  "right",
  "bottom",
  "left"
]) {
  const n = {};
  for (const o of t) e[o] && (n[Yv[o]] = `env(safe-area-inset-${o}, 0px)`);
  return n;
}
function pd(e) {
  const { clientWidth: t, clientHeight: n } = e.ownerDocument.documentElement;
  return {
    width: t,
    height: n
  };
}
const Xa = { popover: "manual" }, fd = "text-fg m-0 overflow-clip border-0 bg-transparent", Xv = "data-epdf-focus-root", ra = (e) => e.getRootNode().fullscreenElement === e;
function Zv(e) {
  for (let t = e; t; ) {
    if (ra(t)) return !0;
    t = t.parentElement ?? t.getRootNode().host ?? null;
  }
  return !1;
}
function Jv(e, t) {
  e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
  const n = e.getBoundingClientRect();
  (Math.abs(n.left - t.left) > 0.5 || Math.abs(n.top - t.top) > 0.5) && (e.style.left = `${2 * t.left - n.left}px`, e.style.top = `${2 * t.top - n.top}px`);
}
function md(e, t) {
  const n = e.parentElement?.closest("[data-embedpdf-root]") ?? null;
  typeof e.showPopover == "function" && e.showPopover();
  let o = "";
  const r = () => {
    const f = pd(e), u = n?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
      right: f.width,
      bottom: f.height
    }, m = Math.max(0, u.left), g = Math.max(0, u.top), h = {
      left: m,
      top: g,
      width: Math.max(0, Math.min(f.width, u.right) - m),
      height: Math.max(0, Math.min(f.height, u.bottom) - g)
    }, w = `${h.left},${h.top},${h.width},${h.height},${f.width},${f.height}`;
    w !== o && (o = w, Jv(e, h), t?.(dd(u, f)));
  };
  r();
  const a = new ResizeObserver(r);
  n && a.observe(n);
  const s = qo(r), l = e.ownerDocument, d = () => {
    if (typeof e.showPopover != "function" || !e.matches(":popover-open")) return;
    const f = Rn(l);
    e.hidePopover(), e.showPopover(), f && f !== Rn(l) && f.focus({ preventScroll: !0 });
  }, c = () => {
    n && Zv(n) && d();
  }, p = (f) => {
    f.newState === "open" && d();
  };
  return l.addEventListener("fullscreenchange", c), n?.addEventListener("toggle", p), () => {
    l.removeEventListener("fullscreenchange", c), n?.removeEventListener("toggle", p), s(), a.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function sr(e, t) {
  const n = e.ownerDocument, o = Rn(n), r = (l) => {
    l.key !== "Escape" || l.defaultPrevented || (l.preventDefault(), l.stopPropagation(), t.onEscape());
  };
  e.addEventListener("keydown", r);
  let a = null;
  t.trap === !1 ? _f(e, t.initialFocus) : a = xf(e, {
    initialFocus: t.initialFocus,
    returnFocus: !1
  });
  const s = () => {
    a?.(), a = null, e.removeEventListener("keydown", r);
  };
  return {
    standDown: s,
    release: () => {
      s();
      const l = Rn(n), d = l === null || e.contains(l) || l.hasAttribute("data-epdf-focus-root");
      o?.isConnected && d && o.focus();
    }
  };
}
const hd = ye("top"), Xn = hd.Provider;
function Za() {
  return Y(hd);
}
function gd(e, t, n = "start", o = "above") {
  return e === "start" || e === "end" ? `${e === "start" == (t === "ltr") ? "right" : "left"}-${n}` : `${e === "bottom" || e === "float-bottom" || e === "selection" && o === "above" ? "top" : "bottom"}-${n === "start" == (t === "ltr") ? "start" : "end"}`;
}
function bd(e) {
  return e === "ltr" ? "right-start" : "left-start";
}
function Qv(e, t, n = !1, o = "above") {
  return (n ? bd(t) : gd(e, t, "start", o)).split("-")[0];
}
function vd(e) {
  return e === "ltr" ? {
    open: "ArrowRight",
    close: "ArrowLeft"
  } : {
    open: "ArrowLeft",
    close: "ArrowRight"
  };
}
const $o = (e) => {
  const t = e.getBoundingClientRect();
  return {
    x: t.left,
    y: t.top,
    width: t.width,
    height: t.height
  };
}, wd = (e) => e.closest("[data-placement]")?.getAttribute("data-placement")?.startsWith("bottom") ? "below" : "above";
function yd(e, t, n, o) {
  const r = Rl(e, "client");
  if (!r) return;
  const { left: a, top: s } = kf(t, n, o, {
    size: {
      width: e.offsetWidth,
      height: e.offsetHeight
    },
    view: r
  });
  e.style.left = `${a}px`, e.style.top = `${s}px`;
  const l = e.getBoundingClientRect();
  (Math.abs(l.left - a) > 0.5 || Math.abs(l.top - s) > 0.5) && (e.style.left = `${2 * a - l.left}px`, e.style.top = `${2 * s - l.top}px`);
}
let Jt = null, Ls = Number.NEGATIVE_INFINITY;
const Rs = (e) => e.pointerType === "touch";
function e0(e, t, n) {
  let o = null, r = !1, a = !1, s = !1, l = !1, d, c;
  const p = { hide: () => h() }, f = () => {
    clearTimeout(d), clearTimeout(c);
  }, u = () => e.getAttribute("aria-expanded") === "true", m = () => Jt !== null || Date.now() - Ls < 300, g = (M) => {
    if (f(), !(o === M || o === "pointer")) {
      if (o === null) {
        if (t.canShow && !t.canShow()) return;
        Jt !== p && Jt?.hide(), Jt = p, n.addEventListener("keydown", x, !0);
      }
      o = M, t.show(M);
    }
  }, h = () => {
    f(), o !== null && (o = null, Jt === p && (Jt = null), Ls = Date.now(), n.removeEventListener("keydown", x, !0), t.hide());
  }, w = () => {
    clearTimeout(c), c = setTimeout(h, 100);
  }, b = (M) => {
    Rs(M) || (r = !0, clearTimeout(c), !(l || u()) && (o !== null || m() ? g("pointer") : d = setTimeout(() => g("pointer"), 500)));
  }, v = (M) => {
    Rs(M) || (r = !1, clearTimeout(d), !s && (l = !1, o !== null && !a && w()));
  }, _ = () => {
    e.matches(":focus-visible") && (s = !0, !l && !u() && g("focus"));
  }, P = () => {
    s = !1, !(r || a) && (l = !1, h());
  }, S = () => {
    l = !0, h();
  }, x = (M) => {
    M.key === "Escape" && (l = !0, h());
  };
  return e.addEventListener("pointerenter", b), e.addEventListener("pointerleave", v), e.addEventListener("focus", _), e.addEventListener("blur", P), e.addEventListener("pointerdown", S), {
    enterTooltip() {
      a = !0, clearTimeout(c);
    },
    leaveTooltip() {
      a = !1, !r && !s && w();
    },
    detach() {
      e.removeEventListener("pointerenter", b), e.removeEventListener("pointerleave", v), e.removeEventListener("focus", _), e.removeEventListener("blur", P), e.removeEventListener("pointerdown", S), h();
    }
  };
}
const t0 = 6, n0 = '[inert], [aria-hidden="true"]', o0 = "bg-tooltip text-tooltip-fg m-0 max-w-64 overflow-visible rounded-sm border border-transparent px-2 py-1 text-start text-xs font-normal leading-4 tracking-normal normal-case whitespace-normal shadow-md transition-opacity duration-100 starting:opacity-0 motion-reduce:transition-none", Ds = (e) => e.label !== "" && (!e.labelShown || !!e.shortcut || !!e.reason), r0 = (e) => e !== null && (e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight);
function Se(e, t = {}) {
  const [n, o] = C(null), [r, a] = C(null), s = k(null), l = Za(), d = et(), c = t.clipped !== void 0 && e !== null && !Ds(e), p = e !== null && (Ds(e) || c && e.label !== ""), f = k(t.clipped);
  f.current = t.clipped, L(() => {
    if (!n || !p || n.closest(n0)) return;
    const g = n.ownerDocument.defaultView ?? n.ownerDocument, h = e0(n, {
      show: a,
      hide: () => a(null),
      canShow: c ? () => r0(f.current?.(n) ?? null) : void 0
    }, g);
    return s.current = h, () => {
      s.current = null, h.detach();
    };
  }, [
    n,
    p,
    c
  ]);
  const u = p && e !== null && r !== null && n !== null, m = u && (e.labelShown === !0 || t.clipped !== void 0 || n.getAttribute("aria-label") === e.label);
  return {
    trigger: {
      ref: o,
      "aria-describedby": u && (!m || e.shortcut || e.reason) ? d : void 0
    },
    element: u ? /* @__PURE__ */ i(a0, {
      id: d,
      button: n,
      content: e,
      named: m,
      interactive: r === "pointer",
      placement: () => Qv(l, Ma(n), t.inMenu === !0, l === "selection" ? wd(n) : void 0),
      timing: s
    }) : null
  };
}
function Zn({ content: e, options: t, children: n }) {
  const o = Se(e, t);
  return /* @__PURE__ */ i(D, { children: [n(o.trigger), o.element] });
}
function _d({ label: e, reason: t, inMenu: n, ...o }) {
  const r = Se({
    label: e,
    reason: t
  }, { inMenu: n });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    type: "button",
    "aria-label": e,
    ...o,
    ...r.trigger
  }), r.element] });
}
function a0({ id: e, button: t, content: n, named: o, interactive: r, placement: a, timing: s }) {
  const l = k(null), d = k(a);
  return d.current = a, L(() => {
    const c = l.current;
    if (!c) return;
    typeof c.showPopover == "function" && c.showPopover();
    const p = () => yd(c, $o(t), d.current(), t0);
    p();
    const f = new ResizeObserver(p);
    f.observe(c), f.observe(t);
    const u = qo(p);
    return () => {
      u(), f.disconnect(), typeof c.hidePopover == "function" && c.matches(":popover-open") && c.hidePopover();
    };
  }, [t]), /* @__PURE__ */ i("div", {
    ref: l,
    ...Xa,
    id: e,
    role: "tooltip",
    part: "tooltip",
    className: `${o0} ${r ? "pointer-events-auto" : "pointer-events-none"}`,
    style: {
      position: "fixed",
      right: "auto",
      bottom: "auto",
      fontFamily: "var(--epdf-font)"
    },
    onPointerEnter: () => s.current?.enterTooltip(),
    onPointerLeave: () => s.current?.leaveTooltip(),
    children: [
      /* @__PURE__ */ i("span", {
        className: "flex items-baseline gap-2",
        children: [
          /* @__PURE__ */ i("span", {
            "aria-hidden": o || void 0,
            children: n.label
          }),
          " ",
          n.shortcut && /* @__PURE__ */ i("kbd", {
            className: "opacity-75 [font-variant-emoji:text]",
            style: { fontFamily: "inherit" },
            children: n.shortcut
          })
        ]
      }),
      " ",
      n.reason && /* @__PURE__ */ i("span", {
        className: "mt-0.5 block opacity-80",
        children: n.reason
      })
    ]
  });
}
async function xd(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`${e}: HTTP ${t.status}`);
  return new Uint8Array(await t.arrayBuffer());
}
async function Ja(e, t) {
  if (e.data) return new Uint8Array(e.data);
  if (!e.url) throw new Error(`[embedpdf] ${t} has no url or data`);
  return xd(e.url);
}
const nn = "embedpdf-standard", i0 = "standard";
function s0(e) {
  const t = `${i0}:`;
  return e.startsWith(t) ? `${nn}:${e.slice(t.length)}` : e;
}
function l0(e) {
  return Zo(Rm, [e, ...typeof navigator < "u" ? navigator.languages ?? [] : []]) ?? "en";
}
const c0 = (e, t) => t ? xd(t.replace("{locale}", e)) : Dm(e), $s = /* @__PURE__ */ new WeakMap();
function d0(e, t, n) {
  if (n === !1) return Promise.resolve();
  const o = typeof n == "string" ? n : void 0, r = $s.get(e);
  if (r?.locale === t) return r.promise;
  const s = (async () => {
    await r?.promise.catch(() => {
    });
    const l = e.getLibrary(nn);
    l?.locale !== t && (r && !l || (l && await e.deleteLibrary(nn), await e.importLibrary(await c0(t, o), { id: nn })));
  })();
  return $s.set(e, {
    locale: t,
    promise: s
  }), s;
}
const zs = /* @__PURE__ */ new WeakMap();
function u0(e, t) {
  let n = zs.get(e);
  n || zs.set(e, n = /* @__PURE__ */ new Map());
  const o = n, r = (a) => {
    const s = o.get(a.id);
    if (s) return s;
    const l = (async () => {
      if (e.getLibrary(a.id)) return;
      const d = await Ja(a, `stamp library "${a.id}"`);
      await e.importLibrary(d, { id: a.id });
    })().catch((d) => {
      throw o.delete(a.id), d;
    });
    return o.set(a.id, l), l;
  };
  return Promise.all(t.map(r)).then(() => {
  });
}
const zo = typeof indexedDB > "u" ? null : Sf("embedpdf-stamps", { storeName: "libraries" }), Rr = /* @__PURE__ */ new WeakMap(), Fs = /* @__PURE__ */ new WeakSet(), Fo = (e) => {
  if (!zo) return Promise.resolve(!1);
  let t = Rr.get(e);
  return t || (t = hm(e, zo).then(() => !0, (n) => (Rr.delete(e), Fs.has(e) || (Fs.add(e), console.warn("[embedpdf] the browser did not give access to its stored stamp libraries. While it does not, the ones made on this page last until it closes:", n)), !1)), Rr.set(e, t)), t;
}, p0 = (e, t) => ({
  list: () => e.list(),
  put: async (n, o) => {
    await Fo(t) && await e.put(n, o);
  },
  delete: async (n) => {
    await Fo(t) && await e.delete(n);
  }
});
function f0() {
  const e = ja(), { libraries: t } = rd();
  return T(() => {
    Fo(e).then(() => u0(e, t ?? [])).catch((o) => console.error("[embedpdf] stamp libraries failed:", o));
    const n = [nn, ...(t ?? []).map((o) => o.id)];
    return zo ? mm(e, p0(zo, e), { except: n }) : void 0;
  }, [e]), null;
}
function m0(e) {
  const { shownSummary: t } = e, n = t === "valid" || t === "valid-untrusted";
  return e.invalidationPredicted && n ? "invalid-once-saved" : t === "valid-untrusted" && e.trust === "unknown" ? "valid-unchecked" : t;
}
const h0 = (e) => m0({
  shownSummary: e.shownSummary,
  invalidationPredicted: e.invalidationPredicted,
  trust: e.decidedBy.trust
}), Vx = {
  valid: "demo.verdictValid",
  "valid-untrusted": "demo.verdictValidUntrusted",
  "valid-unchecked": "demo.verdictValidUnchecked",
  invalid: "demo.verdictInvalid",
  "invalid-once-saved": "demo.verdictWillInvalidate",
  indeterminate: "demo.verdictIndeterminate"
}, g0 = {
  valid: "demo.documentVerdictValid",
  "valid-untrusted": "demo.documentVerdictValidUntrusted",
  "valid-unchecked": "demo.documentVerdictValidUnchecked",
  invalid: "demo.documentVerdictInvalid",
  "invalid-once-saved": "demo.documentVerdictWillInvalidate",
  indeterminate: "demo.documentVerdictIndeterminate"
}, b0 = {
  valid: "text-green-600",
  "valid-untrusted": "text-amber-600",
  "valid-unchecked": "text-amber-600",
  invalid: "text-red-600",
  "invalid-once-saved": "text-amber-600",
  indeterminate: "text-fg-muted"
}, kd = (e, ...t) => [e, ...t].every((n) => n === "valid"), Bs = (e) => e.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
function v0(e, t) {
  const n = t?.signerName ?? null, o = e.kind === "timestamp", r = [];
  if (t && n) {
    const l = o ? "timestamp-authority" : "signed-by", d = kd(t.summary, t.persistedSummary) ? l : "certificate-holder";
    r.push({
      kind: d,
      name: n
    });
  }
  if (o) return r;
  const a = e.signer.name?.trim() ?? "", s = !n || Bs(a) !== Bs(n);
  return a && s && r.push({
    kind: "stated-in-pdf",
    name: a
  }), r;
}
function qx(e, t) {
  return e.kind === "timestamp" || !t ? null : kd(t.summary) ? t.authorityName : null;
}
const w0 = 0.5;
function y0(e, t, n) {
  if (e.length === 0) return null;
  if (n >= 500) {
    const o = e.filter((r) => r < t - 1);
    return o.length > 0 ? o[o.length - 1] : null;
  }
  return n <= -500 ? e.find((o) => o > t + 1) ?? e[e.length - 1] : t < e[0] / 2 ? null : e.reduce((o, r) => Math.abs(r - t) < Math.abs(o - t) ? r : o);
}
function Ks(e) {
  const t = Math.max(0, Math.round(e - 40)), n = Math.min(t, Math.round(e * w0));
  return n < t ? [n, t] : [t];
}
const _0 = 'button, a[href], input, select, textarea, [role="tab"], [contenteditable]:not([contenteditable="false"])', Qa = "bg-black/30 transition-opacity duration-200 starting:opacity-0", Sd = () => {
}, Md = ye(Sd), Od = Md.Provider;
function x0() {
  return Y(Md);
}
const k0 = (e, t) => e.composedPath().some((n) => n instanceof Element && n !== t && n.matches('[aria-modal="true"]')), S0 = (e) => Object.fromEntries(Object.entries(e ?? {}).map(([t, n]) => [`data-${t}`, n])), M0 = 8;
function Pd({ label: e, onClose: t, size: n = "content", list: o = !1, trapFocus: r = !0, header: a, width: s, part: l, data: d, children: c }) {
  const p = k(null), f = k(null), u = k(null), m = k(t);
  m.current = t;
  const g = k(0), h = k(null), w = () => n === "panel" ? Ks(p.current?.offsetHeight ?? 0) : [u.current?.offsetHeight ?? 0], b = (S, x) => {
    const M = u.current;
    if (!M || x.length === 0) return;
    const O = x[0], E = x[x.length - 1];
    n === "panel" && (M.style.height = `${Math.min(E, Math.max(O, S))}px`);
    const R = Math.max(0, O - S);
    M.style.translate = R > 0 ? `0 ${R}px` : "", f.current && (f.current.style.opacity = R > 0 ? `${Math.max(0, 1 - R / O)}` : "");
  };
  L(() => {
    const S = p.current, x = u.current;
    if (!S || !x) return;
    const M = md(S, (R) => {
      const F = ud(R, [
        "right",
        "bottom",
        "left"
      ]);
      if (x.style.paddingLeft = F.paddingLeft ?? "", x.style.paddingRight = F.paddingRight ?? "", x.style.paddingBottom = F.paddingBottom ?? "", x.style.maxHeight = `${Math.max(0, S.offsetHeight - 40)}px`, n === "panel" && !h.current) {
        const ee = Ks(S.offsetHeight);
        b(ee[Math.min(g.current, ee.length - 1)], ee);
      }
    }), O = r ? sr(x, { onEscape: () => m.current() }) : null, E = Oa(S, (R) => {
      k0(R, x) || m.current();
    });
    return () => {
      E(), O?.release(), M();
    };
  }, []);
  const v = (S) => {
    if (S.pointerType === "mouse" && S.button !== 0 || S.target.closest(_0)) return;
    const x = u.current;
    if (!x) return;
    S.currentTarget.setPointerCapture(S.pointerId);
    const M = x.offsetHeight;
    h.current = {
      pointerId: S.pointerId,
      startY: S.clientY,
      startHeight: M,
      heights: w(),
      samples: [{
        t: S.timeStamp,
        x: S.clientX,
        y: S.clientY
      }],
      height: M
    }, p.current?.setAttribute("data-dragging", "");
  }, _ = (S) => {
    const x = h.current;
    !x || x.pointerId !== S.pointerId || (x.height = x.startHeight - (S.clientY - x.startY), x.samples.push({
      t: S.timeStamp,
      x: S.clientX,
      y: S.clientY
    }), x.samples.length > M0 && x.samples.shift(), b(x.height, x.heights));
  }, P = (S) => {
    const x = h.current;
    if (!x || x.pointerId !== S.pointerId) return;
    h.current = null, p.current?.removeAttribute("data-dragging");
    const M = S.type === "pointercancel", O = M ? 0 : Mf(x.samples, S.timeStamp)?.vy ?? 0, E = M ? x.heights[g.current] : y0(x.heights, x.height, O);
    if (E === null) {
      m.current();
      return;
    }
    g.current = Math.max(0, x.heights.indexOf(E)), b(E, x.heights);
  };
  return /* @__PURE__ */ i("div", {
    ref: p,
    ...Xa,
    "data-epdf-layer": "",
    className: `${fd} p-0 open:flex open:flex-col open:justify-end`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      ref: f,
      "aria-hidden": "true",
      className: `absolute inset-0 ${Qa} in-data-dragging:transition-none`,
      onClick: () => m.current()
    }), /* @__PURE__ */ i("div", {
      ref: u,
      role: r ? "dialog" : void 0,
      "aria-modal": r ? !0 : void 0,
      "aria-label": r ? e : void 0,
      part: l,
      ...S0(d),
      "data-epdf-sheet": "",
      className: `border-border-subtle bg-elevated starting:translate-y-full in-data-dragging:transition-none relative flex shrink-0 flex-col rounded-t-2xl border-t shadow-2xl transition-[translate,height] duration-200 ease-out motion-reduce:transition-none ${s === void 0 ? "w-full" : "max-w-full self-center border-x"}`,
      style: s === void 0 ? void 0 : { width: s },
      children: [/* @__PURE__ */ i("div", {
        className: "shrink-0 touch-pan-x select-none",
        onPointerDown: v,
        onPointerMove: _,
        onPointerUp: P,
        onPointerCancel: P,
        children: [/* @__PURE__ */ i("div", {
          "data-epdf-sheet-handle": "",
          className: "flex h-6 cursor-grab items-center justify-center active:cursor-grabbing",
          children: /* @__PURE__ */ i("span", { className: "bg-border-strong h-1 w-10 rounded-full" })
        }), a]
      }), /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-contain",
        children: /* @__PURE__ */ i(Od, {
          value: o ? () => m.current() : Sd,
          children: c
        })
      })]
    })]
  });
}
const O0 = (e, t) => Nu(e, t, zm), P0 = [];
function ei(e) {
  const t = H(Ea), n = Me(), o = z(() => e ? _a(e) : null, [e]), r = pe(
    () => o ? Eu(o, (a) => t.resolveCommand(a, n ?? void 0)) : P0,
    O0
  );
  return z(
    () => r.length === 0 ? null : {
      groups: r,
      // A failing command reports itself through the commands' onExecutionFailed.
      execute: (a) => void t.execute(a, { documentId: n ?? void 0 }).catch(() => {
      })
    },
    [r, t, n]
  );
}
function Us({
  k: e,
  orientation: t,
  onLength: n,
  children: o
}) {
  const r = k(null);
  return L(
    () => r.current ? $l(r.current, t, (a) => n(e, a)) : void 0,
    [e, t, n]
  ), /* @__PURE__ */ i("span", { ref: r, style: { display: "inline-flex", flexShrink: 0 }, children: o });
}
function C0({
  name: e,
  k: t,
  orientation: n,
  grow: o,
  onLength: r,
  children: a
}) {
  const s = k(null);
  return L(() => {
    const l = s.current;
    if (!l) return;
    const d = (c) => r(t, c);
    return o ? Tf(l, n, d) : $l(l, n, d);
  }, [t, n, o, r]), /* @__PURE__ */ i(
    "slot",
    {
      ref: s,
      name: e,
      style: {
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        flexGrow: o ? 1 : 0
      },
      children: a
    }
  );
}
const T0 = (e) => ({
  position: "absolute",
  left: 0,
  top: 0,
  height: 0,
  overflow: "hidden",
  visibility: "hidden",
  pointerEvents: "none",
  display: "flex",
  whiteSpace: "nowrap",
  ...e === "vertical" ? { flexDirection: "column", alignItems: "flex-start" } : null
}), Hs = { [Dl]: "" }, E0 = { display: "contents" }, N0 = (e) => ({
  display: "flex",
  flexDirection: e === "vertical" ? "column" : "row",
  alignItems: "center",
  flex: "1 0 auto"
}), Cd = jn("toolbar-surface"), un = jn("toolbar-border"), ti = jn("toolbar-active"), A0 = (e, t, n) => /* @__PURE__ */ i(
  "button",
  {
    type: "button",
    onClick: n,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? e.active : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? e.active : void 0,
    title: e.label,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "4px 8px",
      whiteSpace: "nowrap",
      color: "inherit",
      font: "inherit",
      background: e.active ? ti : "transparent",
      border: `1px solid ${un}`,
      borderRadius: 4,
      cursor: e.enabled ? "pointer" : "default",
      opacity: e.enabled ? 1 : 0.4
    },
    children: e.label
  }
);
function I0({ orientation: e }) {
  return /* @__PURE__ */ i(
    "span",
    {
      style: { ...e === "vertical" ? { height: 1 } : { width: 1 }, alignSelf: "stretch", background: "currentColor", opacity: 0.2 }
    }
  );
}
const Td = (e, t) => /* @__PURE__ */ i(
  "button",
  {
    type: "button",
    onClick: t,
    "aria-haspopup": "menu",
    "aria-expanded": e,
    title: "More",
    style: {
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 8px",
      color: "inherit",
      font: "inherit",
      border: `1px solid ${un}`,
      borderRadius: 4,
      background: e ? ti : "transparent",
      cursor: "pointer"
    },
    children: "⋯"
  }
), L0 = (e) => e === "vertical" ? { top: 0, insetInlineStart: "100%" } : { top: "100%", insetInlineEnd: 0 };
function ni({
  view: e,
  orientation: t
}) {
  const n = k(null), o = k(e.close);
  return o.current = e.close, L(() => {
    const r = n.current;
    if (!e.isOpen || !r) return;
    const a = r.parentElement ?? r, s = Cf(a).find((c) => !r.contains(c)) ?? null, l = Oa(a, () => o.current()), d = Pa(r, { trigger: s, close: () => o.current() });
    return () => {
      l(), d();
    };
  }, [e.isOpen]), e.isOpen ? /* @__PURE__ */ i(
    "div",
    {
      ref: n,
      role: "menu",
      style: {
        position: "absolute",
        ...L0(t),
        zIndex: 41,
        minWidth: 200,
        padding: 4,
        background: Cd,
        border: `1px solid ${un}`,
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)"
      },
      children: e.sections.map((r, a) => /* @__PURE__ */ i(D, { children: [
        a > 0 && /* @__PURE__ */ i("div", { style: { height: 1, background: un, margin: "4px 0" } }),
        r.rows.map((s) => {
          const l = e.resolve(s.command);
          if (!l) return null;
          const d = s.kind === "submenu";
          return /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              role: r.role === "radio" ? "menuitemradio" : "menuitem",
              "aria-checked": r.role === "radio" ? l.active : void 0,
              disabled: !l.enabled,
              tabIndex: -1,
              onClick: () => {
                e.execute(s.command), d || e.close();
              },
              style: {
                display: "flex",
                width: "100%",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                padding: "6px 8px",
                border: "none",
                color: "inherit",
                font: "inherit",
                background: "transparent",
                cursor: l.enabled ? "pointer" : "default",
                opacity: l.enabled ? 1 : 0.4,
                whiteSpace: "nowrap"
              },
              children: [
                /* @__PURE__ */ i("span", { children: [
                  l.active && r.role === "radio" ? "• " : "",
                  l.label
                ] }),
                d ? /* @__PURE__ */ i("span", { children: "▸" }) : null
              ]
            },
            s.command
          );
        })
      ] }, a))
    }
  ) : null;
}
function R0({
  view: e,
  orientation: t
}) {
  if (e.collapse === "select") {
    const n = e.commands.find((o) => o.active);
    return /* @__PURE__ */ i(
      "select",
      {
        value: n?.id ?? "",
        onChange: (o) => e.execute(o.target.value),
        style: {
          padding: "4px 6px",
          font: "inherit",
          borderRadius: 4,
          border: `1px solid ${un}`,
          background: Cd
        },
        children: e.commands.map((o) => /* @__PURE__ */ i("option", { value: o.id, disabled: !o.enabled, children: o.label }, o.id))
      }
    );
  }
  return /* @__PURE__ */ i(D0, { view: e, orientation: t });
}
function D0({
  view: e,
  orientation: t
}) {
  const [n, o] = C(!1);
  return /* @__PURE__ */ i("span", { style: { position: "relative", display: "inline-flex" }, children: [
    Td(n, () => o((r) => !r)),
    /* @__PURE__ */ i(
      ni,
      {
        view: Hn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function $0({
  view: e,
  orientation: t
}) {
  const [n, o] = C(!1), r = e.commands.some((a) => a.active);
  return /* @__PURE__ */ i("span", { style: { position: "relative", display: "inline-flex" }, children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        onClick: () => o((a) => !a),
        "aria-haspopup": "menu",
        "aria-expanded": n,
        title: "More",
        style: {
          display: "inline-flex",
          alignItems: "center",
          padding: "4px 6px",
          color: "inherit",
          font: "inherit",
          border: `1px solid ${un}`,
          borderRadius: 4,
          // A hint that the active item is in here.
          background: n || r ? ti : "transparent",
          cursor: "pointer"
        },
        children: "▾"
      }
    ),
    /* @__PURE__ */ i(
      ni,
      {
        view: Hn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function z0({
  bar: e,
  orientation: t = "horizontal",
  gap: n = 8,
  separatorWidth: o = 1,
  "aria-label": r,
  className: a,
  style: s,
  renderCommand: l = A0,
  renderCustom: d,
  renderCollapsed: c,
  renderGroupTrigger: p,
  renderSeparator: f,
  renderOverflowTrigger: u = Td,
  renderOverflowMenu: m
}) {
  const g = ft(), h = H(Ea), w = Me(), b = t === "vertical", [, v] = Nt((N) => N + 1, 0);
  T(() => g.subscribe(v), [g]);
  const _ = k(null), [P, S] = C(0);
  L(
    () => _.current ? Of(_.current, t, S) : void 0,
    [t]
  );
  const [x] = C(Ef), [, M] = Nt((N) => N + 1, 0), O = z(
    () => (N, ce) => {
      x.report(t, N, ce) && M();
    },
    [x, t]
  ), E = k(null);
  L(() => {
    const N = _.current;
    if (!N) return;
    const ce = Pf(N, t);
    return E.current = ce, () => {
      ce.detach(), E.current = null;
    };
  }, [t]), L(() => E.current?.refresh());
  const R = (N) => h.resolveCommand(N, w ?? void 0), F = (N) => void h.execute(N, { documentId: w ?? void 0 }).catch(() => {
  }), ee = z(() => _a(e), [e]), le = Au({
    bar: ee,
    resolve: R,
    unregistered: Fm,
    execute: F,
    menuTarget: (N) => h.getMenuTarget(N),
    metrics: x.metrics(t, n, o),
    measureKey: Ti,
    containerLength: P,
    orientation: t
  }), [ne, _e] = C(!1);
  T(() => {
    le.hasOverflow || _e(!1);
  }, [le.hasOverflow]);
  const ke = (N) => N.kind === "custom" && !d?.[N.name], ve = (N, ce) => {
    switch (N.kind) {
      case "command":
        return l(N.command, N.variant, N.run);
      case "custom": {
        const J = () => N.terminal ? l(N.terminal, "icon", N.runTerminal) : null, Ie = d?.[N.name];
        if (Ie) {
          const Rt = Ie(N.variant, {
            layer: ce,
            measure: (it) => O(N.measureKey, it)
          });
          return Rt === void 0 ? J() : Rt;
        }
        return ce === "measure" ? null : /* @__PURE__ */ i(
          C0,
          {
            name: N.name,
            k: N.measureKey,
            orientation: t,
            grow: N.grow,
            onLength: O,
            children: J()
          }
        );
      }
      case "collapsed": {
        const J = c?.(N.view);
        return J === void 0 ? /* @__PURE__ */ i(R0, { view: N.view, orientation: t }) : J;
      }
      case "disclosure": {
        const J = p?.(N.view);
        return J === void 0 ? /* @__PURE__ */ i($0, { view: N.view, orientation: t }) : J;
      }
    }
  }, at = (N) => N.groups.map((ce, J) => /* @__PURE__ */ i(D, { children: [
    J > 0 && (f ? f() : /* @__PURE__ */ i(I0, { orientation: t })),
    ce.parts.map((Ie) => /* @__PURE__ */ i(
      "span",
      {
        ...Hs,
        style: Ie.kind === "custom" && Ie.grow ? N0(t) : E0,
        children: ve(Ie, "live")
      },
      Ie.key
    ))
  ] }, ce.id)), G = (N) => ({
    display: "flex",
    flexDirection: b ? "column" : "row",
    alignItems: "center",
    gap: n,
    flex: N.grows ? "1 0 auto" : "0 0 auto",
    ...N.spacing === "balance" ? b ? { marginTop: "auto", marginBottom: "auto" } : { marginLeft: "auto", marginRight: "auto" } : N.spacing === "gap" ? b ? { marginTop: n } : { marginInlineStart: n } : null
  }), fe = {
    sections: le.overflow,
    isOpen: ne,
    close: () => _e(!1),
    resolve: R,
    execute: F
  };
  return /* @__PURE__ */ i(
    "div",
    {
      ref: _,
      role: "toolbar",
      "aria-orientation": t,
      "aria-label": r,
      className: a,
      style: {
        position: "relative",
        display: "flex",
        flexDirection: b ? "column" : "row",
        alignItems: "center",
        ...s
      },
      children: [
        le.sections.map((N) => /* @__PURE__ */ i("div", { style: G(N), children: [
          at(N),
          N.name === "end" && le.hasOverflow && /* @__PURE__ */ i("span", { ...Hs, style: { position: "relative", display: "inline-flex" }, children: [
            u(ne, () => _e((ce) => !ce)),
            m ? m(fe) : /* @__PURE__ */ i(ni, { view: fe, orientation: t })
          ] })
        ] }, N.name)),
        /* @__PURE__ */ i("div", { "aria-hidden": !0, ...Ha, style: T0(t), children: [
          le.measured.filter((N) => !ke(N)).map((N) => {
            const ce = ve(N, "measure");
            return N.kind === "custom" && ce === null ? null : /* @__PURE__ */ i(
              Us,
              {
                k: N.measureKey,
                orientation: t,
                onLength: O,
                children: ce
              },
              N.measureKey
            );
          }),
          /* @__PURE__ */ i(
            Us,
            {
              k: Ti.overflowTrigger,
              orientation: t,
              onLength: O,
              children: u(!1, () => {
              })
            }
          )
        ] })
      ]
    }
  );
}
const Ed = {
  annotations: [
    "highlight",
    "markup",
    "drawing",
    "text",
    "notes",
    "links"
  ],
  shapes: [],
  stamps: [],
  comments: ["writing"],
  forms: ["filling", "building"],
  signatures: [
    "signing",
    "checking",
    "statusBar"
  ],
  redaction: [],
  measurement: [],
  pages: [],
  attachments: ["adding"],
  text: ["selection", "copy"],
  snapshots: [],
  search: [],
  thumbnails: [],
  outline: ["editing"],
  documents: [
    "open",
    "download",
    "print",
    "tabs"
  ]
}, F0 = [
  "forms.building",
  "signatures.statusBar",
  "redaction",
  "measurement",
  "snapshots"
], Nd = [
  "annotations",
  "shapes",
  "stamps",
  "comments.writing",
  "forms",
  "signatures.signing",
  "redaction",
  "measurement",
  "pages",
  "attachments.adding",
  "outline.editing"
], aa = (e, t) => e === t || e.startsWith(`${t}.`), B0 = (e) => Nd.every(e), K0 = {
  "annotations.highlight": ["highlight"],
  "annotations.markup": [
    "underline",
    "strikeout",
    "squiggly"
  ],
  "annotations.drawing": ["ink"],
  "annotations.text": ["free-text", "caret"],
  "annotations.notes": ["text"],
  "annotations.links": ["link"],
  shapes: [
    "square",
    "circle",
    "line",
    "polygon",
    "polyline"
  ],
  stamps: ["stamp"],
  redaction: ["redact"],
  measurement: [
    "line-dimension",
    "polyline-dimension",
    "polygon-dimension"
  ],
  "attachments.adding": ["file-attachment"],
  "forms.building": ["widget"]
}, U0 = {
  "forms.filling": [
    "text",
    "checkbox",
    "radio",
    "combobox",
    "listbox",
    "pushbutton"
  ],
  "signatures.signing": ["signature"]
};
function js(e, t) {
  const n = Object.keys(e), o = n.filter((r) => !t.some((a) => aa(r, a)));
  return o.length === n.length ? !0 : o.length === 0 ? !1 : o.flatMap((r) => e[r]);
}
const H0 = (e) => Ed[e] ?? [];
function j0(e) {
  if (!e) return [];
  const t = e === !0 ? [] : e.except, n = [], o = (r) => {
    if (t.some((s) => aa(r, s))) return;
    const a = H0(r);
    if (a.length === 0 || !t.some((s) => aa(s, r))) {
      n.push(r);
      return;
    }
    for (const s of a) o(`${r}.${s}`);
  };
  for (const r of Nd) o(r);
  return n;
}
const oi = (e) => {
  const t = e.indexOf(".");
  return t < 0 ? [e, void 0] : [e.slice(0, t), e.slice(t + 1)];
};
function Ad(e) {
  const t = new Map(Object.entries(Ed).map(([n, o]) => [n, [...o]]));
  for (const n of e) {
    const [o, r] = oi(n), a = t.get(o) ?? [];
    r !== void 0 && !a.includes(r) && a.push(r), t.set(o, a);
  }
  return t;
}
function Id({ features: e, disable: t, readOnly: n }, o) {
  const r = Ad(o), a = /* @__PURE__ */ new Map(), s = (c) => {
    let p = a.get(c);
    if (!p) {
      const f = r.get(c) ?? [];
      p = {
        on: !0,
        parts: new Map(f.map((u) => [u, !0]))
      }, a.set(c, p);
    }
    return p;
  }, l = (c) => {
    const p = [...c].sort(([f], [u]) => Number(f.includes(".")) - Number(u.includes(".")));
    for (const [f, u] of p) {
      const [m, g] = oi(f), h = s(m);
      if (g !== void 0) {
        h.parts.set(g, u);
        continue;
      }
      h.on = u;
      for (const w of h.parts.keys()) h.parts.set(w, u);
    }
  }, d = (c) => c.map((p) => [p, !1]);
  return l(d(F0)), l(d((t ?? []).filter((c) => !c.includes(":")))), l(Object.entries(e ?? {}).filter((c) => typeof c[1] == "boolean")), e?.["signatures.statusBar"] !== !0 && l([["signatures.statusBar", !1]]), l(d(j0(n))), [...r.keys(), ...a.keys()].filter((c, p, f) => f.indexOf(c) === p && a.has(c)).flatMap((c) => {
    const { on: p, parts: f } = a.get(c), u = [...f].filter(([, m]) => !m);
    return !p && u.length === f.size ? [c] : u.map(([m]) => `${c}.${m}`);
  });
}
function G0(e, t) {
  const n = Ad(t);
  return Object.keys(e ?? {}).filter((o) => {
    const [r, a] = oi(o), s = n.get(r);
    return !s || a !== void 0 && !s.includes(a);
  });
}
function W0(e, t = []) {
  const n = new Set((e.disable ?? []).filter((o) => o.includes(":")));
  return {
    disabledCategories: Id(e, t),
    disabledCommands: [...n]
  };
}
function V0(e, t = []) {
  const n = Id(e, t);
  return {
    editable: js(K0, n),
    fillable: js(U0, n)
  };
}
function Gs(e, t) {
  return e === !0 ? t : t === !0 ? e : e === !1 || t === !1 ? !1 : e.filter((n) => t.includes(n));
}
const Ws = (e, t) => typeof e == "boolean" || typeof t == "boolean" ? e === t : e.length === t.length && e.every((n, o) => n === t[o]);
function q0() {
  const e = Z(), t = sb(j(pt, (r) => r.getCurrentPage())), n = nt("measurement"), o = Se({ label: e("measurement.title") });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    part: Ae(n.isOpen),
    className: Be(n.isOpen),
    "aria-pressed": n.isOpen,
    onClick: () => n.toggle(),
    children: /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [/* @__PURE__ */ i(q, {
        name: "updateScale",
        size: 20,
        className: "me-1.5 shrink-0"
      }), /* @__PURE__ */ i("span", { children: [
        e("measurement.scale"),
        ":",
        " ",
        t?.measure?.subtype === "rectilinear" ? t.measure.ratio ?? e("measurement.custom") : e("measurement.unavailable")
      ] })]
    })
  }), o.element] });
}
function Y0() {
  const e = Z(), { files: t } = Ec();
  return /* @__PURE__ */ i("span", {
    className: "text-fg-muted whitespace-nowrap text-xs",
    children: e("attachments.count", { params: { count: t.length } })
  });
}
const ri = ye(null);
function X0({ children: e }) {
  const t = Me() ?? "", [n, o] = C(() => /* @__PURE__ */ new Map()), r = Ye((l) => o((d) => new Map(d).set(t, l)), [t]), a = n.get(t) ?? "", s = z(() => [a, r], [a, r]);
  return /* @__PURE__ */ i(ri.Provider, {
    value: s,
    children: e
  });
}
const Z0 = ["", () => {
}];
function Yx() {
  return Y(ri) ?? Z0;
}
function J0({ variant: e }) {
  const t = Z(), n = Y(ri);
  if (!n) return null;
  const [o, r] = n;
  return /* @__PURE__ */ i("div", {
    className: `relative ${e === "narrow" ? "w-24" : "w-36"}`,
    children: [/* @__PURE__ */ i("div", {
      className: "text-fg-muted pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2",
      children: /* @__PURE__ */ i(q, {
        name: "search",
        size: 14
      })
    }), /* @__PURE__ */ i("input", {
      type: "search",
      value: o,
      placeholder: t("outline.filter"),
      "aria-label": t("outline.filter"),
      onChange: (a) => r(a.target.value),
      className: "border-border bg-surface text-fg focus:border-accent focus:ring-accent w-full rounded-md border py-1 pe-2 ps-7 text-sm outline-none focus:ring-1"
    })]
  });
}
function Q0(e) {
  const t = e.listCurrentPages().map((n) => n.index + 1);
  return t.length ? {
    first: Math.min(...t),
    last: Math.max(...t)
  } : null;
}
const e1 = (e, t) => e?.first === t?.first && e?.last === t?.last;
function t1() {
  const e = Z(), t = re(pt), n = cn((P) => P.currentPageIndex + 1), o = cn((P) => P.pageCount), r = se(pt, Q0, null, e1), a = r !== null && r.last > r.first, s = a ? r.first : n, [l, d] = C(null), c = k(null), p = k(null), f = k(!1), u = l !== null, m = Se({ label: e("pageNumber.goToPage") }), g = m.trigger.ref, h = Ye((P) => {
    p.current = P, g(P);
  }, [g]);
  if (L(() => {
    u ? (c.current?.focus(), c.current?.select()) : f.current && (f.current = !1, p.current?.focus());
  }, [u]), o <= 1) return null;
  const w = () => {
    f.current = !0, d(null);
  }, b = () => {
    const P = Number.parseInt(l ?? "", 10);
    Number.isFinite(P) && t?.goToPage(Math.min(Math.max(P, 1), o) - 1), w();
  }, [v, _ = ""] = (a ? e("pageNumber.pages", { params: {
    first: "",
    last: r.last,
    total: o
  } }) : e("pageNumber.page", { params: {
    current: "",
    total: o
  } })).split("");
  return /* @__PURE__ */ i("span", {
    className: "text-fg-secondary flex whitespace-nowrap text-sm",
    children: u ? /* @__PURE__ */ i("span", {
      className: "block h-8 px-2 leading-8",
      children: [
        v,
        /* @__PURE__ */ i("input", {
          ref: c,
          type: "text",
          inputMode: "numeric",
          "aria-label": e("pageNumber.goToPage"),
          value: l,
          onChange: (P) => d(P.target.value.replace(/[^0-9]/g, "")),
          onKeyDown: (P) => {
            P.key === "Enter" ? (P.preventDefault(), b()) : P.key === "Escape" && (P.preventDefault(), w());
          },
          onBlur: () => d(null),
          style: { width: `${String(o).length + 1}ch` },
          className: "bg-hover ring-accent text-fg rounded text-center tabular-nums outline-none ring-1"
        }),
        _
      ]
    }) : /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
      ...m.trigger,
      ref: h,
      type: "button",
      onClick: () => d(String(s)),
      className: "hover:bg-hover hover:text-fg block h-8 cursor-pointer rounded-md px-2 tabular-nums leading-8",
      children: [
        v,
        s,
        _
      ]
    }), m.element] })
  });
}
function n1() {
  const e = Z(), t = ja(), { standard: n, quick: o } = rd(), { locale: r } = Io(), a = zc(), s = Me(), l = se(Yo, (u) => u.getActiveToolId(), null), d = ob((u) => u.armedAsset?.id ?? null), c = (o ?? []).map(s0), p = c.some((u) => u.startsWith(`${nn}:`));
  T(() => {
    p && Fo(t).then(() => d0(t, l0(r), n)).catch((u) => console.error("[embedpdf] quick stamps failed:", u));
  }, [
    t,
    r,
    p
  ]);
  const f = c.map((u) => a.find((m) => m.id === u)).filter((u) => !!u);
  return f.length === 0 || !s ? null : /* @__PURE__ */ i("div", {
    className: "flex items-center gap-1",
    role: "group",
    "aria-label": e("demo.quickStampsLabel"),
    children: f.map((u) => /* @__PURE__ */ i(o1, {
      asset: u,
      active: l === "stamp" && d === u.id,
      onArm: () => void t.armAsset(u.id).catch((m) => console.error("[embedpdf] arm failed", m))
    }, u.id))
  });
}
function o1({ asset: e, active: t, onArm: n }) {
  const o = ab(e.id), r = Se({
    label: e.label,
    labelShown: !o
  });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...r.trigger,
    type: "button",
    onClick: n,
    "aria-label": e.label,
    "aria-pressed": t,
    part: Ae(t),
    className: Be(t, !0),
    children: o ? /* @__PURE__ */ i("img", {
      src: o,
      alt: "",
      className: "h-[22px] w-auto max-w-24 object-contain",
      draggable: !1
    }) : /* @__PURE__ */ i("span", {
      className: "text-xs",
      children: e.label
    })
  }), r.element] });
}
const r1 = "signature:status";
function a1(e) {
  const [t] = v0(e.signature, e);
  return t?.kind === "signed-by" ? t.name : null;
}
const i1 = /* @__PURE__ */ new Set([
  "valid",
  "valid-untrusted",
  "valid-unchecked"
]), s1 = (e, t) => i1.has(t) && !e.coverage.complete && e.coverage.last.modifications.verdict === "permitted";
function l1({ compact: e = !1 }) {
  const t = Z(), n = Pb(), o = Ne(r1), r = Or((v) => v.documentVerdict), a = Or((v) => v.verdictsPending), s = Or((v) => v.validationFailed), [l, d] = C(!1);
  if (!o.visible) return null;
  const c = s && !l, p = a || l || c ? null : r, f = p ? h0(p) : null, u = p?.certification ? a1(p.certification) : null, m = [
    u ? t("demo.documentCertifiedBy", { params: { name: u } }) : null,
    t(f ? g0[f] : c ? "demo.signaturesValidationFailed" : "demo.signaturesValidating"),
    p && f && s1(p, f) ? t("demo.documentChangedAsAllowed") : null
  ].filter((v) => v !== null), g = f ? b0[f] : "text-fg-muted", h = f === "valid" ? "circleCheck" : f ? "alertTriangle" : "signature", w = () => {
    d(!0), n.validate().catch((v) => console.error("[embedpdf] signature validation failed:", v)).finally(() => d(!1));
  }, b = () => void o.run().catch(() => {
  });
  return /* @__PURE__ */ i(Zn, {
    content: { label: m.join(". ") },
    children: (v) => /* @__PURE__ */ i("div", {
      ...v,
      "data-epdf-document-verdict": f ?? (c ? "failed" : "checking"),
      className: `flex min-h-7 w-full min-w-0 select-none items-center gap-2 text-sm ${e ? "" : "[contain:inline-size]"}`,
      children: [
        /* @__PURE__ */ i(q, {
          name: h,
          size: 18,
          className: `shrink-0 ${g}`
        }),
        /* @__PURE__ */ i("span", {
          className: e ? "sr-only" : "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 whitespace-normal [overflow-wrap:anywhere]",
          children: m.map((_, P) => /* @__PURE__ */ i("span", {
            className: P === (u ? 1 : 0) ? `font-medium ${g}` : "text-fg-secondary truncate",
            children: _
          }, _))
        }),
        e ? null : /* @__PURE__ */ i("span", {
          className: "ms-auto flex max-w-[45%] flex-wrap items-center justify-end gap-x-3 gap-y-1 whitespace-normal [overflow-wrap:anywhere]",
          children: [c ? /* @__PURE__ */ i("button", {
            type: "button",
            onClick: w,
            className: "text-accent text-xs hover:underline",
            children: t("demo.signaturesRetry")
          }) : null, o.enabled ? /* @__PURE__ */ i("button", {
            type: "button",
            onClick: b,
            "aria-pressed": o.pressable ? o.active : void 0,
            className: "text-accent text-xs hover:underline",
            children: o.label
          }) : null]
        })
      ]
    })
  });
}
function c1(e) {
  return e.canCreate() ? !0 : e.list().some(({ ref: t }) => e.canUpdate(t) || e.canDelete(t));
}
function d1(e, t) {
  return e.canDesign() ? !0 : e.list().some((n) => n.kind === "signature" ? t?.canSign(n.ref) ?? !1 : e.canFill(n.ref));
}
function u1() {
  const e = re(Oe) !== null, t = re(Ht), n = se(Oe, c1, !1), o = se(Wt, (s) => d1(s, t), !1), r = se(er, (s) => s.canEdit(), !1), a = se(yt, (s) => s.canApply(), !1);
  return e && !n && !o && !r && !a;
}
function p1({ compact: e = !1 }) {
  const t = Z(), n = Ee();
  Nb((a) => a.disabledCategories);
  const o = B0((a) => n.isCategoryDisabled(a)), r = u1();
  return !o && !r ? null : /* @__PURE__ */ i(Zn, {
    content: { label: t(o ? "viewOnly.turnedOff" : "viewOnly.notAllowed") },
    children: (a) => /* @__PURE__ */ i("span", {
      ...a,
      className: "bg-hover text-fg-secondary flex h-7 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
      children: [/* @__PURE__ */ i(q, {
        name: "eye",
        size: 16,
        className: "shrink-0"
      }), /* @__PURE__ */ i("span", {
        className: e ? "sr-only" : void 0,
        children: t("viewOnly.label")
      })]
    })
  });
}
const f1 = {
  orientation: "data-orientation",
  edge: "data-edge",
  variant: "data-variant",
  size: "data-size"
}, m1 = (e) => e === "float-top" || e === "float-bottom" ? "float" : e;
function h1(e, t) {
  for (const [n, o] of Object.entries(f1)) {
    const r = t[n];
    r === null ? e.removeAttribute(o) : e.getAttribute(o) !== r && e.setAttribute(o, r);
  }
}
const g1 = (e) => e.parentElement ?? e.getRootNode().host ?? null;
function Ld() {
  const e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new Set();
  let n = 0;
  return {
    set(o, r) {
      if (e.get(o) !== r) {
        e.set(o, r), n += 1;
        for (const a of [...t]) a();
      }
    },
    edgeOf(o) {
      for (let r = o; r; r = g1(r)) {
        const a = e.get(r);
        if (a) return a;
      }
      return "top";
    },
    subscribe(o) {
      return t.add(o), () => {
        t.delete(o);
      };
    },
    version: () => n
  };
}
const Rd = ye(Ld()), b1 = Rd.Provider;
function Dd() {
  return Y(Rd);
}
const $d = {
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0
}, v1 = {
  ...$d,
  flexGrow: 1
};
function w1({ id: e, variant: t, orientation: n, grow: o = !1, measure: r, children: a }) {
  const s = k(null), l = Za(), { size: d } = mt(), c = Dd(), p = k(r);
  p.current = r;
  const f = k(null), u = t !== null;
  return L(() => {
    const m = s.current;
    if (!m) return;
    const g = n === "vertical" ? "height" : "width", h = () => p.current(o ? Nf(m, n) : m.getBoundingClientRect()[g]);
    u || h();
    const w = new ResizeObserver(h);
    return w.observe(m), f.current = w, () => {
      w.disconnect(), f.current = null;
    };
  }, [
    n,
    u,
    o
  ]), L(() => {
    const m = s.current, g = f.current;
    !m || !g || (g.unobserve(m), g.observe(m));
  }, [t]), L(() => {
    const m = s.current;
    if (!m) return;
    const g = {
      orientation: n,
      edge: m1(l),
      variant: t,
      size: d
    }, h = () => {
      for (const w of m.assignedElements())
        h1(w, g), c.set(w, l);
    };
    return h(), m.addEventListener("slotchange", h), () => m.removeEventListener("slotchange", h);
  }, [
    n,
    l,
    t,
    d,
    c
  ]), /* @__PURE__ */ i("slot", {
    ref: s,
    name: `item:${e}`,
    style: o ? v1 : $d,
    children: a
  });
}
const zd = 4, y1 = { popover: "manual" }, _1 = '[role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]', Fd = '[inert], [aria-hidden="true"]', ia = ye(!1), An = (e) => [...e.querySelectorAll(_1)].filter((t) => t.closest('[role="menu"]') === e), Bd = (e) => e?.getAttribute("aria-label") || e?.textContent?.trim() || void 0, Kd = (e, t) => [...e.querySelectorAll("[aria-haspopup]")].find((n) => !t.contains(n)) ?? null;
function x1(e, t) {
  const n = $o(e), o = e.closest('[role="menu"]'), r = o ? $o(o) : n, a = t.clientTop + parseFloat(getComputedStyle(t).paddingTop || "0");
  return {
    x: r.x,
    y: n.y - a,
    width: r.width,
    height: n.height
  };
}
function k1(e, t, n, o) {
  const r = Rl(e, "client");
  r && (e.style.maxHeight = `${Math.max(0, r.height - 2 * zd)}px`, yd(e, t, n, o));
}
function S1(e, t, n) {
  const { nested: o, close: r } = n, a = Kd(t, e), s = Ma(t), l = n.placement(s), d = Bd(a);
  d && e.setAttribute("aria-label", d), typeof e.showPopover == "function" && e.showPopover();
  const c = () => k1(e, o ? x1(t, e) : $o(t), l, o ? 0 : zd);
  c();
  const p = new ResizeObserver(c);
  p.observe(e), p.observe(t);
  const f = qo(c), u = Oa(e, (w) => {
    (!a || !w.composedPath().includes(a)) && r();
  }), m = Pa(e, {
    trigger: a,
    close: r,
    items: () => An(e)
  }), g = vd(s), h = (w) => {
    const b = w.target, v = !w.defaultPrevented, _ = b.getAttribute("aria-haspopup") === "menu";
    if (v && w.key === g.open && _ && An(e).includes(b))
      if (w.preventDefault(), b.getAttribute("aria-expanded") !== "true") b.click();
      else {
        const P = b.parentElement?.querySelector('[role="menu"]');
        P && An(P)[0]?.focus();
      }
    else v && w.key === g.close && o && (w.preventDefault(), r(), a?.focus());
    o && w.key !== "Tab" && w.stopPropagation();
  };
  return e.addEventListener("keydown", h), () => {
    e.removeEventListener("keydown", h), m(), u(), f(), p.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function Jn(e) {
  const t = k(null), [n, o] = C(!1), r = mt().size === "compact";
  return L(() => {
    const a = t.current?.parentElement;
    a && !a.closest(Fd) && o(!0);
  }, []), n ? r ? /* @__PURE__ */ i(P1, { ...e }) : /* @__PURE__ */ i(M1, { ...e }) : /* @__PURE__ */ i("span", {
    ref: t,
    hidden: !0
  });
}
function M1({ children: e, onClose: t, align: n = "start" }) {
  const o = k(null), r = Za(), a = Y(ia), s = k(t);
  return s.current = t, L(() => {
    const l = o.current, d = l?.parentElement;
    if (!(!l || !d))
      return S1(l, d, {
        placement: (c) => a ? bd(c) : gd(r, c, n, r === "selection" ? wd(d) : void 0),
        nested: a,
        close: () => s.current()
      });
  }, []), /* @__PURE__ */ i("div", {
    ref: o,
    ...y1,
    role: "menu",
    part: "menu",
    className: "border-border-subtle bg-elevated text-fg z-50 overflow-y-auto rounded-lg border shadow-xl",
    style: {
      position: "fixed",
      right: "auto",
      bottom: "auto",
      margin: 0
    },
    children: /* @__PURE__ */ i(ia.Provider, {
      value: !0,
      children: e
    })
  });
}
const Ud = ye(null);
function O1(e) {
  const t = e.closest("[data-epdf-layer]"), n = t?.parentElement;
  return t && n ? Kd(n, t) : null;
}
function P1({ children: e, onClose: t }) {
  const [n, o] = C([]), r = k(n);
  r.current = n;
  const a = k(null), s = k(t);
  s.current = t;
  const l = (c) => o([...r.current, c]), d = () => {
    const c = r.current;
    c.length !== 0 && (a.current = c[c.length - 1].opener, o(c.slice(0, -1)));
  };
  return L(() => {
    a.current?.focus(), a.current = null;
  }, [n]), /* @__PURE__ */ i(Pd, {
    label: "",
    onClose: t,
    trapFocus: !1,
    children: /* @__PURE__ */ i(Ud.Provider, {
      value: l,
      children: /* @__PURE__ */ i("div", {
        className: "grid",
        children: [/* @__PURE__ */ i(Vs, {
          covered: n.length > 0,
          close: () => s.current(),
          children: e
        }), n.map((c, p) => /* @__PURE__ */ i(Vs, {
          covered: p < n.length - 1,
          close: d,
          opener: c.opener,
          label: c.label,
          onBack: d,
          children: /* @__PURE__ */ i(ii, {
            menuId: c.menuId,
            onRun: c.onRun
          })
        }, p))]
      })
    })
  });
}
function Vs({ covered: e, close: t, opener: n, label: o, onBack: r, children: a }) {
  const s = Z(), l = k(null), d = k({
    close: t,
    onBack: r
  });
  return d.current = {
    close: t,
    onBack: r
  }, L(() => {
    const c = l.current;
    if (!c) return;
    const p = n ?? O1(c), f = o ?? Bd(p);
    f && c.setAttribute("aria-label", f);
    const u = Pa(c, {
      trigger: p,
      close: () => d.current.close(),
      items: () => An(c),
      initialFocus: "none"
    });
    queueMicrotask(() => {
      c.isConnected && !c.inert && An(c).find((h) => !Af(h))?.focus();
    });
    const m = vd(Ma(c)), g = (h) => {
      if (h.defaultPrevented) return;
      const w = h.target;
      h.key === m.open && w.getAttribute("aria-haspopup") === "menu" ? (h.preventDefault(), w.click()) : h.key === m.close && d.current.onBack && (h.preventDefault(), d.current.onBack());
    };
    return c.addEventListener("keydown", g), () => {
      c.removeEventListener("keydown", g), u();
    };
  }, []), L(() => {
    l.current && (l.current.inert = e);
  }, [e]), /* @__PURE__ */ i("div", {
    ref: l,
    role: "menu",
    part: "menu",
    className: `bg-elevated isolate col-start-1 row-start-1 min-w-0 ${r ? "starting:translate-x-full rtl:starting:-translate-x-full transition-[translate] duration-200 ease-out motion-reduce:transition-none" : ""}`,
    children: [r && /* @__PURE__ */ i("div", {
      className: "p-1 pb-0",
      children: [/* @__PURE__ */ i("button", {
        type: "button",
        tabIndex: -1,
        role: "menuitem",
        part: "menu-item",
        "data-epdf-menu-back": "",
        onClick: r,
        className: ai,
        children: [/* @__PURE__ */ i(q, {
          name: "chevronLeft",
          size: 16,
          className: "text-fg-muted rtl:-scale-x-100"
        }), /* @__PURE__ */ i("span", {
          className: "flex-1 truncate",
          children: s("menu.back")
        })]
      }), o && /* @__PURE__ */ i("div", {
        className: "text-fg px-2.5 pb-1 pt-2 text-sm font-semibold",
        children: o
      })]
    }), /* @__PURE__ */ i(ia.Provider, {
      value: !0,
      children: a
    })]
  });
}
const qs = /* @__PURE__ */ new WeakMap();
function Dr(e) {
  let t = qs.get(e);
  return t || (t = /* @__PURE__ */ new Map(), qs.set(e, t)), t;
}
function lr({ menuId: e, className: t = "relative inline-flex", children: n }) {
  const o = re(U), r = Rb((c) => c.openMenus.includes(e)), a = k(null), [, s] = Nt((c) => c + 1, 0), l = o ? Dr(o).get(e) : void 0, d = r && l !== void 0 && l === a.current;
  return L(() => {
    const c = a.current;
    if (!o || !c) return;
    const p = Dr(o), f = p.get(e);
    if (!r) {
      f === c && p.delete(e);
      return;
    }
    !f?.isConnected && !c.closest(Fd) && (p.set(e, c), s());
  }), /* @__PURE__ */ i("span", {
    ref: a,
    className: t,
    onClickCapture: (c) => {
      const p = c.target, f = p.closest("[aria-haspopup]") && !p.closest('[role="menu"]');
      o && a.current && f && Dr(o).set(e, a.current);
    },
    children: [n(d), d && /* @__PURE__ */ i(Jn, {
      onClose: () => o?.closeMenu(e),
      children: /* @__PURE__ */ i(ii, {
        menuId: e,
        onRun: () => o?.closeMenu(e)
      })
    })]
  });
}
const Hd = (e) => {
  const t = e.filter((o) => !o.menu), n = t.filter((o) => o.active).length;
  return n === 0 ? "none" : n === 1 && t.length > 1 ? "radio" : "checkbox";
}, C1 = {
  none: "menuitem",
  radio: "menuitemradio",
  checkbox: "menuitemcheckbox"
}, jd = "flex w-full items-center gap-3 rounded-md px-2.5 py-1.5 text-start text-sm outline-none transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-40", ai = `${jd} text-fg-secondary hover:bg-hover focus-visible:bg-hover aria-disabled:hover:bg-transparent`, T1 = `${jd} bg-selected text-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2`, Gd = (e) => Se(e.enabled ? null : {
  label: e.label,
  reason: e.disabledReason,
  labelShown: !0
}, { inMenu: !0 });
function Qn({ command: e, choice: t, onSelect: n }) {
  const o = t !== "none" && e.active, [r] = e.shortcuts, a = Gd(e);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    tabIndex: -1,
    role: C1[t],
    "aria-checked": t === "none" ? void 0 : e.active,
    "aria-disabled": e.enabled ? void 0 : !0,
    part: o ? "menu-item menu-item-active" : "menu-item",
    onClick: () => {
      e.enabled && n();
    },
    className: o ? T1 : ai,
    children: [
      e.icon && /* @__PURE__ */ i(q, {
        name: e.icon,
        size: 16,
        accent: e.iconAccent,
        className: `${o ? "text-accent" : "text-fg-muted"} ${dn(e.icon)}`
      }),
      /* @__PURE__ */ i("span", {
        className: "flex-1 truncate",
        children: e.label
      }),
      r && /* @__PURE__ */ i("span", {
        className: "text-fg-muted ms-4 text-xs [font-variant-emoji:text]",
        children: jc(r)
      })
    ]
  }), a.element] });
}
function Wd({ command: e, menuId: t, onRun: n }) {
  const [o, r] = C(!1), a = Y(Ud), s = Gd(e);
  return /* @__PURE__ */ i("div", {
    role: "none",
    className: "relative",
    children: [
      /* @__PURE__ */ i("button", {
        ...s.trigger,
        type: "button",
        tabIndex: -1,
        role: "menuitem",
        "aria-haspopup": "menu",
        "aria-expanded": o,
        "aria-disabled": e.enabled ? void 0 : !0,
        part: "menu-item",
        onClick: (l) => {
          e.enabled && (a ? a({
            menuId: t,
            label: e.label,
            opener: l.currentTarget,
            onRun: n
          }) : r((d) => !d));
        },
        className: `${ai} ${o ? "bg-hover" : ""}`,
        children: [
          e.icon && /* @__PURE__ */ i(q, {
            name: e.icon,
            size: 16,
            accent: e.iconAccent,
            className: `text-fg-muted ${dn(e.icon)}`
          }),
          /* @__PURE__ */ i("span", {
            className: "flex-1 truncate",
            children: e.label
          }),
          /* @__PURE__ */ i(q, {
            name: "chevronRight",
            size: 16,
            className: "text-fg-muted rtl:-scale-x-100"
          })
        ]
      }),
      s.element,
      o && /* @__PURE__ */ i(Jn, {
        onClose: () => r(!1),
        children: /* @__PURE__ */ i(ii, {
          menuId: t,
          onRun: n
        })
      })
    ]
  });
}
function E1({ commandId: e, choice: t, onRun: n }) {
  const o = Ne(e);
  return o.visible ? o.menu ? /* @__PURE__ */ i(Wd, {
    command: o,
    menuId: o.menu,
    onRun: n
  }) : /* @__PURE__ */ i(Qn, {
    command: o,
    choice: t,
    onSelect: () => {
      o.run().catch(() => {
      }), n?.();
    }
  }) : null;
}
function Vd({ title: e, first: t, children: n }) {
  const o = et();
  return /* @__PURE__ */ i(D, { children: [!t && /* @__PURE__ */ i("div", {
    role: "separator",
    className: "bg-border-subtle my-1 h-px"
  }), /* @__PURE__ */ i("div", {
    role: "group",
    "aria-labelledby": e ? o : void 0,
    children: [e && /* @__PURE__ */ i("div", {
      id: o,
      className: "text-fg-muted px-2.5 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-wide",
      children: e
    }), n]
  })] });
}
const N1 = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function ii({ menuId: e, onRun: t }) {
  const n = Z(), o = Ev(e), r = Ee(), a = Me() ?? void 0, s = pe(() => (o ?? []).map((d) => {
    const c = d.items.map((p) => r.resolveCommand(p, a)).filter((p) => p?.visible === !0);
    return c.length === 0 ? null : Hd(c);
  }), N1);
  if (!o) return null;
  const l = o.flatMap((d, c) => {
    const p = s[c];
    return p ? [{
      section: d,
      choice: p
    }] : [];
  });
  return l.length === 0 ? null : /* @__PURE__ */ i("div", {
    className: "min-w-52 p-1",
    children: l.map(({ section: d, choice: c }, p) => /* @__PURE__ */ i(Vd, {
      first: p === 0,
      title: d.title ?? (d.titleKey ? n(d.titleKey) : void 0),
      children: d.items.map((f) => /* @__PURE__ */ i(E1, {
        commandId: f,
        choice: c,
        onRun: t
      }, f))
    }, p))
  });
}
function cr({ view: e, align: t }) {
  const n = Z();
  if (!e.isOpen) return null;
  const o = e.sections.map((r) => {
    const a = r.rows.flatMap((s) => {
      const l = e.resolve(s.command);
      return l ? [{
        row: s,
        command: l
      }] : [];
    });
    return {
      section: r,
      rows: a,
      choice: r.role === "radio" ? "radio" : Hd(a.map(({ command: s }) => s))
    };
  });
  return /* @__PURE__ */ i(Jn, {
    onClose: e.close,
    align: t,
    children: /* @__PURE__ */ i("div", {
      className: "min-w-56 p-1",
      children: o.map(({ section: r, rows: a, choice: s }, l) => /* @__PURE__ */ i(Vd, {
        first: l === 0,
        title: r.labelKey ? n(r.labelKey) : void 0,
        children: a.map(({ row: d, command: c }) => d.kind === "submenu" ? /* @__PURE__ */ i(Wd, {
          command: c,
          menuId: d.menu,
          onRun: e.close
        }, d.command) : /* @__PURE__ */ i(Qn, {
          command: c,
          choice: s,
          onSelect: () => {
            e.execute(d.command), e.close();
          }
        }, d.command))
      }, l))
    })
  });
}
const Ys = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-md p-[5px] transition-colors", A1 = "hover:bg-hover hover:ring hover:ring-accent", I1 = "border-none bg-selected text-accent shadow ring ring-accent", L1 = "cursor-not-allowed opacity-50 hover:bg-transparent hover:ring-0", R1 = "bg-accent text-on-accent hover:bg-accent-hover", D1 = "border-none bg-accent-active text-on-accent shadow", $1 = "cursor-not-allowed opacity-50 hover:bg-accent";
function Be(e, t = !0, n) {
  return n === "primary" ? `${Ys} ${e ? D1 : R1} ${t ? "" : $1}` : `${Ys} ${e ? I1 : A1} ${t ? "" : L1}`;
}
const Ae = (e, t) => [
  "toolbar-button",
  t === "primary" ? "toolbar-button-primary" : null,
  e ? "toolbar-button-active" : null
].filter(Boolean).join(" "), dr = (e) => `toolbar toolbar-${e}`, qd = (e) => e ? "mode-tab mode-tab-active" : "mode-tab", z1 = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-none border-b-2 px-2 py-1 text-sm transition-colors hover:bg-transparent hover:border-b-fg-muted", F1 = "border-b-accent text-accent hover:border-b-accent", B1 = "border-b-transparent", Yd = (e, t = !0) => `${z1} ${e ? F1 : B1} ${t ? "" : "cursor-not-allowed opacity-50"}`;
function on(e, t = !1) {
  const [n] = e.shortcuts;
  return {
    label: e.label,
    shortcut: n === void 0 ? null : jc(n),
    reason: e.enabled ? null : e.disabledReason ?? null,
    labelShown: t
  };
}
function ur({ cmd: e, variant: t, run: n, emphasis: o }) {
  const r = t === "label", a = Se(on(e, r || t === "icon+label" || !e.icon)), s = (l) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    onClick: n,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? l : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? l : void 0,
    "aria-label": e.label,
    part: r ? qd(l) : Ae(l, o),
    className: r ? Yd(l, e.enabled) : `${Be(l, e.enabled, o)} ${o === "primary" && t === "icon+label" ? "px-2.5" : ""}`,
    children: r ? /* @__PURE__ */ i("span", {
      className: "whitespace-nowrap px-1",
      children: e.label
    }) : t === "icon+label" ? /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [e.icon && /* @__PURE__ */ i(q, {
        name: e.icon,
        size: 20,
        accent: e.iconAccent,
        className: `me-1.5 shrink-0 ${dn(e.icon)}`
      }), /* @__PURE__ */ i("span", { children: e.label })]
    }) : e.icon ? /* @__PURE__ */ i(q, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: dn(e.icon)
    }) : /* @__PURE__ */ i("span", {
      className: "text-sm",
      children: e.label
    })
  }), a.element] });
  return e.menu ? /* @__PURE__ */ i(lr, {
    menuId: e.menu,
    children: s
  }) : s(e.active);
}
const $r = {
  [Dl]: "",
  className: "contents"
};
function K1() {
  const e = Z(), t = Ee(), n = Ne("zoom:in"), o = Ne("zoom:out"), r = Ne("menu:zoom"), a = Se(on(n)), s = Se(on(o)), l = Se(on(r)), d = re(U), c = re(pt), p = se(pt, (h) => h.getZoomLevel(), 1), f = Math.round((p ?? 1) * 100), [u, m] = C(String(f));
  T(() => m(String(f)), [f]);
  const g = (h) => {
    h.preventDefault();
    const w = parseFloat(u);
    !isNaN(w) && w > 0 && c?.zoomTo({ level: w / 100 });
  };
  return /* @__PURE__ */ i(lr, {
    menuId: "zoom",
    className: "relative block",
    children: (h) => /* @__PURE__ */ i("div", {
      className: "bg-hover flex items-center rounded",
      children: [
        /* @__PURE__ */ i("form", {
          onSubmit: g,
          className: "flex min-w-0 flex-nowrap items-center overflow-hidden whitespace-nowrap",
          children: [/* @__PURE__ */ i("input", {
            name: "zoom",
            type: "text",
            inputMode: "numeric",
            pattern: "\\d*",
            "aria-label": e("commands.zoom.level"),
            className: "h-6 w-8 min-w-0 shrink border-0 bg-transparent p-0 text-end text-sm outline-none focus:outline-none",
            value: u,
            onChange: (w) => m(w.target.value.replace(/[^0-9]/g, "")),
            onBlur: () => {
              (!u || parseFloat(u) <= 0) && m(String(f));
            }
          }), /* @__PURE__ */ i("span", {
            className: "shrink-0 text-sm",
            children: "%"
          })]
        }),
        /* @__PURE__ */ i("span", {
          ...$r,
          children: [/* @__PURE__ */ i("button", {
            ...l.trigger,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": h,
            "aria-label": r.label,
            part: Ae(!1),
            className: Be(!1),
            onClick: () => d?.toggleMenu("zoom"),
            children: /* @__PURE__ */ i(q, {
              name: "chevronDown",
              size: 20
            })
          }), l.element]
        }),
        /* @__PURE__ */ i("span", {
          ...$r,
          children: [/* @__PURE__ */ i("button", {
            ...s.trigger,
            type: "button",
            "aria-label": o.label,
            disabled: !o.enabled,
            part: Ae(!1),
            className: Be(!1, o.enabled),
            onClick: () => t.execute("zoom:out"),
            children: /* @__PURE__ */ i(q, {
              name: "zoomOut",
              size: 20
            })
          }), s.element]
        }),
        /* @__PURE__ */ i("span", {
          ...$r,
          children: [/* @__PURE__ */ i("button", {
            ...a.trigger,
            type: "button",
            "aria-label": n.label,
            disabled: !n.enabled,
            part: Ae(!1),
            className: Be(!1, n.enabled),
            onClick: () => t.execute("zoom:in"),
            children: /* @__PURE__ */ i(q, {
              name: "zoomIn",
              size: 20
            })
          }), a.element]
        })
      ]
    })
  });
}
function U1() {
  const e = re(U), t = Ne("menu:zoom"), n = Se(on(t));
  return /* @__PURE__ */ i(lr, {
    menuId: "zoom",
    children: (o) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
      ...n.trigger,
      type: "button",
      "aria-label": t.label,
      "aria-haspopup": "menu",
      "aria-expanded": o,
      part: Ae(o),
      className: Be(o),
      onClick: () => e?.toggleMenu("zoom"),
      children: /* @__PURE__ */ i(q, {
        name: "zoomIn",
        size: 20
      })
    }), n.element] })
  });
}
function H1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.some((r) => r.active);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((r) => !r),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: e.id === "modes" ? qd(o) : Ae(t),
      className: Yd(o),
      children: /* @__PURE__ */ i(q, {
        name: "chevronDown",
        size: 18
      })
    }), /* @__PURE__ */ i(cr, { view: Hn(e, t, () => n(!1)) })]
  });
}
function j1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.find((a) => a.active) ?? e.commands[0], r = !!(o?.active && o.id !== Cl);
  return /* @__PURE__ */ i("div", {
    style: { width: 100 },
    className: "relative",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((a) => !a),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: Ae(t),
      className: "bg-surface hover:bg-hover flex w-full cursor-pointer appearance-none items-center rounded-md py-1.5 pe-2 ps-3 text-[13px] transition-colors",
      children: [/* @__PURE__ */ i("span", {
        className: `min-w-0 flex-1 truncate text-start ${r ? "text-accent" : "text-fg"}`,
        children: o?.label
      }), /* @__PURE__ */ i(q, {
        name: "chevronDown",
        size: 16,
        className: r ? "text-accent" : "text-fg-secondary"
      })]
    }), /* @__PURE__ */ i(cr, { view: Hn(e, t, () => n(!1)) })]
  });
}
function G1({ view: e }) {
  const t = Z(), [n, o] = C(!1), r = e.commands.find((l) => l.active) ?? e.commands[0], a = e.labelKey ? t(e.labelKey) : r?.label, s = Se(a ? {
    label: a,
    labelShown: !r?.icon
  } : null);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [
      /* @__PURE__ */ i("button", {
        ...s.trigger,
        type: "button",
        onClick: () => o((l) => !l),
        "aria-haspopup": "menu",
        "aria-expanded": n,
        "aria-label": a,
        part: Ae(n),
        className: Be(n),
        children: [r?.icon ? /* @__PURE__ */ i(q, {
          name: r.icon,
          size: 20,
          accent: r.iconAccent,
          className: dn(r.icon)
        }) : /* @__PURE__ */ i("span", {
          className: "whitespace-nowrap px-1 text-sm",
          children: a
        }), /* @__PURE__ */ i(q, {
          name: "chevronDown",
          size: 14,
          className: "text-fg-secondary"
        })]
      }),
      s.element,
      /* @__PURE__ */ i(cr, { view: Hn(e, n, () => o(!1)) })
    ]
  });
}
function W1({ view: e }) {
  return /* @__PURE__ */ i(cr, {
    view: e,
    align: "end"
  });
}
function V1({ isOpen: e, toggle: t }) {
  const n = Z()("demo.more"), o = Se({ label: n });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    "aria-haspopup": "menu",
    "aria-expanded": e,
    "aria-label": n,
    part: Ae(e),
    className: Be(e),
    children: /* @__PURE__ */ i(q, {
      name: "dots",
      size: 20
    })
  }), o.element] });
}
const Xd = (e) => [
  ...e.sections.start ?? [],
  ...e.sections.center ?? [],
  ...e.sections.end ?? []
].flatMap((t) => t.items);
function q1(e) {
  return Xd(e).filter((t) => typeof t == "object" && "slot" in t);
}
function Zd(e) {
  return new Set(Xd(e).flatMap((t) => typeof t == "object" && "command" in t && t.emphasis === "primary" ? [t.command] : []));
}
function Y1({ commandId: e }) {
  const t = Ne(e);
  return t.visible ? /* @__PURE__ */ i(ur, {
    cmd: t,
    variant: "icon",
    run: () => void t.run().catch(() => {
    })
  }) : null;
}
function si({ bar: e, orientation: t = "horizontal", gap: n = 8, className: o }) {
  const r = t === "vertical", a = z(() => Zd(e), [e]), s = {
    "measurement-scale": () => /* @__PURE__ */ i(q0, {}),
    zoom: (l) => l === "button" || r ? /* @__PURE__ */ i(U1, {}) : /* @__PURE__ */ i(K1, {}),
    "quick-stamps": () => /* @__PURE__ */ i(n1, {}),
    "page-number": () => /* @__PURE__ */ i(t1, {}),
    "view-only": (l) => /* @__PURE__ */ i(p1, { compact: l === "icon" || r }),
    "outline-filter": (l) => /* @__PURE__ */ i(J0, { variant: l }),
    "attachments-count": () => /* @__PURE__ */ i(Y0, {}),
    "signature-status": () => /* @__PURE__ */ i(l1, { compact: r })
  };
  return /* @__PURE__ */ i(z0, {
    bar: e,
    orientation: t,
    gap: n,
    separatorWidth: 1,
    className: o,
    renderCommand: (l, d, c) => /* @__PURE__ */ i(ur, {
      cmd: l,
      variant: d,
      run: c,
      emphasis: a.has(l.id) ? "primary" : void 0
    }),
    renderCustom: {
      ...Object.fromEntries(q1(e).filter((l) => !Object.prototype.hasOwnProperty.call(s, l.slot)).map((l) => [l.slot, (d, c) => c.layer === "measure" ? null : /* @__PURE__ */ i(w1, {
        id: l.slot,
        variant: l.variants ? d : null,
        orientation: t,
        grow: l.grow === !0,
        measure: c.measure,
        children: l.terminal ? /* @__PURE__ */ i(Y1, { commandId: l.terminal }) : null
      })])),
      ...s
    },
    renderCollapsed: (l) => l.id === "modes" ? /* @__PURE__ */ i(j1, { view: l }) : l.collapse === "menu" ? /* @__PURE__ */ i(G1, { view: l }) : void 0,
    renderGroupTrigger: (l) => /* @__PURE__ */ i(H1, { view: l }),
    renderSeparator: () => /* @__PURE__ */ i("span", { className: `bg-border self-center ${r ? "h-px w-6" : "h-6 w-px"}` }),
    renderOverflowTrigger: (l, d) => /* @__PURE__ */ i(V1, {
      isOpen: l,
      toggle: d
    }),
    renderOverflowMenu: (l) => /* @__PURE__ */ i(W1, { view: l })
  });
}
const X1 = [
  "accent",
  "background",
  "surface",
  "surface-raised",
  "text",
  "text-muted",
  "border",
  "hover",
  "canvas",
  "page-background",
  "page-shadow",
  "tooltip",
  "tooltip-text",
  "radius",
  "font"
], Jd = (e) => typeof e == "string" ? { preference: e } : e ?? {}, Z1 = (e) => X1.includes(e);
function J1(e) {
  return Object.entries(e).filter(([t, n]) => n === void 0 ? !1 : Z1(t) ? typeof n != "string" || /[{};]/.test(n) ? (console.warn(`[embedpdf] theme: ignoring the invalid value of "${t}"`), !1) : !0 : (console.warn(`[embedpdf] theme: "${t}" isn't a token, ignored`), !1)).map(([t, n]) => `--epdf-${t}:var(--embedpdf-host-${t},${n});`).join("");
}
function zr(e, t) {
  const n = t ? J1(t) : "";
  return n ? `${e}{${n}}` : "";
}
function Q1(e, t) {
  const { accent: n, tokens: o, light: r, dark: a } = Jd(e);
  return zr(t, {
    ...n === void 0 ? null : { accent: n },
    ...o
  }) + zr(`${t}:not(.dark)`, r) + zr(`${t}.dark`, a);
}
const Qd = ye(null), eu = "(prefers-color-scheme: dark)", ew = () => typeof window < "u" && window.matchMedia?.(eu).matches ? "dark" : "light";
function tw({ children: e, preference: t = "system", target: n }) {
  const [o, r] = C(ew);
  T(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const l = window.matchMedia(eu), d = () => r(l.matches ? "dark" : "light");
    return d(), l.addEventListener("change", d), () => l.removeEventListener("change", d);
  }, [t]);
  const a = t === "system" ? o : t;
  L(() => {
    (n ?? document.documentElement).classList.toggle("dark", a === "dark");
  }, [a, n]);
  const s = z(() => ({ mode: a }), [a]);
  return /* @__PURE__ */ i(Qd.Provider, {
    value: s,
    children: e
  });
}
function Xx() {
  const e = Y(Qd);
  if (!e) throw new Error("useTheme must be used within <ThemeProvider>");
  return e;
}
function li({ labelledBy: e, onClose: t, className: n, children: o }) {
  const r = k(null), a = k(null), s = k(t);
  return s.current = t, L(() => {
    const l = r.current, d = a.current;
    if (!l || !d) return;
    const c = md(l), p = sr(d, { onEscape: () => s.current() });
    return () => {
      p.release(), c();
    };
  }, []), /* @__PURE__ */ i("div", {
    ref: r,
    ...Xa,
    "data-epdf-layer": "",
    className: `${fd} place-items-center p-4 open:grid`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      "aria-hidden": "true",
      className: `absolute inset-0 ${Qa}`
    }), /* @__PURE__ */ i("div", {
      ref: a,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": e,
      className: `relative max-h-full max-w-full overflow-y-auto ${n}`,
      children: o
    })]
  });
}
function tu(e) {
  let t = null;
  return () => {
    if (!t) {
      const n = e();
      n.catch(() => {
        t === n && (t = null);
      }), t = n;
    }
    return t;
  };
}
const nw = Km.map((e) => ({
  key: e.key,
  label: e.label,
  bytes: tu(() => Um(e.key))
})), ow = (e) => () => Ja(e, `signature font "${e.key}"`), Xs = /* @__PURE__ */ new WeakMap();
function rw(e) {
  if (!e) return nw;
  let t = Xs.get(e);
  return t || (t = e.map((n) => ({
    key: n.key,
    label: n.label,
    bytes: tu(ow(n))
  })), Xs.set(e, t)), t;
}
const aw = (e) => rw(e).map((t) => ({
  key: t.key,
  load: t.bytes
})), Fr = /* @__PURE__ */ new WeakMap();
function Zx(e) {
  let t = Fr.get(e);
  return t || (t = (async () => {
    if (!globalThis.crypto?.subtle) return null;
    const n = await e.bytes(), o = new Uint8Array(await crypto.subtle.digest("SHA-256", n)), r = Array.from(o, (a) => a.toString(16).padStart(2, "0")).join("");
    return {
      hash: r,
      family: Bm(r),
      weight: 400,
      style: "normal",
      load: async () => n
    };
  })(), Fr.set(e, t), t.catch(() => Fr.delete(e))), t;
}
function iw({ onHitClick: e }) {
  const t = Ke(), n = dw(t.ref), o = sw((u) => u.activeHit), r = lw((u) => u.highlight), [a] = C(Lf);
  if (n.length === 0) return null;
  const s = qe("search-highlight", r.color), l = qe("search-highlight-active", r.activeColor), d = qe(
    "search-blend-mode",
    r.blendMode
  ), c = e ? { pointerEvents: "auto", cursor: "pointer" } : null, p = (u) => e && {
    onPointerDown: (m) => a.press(m),
    onClick: (m) => {
      a.isClick(m) && e(u);
    }
  }, f = If(n, {
    active: o,
    page: t.transform,
    color: s,
    activeColor: l
  });
  return /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: f.map(
    (u) => u.box ? /* @__PURE__ */ i(
      "div",
      {
        ...p(u.hit),
        style: {
          position: "absolute",
          left: u.box.left,
          top: u.box.top,
          width: u.box.width,
          height: u.box.height,
          backgroundColor: u.fill,
          mixBlendMode: d,
          borderRadius: 2,
          ...c
        }
      },
      u.key
    ) : /* @__PURE__ */ i(
      "svg",
      {
        style: {
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "visible",
          mixBlendMode: d
        },
        children: /* @__PURE__ */ i(
          "polygon",
          {
            points: u.points ?? void 0,
            ...p(u.hit),
            style: { fill: u.fill, ...c }
          }
        )
      },
      u.key
    )
  ) });
}
function Jx() {
  return H(fn);
}
const sw = $e(Xm), lw = hn(fn), cw = Object.freeze([]);
function dw(e) {
  const t = Qe();
  return pe(
    (n) => n.tryCapability(fn, t ?? void 0)?.listHits(e === void 0 ? void 0 : { page: e }) ?? cw
  );
}
const In = Xf("stage-thumbs"), ci = {
  stage: pt,
  thumbnails: In,
  render: pn,
  link: Co,
  selection: Wn,
  search: fn,
  annotation: Oe,
  stamp: Le,
  measurement: Ct,
  redaction: yt,
  form: Wt,
  signature: Ht,
  pageEdit: er,
  metadata: nh,
  fonts: eh,
  outline: Jo,
  attachment: Qo,
  actions: Jm,
  documents: Ce,
  interaction: Yo,
  commands: Re,
  shell: U,
  i18n: Xo
}, uw = Symbol.for("@embedpdf/viewer/kernel"), pw = "this viewer is gone: it was unmounted, or mounted again with a new config. Use the viewer the new onReady gives you.", fw = /^(?:on|register)(?:[A-Z]|$)/, mw = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function hw(e, t) {
  let n = !1;
  const o = /* @__PURE__ */ new Set(), r = (h) => new Dn("instance-closed", h, pw), a = (h) => {
    const w = () => {
      o.delete(w), h();
    };
    return o.add(w), w;
  }, s = /* @__PURE__ */ new WeakMap(), l = (h, w) => {
    const b = s.get(h);
    if (b) return b;
    const v = /* @__PURE__ */ new Map(), _ = (x, M) => fw.test(x) ? (...O) => {
      if (n) return () => {
      };
      const E = M.apply(h, O);
      return typeof E == "function" ? a(E) : E;
    } : Jf(x) ? (...O) => {
      if (n) throw r(w);
      return M.apply(h, O);
    } : (...O) => n ? Promise.reject(r(w)) : M.apply(h, O), P = (x) => {
      const M = Reflect.get(h, x, h);
      if (typeof x == "symbol") return M;
      if (mw(M)) return l(M, w);
      if (typeof M != "function") return M;
      const O = v.get(x);
      if (O?.value === M) return O.member;
      const E = _(x, M);
      return v.set(x, {
        value: M,
        member: E
      }), E;
    }, S = new Proxy({}, {
      get: (x, M) => P(M),
      has: (x, M) => Reflect.has(h, M),
      ownKeys: () => Reflect.ownKeys(h),
      getOwnPropertyDescriptor: (x, M) => {
        const O = Reflect.getOwnPropertyDescriptor(h, M);
        return O && {
          configurable: !0,
          enumerable: O.enumerable,
          value: P(M)
        };
      }
    });
    return s.set(h, S), S;
  }, d = (h) => Object.prototype.hasOwnProperty.call(t, h) ? t[h] ?? null : null, c = (h) => {
    if (typeof h != "string") return h;
    const w = d(h);
    if (!w) throw new Error(`[embedpdf] the viewer has no plugin named "${h}". Its plugins: ${Object.keys(t).join(", ")}.`);
    return w;
  }, p = (h, w) => {
    try {
      return e.capability(h, w);
    } catch (b) {
      if (Li(b) || e.scopeOf(h) !== "document") throw b;
      const v = b instanceof Error ? b.message : String(b);
      throw new Dn("not-ready", h.name, v, { cause: b });
    }
  }, f = (h) => {
    function w(v) {
      const _ = c(v);
      if (n) throw r(_.name);
      return l(p(_, h), _.name);
    }
    function b(v) {
      const _ = typeof v == "string" ? d(v) : v, P = _ && !n ? e.tryCapability(_, h) : null;
      return P === null ? null : l(P, _.name);
    }
    return {
      get: w,
      tryGet: b
    };
  }, u = (h, w, b = {}) => {
    if (n) return () => {
    };
    const { immediate: v = !1, isEqual: _ = Object.is } = b, P = w;
    let S = null;
    const x = () => {
      let M;
      try {
        M = h();
      } catch (E) {
        if (Li(E, "not-ready")) return;
        throw E;
      }
      if (S === null) {
        S = { value: M }, v && P(M, void 0);
        return;
      }
      if (_(S.value, M)) return;
      const O = S.value;
      S = { value: M }, P(M, O);
    };
    return x(), a(e.subscribe(x));
  }, m = {
    ...f(void 0),
    documents: l(e.documents, Ce.name),
    commands: l(e.capability(Re), Re.name),
    forDocument: f,
    watch: u
  };
  return Object.defineProperty(m, uw, { value: e }), {
    viewer: m,
    destroy: () => {
      if (!n) {
        n = !0;
        for (const h of [...o]) h();
      }
    }
  };
}
function gw(e) {
  let t = null;
  return {
    attach: (n) => (t?.kernel !== n && (t?.lifetime.destroy(), t = {
      kernel: n,
      lifetime: hw(n, e)
    }), t.lifetime.viewer),
    current: () => t?.lifetime.viewer ?? null,
    release: (n) => {
      t?.kernel === n && (t.lifetime.destroy(), t = null);
    }
  };
}
const bw = [
  "standard",
  "libraries",
  "quick",
  "sidebar"
], vw = [
  "kinds",
  "fonts",
  "libraries"
], ww = /* @__PURE__ */ new Set([
  "link",
  "pageEdit",
  "metadata",
  "fonts",
  "outline",
  "attachment",
  "documents",
  "shell"
]), yw = (e) => Object.prototype.hasOwnProperty.call(ci, e), nu = (e) => typeof e == "object" && e !== null;
function Zs(e) {
  if (!nu(e)) return !1;
  const { id: t, create: n } = e;
  return typeof t == "string" && typeof n == "function";
}
function _w(e) {
  const t = {}, n = [], o = [];
  for (const [r, a] of Object.entries(e ?? {}))
    a !== void 0 && (yw(r) ? Zs(a) ? o.push(`"${r}" is the viewer's own ${r} plugin: give it settings, or give your plugin a name of its own`) : ww.has(r) ? o.push(`the ${r} plugin takes no settings`) : !nu(a) || Array.isArray(a) ? o.push(`the ${r} plugin's settings are an object`) : t[r] = a : Zs(a) ? n.push({
      name: r,
      plugin: a
    }) : o.push(`"${r}" is not one of the viewer's plugins, and not a plugin definition` + Vu(r, Object.keys(ci))));
  return t.i18n && (t.i18n = xw(t.i18n, o)), {
    settings: t,
    viewer: {
      stamp: Js(t, "stamp", bw),
      signature: Js(t, "signature", vw)
    },
    own: n,
    problems: o
  };
}
function xw(e, t) {
  const { fallbackLocale: n, ...o } = e;
  for (const r of Object.keys(o)) t.push(r === "locale" ? "the i18n plugin's locale is the viewer's `locale`" : `the i18n plugin's ${r} are the viewer's \`strings\`: give your words there`);
  return n === void 0 ? {} : { fallbackLocale: n };
}
function Js(e, t, n) {
  const o = e[t];
  if (!o) return {};
  const r = {}, a = { ...o };
  for (const s of n)
    a[s] !== void 0 && (r[s] = a[s]), delete a[s];
  return e[t] = a, r;
}
function Qs(e, t) {
  return Zf(e, t);
}
function kw(e) {
  return e.screen ? "screen" : e.topLevel && e.popover ? "window" : null;
}
function ou(e) {
  const t = e.ownerDocument, n = t.defaultView;
  return {
    screen: t.fullscreenEnabled === !0 && typeof e.requestFullscreen == "function",
    topLevel: n !== null && n.top === n,
    popover: typeof e.showPopover == "function"
  };
}
const ru = (e) => e.closest("[data-embedpdf-root]") ?? e, di = "data-epdf-fills-window";
function rn(e) {
  if (e.hasAttribute(di)) return "window";
  const t = e.getRootNode().host ?? null;
  return ra(e) || t !== null && ra(t) ? "screen" : null;
}
async function Sw(e) {
  if (rn(e) !== null) return;
  const t = ou(e);
  if (t.screen) try {
    await e.requestFullscreen({ navigationUI: "hide" });
    return;
  } catch {
  }
  t.topLevel && t.popover && Ow(e);
}
async function Mw(e) {
  const t = rn(e);
  t === "window" ? sa(e) : t === "screen" && await e.ownerDocument.exitFullscreen();
}
function Ow(e) {
  e.setAttribute(di, ""), e.setAttribute("popover", "manual"), e.showPopover();
}
function sa(e) {
  e.matches(":popover-open") && e.hidePopover(), e.removeAttribute("popover"), e.removeAttribute(di);
}
const Pw = {
  way: null,
  current: null
};
function Cw(e) {
  const [t, n] = C(Pw);
  return L(() => {
    const o = e.current;
    if (!o) return;
    const r = ru(o), a = kw(ou(r)), s = () => {
      const c = rn(r);
      n((p) => p.way === a && p.current === c ? p : {
        way: a,
        current: c
      });
    }, l = (c) => {
      c.key !== "Escape" || c.defaultPrevented || Rf(c) || rn(r) === "window" && (c.preventDefault(), sa(r));
    }, d = r.ownerDocument;
    return s(), d.addEventListener("fullscreenchange", s), r.addEventListener("toggle", s), r.addEventListener("keydown", l), () => {
      d.removeEventListener("fullscreenchange", s), r.removeEventListener("toggle", s), r.removeEventListener("keydown", l), rn(r) === "window" && sa(r);
    };
  }, [e]), t;
}
const Tw = "view:fullscreen";
function Ew(e, t, n) {
  const o = t.current !== null, r = o || t.way === "screen" || t.way === "window" && !n;
  return {
    id: Tw,
    labelKey: "commands.fullscreen",
    icon: o ? "fullscreenExit" : "fullscreen",
    visible: () => r,
    active: () => o,
    run: () => rn(e) === null ? Sw(e) : Mw(e)
  };
}
const ui = (e) => typeof e == "object" && e !== null, Nw = (e) => e.side === "start" ? "start" : "end";
function Aw(e, t) {
  return Object.entries(e.panels ?? {}).filter(([, n]) => ui(n) && Nw(n) === t).map(([n]) => n);
}
function Iw(e, t, n) {
  const o = t.ids.filter((a) => t.shown.includes(a) && ui(e[a])), r = o.filter((a) => e[a].open === !0 && !n.has(a));
  return t.current !== null ? {
    open: null,
    started: r
  } : {
    open: o.find((a) => t.docks(a) && (e[a].closable === !1 || r.includes(a))) ?? null,
    started: r
  };
}
const el = (e, t, n, o) => t > 0 || n && !(e.tryGet(Re)?.isCategoryDisabled(o) ?? !1), pi = "search", au = {
  categories: ["search"],
  allowed: (e) => e.tryGet(fn)?.canSearch() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-text-search"
}, tl = {
  id: "search:find",
  labelKey: "commands.find",
  icon: "search",
  shortcut: "Mod+F",
  shortcutInTextFields: !0,
  ...au,
  run: (e) => e.tryGet(U)?.open(pi, { focus: !0 })
}, Lw = /* @__PURE__ */ new Map([
  ["thumbnails", {
    titleKey: "panels.thumbnails",
    icon: "sidebar",
    categories: ["thumbnails"],
    allowed: (e) => e.tryGet(pn)?.canRenderThumbnail() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-render-thumbnail"
  }],
  ["outline", {
    titleKey: "panels.outline",
    icon: "listTree",
    categories: ["outline"],
    visible: (e) => {
      const t = e.tryGet(Jo);
      return t != null && el(e, t.list().length, t.canEdit(), "outline.editing");
    }
  }],
  ["attachments", {
    titleKey: "panels.attachments",
    icon: "paperclip",
    categories: ["attachments"],
    visible: (e) => {
      const t = e.tryGet(Qo);
      return t != null && el(e, t.list().length, t.canCreate(), "attachments.adding");
    }
  }],
  [pi, {
    titleKey: "panels.search",
    icon: "search",
    ...au,
    focus: !0
  }],
  ["comments", {
    titleKey: "panels.comments",
    icon: "comment",
    categories: ["comments"],
    allowed: (e) => e.tryGet(Oe)?.canRead() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-annotate-read"
  }],
  ["style", {
    titleKey: "panels.style",
    icon: "palette",
    categories: ["annotations"]
  }],
  ["stamps", {
    titleKey: "panels.stamps",
    icon: "rubberStamp",
    categories: ["stamps"],
    allowed: (e) => e.tryGet(Le)?.canPlace(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.annotations-create",
    visible: (e) => e.tryGet(Le) != null
  }],
  ["signatures", {
    titleKey: "panels.signatures",
    icon: "signature",
    categories: ["signatures"],
    visible: (e) => e.tryGet(Le) != null && e.tryGet(Ht) != null
  }],
  ["redaction", {
    titleKey: "panels.redaction",
    icon: "redactionSidebar",
    categories: ["redaction"],
    allowed: (e) => {
      const t = e.tryGet(yt);
      return t ? t.canMark() || t.canApply() : !0;
    }
  }],
  ["measurement", {
    titleKey: "panels.measurement",
    icon: "updateScale",
    categories: ["measurement"],
    allowed: (e) => {
      const t = e.tryGet(Ct), n = e.tryGet(Oe);
      return t ? t.canCalibrate() || (n?.canCreate() ?? !0) : !0;
    }
  }],
  ["form-design", {
    titleKey: "panels.formDesign",
    icon: "formDesign",
    categories: ["forms.building"],
    allowed: (e) => e.tryGet(Wt)?.canDesign() ?? !0,
    visible: (e) => e.tryGet(U)?.isOpen("mode:form") ?? !1
  }]
]), Rw = (e, t, n) => n ? { panel: t ? {
  id: e,
  focus: t
} : e } : {
  run: (o) => o.tryGet(U)?.open(e, t ? { focus: t } : void 0),
  active: (o) => o.tryGet(U)?.isOpen(e) ?? !1
};
function Dw(e, t) {
  return Object.entries(e ?? {}).flatMap(([n, o]) => {
    const r = Tt(n);
    if (!ui(o)) return [];
    const a = n === pi && !t(tl.id) ? [tl] : [];
    if (t(r)) return a;
    const s = Lw.get(n), { focus: l, titleKey: d, icon: c, ...p } = s ?? {}, f = o.titleKey ?? (o.title === void 0 ? s?.titleKey : void 0);
    return [{
      id: r,
      label: o.title ?? (f === void 0 ? n : void 0),
      labelKey: f,
      icon: o.icon ?? s?.icon,
      ...Rw(n, l, o.closable !== !1),
      ...p
    }, ...a];
  });
}
const $w = (e, t) => e === t || JSON.stringify(e ?? {}) === JSON.stringify(t ?? {}), zw = 2e3;
function Fw(e, t) {
  const { start: n = [], center: o = [], end: r = [] } = e.sections;
  return [
    ...n,
    ...o,
    ...r
  ].some((a) => a.items.some((s) => typeof s == "object" && "slot" in s && s.slot === t));
}
function Bw(e, t) {
  return t === null ? !1 : e ?? Fw(t, "page-number");
}
function Kw(e, t) {
  const n = re(pt), [o, r] = C(!1);
  return T(() => {
    const a = t.current;
    if (!e || !a) return;
    let s = !1, l;
    const d = () => {
      const w = Rn(a.ownerDocument);
      return s || w !== null && a.contains(w) && w.matches(":focus-visible") || a.querySelector('[aria-expanded="true"]') !== null;
    }, c = () => {
      r(!1), clearTimeout(l), l = setTimeout(p, zw);
    };
    function p() {
      d() ? c() : r(!0);
    }
    const f = () => {
      s = !0, c();
    }, u = () => {
      s = !1, c();
    }, m = a.closest("[data-float]")?.offsetParent ?? null, g = {
      capture: !0,
      passive: !0
    };
    m?.addEventListener("pointermove", c, g), m?.addEventListener("pointerdown", c, g), a.addEventListener("pointerenter", f), a.addEventListener("pointerleave", u), a.addEventListener("focusin", c);
    const h = n?.onCameraChanged(c);
    return c(), () => {
      h?.(), m?.removeEventListener("pointermove", c, g), m?.removeEventListener("pointerdown", c, g), a.removeEventListener("pointerenter", f), a.removeEventListener("pointerleave", u), a.removeEventListener("focusin", c), clearTimeout(l), r(!1);
    };
  }, [
    e,
    n,
    t
  ]), o;
}
function Uw(e) {
  const [t, n] = C(Vv);
  return L(() => {
    const o = e.current;
    if (!o) return;
    const r = () => {
      const l = dd(o.getBoundingClientRect(), pd(o));
      n((d) => qv(d, l) ? d : l);
    };
    r();
    const a = new ResizeObserver(r);
    a.observe(o);
    const s = qo(r);
    return () => {
      s(), a.disconnect();
    };
  }, [e]), t;
}
const iu = "(pointer: coarse)", Hw = () => typeof matchMedia == "function" && matchMedia(iu).matches, nl = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function ol(e, t) {
  const n = k(e);
  return n.current !== e && !t(n.current, e) && (n.current = e), n.current;
}
const rl = [
  "compact",
  "medium",
  "expanded"
];
function jw(e, t) {
  const n = [], o = (r) => r === void 0 || r === "auto";
  return !o(e) && !rl.includes(e) && n.push(`size: ${JSON.stringify(e)} is not auto, compact, medium or expanded; the viewer measures its width`), !o(t) && typeof t != "boolean" && n.push(`touch: ${JSON.stringify(t)} is not auto, true or false; the viewer asks the browser`), {
    size: rl.includes(e) ? e : null,
    touch: typeof t == "boolean" ? t : null,
    problems: n
  };
}
function Gw(e, t) {
  const n = Io((p) => p.direction), [o, r] = C(null), [a, s] = C(Hw);
  L(() => {
    const p = e.current;
    return p ? Ca(p, (f) => r(Math.round(f))) : void 0;
  }, [e]);
  const l = t.touch === null;
  T(() => {
    if (!l || typeof matchMedia != "function") return;
    const p = matchMedia(iu), f = () => s(p.matches);
    return p.addEventListener("change", f), () => p.removeEventListener("change", f);
  }, [l]);
  const d = t.size, c = t.touch ?? a;
  return z(() => o === null ? null : {
    size: d ?? $u(o),
    width: o,
    touch: c,
    dir: n
  }, [
    o,
    d,
    c,
    n
  ]);
}
function Ww({ className: e, rootRef: t, children: n }) {
  const o = k(null), r = t ?? o, a = Ov(), [s] = C(() => jw(a.size, a.touch));
  T(() => {
    for (const _ of s.problems) console.warn(`[embedpdf] ${_}`);
  }, [s]);
  const l = Gw(r, s), d = l ?? Va, c = Mv(), p = z(() => Iu(c, gv, d), [c, d]), f = p.toJSON(), u = Ee(), m = Me() ?? void 0, g = pe(() => zu(f, (_) => u.resolveCommand(_, m), (_) => u.getCommand(_)), nl), h = k(/* @__PURE__ */ new Map()), w = z(() => {
    const _ = (E, R) => {
      const F = JSON.stringify(R), ee = h.current.get(E);
      return ee?.key === F ? ee.value : (h.current.set(E, {
        key: F,
        value: R
      }), R);
    }, P = new Set(g), S = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.bars ?? {})) S.set(E, _(`bar:${E}`, Pl(f, E, { omit: P })));
    const x = (E) => S.get(E) ?? null, M = {
      selection: _("strip:selection", xo(f, "selection", x)),
      annotation: _("strip:annotation", xo(f, "annotation", x)),
      snapshot: _("strip:snapshot", xo(f, "snapshot", x))
    }, O = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.menus ?? {})) O.set(E, _(`menu:${E}`, Ol(f, E)));
    return {
      data: f,
      env: d,
      bar: x,
      strip: (E) => M[E],
      menu: (E) => O.get(E) ?? null
    };
  }, [
    f,
    d,
    g
  ]), b = pe(() => Ml(f).map(Mo).filter((_) => !g.includes(_) && u.resolveCommand(_, m)?.visible === !0), nl);
  Vw(ol(qb(f), Yb)), qw(ol(f.panels, $w)), Xw(b), Zw(l === null ? null : p);
  const v = Uw(r);
  return Yw(r, v.top && v.right && v.bottom && v.left), /* @__PURE__ */ i("div", {
    ref: r,
    tabIndex: -1,
    [Xv]: "",
    dir: d.dir,
    "data-touch": d.touch ? "" : void 0,
    className: e,
    style: ud(v),
    children: /* @__PURE__ */ i(Tv, {
      value: w,
      children: n
    })
  });
}
function Vw(e) {
  const t = Ee(), n = Ya();
  L(() => {
    const o = Xb(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function qw(e) {
  const t = Ee(), n = Ya();
  L(() => {
    const o = Dw(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function Yw(e, t) {
  const n = Ee(), o = Ya(), r = Cw(e);
  L(() => {
    const a = e.current;
    if (!a) return;
    const s = Ew(ru(a), r, t);
    return n.registerCommands([o.over(s)], { replace: !0 });
  }, [
    n,
    o,
    e,
    r,
    t
  ]);
}
function Xw(e) {
  const t = Ee(), n = re(U), o = se(U, Ro, null);
  T(() => {
    o === null || e.includes(o) || (n?.close(o), t.execute(Cl).catch(() => {
    }));
  }, [
    t,
    n,
    o,
    e
  ]);
}
function Zw(e) {
  const t = Ee(), n = k(/* @__PURE__ */ new Set());
  T(() => {
    if (e === null) return;
    const o = Fu(e, {
      commands: t.listCommandIds(),
      hasCommand: (r) => t.hasCommand(r)
    });
    for (const r of o)
      n.current.has(r) || (n.current.add(r), console.warn(`[embedpdf] layout: ${r}`));
  }, [t, e]);
}
const Jw = {
  top: {
    start: "top-start",
    middle: "top",
    end: "top-end"
  },
  sides: {
    start: "start",
    middle: null,
    end: "end"
  },
  bottom: {
    start: "bottom-start",
    middle: "bottom",
    end: "bottom-end"
  }
}, lt = {
  insetStart: 0,
  insetEnd: 0,
  offset: 0
}, wt = (e) => e !== null && e.width > 0;
function Qw(e, t, n, o) {
  const r = n + t / 2, a = e - o - t / 2;
  if (r > a) return null;
  const s = Math.min(Math.max(e / 2, r), a), l = Math.min(s - n, e - o - s);
  return {
    insetStart: s - l,
    insetEnd: e - s - l,
    offset: 0
  };
}
function ey({ length: e, gap: t, start: n, middle: o, end: r }) {
  const a = wt(n) ? n.width + t : 0, s = wt(r) ? r.width + t : 0, l = wt(o) ? Qw(e, o.width, a, s) : null, d = wt(o) && l === null ? o.height + t : 0, c = wt(n) && wt(r) && n.width + t + r.width > e;
  return {
    start: {
      ...lt,
      offset: d
    },
    middle: l ?? lt,
    end: {
      ...lt,
      offset: d + (c ? n.height + t : 0)
    }
  };
}
function ty({ length: e, gap: t, start: n, end: o }) {
  return wt(n) && wt(o) && n.width + t + o.width > e ? {
    start: {
      ...lt,
      offset: o.height + t
    },
    middle: lt,
    end: {
      ...lt,
      offset: n.height + t
    }
  } : {
    start: lt,
    middle: lt,
    end: lt
  };
}
function fi(e) {
  const t = Ee(), n = Me() ?? void 0, o = z(() => e ? _a(e) : null, [e]);
  return pe(() => o !== null && Gu(o, (r) => {
    const a = Wu(r);
    return a !== null && t.resolveCommand(a, n)?.visible === !0;
  }));
}
function mi(e) {
  const { data: t } = rt(), n = se(U, Ro, null);
  return e.filter((o) => {
    const r = t.bars?.[o]?.mode;
    return r === void 0 || n === Mo(r);
  });
}
const ny = {
  top: "border-b",
  bottom: "border-t",
  start: "border-e",
  end: "border-s"
};
function oy({ id: e, edge: t, rides: n }) {
  const o = rt().bar(e), r = fi(o);
  if (!o || !r) return null;
  const a = t === "start" || t === "end";
  return /* @__PURE__ */ i(Xn, {
    value: t,
    children: /* @__PURE__ */ i("div", {
      part: dr(e),
      "data-bar": e,
      className: `border-border flex shrink-0 ${a ? "flex-col px-2 py-4" : "items-center px-4 py-2"} ${n ? "bg-surface-alt" : "bg-surface"} ${ny[t]}`,
      children: /* @__PURE__ */ i(si, {
        bar: o,
        orientation: a ? "vertical" : "horizontal",
        className: a ? "min-h-0 flex-1" : "w-full"
      })
    })
  });
}
function fo({ edge: e }) {
  const { data: t } = rt(), n = mi(z(() => Ru(t, e), [t, e]));
  return /* @__PURE__ */ i(D, { children: (e === "top" || e === "start" ? n : [...n].reverse()).map((o) => /* @__PURE__ */ i(oy, {
    id: o,
    edge: e,
    rides: Du(t.bars?.[o]?.place) !== null
  }, o)) });
}
const al = {
  "top-start": "start",
  top: "center",
  "top-end": "end",
  start: "start",
  end: "end",
  "bottom-start": "start",
  bottom: "center",
  "bottom-end": "end"
}, ry = [
  "start",
  "center",
  "end"
], ay = (e) => e.startsWith("bottom") ? "float-bottom" : "float-top";
function iy(e, t) {
  const n = [
    ...e.sections.start ?? [],
    ...e.sections.center ?? [],
    ...e.sections.end ?? []
  ];
  return {
    id: e.id,
    sections: { [t]: n }
  };
}
const su = ye(() => {
});
function sy({ id: e, position: t }) {
  const { data: n, bar: o } = rt(), r = o(e), a = fi(r), s = z(() => r ? iy(r, al[t]) : null, [r, t]), l = k(null), d = s !== null && a;
  T(() => d && l.current ? Sa(l.current) : void 0, [d]);
  const c = Kw(d && Bw(Hu(n, e), r), l), p = Y(su);
  return L(() => {
    let f = null;
    if (l.current?.querySelectorAll(':scope > [role="toolbar"] > div')?.forEach((m, g) => {
      ry[g] === al[t] ? (m.setAttribute("part", dr(e)), f = m) : m.removeAttribute("part");
    }), f === null) return;
    const u = Ca(f, (m) => p(e, m));
    return () => {
      u(), p(e, null);
    };
  }, [
    d,
    t,
    e,
    p
  ]), d ? /* @__PURE__ */ i(Xn, {
    value: ay(t),
    children: /* @__PURE__ */ i("div", {
      ref: l,
      "data-bar": e,
      "data-idle-hidden": c ? "" : void 0,
      className: "flex w-full",
      children: /* @__PURE__ */ i(si, {
        bar: s,
        className: "float-pill:pointer-events-auto float-pill:rounded-lg float-pill:border float-pill:border-border-subtle float-pill:bg-elevated/95 float-pill:p-0.5 float-pill:shadow-lg pointer-events-none w-full"
      })
    })
  }) : null;
}
const ly = 8, Pt = 20, cy = [
  "top",
  "sides",
  "bottom"
], dy = [
  "start",
  "middle",
  "end"
], uy = {
  top: { top: Pt },
  sides: {
    top: Pt,
    bottom: Pt,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  bottom: { bottom: Pt }
}, py = (e, t) => e === "top" || e === "sides" && t === "end" ? "paddingTop" : "paddingBottom";
function fy() {
  const e = k(null), [t, n] = C(0);
  return L(() => e.current ? Ca(e.current, n) : void 0, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    ref: e,
    "aria-hidden": !0,
    className: "pointer-events-none absolute top-0 h-0",
    style: {
      insetInlineStart: Pt,
      insetInlineEnd: Pt
    }
  }), cy.map((o) => /* @__PURE__ */ i(gy, {
    row: o,
    length: t
  }, o))] });
}
const my = {
  start: null,
  middle: null,
  end: null
}, hy = (e, t) => e === t || e !== null && t !== null && Math.abs(e.width - t.width) <= 0.5 && Math.abs(e.height - t.height) <= 0.5;
function gy({ row: e, length: t }) {
  const { data: n } = rt(), o = Jw[e], [r, a] = C(my), s = Ye((d, c) => a((p) => hy(p[d], c) ? p : {
    ...p,
    [d]: c
  }), []), l = (e === "sides" ? ty : ey)({
    length: t,
    gap: ly,
    ...r
  });
  return /* @__PURE__ */ i(D, { children: dy.map((d) => {
    const c = o[d];
    return c === null ? null : /* @__PURE__ */ i(by, {
      row: e,
      slot: d,
      position: c,
      stack: Bu(n, c),
      spot: l[d],
      onColumn: s
    }, c);
  }) });
}
function by({ row: e, slot: t, position: n, stack: o, spot: r, onColumn: a }) {
  const s = mi(o), l = k(null), [d, c] = C(0), [p, f] = C(() => /* @__PURE__ */ new Map()), u = Ye((h, w) => f((b) => {
    const v = b.get(h);
    if (w === null ? v === void 0 : v !== void 0 && Math.abs(v - w) <= 0.5) return b;
    const _ = new Map(b);
    return w === null ? _.delete(h) : _.set(h, w), _;
  }), []), m = o.length > 0;
  L(() => m && l.current ? Df(l.current, c) : void 0, [m]);
  const g = Math.max(0, ...p.values());
  return L(() => {
    a(t, g > 0 ? {
      width: g,
      height: d
    } : null);
  }, [
    a,
    t,
    g,
    d
  ]), L(() => () => a(t, null), [a, t]), m ? /* @__PURE__ */ i("div", {
    "data-float": n,
    className: "pointer-events-none absolute",
    style: {
      ...uy[e],
      insetInlineStart: Pt + r.insetStart,
      insetInlineEnd: Pt + r.insetEnd,
      [py(e, t)]: r.offset
    },
    children: /* @__PURE__ */ i("div", {
      ref: l,
      className: `flex gap-2 ${e === "bottom" ? "flex-col-reverse" : "flex-col"}`,
      children: /* @__PURE__ */ i(su.Provider, {
        value: u,
        children: s.map((h) => /* @__PURE__ */ i(sy, {
          id: h,
          position: n
        }, h))
      })
    })
  }) : null;
}
function vy({ id: e }) {
  const t = rt().bar(e), n = fi(t);
  return !t || !n ? null : /* @__PURE__ */ i(Xn, {
    value: "top",
    children: /* @__PURE__ */ i("div", {
      part: dr(e),
      "data-bar": e,
      className: "border-border-subtle flex shrink-0 items-center border-b p-2",
      children: /* @__PURE__ */ i(si, {
        bar: t,
        gap: 4,
        className: "w-full"
      })
    })
  });
}
function wy({ panel: e }) {
  const { data: t } = rt();
  return /* @__PURE__ */ i(D, { children: mi(z(() => Ku(t, e), [t, e])).map((n) => /* @__PURE__ */ i(vy, { id: n }, n)) });
}
const yy = (e) => Ja(e, `font "${e.key}"`);
function _y() {
  const e = ft(), t = Nv();
  return T(() => {
    if (!t.length) return;
    if (!zl(e.engine)) {
      console.warn("[embedpdf] the `fonts` setting is ignored: only a local engine takes an app’s fonts. A cloud engine’s fonts are its server’s.");
      return;
    }
    const n = e.engine.fonts;
    let o = !1;
    const r = t.map((a) => yy(a));
    return (async () => {
      for (const [a, s] of t.entries()) try {
        const l = await r[a];
        if (o) return;
        await n.register({
          key: s.key,
          familyName: s.familyName,
          weight: s.weight,
          italic: s.italic,
          data: l
        });
      } catch (l) {
        console.warn(`[embedpdf] font "${s.key}" was not registered:`, l);
      }
    })(), () => {
      o = !0;
    };
  }, [e, t]), null;
}
const lu = [];
function be(e, { shownWhile: t, prefetch: n = !0 } = {}) {
  let o = null;
  const r = () => o ?? (o = e().catch((l) => {
    throw o = null, l;
  }));
  n && lu.push(r);
  const a = mc(async () => ({ default: await r() })), s = (l) => /* @__PURE__ */ i(En, {
    fallback: null,
    children: /* @__PURE__ */ i(a, { ...l })
  });
  return t ? function(d) {
    return t() ? /* @__PURE__ */ i(s, { ...d }) : null;
  } : s;
}
const xy = 1e4, ky = 1e3;
function Sy(e) {
  if (typeof requestIdleCallback == "function") {
    const n = requestIdleCallback(e, { timeout: xy });
    return () => cancelIdleCallback(n);
  }
  const t = setTimeout(e, ky);
  return () => clearTimeout(t);
}
let Mn = "not-yet";
function My() {
  if (Mn !== "not-yet") return () => {
  };
  Mn = "running";
  const e = [...lu];
  let t = () => {
  }, n = !1;
  const o = () => {
    const r = e.shift();
    if (!n) {
      if (!r) {
        Mn = "done";
        return;
      }
      t = Sy(() => {
        r().catch(() => {
        }).finally(o);
      });
    }
  };
  return o(), () => {
    n = !0, t(), Mn === "running" && (Mn = "not-yet");
  };
}
function Oy() {
  return T(() => My(), []), null;
}
function Py({ cmd: e, run: t, emphasis: n }) {
  const o = Se(on(e)), r = (a) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? a : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? a : void 0,
    "aria-label": e.label,
    part: Ae(a, n),
    className: Be(a, e.enabled, n),
    children: e.icon && /* @__PURE__ */ i(q, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: dn(e.icon)
    })
  }), o.element] });
  return e.menu ? /* @__PURE__ */ i(lr, {
    menuId: e.menu,
    children: r
  }) : r(e.active);
}
function hi({ bar: e, view: t, label: n }) {
  const o = z(() => Zd(e), [e]);
  return /* @__PURE__ */ i(Xn, {
    value: "selection",
    children: /* @__PURE__ */ i("div", {
      role: "toolbar",
      "aria-label": n,
      part: dr(e.id),
      className: "border-border-subtle bg-elevated flex items-center gap-1 rounded-lg border p-1 shadow-xl",
      children: t.groups.map((r, a) => /* @__PURE__ */ i(D, { children: [a > 0 && /* @__PURE__ */ i("span", {
        "aria-hidden": !0,
        className: "bg-border h-5 w-px"
      }), r.commands.map((s) => /* @__PURE__ */ i(Py, {
        cmd: s,
        run: () => t.execute(s.id),
        emphasis: o.has(s.id) ? "primary" : void 0
      }, s.id))] }, r.id))
    })
  });
}
const Cy = be(() => import("./link-editor-BQl5WwML-CSTVD7FE.js").then((e) => e.LinkEditorCard));
function Ty() {
  const e = Z(), t = qa("annotation"), n = ei(t), o = nt("link-editor"), r = Rg((a) => a.selected);
  return T(() => {
    !r.length && o.isOpen && o.close();
  }, [r.length, o.isOpen]), !t || !n ? null : /* @__PURE__ */ i(zg, {
    placement: "bottom",
    gap: 15,
    children: o.isOpen ? /* @__PURE__ */ i(Cy, { onClose: o.close }) : /* @__PURE__ */ i(hi, {
      bar: t,
      view: n,
      label: e("commands.annotate.strip")
    })
  });
}
function Ey() {
  const e = Me(), { unlock: t, close: n } = Ka(), o = or((g) => g.documents), r = Z(), [a, s] = C(""), [l, d] = C(!1), [c, p] = C(!1), f = o.find((g) => g.id === e);
  if (!e || !f) return null;
  const u = l || f.passwordProvided === !0, m = async () => {
    if (!(c || !a.trim())) {
      p(!0);
      try {
        await t(e, { password: a });
      } catch {
        d(!0), s("");
      } finally {
        p(!1);
      }
    }
  };
  return /* @__PURE__ */ i("div", {
    className: "bg-app flex h-full w-full items-center justify-center p-8",
    children: /* @__PURE__ */ i("div", {
      className: "bg-surface border-border w-full max-w-sm rounded-xl border p-6 shadow-lg",
      children: [
        /* @__PURE__ */ i("div", {
          className: "flex flex-col items-center text-center",
          children: [
            /* @__PURE__ */ i("div", {
              className: "bg-accent-light mb-4 rounded-full p-4",
              children: /* @__PURE__ */ i(q, {
                name: "lock",
                size: 28,
                className: "text-accent"
              })
            }),
            /* @__PURE__ */ i("h3", {
              className: "text-fg text-lg font-semibold",
              children: r("passwordPrompt.title")
            }),
            f.name && /* @__PURE__ */ i("p", {
              className: "text-fg-muted mt-1 text-sm",
              children: f.name
            })
          ]
        }),
        /* @__PURE__ */ i("p", {
          className: "text-fg-secondary mt-4 text-center text-sm",
          children: r(u ? "passwordPrompt.incorrect" : "passwordPrompt.required")
        }),
        /* @__PURE__ */ i("div", {
          className: "mt-5",
          children: [/* @__PURE__ */ i("label", {
            className: "text-fg mb-1.5 block text-sm font-medium",
            htmlFor: "doc-password",
            children: r("passwordPrompt.label")
          }), /* @__PURE__ */ i("input", {
            id: "doc-password",
            type: "password",
            value: a,
            onChange: (g) => s(g.target.value),
            onKeyDown: (g) => g.key === "Enter" && void m(),
            disabled: c,
            placeholder: r("passwordPrompt.placeholder"),
            className: "bg-surface border-border focus:border-accent focus:ring-accent text-fg placeholder:text-fg-muted block w-full rounded-md border px-3 py-2.5 text-sm focus:outline-none focus:ring-1 disabled:opacity-50",
            autoFocus: !0
          })]
        }),
        u && /* @__PURE__ */ i("div", {
          className: "mt-3 flex items-center gap-2 rounded-md border border-red-500/40 bg-red-500/10 p-3",
          children: [/* @__PURE__ */ i(q, {
            name: "alertTriangle",
            size: 16,
            className: "flex-shrink-0 text-red-500"
          }), /* @__PURE__ */ i("p", {
            className: "text-sm text-red-500",
            children: r("passwordPrompt.incorrectWarning")
          })]
        }),
        /* @__PURE__ */ i("div", {
          className: "mt-6 flex gap-3",
          children: [/* @__PURE__ */ i("button", {
            type: "button",
            onClick: () => void n(e),
            disabled: c,
            className: "border-border text-fg-secondary hover:bg-hover flex-1 cursor-pointer rounded-md border px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50",
            children: r("passwordPrompt.cancel")
          }), /* @__PURE__ */ i("button", {
            type: "button",
            onClick: () => void m(),
            disabled: c || !a.trim(),
            className: "bg-accent text-on-accent flex-1 cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
            children: r(c ? "passwordPrompt.opening" : "passwordPrompt.open")
          })]
        })
      ]
    })
  });
}
function la(e) {
  switch (e?.code) {
    case "not-found":
      return "documentError.notFound";
    case "permission-denied":
      return "documentError.notAllowed";
    case "invalid-input":
      return "documentError.damaged";
    case "unsupported":
      return "documentError.unsupported";
    default:
      return "documentError.unknown";
  }
}
function Ny() {
  const e = Me(), { close: t, retry: n } = Ka(), o = or((s) => s.documents), r = Z(), a = o.find((s) => s.id === e);
  return !e || !a ? null : /* @__PURE__ */ i("div", {
    className: "bg-app flex h-full w-full items-center justify-center p-8",
    children: /* @__PURE__ */ i("div", {
      role: "alert",
      className: "bg-surface border-border flex max-w-sm flex-col items-center rounded-xl border p-6 text-center shadow-lg",
      children: [
        /* @__PURE__ */ i("div", {
          className: "mb-4 rounded-full bg-red-500/10 p-4",
          children: /* @__PURE__ */ i(q, {
            name: "alertTriangle",
            size: 28,
            className: "text-red-500"
          })
        }),
        /* @__PURE__ */ i("h3", {
          className: "text-fg text-lg font-semibold",
          children: r("documentError.title")
        }),
        a.name && /* @__PURE__ */ i("p", {
          className: "text-fg-muted mt-1 text-sm",
          children: a.name
        }),
        /* @__PURE__ */ i("p", {
          className: "text-fg-secondary mt-2 text-sm",
          "data-epdf-error-reason": "",
          children: r(la(a.error))
        }),
        /* @__PURE__ */ i("div", {
          className: "mt-5 flex w-full gap-3",
          children: [/* @__PURE__ */ i("button", {
            type: "button",
            onClick: () => void t(e),
            className: "border-border text-fg-secondary hover:bg-hover flex-1 cursor-pointer rounded-md border px-4 py-2.5 text-sm font-medium transition-colors",
            children: r("documentError.close")
          }), /* @__PURE__ */ i("button", {
            type: "button",
            onClick: () => void n(e).catch(() => {
            }),
            className: "bg-accent text-on-accent flex-1 cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-colors hover:opacity-90",
            children: r("documentError.retry")
          })]
        })
      ]
    })
  });
}
function Ay({ className: e, children: t }) {
  const n = Z(), o = Ee(), r = Ne(ea), a = r.visible && r.enabled, s = k(0), [l, d] = C(!1), c = (f) => a && Vc(f.dataTransfer), p = () => {
    s.current = 0, d(!1);
  };
  return /* @__PURE__ */ i("div", {
    className: e,
    onDragEnter: (f) => {
      c(f) && (f.preventDefault(), s.current += 1, d(!0));
    },
    onDragOver: (f) => {
      c(f) && (f.preventDefault(), f.dataTransfer.dropEffect = "copy");
    },
    onDragLeave: () => {
      s.current !== 0 && (s.current -= 1, s.current === 0 && d(!1));
    },
    onDrop: (f) => {
      if (p(), !c(f)) return;
      f.preventDefault(), f.stopPropagation();
      const u = Array.from(f.dataTransfer.files).filter(Wa);
      if (u.length === 0) return;
      const m = { files: u };
      o.execute(ea, { args: m }).catch(() => {
      });
    },
    children: [t, l && /* @__PURE__ */ i("div", {
      "data-epdf-drop-target": "",
      className: "border-accent bg-accent-light/60 pointer-events-none absolute inset-2 z-40 grid place-items-center rounded-lg border-2 border-dashed",
      children: /* @__PURE__ */ i("span", {
        className: "bg-elevated text-fg rounded-full px-4 py-1.5 text-sm font-medium shadow-lg",
        children: n("dropToOpen.label", { fallback: "Drop a PDF to open it" })
      })
    })]
  });
}
function Iy() {
  const e = nt(Xc);
  return e.isOpen ? /* @__PURE__ */ i(Ly, { onClose: e.close }) : null;
}
function Ly({ onClose: e }) {
  const t = Z(), n = et(), o = re(pt), r = cn((f) => f.currentPageIndex + 1), a = cn((f) => f.pageCount), [s, l] = C(() => String(r)), d = () => {
    const f = Number.parseInt(s, 10);
    Number.isFinite(f) && a > 0 && o?.goToPage(Math.min(Math.max(f, 1), a) - 1), e();
  }, [c, p = ""] = t("pageNumber.page", { params: {
    current: "",
    total: a
  } }).split("");
  return /* @__PURE__ */ i(li, {
    labelledBy: n,
    onClose: e,
    className: "border-border bg-surface w-80 rounded-lg border p-4 shadow-xl",
    children: /* @__PURE__ */ i("form", {
      onSubmit: (f) => {
        f.preventDefault(), d();
      },
      children: [
        /* @__PURE__ */ i("h2", {
          id: n,
          className: "text-fg text-base font-semibold",
          children: t("commands.page.goTo")
        }),
        /* @__PURE__ */ i("label", {
          className: "text-fg-secondary mt-3 flex items-center gap-2 text-sm",
          children: [
            c,
            /* @__PURE__ */ i("input", {
              type: "text",
              inputMode: "numeric",
              "aria-label": t("pageNumber.goToPage"),
              value: s,
              onChange: (f) => l(f.target.value.replace(/[^0-9]/g, "")),
              onFocus: (f) => f.currentTarget.select(),
              style: { width: `${String(a).length + 2}ch` },
              className: "border-border bg-surface text-fg focus:border-accent focus:ring-accent rounded-md border px-1.5 py-1 text-center tabular-nums outline-none focus:ring-1"
            }),
            p
          ]
        }),
        /* @__PURE__ */ i("div", {
          className: "mt-4 flex justify-end gap-2",
          children: [/* @__PURE__ */ i("button", {
            type: "button",
            onClick: e,
            className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm",
            children: t("demo.cancel")
          }), /* @__PURE__ */ i("button", {
            type: "submit",
            className: "bg-accent text-on-accent hover:bg-accent-hover rounded-md px-3 py-1.5 text-sm",
            children: t("goToPage.go")
          })]
        })
      ]
    })
  });
}
function cu({ small: e = !1 }) {
  const t = Z(), n = Ke(), { status: o, slow: r } = vg(), a = o === "loading" && r;
  if (!a && !(o === "error" || o === "forbidden")) return null;
  const { viewScale: s, rotation: l } = n.transform, d = n.getViewDemand?.().visibleRect, c = d && d.width > 0 && d.height > 0 ? {
    x: (d.x + d.width / 2) * s,
    y: (d.y + d.height / 2) * s
  } : {
    x: n.transform.contentWidth / 2,
    y: n.transform.contentHeight / 2
  }, p = {
    position: "absolute",
    left: c.x,
    top: c.y,
    transform: `translate(-50%, -50%) rotate(${-l}deg)`,
    pointerEvents: "none"
  };
  if (a) {
    const f = e ? "h-5 w-5" : "h-8 w-8";
    return /* @__PURE__ */ i("div", {
      style: p,
      children: /* @__PURE__ */ i("div", {
        part: "page-loading",
        role: "status",
        "aria-label": t("demo.pageLoading", { params: { page: n.pageIndex + 1 } }),
        className: `border-border-subtle border-t-accent ${f} rounded-full border-2 motion-safe:animate-spin`
      })
    });
  }
  return e ? null : /* @__PURE__ */ i("p", {
    part: "page-error",
    role: "status",
    className: "text-fg-muted m-0 max-w-[16rem] text-center text-sm",
    style: p,
    children: t(o === "forbidden" ? "demo.pageForbidden" : "demo.pageError")
  });
}
const Br = {
  initial: 288,
  min: 200,
  max: 640
}, Ry = {
  compact: "sheet",
  medium: "overlay",
  expanded: "dock"
};
function du(e, t) {
  return (t === void 0 ? void 0 : Uu(t)[e]) ?? Ry[e];
}
function gi(e) {
  const t = e === void 0 ? {} : ju(e), n = t.max ?? Br.max, o = Math.min(t.min ?? Br.min, n);
  return {
    initial: t.initial ?? Br.initial,
    min: o,
    max: n
  };
}
function bi(e, t) {
  return Math.max(t.min, Math.min(t.max, Math.floor(e / 2)));
}
function pr(e, t, n) {
  const o = bi(t, n);
  return Math.round(Math.min(o, Math.max(n.min, e)));
}
function Dy(e, t) {
  return Math.round(Math.max(0, Math.min(e, t - 48)));
}
function $y(e, t, n) {
  const o = Math.min(n.max, Math.max(n.min, e));
  return Math.round(Math.max(0, Math.min(o, t)));
}
const zy = (e, t) => du(e, t) === "dock";
function Fy(e, t) {
  return e === "start" == (t === "ltr") ? 1 : -1;
}
function ca(e, t, n) {
  return pr(e + t * Fy(n.side, n.dir), n.viewerWidth, n.widths);
}
function By(e, t, n, o) {
  const r = 16 * (n ? 4 : 1);
  return t === "ArrowRight" ? ca(e, r, o) : t === "ArrowLeft" ? ca(e, -r, o) : t === "Home" ? pr(o.widths.min, o.viewerWidth, o.widths) : t === "End" ? bi(o.viewerWidth, o.widths) : null;
}
function Ky(e) {
  const { size: t } = mt(), n = du(t, e.present);
  return n === "sheet" ? /* @__PURE__ */ i(Wy, { ...e }) : n === "overlay" ? /* @__PURE__ */ i(Gy, { ...e }) : /* @__PURE__ */ i(Hy, { ...e });
}
function vi({ title: e, header: t, onClose: n }) {
  const o = Z();
  return /* @__PURE__ */ i("div", {
    part: "panel-header",
    "data-epdf-panel-header": "",
    className: "border-border-subtle flex min-h-11 shrink-0 items-center gap-2 border-b px-3 py-1.5",
    children: [/* @__PURE__ */ i("div", {
      className: "flex min-w-0 flex-1 items-center",
      children: t ?? /* @__PURE__ */ i("h2", {
        className: "text-fg truncate text-sm font-semibold",
        children: e
      })
    }), n && /* @__PURE__ */ i(Zn, {
      content: { label: o("panel.close") },
      children: (r) => /* @__PURE__ */ i("button", {
        ...r,
        type: "button",
        onClick: n,
        "aria-label": o("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-7 w-7 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(q, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
const il = /* @__PURE__ */ new WeakMap();
function Uy(e) {
  let t = il.get(e);
  return t || (t = /* @__PURE__ */ new Map(), il.set(e, t)), t;
}
function wi(e, t) {
  const n = Uy(ft()), [, o] = Nt((s) => s + 1, 0);
  return [n.get(e) ?? t.initial, (s) => {
    n.get(e) !== s && (n.set(e, s), o());
  }];
}
function Hy({ id: e, side: t, width: n, resizable: o = !0, closable: r = !0, title: a, onClose: s, header: l, bars: d, children: c }) {
  const p = mt(), f = et(), u = gi(n), [m, g] = wi(e, u), h = pr(m, p.width, u), w = nd(), b = {
    side: t,
    dir: p.dir,
    viewerWidth: p.width,
    widths: u
  };
  return /* @__PURE__ */ i("section", {
    id: f,
    role: "region",
    "aria-label": a,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "dock",
    className: `bg-surface border-border-subtle relative z-[35] flex shrink-0 flex-col ${t === "start" ? "border-e" : "border-s"}`,
    style: { width: h },
    children: [
      /* @__PURE__ */ i(vi, {
        title: a,
        header: l,
        onClose: r ? s : void 0
      }),
      d,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: c
      }),
      o && /* @__PURE__ */ i(uu, {
        regionId: f,
        edge: b,
        title: a,
        width: h,
        onWidth: g,
        onResized: (v) => w({
          id: e,
          width: v
        })
      })
    ]
  });
}
function uu({ regionId: e, edge: t, title: n, width: o, onWidth: r, onResized: a }) {
  const s = Z(), l = k(null), d = (f) => {
    f.pointerType === "mouse" && f.button !== 0 || (f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId), l.current = {
      pointerId: f.pointerId,
      startX: f.clientX,
      startWidth: o,
      width: o
    });
  }, c = (f) => {
    const u = l.current;
    !u || u.pointerId !== f.pointerId || (u.width = ca(u.startWidth, f.clientX - u.startX, t), r(u.width));
  }, p = (f) => {
    const u = l.current;
    u?.pointerId === f.pointerId && (l.current = null, u.width !== u.startWidth && a(u.width));
  };
  return /* @__PURE__ */ i("div", {
    role: "separator",
    "aria-orientation": "vertical",
    "aria-controls": e,
    "aria-label": s("panel.resize", { params: { title: n } }),
    "aria-valuenow": o,
    "aria-valuemin": t.widths.min,
    "aria-valuemax": bi(t.viewerWidth, t.widths),
    tabIndex: 0,
    "data-epdf-panel-edge": "",
    className: `focus-visible:bg-accent/40 hover:bg-accent/20 absolute inset-y-0 z-10 w-2 cursor-col-resize touch-none outline-none transition-colors ${t.side === "start" ? "-end-1" : "-start-1"}`,
    onPointerDown: d,
    onPointerMove: c,
    onPointerUp: p,
    onPointerCancel: p,
    onKeyDown: (f) => {
      const u = By(o, f.key, f.shiftKey, t);
      u !== null && (f.preventDefault(), u !== o && (r(u), a(u)));
    }
  });
}
const jy = {
  start: "start-0 border-e starting:-translate-x-full rtl:starting:translate-x-full",
  end: "end-0 border-s starting:translate-x-full rtl:starting:-translate-x-full"
};
function Gy({ id: e, side: t, width: n, resizable: o = !0, title: r, onClose: a, header: s, bars: l, list: d, children: c }) {
  const p = mt(), f = et(), u = gi(n), [m, g] = wi(e, u), h = pr(m, p.width, u), w = nd(), b = {
    side: t,
    dir: p.dir,
    viewerWidth: p.width,
    widths: u
  }, v = k(null), _ = k(a);
  return _.current = a, L(() => {
    const P = v.current;
    if (!P) return;
    const S = sr(P, {
      onEscape: () => _.current(),
      trap: !1
    });
    return () => S.release();
  }, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    "aria-hidden": "true",
    "data-epdf-scrim": "",
    className: `absolute inset-0 z-30 ${Qa}`,
    onClick: () => _.current()
  }), /* @__PURE__ */ i("section", {
    ref: v,
    id: f,
    role: "dialog",
    "aria-label": r,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "overlay",
    className: `bg-surface border-border-subtle absolute inset-y-0 z-40 flex flex-col shadow-xl transition-[translate] duration-200 ease-out motion-reduce:transition-none ${jy[t]}`,
    style: { width: Dy(h, p.width) },
    children: [
      /* @__PURE__ */ i(vi, {
        title: r,
        header: s,
        onClose: a
      }),
      l,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: /* @__PURE__ */ i(Od, {
          value: d ? () => _.current() : () => {
          },
          children: c
        })
      }),
      o && /* @__PURE__ */ i(uu, {
        regionId: f,
        edge: b,
        title: r,
        width: h,
        onWidth: g,
        onResized: (P) => w({
          id: e,
          width: P
        })
      })
    ]
  })] });
}
function Wy({ id: e, width: t, title: n, onClose: o, header: r, bars: a, list: s, children: l }) {
  const d = mt(), c = gi(t), [p] = wi(e, c);
  return /* @__PURE__ */ i(Pd, {
    label: n,
    onClose: o,
    size: "panel",
    width: d.size === "compact" ? void 0 : $y(p, d.width, c),
    list: s,
    part: "panel",
    data: {
      "epdf-panel": e,
      present: "sheet"
    },
    header: /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(vi, {
      title: n,
      header: r,
      onClose: o
    }), a] }),
    children: l
  });
}
function Vy({ id: e, side: t, title: n, onClose: o, children: r }) {
  const a = Z(), { size: s } = mt(), l = k(null), d = k(o);
  return d.current = o, L(() => {
    const c = l.current;
    if (!c) return;
    const p = sr(c, {
      onEscape: () => d.current(),
      trap: !1
    });
    return () => p.release();
  }, []), /* @__PURE__ */ i("section", {
    ref: l,
    role: "dialog",
    "aria-label": n,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "bar",
    className: `bg-surface border-border-subtle absolute top-2 z-40 flex items-start gap-1 rounded-lg border p-2 shadow-xl ${s === "compact" ? "inset-x-2" : `w-[24rem] max-w-[calc(100%-1rem)] ${t === "start" ? "start-2" : "end-2"}`}`,
    children: [/* @__PURE__ */ i("div", {
      className: "min-w-0 flex-1",
      children: r
    }), /* @__PURE__ */ i(Zn, {
      content: { label: a("panel.close") },
      children: (c) => /* @__PURE__ */ i("button", {
        ...c,
        type: "button",
        onClick: o,
        "aria-label": a("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-8 w-8 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(q, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
function qy({ id: e, title: t, panels: n }) {
  const o = Z(), [r, a] = C(!1), s = Se({ label: o("panels.switch") });
  return /* @__PURE__ */ i("div", {
    className: "relative flex min-w-0",
    children: [
      /* @__PURE__ */ i("button", {
        ...s.trigger,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": r,
        "data-epdf-panel-switcher": "",
        onClick: () => a((l) => !l),
        className: "text-fg hover:bg-hover -ms-1.5 flex min-w-0 items-center gap-1 rounded-md px-1.5 py-1 text-sm font-semibold",
        children: [/* @__PURE__ */ i("span", {
          className: "truncate",
          children: t
        }), /* @__PURE__ */ i(q, {
          name: "chevronDown",
          size: 16,
          className: "text-fg-muted shrink-0"
        })]
      }),
      s.element,
      r && /* @__PURE__ */ i(Jn, {
        onClose: () => a(!1),
        children: /* @__PURE__ */ i("div", {
          className: "min-w-48 p-1",
          children: n.map((l) => /* @__PURE__ */ i(Yy, {
            panel: l,
            current: l === e,
            onPicked: () => a(!1)
          }, l))
        })
      })
    ]
  });
}
function Yy({ panel: e, current: t, onPicked: n }) {
  const o = Ne(Tt(e));
  return o.visible ? /* @__PURE__ */ i(Qn, {
    command: {
      ...o,
      active: t
    },
    choice: "radio",
    onSelect: () => {
      t || o.run(), n();
    }
  }) : null;
}
const mo = 2;
function pu(e) {
  const t = e[0];
  return t ? Math.max(1, e.filter((n) => Math.abs(n.y - t.y) < 1).length) : 1;
}
function sl(e, t, n) {
  const o = Math.max(e.x - t, 0, t - (e.x + e.width)), r = Math.max(e.y - n, 0, n - (e.y + e.height));
  return Math.hypot(o, r);
}
function Xy(e, t, n) {
  const o = e.filter((l) => !t.has(l)), r = "before" in n ? n.before : n.after, a = o.indexOf(r) + ("after" in n ? 1 : 0), s = e.filter((l) => t.has(l));
  return [
    ...o.slice(0, a),
    ...s,
    ...o.slice(a)
  ];
}
function Zy(e, t, n, o, r) {
  let a = null;
  for (const p of e) (!a || sl(p, t.x, t.y) < sl(a, t.x, t.y)) && (a = p);
  if (!a || r.has(a.page)) return null;
  const s = pu(e) > 1, l = s ? t.x < a.x + a.width / 2 : t.y < a.y + a.height / 2, d = l ? { before: a.page } : { after: a.page };
  if (r.size > 0 && Xy(o, r, d).every((p, f) => p === o[f]))
    return null;
  const c = n.gap / 2;
  return {
    position: d,
    line: s ? {
      x: (l ? a.x - c : a.x + a.width + c) - mo / 2,
      y: a.y,
      width: mo,
      height: a.height
    } : {
      x: a.x,
      y: (l ? a.y - c : a.y + a.height + n.band + c) - mo / 2,
      width: a.width,
      height: mo
    }
  };
}
function Jy(e, t, n) {
  const o = e.flatMap((r, a) => t.has(r) ? [a] : []);
  if (o.length === 0) return null;
  if (n < 0) {
    for (let r = o[0] - 1; r >= 0; r -= 1) if (!t.has(e[r])) return { before: e[r] };
    return null;
  }
  for (let r = o[o.length - 1] + 1; r < e.length; r += 1) if (!t.has(e[r])) return { after: e[r] };
  return null;
}
const Qy = 4, e2 = 450, ll = 28, t2 = 16;
function cl(e) {
  return e.listVisiblePages().map((t) => ({
    page: t.ref.objectNumber,
    x: t.screenX,
    y: t.screenY,
    width: t.transform.viewWidth,
    height: t.transform.viewHeight
  }));
}
const Kr = (e) => "before" in e ? { before: Oo(e.before) } : { after: Oo(e.after) };
function n2() {
  const e = Z(), t = et(), n = us(), o = us(In), r = cn((y) => y.currentPageIndex), a = ng(), s = Og(), l = Pg((y) => y.selected), d = Ee(), c = Ne("page:insert-file"), p = Ne("page:insert-blank"), f = p.visible && p.enabled, u = x0(), m = k(null), [g, h] = C(null), [w, b] = C(null), [v, _] = C(!1), [P, S] = C(null), x = k(null);
  x.current = P;
  const [M, O] = C(null), E = k(null), R = k(!1), F = a.map((y) => y.ref.objectNumber), ee = (y) => y === null ? -1 : F.indexOf(y), le = new Set(l.map((y) => y.objectNumber)), ne = ee(g) >= 0 ? ee(g) : r;
  T(() => o.reveal(r), [r, o]);
  const _e = cn((y) => y.pageCount, In), ke = l[l.length - 1]?.objectNumber ?? null, ve = ke === null ? -1 : F.indexOf(ke);
  T(() => {
    ve >= 0 && ve < _e && o.reveal(ve);
  }, [
    ve,
    _e,
    o
  ]);
  const at = () => {
    const { gap: y, pageFrame: B } = o.getSettings();
    return {
      gap: typeof y == "object" && y !== null && "px" in y ? y.px : t2,
      band: B.bottom
    };
  }, G = (y, B) => {
    const V = m.current?.getBoundingClientRect();
    return V ? {
      x: y - V.left,
      y: B - V.top
    } : null;
  }, fe = (y, B, V) => {
    const ae = G(y, B);
    return ae ? Zy(cl(o), ae, at(), F, V) : null;
  }, N = (y) => {
    n.goToPage(y), u();
  }, ce = (y) => s.select(y), J = (y, B, V) => {
    if (R.current) {
      R.current = !1;
      return;
    }
    const ae = y.objectNumber;
    if (h(ae), f && (V.metaKey || V.ctrlKey)) {
      ce(le.has(ae) ? l.filter((W) => W.objectNumber !== ae) : [...l, y]), b(ae);
      return;
    }
    if (f && V.shiftKey && ee(w) >= 0) {
      const W = ee(w), [me, X] = W < B ? [W, B] : [B, W];
      ce(a.slice(me, X + 1).map((br) => br.ref));
      return;
    }
    b(ae), f && ce([y]), N(B);
  }, Ie = (y) => {
    h(y.objectNumber), le.has(y.objectNumber) || ce([y]);
  }, Rt = (y) => m.current?.querySelector(`[data-epdf-page-menu="${y}"] button`)?.click(), it = () => {
    E.current !== null && clearTimeout(E.current), E.current = null;
  }, eo = (y, B) => {
    if (!f || B.button !== 0 || B.target.closest("[data-epdf-page-menu]")) return;
    const V = y.objectNumber, ae = le.has(V) ? le : /* @__PURE__ */ new Set([V]);
    S({
      pointerId: B.pointerId,
      startX: B.clientX,
      startY: B.clientY,
      page: V,
      moving: ae,
      held: !1,
      active: !1,
      drop: null
    }), B.pointerType !== "mouse" && (E.current = setTimeout(() => {
      const W = x.current;
      W && !W.active && S({
        ...W,
        held: !0
      });
    }, e2));
  }, ht = P?.active === !0, mr = P !== null;
  T(() => {
    if (!mr) return;
    const y = (W) => {
      const me = x.current;
      if (!me || W.pointerId !== me.pointerId) return;
      if (!me.active) {
        if (Math.hypot(W.clientX - me.startX, W.clientY - me.startY) <= Qy) return;
        if (W.pointerType !== "mouse" && !me.held) {
          it(), S(null);
          return;
        }
      }
      const X = m.current?.getBoundingClientRect();
      X && W.clientY < X.top + ll ? o.scrollBy({ top: -8 }) : X && W.clientY > X.bottom - ll && o.scrollBy({ top: 8 }), S({
        ...me,
        active: !0,
        drop: fe(W.clientX, W.clientY, me.moving)
      });
    }, B = (W, me) => {
      it();
      const X = x.current;
      if (!X || W.pointerId !== X.pointerId) return;
      if (S(null), !X.active) {
        X.held && me && (R.current = !0, Ie(Oo(X.page)), Rt(X.page));
        return;
      }
      if (R.current = !0, setTimeout(() => {
        R.current = !1;
      }, 0), !me || !X.drop) return;
      const br = a.filter((vr) => X.moving.has(vr.ref.objectNumber));
      s.reorder(br.map((vr) => vr.ref), Kr(X.drop.position)).catch(() => {
      });
    }, V = (W) => B(W, !0), ae = (W) => B(W, !1);
    return window.addEventListener("pointermove", y), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", ae), () => {
      window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", ae);
    };
  }), T(() => {
    if (!ht) return;
    const y = (B) => B.preventDefault();
    return document.addEventListener("touchmove", y, { passive: !1 }), () => document.removeEventListener("touchmove", y);
  }, [ht]), T(() => it, []);
  const gt = (y) => f && c.visible && c.enabled && Vc(y.dataTransfer), vn = (y) => {
    gt(y) && (y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "copy", O(fe(y.clientX, y.clientY, /* @__PURE__ */ new Set())));
  }, hr = (y) => {
    if (!gt(y)) return;
    y.stopPropagation();
    const B = y.relatedTarget;
    (!B || !m.current?.contains(B)) && O(null);
  }, gr = (y) => {
    if (!gt(y)) return;
    y.preventDefault(), y.stopPropagation();
    const B = fe(y.clientX, y.clientY, /* @__PURE__ */ new Set());
    O(null);
    const V = Array.from(y.dataTransfer.files).filter(Wa);
    if (V.length === 0) return;
    const ae = {
      files: V,
      ...B ? { position: Kr(B.position) } : {}
    };
    d.execute("page:insert-file", { args: ae }).catch(() => {
    });
  }, wn = (y, B) => {
    const V = a[y];
    if (V) {
      if (h(V.ref.objectNumber), o.reveal(y), !f) {
        n.goToPage(y);
        return;
      }
      if (B && ee(w) >= 0) {
        const ae = ee(w), [W, me] = ae < y ? [ae, y] : [y, ae];
        ce(a.slice(W, me + 1).map((X) => X.ref));
        return;
      }
      b(V.ref.objectNumber), ce([V.ref]), n.goToPage(y);
    }
  }, st = (y) => {
    if (y.target !== y.currentTarget || a.length === 0) return;
    _(!0);
    const B = pu(cl(o)), V = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -B,
      ArrowDown: B
    }[y.key], ae = y.metaKey || y.ctrlKey;
    if (V !== void 0 && y.altKey && f) {
      y.preventDefault();
      const W = Jy(F, le, V < 0 ? -1 : 1), me = a.filter((X) => le.has(X.ref.objectNumber));
      W && me.length > 0 && s.reorder(me.map((X) => X.ref), Kr(W)).catch(() => {
      });
      return;
    }
    if (V !== void 0) {
      y.preventDefault(), wn(Math.max(0, Math.min(a.length - 1, ne + V)), y.shiftKey);
      return;
    }
    switch (y.key) {
      case "Home":
      case "End":
        y.preventDefault(), wn(y.key === "Home" ? 0 : a.length - 1, y.shiftKey);
        return;
      case "Enter":
        y.preventDefault(), N(ne);
        return;
      case " ": {
        if (!f) return;
        y.preventDefault();
        const W = a[ne];
        if (!W) return;
        const me = W.ref.objectNumber;
        b(me), ce(le.has(me) ? l.filter((X) => X.objectNumber !== me) : [...l, W.ref]);
        return;
      }
      case "Delete":
      case "Backspace":
        if (!f) return;
        y.preventDefault(), d.execute("page:delete").catch(() => {
        });
        return;
      case "a":
      case "A":
        if (!ae || !f) return;
        y.preventDefault(), d.execute("page:select-all").catch(() => {
        });
        return;
    }
  }, qt = a[ne]?.ref ?? null, yn = ht ? P.drop : M;
  return /* @__PURE__ */ i("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: /* @__PURE__ */ i("div", {
      ref: m,
      role: "listbox",
      "aria-label": e("panels.thumbnails"),
      "aria-multiselectable": f || void 0,
      tabIndex: 0,
      "aria-activedescendant": v && qt ? `${t}-${qt.objectNumber}` : void 0,
      onKeyDown: st,
      onFocus: (y) => y.target === y.currentTarget && _(y.currentTarget.matches(":focus-visible")),
      onBlur: (y) => y.target === y.currentTarget && _(!1),
      onDragEnter: vn,
      onDragOver: vn,
      onDragLeave: hr,
      onDrop: gr,
      className: "focus-visible:ring-accent relative flex min-h-0 flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset",
      children: /* @__PURE__ */ i(Pc, {
        token: In,
        className: "flex-1",
        style: { position: "relative" },
        overlay: /* @__PURE__ */ i(D, { children: [yn && /* @__PURE__ */ i("div", {
          "aria-hidden": !0,
          className: "bg-accent pointer-events-none absolute rounded-full",
          style: {
            left: yn.line.x,
            top: yn.line.y,
            width: yn.line.width,
            height: yn.line.height
          }
        }), /* @__PURE__ */ i(Qr, { axis: "y" })] }),
        pageChrome: (y) => {
          const B = y.ref.objectNumber, V = f && le.has(B), ae = y.pageIndex === r, W = v && qt?.objectNumber === B, me = ht && P.moving.has(B);
          return /* @__PURE__ */ i("div", {
            className: "group",
            style: {
              position: "absolute",
              inset: 0
            },
            children: [
              /* @__PURE__ */ i(_d, {
                label: e("thumbnails.page", { params: { page: y.pageIndex + 1 } }),
                id: `${t}-${B}`,
                role: "option",
                "aria-selected": f ? V : ae,
                "aria-current": ae ? "page" : void 0,
                tabIndex: -1,
                onClick: (X) => J(y.ref, y.pageIndex, X),
                onPointerDown: (X) => eo(y.ref, X),
                onContextMenu: (X) => {
                  f && (X.preventDefault(), Ie(y.ref), Rt(B));
                },
                className: `box-border cursor-pointer touch-manipulation rounded ${V || ae ? "border-accent border-2" : "border-border-subtle border"} ${ae ? "ring-accent-light ring-2" : ""} ${V ? "bg-accent/10" : ""} ${W ? "outline-accent outline outline-2 outline-offset-2" : ""} ${me ? "bg-surface/60" : ""}`,
                style: {
                  position: "absolute",
                  top: y.frame.top,
                  left: y.frame.left,
                  right: y.frame.right,
                  bottom: y.frame.bottom
                }
              }),
              f && /* @__PURE__ */ i("span", {
                "data-epdf-page-menu": B,
                onClick: (X) => X.stopPropagation(),
                onPointerDownCapture: () => Ie(y.ref),
                className: `bg-elevated absolute rounded shadow-sm ${V || W ? "" : "opacity-0 focus-within:opacity-100 group-hover:opacity-100"}`,
                style: {
                  top: y.frame.top + 4,
                  right: y.frame.right + 4
                },
                children: /* @__PURE__ */ i(o2, {})
              }),
              /* @__PURE__ */ i("div", {
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: y.frame.bottom,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "var(--epdf-text-muted)",
                  pointerEvents: "none"
                },
                children: y.pageIndex + 1
              })
            ]
          });
        },
        children: () => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(Tc, { thumbnail: !0 }), /* @__PURE__ */ i(cu, { small: !0 })] })
      })
    })
  });
}
function o2() {
  const e = Ne("menu:page");
  return e.visible ? /* @__PURE__ */ i(ur, {
    cmd: e,
    variant: "icon",
    run: () => void e.run()
  }) : null;
}
const r2 = be(() => import("./search-panel-B_OG5fwE-pjzt6Xpt.js").then((e) => e.SearchPanel)), a2 = be(() => import("./search-panel-B_OG5fwE-pjzt6Xpt.js").then((e) => e.FindBar)), i2 = be(() => import("./comments-panel-D1OHIWjO-B-1zoprd.js").then((e) => e.CommentsPanel)), s2 = be(() => import("./measurement-6M_KEsFK-DDMSgp2p.js").then((e) => e.MeasurementSection)), l2 = be(() => import("./annotation-style-BZv7nj7j-DqR7rdxp.js").then((e) => e.AnnotationStylePanel)), c2 = be(() => import("./stamps-panel-CYh8_ioD-D9sdrrRr.js").then((e) => e.StampsPanel)), d2 = be(() => import("./signatures-panel-Bm5Zy7vX-KRkyjWs-.js").then((e) => e.SignaturesPanel)), u2 = be(() => import("./redaction-panel-Djm12Ydh-CVOLWJwE.js").then((e) => e.RedactionPanel)), p2 = be(() => import("./outline-panel-DHl5S36S-DFTdidaG.js").then((e) => e.OutlinePanel)), f2 = be(() => import("./attachments-panel-B4uyfniw-1g1ulko1.js").then((e) => e.AttachmentsPanel)), m2 = be(() => import("./form-design-panel-DkAApFXn-D8rYhFdp.js").then((e) => e.FormDesignPanel)), fu = /* @__PURE__ */ new Map([
  ["thumbnails", {
    draw: () => /* @__PURE__ */ i(n2, {}),
    list: !0
  }],
  ["outline", {
    draw: (e) => /* @__PURE__ */ i(p2, {}, e ?? "none"),
    list: !0,
    scope: X0
  }],
  ["attachments", {
    draw: (e) => /* @__PURE__ */ i(f2, {}, e ?? "none"),
    list: !0
  }],
  ["search", {
    draw: (e) => /* @__PURE__ */ i(r2, {}, e ?? "none"),
    list: !0,
    bar: {
      when: (e, t) => e.tryCapability(fn, t ?? void 0)?.canSearch({ snippets: !0 }) === !1,
      draw: (e) => /* @__PURE__ */ i(a2, {}, e ?? "none")
    }
  }],
  ["comments", { draw: (e) => /* @__PURE__ */ i(i2, {}, e ?? "none") }],
  ["measurement", { draw: (e) => /* @__PURE__ */ i(s2, {}, e ?? "none") }],
  ["style", { draw: () => /* @__PURE__ */ i(l2, {}) }],
  ["stamps", { draw: () => /* @__PURE__ */ i(c2, {}) }],
  ["signatures", {
    draw: () => /* @__PURE__ */ i(d2, {}),
    list: !0
  }],
  ["redaction", { draw: () => /* @__PURE__ */ i(u2, {}) }],
  ["form-design", { draw: (e) => /* @__PURE__ */ i(m2, {}, e ?? "none") }]
]), h2 = [], ho = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]), g2 = (e, t) => ho(e.shown, t.shown) && ho(e.off, t.off) && ho(e.open, t.open) && ho(e.bars, t.bars), dl = /* @__PURE__ */ new WeakMap();
function b2(e, t) {
  let n = dl.get(e);
  return n || (n = {
    start: /* @__PURE__ */ new Set(),
    end: /* @__PURE__ */ new Set()
  }, dl.set(e, n)), n[t];
}
function ul({ side: e }) {
  const { data: t, env: n } = rt(), o = Ee(), r = re(U), a = Me(), s = z(() => Aw(t, e), [t, e]), { shown: l, off: d, open: c, bars: p } = pe((u) => {
    const m = (g) => o.resolveCommand(Tt(g), a ?? void 0)?.visible;
    return {
      shown: s.filter((g) => m(g) === !0),
      off: s.filter((g) => m(g) === !1),
      open: r ? s.filter((g) => r.isOpen(g)) : h2,
      bars: s.filter((g) => fu.get(g)?.bar?.when(u, a) === !0)
    };
  }, g2);
  Lb((u) => u.onSurfaceOpened, (u) => {
    if (!(!r || !s.includes(u.id)))
      for (const m of s) m !== u.id && r.isOpen(m) && r.close(m);
  });
  const f = c.find((u) => l.includes(u)) ?? null;
  return L(() => {
    if (!r) return;
    for (const h of c) h !== f && (f !== null || d.includes(h)) && r.close(h);
    if (n === Va) return;
    const u = t.panels ?? {}, m = b2(r, e), g = Iw(u, {
      ids: s,
      shown: l,
      current: f,
      docks: (h) => zy(n.size, u[h]?.present) && !p.includes(h)
    }, m);
    for (const h of g.started) m.add(h);
    g.open !== null && r.open(g.open);
  }, [
    r,
    e,
    t,
    n,
    s,
    l,
    c,
    d,
    p,
    f
  ]), f === null ? null : /* @__PURE__ */ i(v2, {
    id: f,
    side: e,
    siblings: l
  }, f);
}
function v2({ id: e, side: t, siblings: n }) {
  const o = rt().data.panels?.[e], r = Ee(), a = re(U), s = Me(), l = fu.get(e), d = pe((f) => l?.bar?.when(f, s) === !0), c = pe(() => r.resolveCommand(Tt(e), s ?? void 0)?.label ?? null);
  if (!o) return null;
  const p = c ?? o.title ?? e;
  return d ? /* @__PURE__ */ i(Vy, {
    id: e,
    side: t,
    title: p,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.bar?.draw(s)
    })
  }) : /* @__PURE__ */ i(l?.scope ?? D, { children: /* @__PURE__ */ i(Ky, {
    id: e,
    side: t,
    present: o.present,
    width: o.width,
    resizable: o.resizable,
    closable: o.closable !== !1,
    title: p,
    header: n.length > 1 ? /* @__PURE__ */ i(qy, {
      id: e,
      title: p,
      panels: n
    }) : void 0,
    bars: /* @__PURE__ */ i(wy, { panel: e }),
    list: l?.list,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.draw(s)
    })
  }) });
}
function w2() {
  let e = [];
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    e = o;
    for (const r of [...t]) r();
  };
  return {
    list: () => e,
    subscribe(o) {
      return t.add(o), () => {
        t.delete(o);
      };
    },
    place(o) {
      const r = e.findIndex((a) => a.host === o.host);
      n(r < 0 ? [...e, o] : e.map((a, s) => s === r ? o : a));
    },
    remove(o) {
      e.some((r) => r.host === o) && n(e.filter((r) => r.host !== o));
    }
  };
}
const Ur = /* @__PURE__ */ new WeakSet();
function y2(e, t) {
  const { visible: n, enabled: o } = t;
  L(() => {
    !n && !e.hidden ? (e.hidden = !0, Ur.add(e)) : n && Ur.has(e) && (e.hidden = !1, Ur.delete(e)), o ? e.removeAttribute("aria-disabled") : e.setAttribute("aria-disabled", "true");
  }, [
    e,
    n,
    o
  ]);
}
function mu({ icon: e, label: t }) {
  return e ? /* @__PURE__ */ i(q, {
    name: e,
    size: 20
  }) : /* @__PURE__ */ i("span", {
    className: "whitespace-nowrap px-1 text-sm",
    children: t
  });
}
function _2({ host: e, commandId: t, active: n }) {
  const o = Ne(t);
  return y2(e, o), o.visible ? /* @__PURE__ */ i(ur, {
    cmd: n ? {
      ...o,
      active: n
    } : o,
    variant: "icon",
    run: () => void o.run().catch(() => {
    })
  }) : null;
}
function x2({ icon: e, label: t, active: n }) {
  const o = Se(t ? {
    label: t,
    labelShown: !e
  } : null);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    "aria-label": t ?? void 0,
    "aria-pressed": n || void 0,
    part: Ae(n),
    className: Be(n),
    children: /* @__PURE__ */ i(mu, {
      icon: e,
      label: t
    })
  }), o.element] });
}
function k2({ button: e }) {
  return e.command ? /* @__PURE__ */ i(_2, {
    host: e.host,
    commandId: e.command,
    active: e.active
  }) : /* @__PURE__ */ i(x2, {
    icon: e.icon,
    label: e.label,
    active: e.active
  });
}
const S2 = (e) => ({
  id: "",
  label: e.label,
  icon: e.icon ?? void 0,
  shortcuts: [],
  enabled: !0,
  active: e.active,
  pressable: !1,
  visible: !0,
  categories: []
});
function M2({ item: e, commandId: t, onPicked: n }) {
  const o = Ne(t);
  if (!o.visible) return null;
  const r = {
    ...o,
    label: e.label || o.label,
    icon: e.icon ?? o.icon,
    active: e.active || o.active
  };
  return /* @__PURE__ */ i(Qn, {
    command: r,
    choice: r.active ? "checkbox" : "none",
    onSelect: () => {
      o.run().catch(() => {
      }), e.select(), n();
    }
  });
}
function O2({ menu: e }) {
  const [t, n] = C(!1), o = () => n(!1), r = Se(e.label ? {
    label: e.label,
    labelShown: !e.icon
  } : null);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [
      /* @__PURE__ */ i("button", {
        ...r.trigger,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": t,
        "aria-label": e.label ?? void 0,
        part: Ae(t),
        className: Be(t),
        onClick: () => n((a) => !a),
        children: /* @__PURE__ */ i(mu, {
          icon: e.icon,
          label: e.label
        })
      }),
      r.element,
      t && /* @__PURE__ */ i(Jn, {
        onClose: o,
        children: /* @__PURE__ */ i("div", {
          className: "min-w-52 p-1",
          children: e.items.map((a, s) => a.command ? /* @__PURE__ */ i(M2, {
            item: a,
            commandId: a.command,
            onPicked: o
          }, s) : /* @__PURE__ */ i(Qn, {
            command: S2(a),
            choice: a.active ? "checkbox" : "none",
            onSelect: () => {
              a.select(), o();
            }
          }, s))
        })
      })
    ]
  });
}
function P2({ icon: e }) {
  return e.icon ? /* @__PURE__ */ i(q, {
    name: e.icon,
    size: e.size ?? 20,
    title: e.label ?? void 0,
    className: "block"
  }) : null;
}
const pl = /* @__PURE__ */ new WeakMap();
let C2 = 0;
const T2 = (e) => {
  let t = pl.get(e);
  return t === void 0 && (t = C2++, pl.set(e, t)), t;
};
function E2({ components: e }) {
  const t = Je(e.subscribe, e.list, e.list), n = Dd();
  return Je(n.subscribe, n.version, n.version), /* @__PURE__ */ i(D, { children: t.map((o) => /* @__PURE__ */ i(D, { children: za(/* @__PURE__ */ i(Xn, {
    value: n.edgeOf(o.host),
    children: o.kind === "button" ? /* @__PURE__ */ i(k2, { button: o }) : o.kind === "menu" ? /* @__PURE__ */ i(O2, { menu: o }) : /* @__PURE__ */ i(P2, { icon: o })
  }), o.root) }, T2(o.host))) });
}
const N2 = 2500;
function A2() {
  const e = Z(), [t, n] = C(null), o = Ye((r) => n((a) => ({
    message: r,
    count: (a?.count ?? 0) + 1
  })), []);
  return T(() => {
    if (!t) return;
    const r = setTimeout(() => n(null), N2);
    return () => clearTimeout(r);
  }, [t]), {
    onShortcutRefused: Ye((r, a) => o(a.message), [o]),
    onCopyRefused: Ye(() => o(e("commands.notAllowed.doc-text-copy", { fallback: "Copying isn't allowed" })), [o, e]),
    element: /* @__PURE__ */ i("div", {
      role: "status",
      "aria-live": "polite",
      "data-epdf-refusal-notice": "",
      className: "pointer-events-none absolute inset-x-0 bottom-16 z-30 flex justify-center",
      children: t && /* @__PURE__ */ i("div", {
        className: "border-border-subtle bg-elevated/95 text-fg rounded-full border px-4 py-1.5 text-sm shadow-lg backdrop-blur",
        children: t.message
      }, t.count)
    })
  };
}
function I2() {
  return /* @__PURE__ */ i(Fg, { children: ({ angle: e }) => /* @__PURE__ */ i("div", {
    className: "pointer-events-none whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs text-white",
    children: [e, "°"]
  }) });
}
const L2 = 12, R2 = 38;
function D2() {
  const e = Z(), { touch: t } = mt(), n = qa("selection"), o = ei(n);
  return !n || !o ? null : /* @__PURE__ */ i(Ag, {
    placement: "bottom",
    gap: t ? R2 : L2,
    children: /* @__PURE__ */ i(hi, {
      bar: n,
      view: o,
      label: e("commands.selection.strip")
    })
  });
}
const $2 = 12;
function z2() {
  const e = Z(), t = qa("snapshot"), n = ei(t);
  return !t || !n ? null : /* @__PURE__ */ i(Sg, {
    placement: "bottom",
    gap: $2,
    children: /* @__PURE__ */ i(hi, {
      bar: t,
      view: n,
      label: e("commands.snapshot.strip")
    })
  });
}
const fl = [
  {
    titleKey: "shortcuts.document",
    areas: ["document"]
  },
  {
    titleKey: "shortcuts.viewing",
    areas: [
      "page",
      "zoom",
      "view",
      "search",
      "panel",
      "menu",
      "mode",
      "help"
    ]
  },
  {
    titleKey: "shortcuts.editing",
    areas: [
      "history",
      "tool",
      "selection",
      "annotation",
      "snapshot",
      "redaction",
      "measurement",
      "outline"
    ]
  }
], ml = "shortcuts.other", F2 = /* @__PURE__ */ new Set([
  "selection",
  "annotation",
  "snapshot"
]), hl = (e) => e.split(":")[0] ?? e;
function B2(e, t) {
  const n = [...new Set(e.listShortcuts().map((r) => r.commandId))].flatMap((r) => {
    if (e.getRefusal(r, t)) return [];
    const a = e.resolveCommand(r, t);
    return !a || a.shortcuts.length === 0 ? [] : !a.visible && !F2.has(hl(r)) ? [] : [{
      commandId: r,
      label: a.label,
      shortcuts: a.shortcuts
    }];
  }), o = (r) => fl.find((a) => a.areas.includes(hl(r.commandId)))?.titleKey ?? ml;
  return [...fl.map((r) => r.titleKey), ml].map((r) => ({
    titleKey: r,
    rows: n.filter((a) => o(a) === r)
  })).filter((r) => r.rows.length > 0);
}
const K2 = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function U2() {
  const e = nt(Zc);
  return e.isOpen ? /* @__PURE__ */ i(H2, { onClose: e.close }) : null;
}
function H2({ onClose: e }) {
  const t = Z(), n = et(), o = Ee(), r = Me() ?? void 0, a = pe(() => B2(o, r), K2), s = Vo();
  return /* @__PURE__ */ i(li, {
    labelledBy: n,
    onClose: e,
    className: "border-border bg-surface w-96 rounded-lg border p-4 shadow-xl",
    children: /* @__PURE__ */ i("div", {
      "data-epdf-shortcuts": "",
      children: [/* @__PURE__ */ i("div", {
        className: "flex items-center justify-between gap-4",
        children: [/* @__PURE__ */ i("h2", {
          id: n,
          className: "text-fg text-base font-semibold",
          children: t("commands.shortcuts")
        }), /* @__PURE__ */ i(_d, {
          label: t("panel.close"),
          onClick: e,
          className: "text-fg-muted hover:bg-hover hover:text-fg grid h-7 w-7 place-items-center rounded-md",
          children: /* @__PURE__ */ i(q, {
            name: "x",
            size: 16
          })
        })]
      }), a.map((l) => /* @__PURE__ */ i("section", {
        className: "mt-4",
        children: [/* @__PURE__ */ i("h3", {
          className: "text-fg-muted text-xs font-semibold",
          children: t(l.titleKey)
        }), /* @__PURE__ */ i("dl", {
          className: "mt-1",
          children: l.rows.map((d) => /* @__PURE__ */ i("div", {
            "data-epdf-shortcut": "",
            className: "flex items-center justify-between gap-4 py-1 text-sm",
            children: [/* @__PURE__ */ i("dt", {
              className: "text-fg min-w-0 truncate",
              children: d.label
            }), /* @__PURE__ */ i("dd", {
              className: "flex shrink-0 gap-1",
              children: d.shortcuts.map((c) => /* @__PURE__ */ i("kbd", {
                className: "border-border-subtle bg-surface-alt text-fg-secondary rounded border px-1.5 py-0.5 font-sans text-xs",
                children: Sl(c, { isMac: s })
              }, c))
            })]
          }, d.commandId))
        })]
      }, l.titleKey))]
    })
  });
}
function j2() {
  return Cg((e) => e.status), Ec((e) => e.status), null;
}
function G2() {
  const e = Ib();
  return io((t) => t.onTargetChanged, (t) => {
    t.field && e.open("signatures");
  }), io((t) => t.onSignRequested, (t) => e.open("signature-sign", {
    exclusive: "modal",
    props: {
      field: t.field,
      mark: t.mark
    }
  })), io((t) => t.onInspectionRequested, (t) => e.open("signature-inspector", { props: { field: t.field } })), io((t) => t.onInvalidationPredicted, () => e.open("signatures")), null;
}
function W2() {
  const e = Pv(), t = or((n) => n.documents.some((o) => o.hasUnsavedChanges));
  return T(() => {
    if (!e || !t) return;
    const n = (o) => {
      o.preventDefault(), o.returnValue = "";
    };
    return window.addEventListener("beforeunload", n), () => window.removeEventListener("beforeunload", n);
  }, [e, t]), null;
}
function V2({ name: e, onCancel: t, onClose: n }) {
  const o = Z(), r = et();
  return /* @__PURE__ */ i(li, {
    labelledBy: r,
    onClose: t,
    className: "border-border bg-surface w-96 rounded-lg border p-4 shadow-xl",
    children: [
      /* @__PURE__ */ i("h2", {
        id: r,
        className: "text-fg text-base font-semibold",
        children: o("closeUnsaved.title")
      }),
      /* @__PURE__ */ i("p", {
        className: "text-fg-muted mt-2 text-sm",
        children: o("closeUnsaved.body", { params: { name: e } })
      }),
      /* @__PURE__ */ i("div", {
        className: "mt-4 flex justify-end gap-2",
        children: [/* @__PURE__ */ i("button", {
          type: "button",
          onClick: t,
          className: "border-border text-fg hover:bg-hover rounded-md border px-3 py-1.5 text-sm",
          children: o("closeUnsaved.cancel")
        }), /* @__PURE__ */ i("button", {
          type: "button",
          onClick: n,
          className: "rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700",
          children: o("closeUnsaved.close")
        })]
      })
    ]
  });
}
function q2({ visibility: e }) {
  const { setActive: t, close: n } = Ka(), { documents: o, activeId: r } = or(), a = Z(), [s, l] = C(null);
  if (!(e === "always" || e === "multiple" && o.length > 1)) return null;
  const d = (c, p) => {
    c.hasUnsavedChanges ? l({
      id: c.id,
      name: p
    }) : n(c.id);
  };
  return /* @__PURE__ */ i("div", {
    className: "bg-surface-alt flex items-end pr-2 pt-2",
    children: [/* @__PURE__ */ i("div", {
      className: "flex flex-1 items-end overflow-x-auto pl-4",
      children: o.map((c) => {
        const p = r === c.id, f = c.name ?? a("tabs.untitled", { params: { id: c.id.slice(0, 8) } });
        return /* @__PURE__ */ i("div", {
          onClick: () => t(c.id),
          role: "tab",
          part: p ? "tab tab-active" : "tab",
          tabIndex: 0,
          "aria-selected": p,
          onKeyDown: (u) => {
            (u.key === "Enter" || u.key === " ") && (u.preventDefault(), t(c.id));
          },
          className: `group relative flex min-w-[120px] max-w-[240px] cursor-pointer items-center gap-2 rounded-t-lg px-4 py-2 text-sm font-medium transition-all ${p ? "bg-surface text-fg z-10" : "bg-surface-alt text-fg-secondary hover:bg-hover hover:text-fg"}`,
          children: [
            c.status === "loading" && /* @__PURE__ */ i("span", {
              className: "border-border-subtle border-t-accent h-3 w-3 flex-shrink-0 animate-spin rounded-full border",
              "aria-label": a("tabs.loading")
            }),
            c.status === "locked" && /* @__PURE__ */ i(q, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && c.openRequest && /* @__PURE__ */ i(q, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && !c.openRequest && /* @__PURE__ */ i(Zn, {
              content: { label: a(la(c.error)) },
              children: (u) => /* @__PURE__ */ i("span", {
                ...u,
                className: "flex flex-shrink-0",
                role: "img",
                "aria-label": a(la(c.error)),
                children: /* @__PURE__ */ i(q, {
                  name: "alertTriangle",
                  size: 13,
                  className: "text-red-500"
                })
              })
            }),
            /* @__PURE__ */ i("span", {
              className: "min-w-0 flex-1 truncate",
              children: f
            }),
            p && o.length > 1 && /* @__PURE__ */ i("button", {
              type: "button",
              onClick: (u) => {
                u.stopPropagation(), d(c, f);
              },
              "aria-label": a("tabs.close", { params: { name: f } }),
              className: "hover:bg-hover flex-shrink-0 cursor-pointer rounded-full p-1 opacity-100 transition-all",
              children: /* @__PURE__ */ i(q, {
                name: "x",
                size: 14
              })
            })
          ]
        }, c.id);
      })
    }), s && /* @__PURE__ */ i(V2, {
      name: s.name,
      onCancel: () => l(null),
      onClose: () => {
        l(null), n(s.id);
      }
    })]
  });
}
const go = 40, hu = {
  x: 8,
  y: 28
}, ko = "#1a1a1a", Ln = "#ffffff", Y2 = "#34a853";
function X2(e, t, n) {
  const o = sd(e, n);
  if (!o) return null;
  const r = [], a = [];
  for (const s of o) {
    const l = typeof s == "string" ? {
      d: s,
      fill: void 0,
      stroke: void 0
    } : s, d = l.fill === !0 ? ko : l.fill ? t?.[l.fill] : void 0, c = l.stroke ? t?.[l.stroke] ?? ko : l.fill ? "none" : ko;
    r.push(`<path d="${l.d}" fill="none" stroke="${Ln}" stroke-width="3.5"/>`);
    const p = [
      ["stroke-width", l.strokeWidth],
      ["stroke-dasharray", l.strokeDasharray],
      ["stroke-opacity", l.strokeOpacity],
      ["fill-opacity", l.fillOpacity]
    ].filter(([, f]) => f !== void 0).map(([f, u]) => `${f}="${u}"`).join(" ");
    a.push(`<path d="${l.d}" fill="${d ?? "none"}" stroke="${c}" ${p}/>`);
  }
  return r.join("") + a.join("");
}
const On = (e, t, n, o) => `<line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${Ln}" stroke-width="3"/><line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${ko}" stroke-width="1.25"/>`;
function Z2(e) {
  const { x: t, y: n } = hu;
  return e === "crosshair" ? On(t, n - 6, t, n + 6) + On(t - 6, n, t + 6, n) : e === "ibeam" ? On(t, n - 6.5, t, n + 6.5) + On(t - 2.5, n - 6.5, t + 2.5, n - 6.5) + On(t - 2.5, n + 6.5, t + 2.5, n + 6.5) : `<circle cx="${t}" cy="${n}" r="7.5" fill="${Y2}" stroke="${Ln}" stroke-width="1.5"/><line x1="${t}" y1="${n - 3.5}" x2="${t}" y2="${n + 3.5}" stroke="${Ln}" stroke-width="2"/><line x1="${t - 3.5}" y1="${n}" x2="${t + 3.5}" y2="${n}" stroke="${Ln}" stroke-width="2"/>`;
}
function J2(e, t, n, o) {
  const r = X2(t, n, o);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${go}" height="${go}" viewBox="0 0 ${go} ${go}" fill="none" stroke-linecap="round" stroke-linejoin="round">` + Z2(e) + (r ? `<g transform="translate(17 3) scale(${(20 / 24).toFixed(4)})" stroke-width="2">${r}</g>` : "") + "</svg>";
}
const Q2 = {
  crosshair: "crosshair",
  text: "ibeam",
  copy: "plus"
};
function e_() {
  const e = Tg((s) => s.activeToolId) ?? "pointer", t = Qg(e), n = od(), o = Zg().tools.get(e)?.ghost ? void 0 : tn[e], r = (s) => t[s] ?? void 0, a = o?.accent ? {
    primary: r(o.accent.primary),
    secondary: o.accent.secondary ? r(o.accent.secondary) : void 0
  } : void 0;
  return Eg(o ? {
    toolId: e,
    cursors: Object.fromEntries(Object.entries(Q2).map(([s, l]) => [s, {
      svg: J2(l, o.icon, a, n),
      hotspot: hu
    }]))
  } : null), null;
}
const t_ = () => nt("redact-confirm").isOpen, n_ = () => ib((e) => e.calibrationRequest !== null), o_ = () => nt("signature-sign").isOpen, r_ = () => nt("signature-maker").isOpen, a_ = () => nt("signature-inspector").isOpen, i_ = () => nt("print").isOpen, s_ = be(() => import("./redact-confirm-C0AI8Tbt-OnDaCggC.js").then((e) => e.RedactConfirmModal), { shownWhile: t_ }), l_ = be(() => import("./measurement-6M_KEsFK-DDMSgp2p.js").then((e) => e.CalibrationDialog), { shownWhile: n_ }), c_ = be(() => import("./sign-dialog-BZ-u3DaO-CG0pCylv.js").then((e) => e.SignDialog), { shownWhile: o_ }), d_ = be(() => import("./signature-maker-DvfaYaGD-CExTt4m1.js").then((e) => e.SignatureMakerModal), { shownWhile: r_ }), u_ = be(() => import("./signature-inspector-dJSTvt41-Oxw03rr8.js").then((e) => e.SignatureInspector), { shownWhile: a_ }), p_ = be(() => import("./print-dialog-EnTOmlgu-9BzhQtMo.js").then((e) => e.PrintDialog), { shownWhile: i_ }), f_ = () => nt(qc).isOpen, gl = be(() => import("./grant-prompt-B2VRYodF-C9In2Wgp.js").then((e) => e.GrantPrompt), { prefetch: !1 }), m_ = () => Ao((e) => e.identityRequest !== void 0), h_ = be(() => import("./grant-prompt-B2VRYodF-C9In2Wgp.js").then((e) => e.VisitorIdentityDialog), {
  shownWhile: m_,
  prefetch: !1
}), g_ = be(() => import("./outline-properties-DpMI-X3m-Bv1Gbx4W.js").then((e) => e.OutlinePropertiesDialog), { shownWhile: f_ });
function b_() {
  const e = Lu(rt().data);
  return e === "never" ? null : /* @__PURE__ */ i("slot", {
    name: "tabs",
    children: /* @__PURE__ */ i(q2, { visibility: e })
  });
}
function v_() {
  const e = Z();
  return /* @__PURE__ */ i("div", {
    className: "grid h-full w-full place-items-center",
    children: /* @__PURE__ */ i("div", {
      className: "text-fg-muted flex flex-col items-center gap-3",
      children: [/* @__PURE__ */ i("div", { className: "border-border-subtle border-t-accent h-8 w-8 animate-spin rounded-full border-2" }), /* @__PURE__ */ i("div", {
        className: "text-sm",
        children: e("demo.opening")
      })]
    })
  });
}
function w_({ children: e }) {
  const t = Me(), n = Ao((r) => r.status), o = Ao((r) => r.openRequest !== void 0);
  return t === null ? /* @__PURE__ */ i("div", {
    className: "min-w-0 flex-1 overflow-auto",
    children: /* @__PURE__ */ i("slot", { name: "empty" })
  }) : n === "locked" ? /* @__PURE__ */ i(Ey, {}, t) : n === "error" ? o ? /* @__PURE__ */ i(gl, {}, t) : /* @__PURE__ */ i(Ny, {}, t) : /* @__PURE__ */ i(eg, {
    fallback: /* @__PURE__ */ i(v_, {}),
    children: [e, o && /* @__PURE__ */ i("div", {
      className: "absolute inset-0 z-40",
      children: /* @__PURE__ */ i(gl, {}, t)
    })]
  });
}
function y_({ children: e }) {
  const { dir: t } = mt();
  return /* @__PURE__ */ i("div", {
    dir: t,
    className: "contents",
    children: e
  });
}
function __({ components: e }) {
  const t = A2(), n = k(null);
  return Ab({
    target: n,
    onRefused: t.onShortcutRefused
  }), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(_y, {}), /* @__PURE__ */ i(Ww, {
    rootRef: n,
    className: "bg-app text-fg flex h-full flex-col outline-none",
    children: [
      e && /* @__PURE__ */ i(E2, { components: e }),
      /* @__PURE__ */ i(f0, {}),
      /* @__PURE__ */ i(W2, {}),
      /* @__PURE__ */ i("slot", { name: "header" }),
      /* @__PURE__ */ i(b_, {}),
      /* @__PURE__ */ i(fo, { edge: "top" }),
      /* @__PURE__ */ i("div", {
        className: "relative flex min-h-0 flex-1",
        children: [
          t.element,
          /* @__PURE__ */ i(fo, { edge: "start" }),
          /* @__PURE__ */ i(Ay, {
            className: "relative flex min-w-0 flex-1",
            children: /* @__PURE__ */ i(w_, { children: [
              /* @__PURE__ */ i(ul, { side: "start" }),
              /* @__PURE__ */ i("div", {
                className: "relative min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ i(e_, {}),
                  /* @__PURE__ */ i(Lg, {
                    target: n,
                    onRefused: t.onCopyRefused
                  }),
                  /* @__PURE__ */ i(Pc, {
                    overlay: /* @__PURE__ */ i(y_, { children: [
                      /* @__PURE__ */ i(fy, {}),
                      /* @__PURE__ */ i(Ty, {}),
                      /* @__PURE__ */ i(I2, {}),
                      /* @__PURE__ */ i(D2, {}),
                      /* @__PURE__ */ i(z2, {}),
                      /* @__PURE__ */ i(u_, {}),
                      /* @__PURE__ */ i(Ig, {}),
                      /* @__PURE__ */ i(Qr, { axis: "y" }),
                      /* @__PURE__ */ i(Qr, { axis: "x" })
                    ] }),
                    className: "h-full w-full",
                    style: {
                      background: "var(--epdf-canvas)",
                      direction: "ltr"
                    },
                    children: () => /* @__PURE__ */ i(D, { children: [
                      /* @__PURE__ */ i(Tc, {}),
                      /* @__PURE__ */ i(cu, {}),
                      /* @__PURE__ */ i(Ng, {}),
                      /* @__PURE__ */ i(iw, {}),
                      /* @__PURE__ */ i(Eb, {}),
                      /* @__PURE__ */ i(Xg, {}),
                      /* @__PURE__ */ i(xb, {}),
                      /* @__PURE__ */ i(Mg, {})
                    ] })
                  })
                ]
              }),
              /* @__PURE__ */ i(ul, { side: "end" }),
              /* @__PURE__ */ i(s_, {}),
              /* @__PURE__ */ i(l_, {}),
              /* @__PURE__ */ i(Iy, {}),
              /* @__PURE__ */ i(p_, {}),
              /* @__PURE__ */ i(g_, {}),
              /* @__PURE__ */ i(U2, {}),
              /* @__PURE__ */ i(G2, {}),
              /* @__PURE__ */ i(j2, {}),
              /* @__PURE__ */ i(Oy, {}),
              /* @__PURE__ */ i(c_, {}),
              /* @__PURE__ */ i(d_, {}),
              /* @__PURE__ */ i(h_, {})
            ] })
          }),
          /* @__PURE__ */ i(fo, { edge: "end" })
        ]
      }),
      /* @__PURE__ */ i(fo, { edge: "bottom" }),
      /* @__PURE__ */ i("slot", { name: "footer" })
    ]
  })] });
}
function x_({ slot: e, onReady: t, onDocumentChange: n }) {
  const o = ft();
  return L(() => {
    const r = e.attach(o);
    if (t?.(r), n) {
      r.watch(() => r.documents.getActiveId(), (s) => n(s));
      const a = r.documents.getActiveId();
      a !== null && n(a);
    }
    return () => e.release(o);
  }, [o]), null;
}
const bl = /* @__PURE__ */ new Set(), vl = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function gu(e, t, n) {
  const o = W0(e, t), r = V0(e, t), a = (s, l) => l?.length ? [.../* @__PURE__ */ new Set([...s, ...l])] : s;
  return {
    disabled: {
      disabledCategories: a(o.disabledCategories, n.commands?.disabledCategories),
      disabledCommands: a(o.disabledCommands, n.commands?.disabledCommands)
    },
    byHand: {
      editable: Gs(n.annotation?.editable ?? !0, r.editable),
      fillable: Gs(n.form?.fillable ?? !0, r.fillable)
    }
  };
}
function k_({ registered: e, settings: t, yours: n, locale: o, features: r, disable: a, readOnly: s, appState: l }) {
  const d = ft(), c = k(e);
  return L(() => {
    const { disabled: p, byHand: f } = gu({
      features: r,
      disable: a,
      readOnly: s
    }, n, t), u = c.current;
    c.current = {
      locale: o,
      disabled: p,
      byHand: f,
      appState: l
    }, Object.is(u.appState, l) || d.capability(Re).updateSettings({ appState: l }), Ws(u.byHand.editable, f.editable) || d.settingsOf(Oe).updateSettings({ editable: f.editable }), Ws(u.byHand.fillable, f.fillable) || d.settingsOf(Wt).updateSettings({ fillable: f.fillable }), (!vl(u.disabled.disabledCategories, p.disabledCategories) || !vl(u.disabled.disabledCommands, p.disabledCommands)) && d.capability(Re).updateSettings(p), u.locale !== o && d.capability(Xo).setLocale(o).catch(() => {
    });
  }), null;
}
function S_() {
  return /* @__PURE__ */ i("div", {
    className: "bg-app text-fg-muted grid h-full place-items-center",
    children: /* @__PURE__ */ i("div", {
      className: "animate-pulse text-sm",
      children: Z()("demo.starting")
    })
  });
}
function wl({ engine: e, initialDocuments: t, fetch: n, fallback: o, commands: r, appState: a, icons: s, strings: l, locale: d = "auto", features: c, disable: p, readOnly: f, scope: u, identity: m, sync: g, annotationNamePrefix: h, notAllowed: w, layout: b, size: v, touch: _, plugins: P, fonts: S, warnBeforeLeaving: x, theme: M, openUri: O, saveFile: E, pickFile: R, alert: F, printer: ee, themeTarget: le, components: ne, onReady: _e, onDocumentChange: ke, onPanelResize: ve }) {
  const [at] = C(Ld), [G] = C(() => {
    const J = _w(P), { locales: Ie, loaders: Rt, codes: it } = Gv(l), eo = J.settings.i18n?.fallbackLocale, ht = Fv(eo, it), mr = ht === null ? [`the viewer has no language "${eo}" to fall back to, so it falls back to English: give its words in \`strings\``] : [], gt = { ...ci };
    for (const { name: st, plugin: qt } of J.own) qt.token && (gt[st] = qt.token);
    const vn = gw(gt), hr = new Set(Cs.map((st) => st.id)), gr = kv([...Cs, ...hv(J.settings.annotation?.tools ?? [], (st) => hr.has(st))], r ?? [], {
      plugins: gt,
      viewer: vn.current
    }, { isMac: Vo() }), wn = (r ?? []).flatMap((st) => st.categories ?? []);
    return {
      slot: vn,
      viewerCommands: gr,
      layout: b,
      size: v,
      touch: _,
      icons: s ?? {},
      stamp: J.viewer.stamp,
      signature: J.viewer.signature,
      fonts: S ?? [],
      warnBeforeLeaving: x !== !1,
      onPanelResize: ve,
      i18n: {
        locales: Ie,
        loaders: Rt,
        codes: it,
        fallback: ht ?? "en",
        initial: Is(d, it, ht ?? "en")
      },
      plugins: {
        ...J,
        problems: [...J.problems, ...mr]
      },
      tokens: gt,
      yourCategories: wn,
      ...gu({
        features: c,
        disable: p,
        readOnly: f
      }, wn, J.settings),
      appState: a
    };
  });
  T(() => {
  }, [G]), T(() => {
    for (const J of G.plugins.problems) console.warn(`[embedpdf] plugins: ${J}`);
  }, [G]), T(() => {
    for (const J of G0(c, G.yourCategories))
      bl.has(J) || (bl.add(J), console.warn(`[embedpdf] features: no feature or part is called "${J}"`));
  }, [c, G]);
  const { settings: fe } = G.plugins, [N] = C(() => [
    Ni(Qs({ layout: "vertical" }, fe.stage)),
    Ni({
      layout: "grid",
      columns: "auto",
      sizing: "uniform",
      zoom: { pageWidth: 150 },
      padding: 20,
      responsive: [],
      gap: { px: 16 },
      pageFrame: {
        top: 0,
        right: 0,
        bottom: 20,
        left: 0
      },
      fitAlign: {
        x: "center",
        y: "start"
      },
      scrollBehavior: "instant",
      interaction: !1,
      zoomGestures: !1,
      ...fe.thumbnails,
      id: "stage-thumbs",
      token: In
    }),
    Gf(fe.render),
    Lm(),
    oh(),
    th(),
    Em(),
    Am(),
    Kf(fe.interaction),
    Uf({ provider: $f }),
    Cm(fe.selection),
    km({
      ...fe.annotation,
      tools: [
        {
          id: "square",
          ghost: !0
        },
        {
          id: "circle",
          ghost: !0
        },
        {
          id: "line",
          ghost: !0
        },
        {
          id: "arrow",
          extends: "line",
          defaults: { lineEndings: {
            start: "none",
            end: "open-arrow"
          } }
        },
        {
          id: "image",
          extends: "stamp",
          source: {
            kind: "prompt",
            accept: "image/png,image/jpeg"
          }
        },
        ...fe.annotation?.tools ?? []
      ],
      editable: G.byHand.editable
    }),
    ym(),
    gm({
      fonts: aw(G.signature.fonts),
      ...fe.stamp
    }),
    Qm(Qs({ javascript: { enabled: !0 } }, fe.actions)),
    xm({
      ...fe.form,
      fillable: G.byHand.fillable
    }),
    om(fe.signature),
    wm(),
    cm(fe.redaction),
    pm(fe.measurement),
    Zm(fe.search),
    vm({
      locale: G.i18n.initial,
      fallbackLocale: G.i18n.fallback,
      locales: G.i18n.locales,
      loaders: G.i18n.loaders
    }),
    lm({
      ...fe.commands,
      commands: [...G.viewerCommands.commands, ...fe.commands?.commands ?? []],
      ...G.appState === void 0 ? {} : { appState: G.appState },
      ...G.disabled,
      ...w ? { notAllowed: w } : {}
    }),
    Ff(),
    ...G.plugins.own.map(({ plugin: J }) => J)
  ]), ce = G;
  return /* @__PURE__ */ i(tw, {
    preference: Jd(M).preference,
    target: le,
    children: /* @__PURE__ */ i(rg, {
      engine: e,
      plugins: N,
      initialDocuments: t,
      openUri: O,
      saveFile: E,
      pickFile: R,
      alert: F,
      printer: ee,
      fetch: n,
      scope: u,
      identity: m,
      sync: g,
      annotationNamePrefix: h,
      fallback: o ?? /* @__PURE__ */ i(S_, {}),
      onReady: (J) => void G.slot.attach(J),
      children: /* @__PURE__ */ i(Sv, {
        value: ce,
        children: [
          /* @__PURE__ */ i(k_, {
            registered: {
              locale: G.i18n.initial,
              disabled: G.disabled,
              byHand: G.byHand,
              appState: G.appState
            },
            settings: fe,
            yours: G.yourCategories,
            locale: Is(d, G.i18n.codes, G.i18n.fallback),
            features: c,
            disable: p,
            readOnly: f,
            appState: a
          }),
          /* @__PURE__ */ i(x_, {
            slot: G.slot,
            onReady: _e,
            onDocumentChange: ke
          }),
          /* @__PURE__ */ i(b1, {
            value: at,
            children: /* @__PURE__ */ i(Wv, {
              locale: d,
              children: /* @__PURE__ */ i(__, { components: ne })
            })
          })
        ]
      })
    })
  });
}
const M_ = /* @__PURE__ */ new Set([
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "openUri",
  "saveFile",
  "pickFile",
  "alert",
  "printer",
  "fetch",
  "sync",
  "appState"
]), O_ = (e) => M_.has(e), yl = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function da(e, t) {
  return Object.is(e, t) ? !0 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((n, o) => da(n, t[o])) : yl(e) && yl(t) ? [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].every((o) => da(e[o], t[o])) : !1;
}
function P_(e, t) {
  const n = e, o = t;
  return [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(o)])].filter((a) => !da(n[a], o[a]));
}
function C_(e, t) {
  if (!e) return t;
  const n = { ...e };
  for (const [o, r] of Object.entries(t ?? {})) {
    const a = e[o];
    n[o] = a && r && Object.getPrototypeOf(r) === Object.prototype ? { ...a, ...r } : r;
  }
  return n;
}
const zn = (e) => typeof e == "object" && "kind" in e, T_ = (e) => typeof e == "string" || e instanceof ArrayBuffer || e instanceof Uint8Array || typeof Blob < "u" && e instanceof Blob;
function E_(e) {
  return (typeof e == "string" ? decodeURIComponent(e.split("?")[0].split("/").pop() ?? "") : typeof File < "u" && e instanceof File ? e.name : "").replace(/\.pdf$/i, "") || "Document";
}
const bu = (e) => typeof e == "string" ? e : zn(e) ? "id" in e && typeof e.id == "string" ? e.id : "document" : typeof File < "u" && e instanceof File ? e.name : "document";
function ua(e, t, n = Promise.resolve()) {
  if (zn(e))
    return {
      source: async () => (await n, e)
    };
  if (!T_(e))
    return {
      source: async () => {
        throw new Dn("invalid-input", "documents", "this viewer can't open that document");
      }
    };
  const o = E_(e);
  return typeof e == "string" ? { name: o, source: async () => ({ kind: "url", url: e, id: t }) } : {
    name: o,
    source: async () => {
      const r = e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : new Uint8Array(e);
      if (!Qf(r)) throw new Dn("invalid-input", "documents", `${o} isn't a PDF`);
      return { kind: "bytes", id: t, bytes: r };
    }
  };
}
const N_ = (e) => Object.fromEntries(
  Object.entries(e).filter(([, t]) => t !== void 0)
);
function A_(e, t = (o) => o, n = () => {
}) {
  const o = e.map(({ src: c }) => t(c)), r = e.map(({ id: c }, p) => {
    if (c === void 0 || !zn(o[p])) return c;
    n(`documents[${p}]: "id" is not used, because its src names the document itself`);
  }), a = new Set(r.filter((c) => c !== void 0)), s = /* @__PURE__ */ new Set(), l = (c) => {
    let p = c;
    for (let f = 2; a.has(p); f++) p = `${c}#${f}`;
    return a.add(p), p;
  }, d = (c) => {
    const p = o[c];
    if (zn(p)) return { source: p };
    const f = r[c];
    if (f === void 0) return ua(p, l(bu(p)));
    const u = ua(p, f);
    return s.has(f) ? (n(`documents[${c}]: another document has the id "${f}", so this one does not open`), {
      ...u,
      source: async () => {
        throw new Dn(
          "conflict",
          "documents",
          `two documents have the id "${f}": each needs its own`
        );
      }
    }) : (s.add(f), u);
  };
  return e.map(({ src: c, id: p, active: f, ...u }, m) => ({
    ...d(m),
    ...N_(u),
    ...f ? { active: f } : {}
  }));
}
function I_(e, t) {
  if (!t) return e;
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
function L_(e) {
  const t = {}, n = e.getAttribute("src"), o = e.getAttribute("locale"), r = e.getAttribute("theme");
  return n && (t.src = n), o && (t.locale = o), (r === "light" || r === "dark" || r === "system") && (t.theme = r), t;
}
const R_ = '/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-green-600:oklch(62.7% .194 149.214);--color-black:#000;--color-white:#fff;--spacing:4px;--container-sm:384px;--text-xs:12px;--text-xs--line-height:calc(1/.75);--text-sm:14px;--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg:18px;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-normal:0em;--tracking-wide:.025em;--ease-out:cubic-bezier(0,0,.2,1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-1{inset:calc(var(--spacing)*1)}.inset-2{inset:calc(var(--spacing)*2)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-2{inset-inline:calc(var(--spacing)*2)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.inset-y-1{inset-block:calc(var(--spacing)*1)}.-start-1{inset-inline-start:calc(var(--spacing)*-1)}.start-0{inset-inline-start:calc(var(--spacing)*0)}.start-2{inset-inline-start:calc(var(--spacing)*2)}.-end-1{inset-inline-end:calc(var(--spacing)*-1)}.end-0{inset-inline-end:calc(var(--spacing)*0)}.end-1{inset-inline-end:calc(var(--spacing)*1)}.end-2{inset-inline-end:calc(var(--spacing)*2)}.end-4{inset-inline-end:calc(var(--spacing)*4)}.top-0{top:calc(var(--spacing)*0)}.top-1{top:calc(var(--spacing)*1)}.top-2{top:calc(var(--spacing)*2)}.top-4{top:calc(var(--spacing)*4)}.bottom-16{bottom:calc(var(--spacing)*16)}.isolate{isolation:isolate}.z-10{z-index:10}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[35\\]{z-index:35}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.m-0{margin:calc(var(--spacing)*0)}.my-1{margin-block:calc(var(--spacing)*1)}.-ms-1\\.5{margin-inline-start:calc(var(--spacing)*-1.5)}.ms-1{margin-inline-start:calc(var(--spacing)*1)}.ms-1\\.5{margin-inline-start:calc(var(--spacing)*1.5)}.ms-4{margin-inline-start:calc(var(--spacing)*4)}.ms-auto{margin-inline-start:auto}.me-1\\.5{margin-inline-end:calc(var(--spacing)*1.5)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-2\\.5{margin-top:calc(var(--spacing)*2.5)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-5{margin-top:calc(var(--spacing)*5)}.mt-6{margin-top:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-5{margin-bottom:calc(var(--spacing)*5)}.box-border{box-sizing:border-box}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.h-0{height:calc(var(--spacing)*0)}.h-0\\.5{height:calc(var(--spacing)*.5)}.h-1{height:calc(var(--spacing)*1)}.h-1\\.5{height:calc(var(--spacing)*1.5)}.h-3{height:calc(var(--spacing)*3)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-6{height:calc(var(--spacing)*6)}.h-7{height:calc(var(--spacing)*7)}.h-8{height:calc(var(--spacing)*8)}.h-9{height:calc(var(--spacing)*9)}.h-16{height:calc(var(--spacing)*16)}.h-24{height:calc(var(--spacing)*24)}.h-\\[22px\\]{height:22px}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:calc(var(--spacing)*48)}.max-h-60{max-height:calc(var(--spacing)*60)}.max-h-full{max-height:100%}.min-h-0{min-height:calc(var(--spacing)*0)}.min-h-5{min-height:calc(var(--spacing)*5)}.min-h-7{min-height:calc(var(--spacing)*7)}.min-h-11{min-height:calc(var(--spacing)*11)}.w-0\\.5{width:calc(var(--spacing)*.5)}.w-2{width:calc(var(--spacing)*2)}.w-3{width:calc(var(--spacing)*3)}.w-4{width:calc(var(--spacing)*4)}.w-5{width:calc(var(--spacing)*5)}.w-6{width:calc(var(--spacing)*6)}.w-7{width:calc(var(--spacing)*7)}.w-8{width:calc(var(--spacing)*8)}.w-9{width:calc(var(--spacing)*9)}.w-10{width:calc(var(--spacing)*10)}.w-24{width:calc(var(--spacing)*24)}.w-36{width:calc(var(--spacing)*36)}.w-64{width:calc(var(--spacing)*64)}.w-72{width:calc(var(--spacing)*72)}.w-80{width:calc(var(--spacing)*80)}.w-96{width:calc(var(--spacing)*96)}.w-\\[24rem\\]{width:384px}.w-\\[26rem\\]{width:416px}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.max-w-24{max-width:calc(var(--spacing)*24)}.max-w-64{max-width:calc(var(--spacing)*64)}.max-w-\\[16rem\\]{max-width:256px}.max-w-\\[45\\%\\]{max-width:45%}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[calc\\(100\\%-1rem\\)\\]{max-width:calc(100% - 16px)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 32px)}.max-w-full{max-width:100%}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-8{min-width:calc(var(--spacing)*8)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-52{min-width:calc(var(--spacing)*52)}.min-w-56{min-width:calc(var(--spacing)*56)}.min-w-\\[120px\\]{min-width:120px}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.rotate-90{rotate:90deg}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-col-resize{cursor:col-resize}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-pan-x{--tw-pan-x:pan-x;touch-action:var(--tw-pan-x,)var(--tw-pan-y,)var(--tw-pinch-zoom,)}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.resize{resize:both}.resize-none{resize:none}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-\\[2fr_1fr\\]{grid-template-columns:2fr 1fr}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-nowrap{flex-wrap:nowrap}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-2\\.5{gap:calc(var(--spacing)*2.5)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-x-1{column-gap:calc(var(--spacing)*1)}.gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}.gap-x-2{column-gap:calc(var(--spacing)*2)}.gap-x-3{column-gap:calc(var(--spacing)*3)}.gap-x-4{column-gap:calc(var(--spacing)*4)}.gap-y-0\\.5{row-gap:calc(var(--spacing)*.5)}.gap-y-1{row-gap:calc(var(--spacing)*1)}.gap-y-2{row-gap:calc(var(--spacing)*2)}.gap-y-3{row-gap:calc(var(--spacing)*3)}.self-center{align-self:center}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-clip{overflow:clip}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:calc(var(--epdf-radius)*4/3)}.rounded-md{border-radius:var(--epdf-radius)}.rounded-none{border-radius:0}.rounded-sm{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-xl{border-radius:calc(var(--epdf-radius)*2)}.rounded-xs{border-radius:calc(var(--epdf-radius)/2)}.rounded-t-2xl{border-top-left-radius:calc(var(--epdf-radius)*8/3);border-top-right-radius:calc(var(--epdf-radius)*8/3)}.rounded-t-lg{border-top-left-radius:calc(var(--epdf-radius)*4/3);border-top-right-radius:calc(var(--epdf-radius)*4/3)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-s-2{border-inline-start-style:var(--tw-border-style);border-inline-start-width:2px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-none{--tw-border-style:none;border-style:none}.border-accent{border-color:var(--epdf-accent)}.border-border,.border-border-strong{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-strong{border-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.border-border-subtle{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-subtle{border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.border-red-400{border-color:var(--color-red-400)}.border-red-500\\/40{border-color:#fb2c3666}@supports (color:color-mix(in lab,red,red)){.border-red-500\\/40{border-color:color-mix(in oklab,var(--color-red-500)40%,transparent)}}.border-transparent{border-color:#0000}.border-t-accent{border-top-color:var(--epdf-accent)}.border-b-accent{border-bottom-color:var(--epdf-accent)}.border-b-transparent{border-bottom-color:#0000}.bg-accent,.bg-accent-active{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent-active{background-color:color-mix(in srgb,var(--epdf-accent)65%,black)}}.bg-accent-light,.bg-accent-light\\/60{background-color:var(--embedpdf-accent-tint)}@supports (color:color-mix(in lab,red,red)){.bg-accent-light\\/60{background-color:color-mix(in oklab,var(--embedpdf-accent-tint)60%,transparent)}}.bg-accent\\/10{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent\\/10{background-color:color-mix(in oklab,var(--epdf-accent)10%,transparent)}}.bg-app{background-color:var(--epdf-background)}.bg-black\\/30{background-color:#0000004d}@supports (color:color-mix(in lab,red,red)){.bg-black\\/30{background-color:color-mix(in oklab,var(--color-black)30%,transparent)}}.bg-black\\/80{background-color:#000c}@supports (color:color-mix(in lab,red,red)){.bg-black\\/80{background-color:color-mix(in oklab,var(--color-black)80%,transparent)}}.bg-border,.bg-border-strong{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-strong{background-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.bg-border-subtle{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-subtle{background-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.bg-elevated,.bg-elevated\\/95{background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.bg-elevated\\/95{background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.bg-hover{background-color:var(--epdf-hover)}.bg-red-500\\/10{background-color:#fb2c361a}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}}.bg-red-600{background-color:var(--color-red-600)}.bg-selected{background-color:var(--embedpdf-accent-tint)}.bg-surface,.bg-surface-alt{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface-alt{background-color:color-mix(in srgb,var(--epdf-surface),var(--epdf-text)6%)}}.bg-surface\\/60{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/60{background-color:color-mix(in oklab,var(--epdf-surface)60%,transparent)}}.bg-surface\\/80{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/80{background-color:color-mix(in oklab,var(--epdf-surface)80%,transparent)}}.bg-tooltip{background-color:var(--epdf-tooltip)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:calc(var(--spacing)*0)}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-5{padding:calc(var(--spacing)*5)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.p-\\[5px\\]{padding:5px}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.py-4{padding-block:calc(var(--spacing)*4)}.py-8{padding-block:calc(var(--spacing)*8)}.py-10{padding-block:calc(var(--spacing)*10)}.ps-2{padding-inline-start:calc(var(--spacing)*2)}.ps-2\\.5{padding-inline-start:calc(var(--spacing)*2.5)}.ps-3{padding-inline-start:calc(var(--spacing)*3)}.ps-7{padding-inline-start:calc(var(--spacing)*7)}.ps-8{padding-inline-start:calc(var(--spacing)*8)}.pe-1{padding-inline-end:calc(var(--spacing)*1)}.pe-2{padding-inline-end:calc(var(--spacing)*2)}.pe-2\\.5{padding-inline-end:calc(var(--spacing)*2.5)}.pe-7{padding-inline-end:calc(var(--spacing)*7)}.pe-9{padding-inline-end:calc(var(--spacing)*9)}.pt-1\\.5{padding-top:calc(var(--spacing)*1.5)}.pt-2{padding-top:calc(var(--spacing)*2)}.pt-3{padding-top:calc(var(--spacing)*3)}.pt-4{padding-top:calc(var(--spacing)*4)}.pr-2{padding-right:calc(var(--spacing)*2)}.pb-0{padding-bottom:calc(var(--spacing)*0)}.pb-1{padding-bottom:calc(var(--spacing)*1)}.pb-1\\.5{padding-bottom:calc(var(--spacing)*1.5)}.pb-3{padding-bottom:calc(var(--spacing)*3)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-end{text-align:end}.text-left{text-align:left}.text-start{text-align:start}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-8{--tw-leading:calc(var(--spacing)*8);line-height:calc(var(--spacing)*8)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-normal{--tw-tracking:var(--tracking-normal);letter-spacing:var(--tracking-normal)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.\\[overflow-wrap\\:anywhere\\],.wrap-anywhere{overflow-wrap:anywhere}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent{color:var(--epdf-accent)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-fg{color:var(--epdf-text)}.text-fg-disabled{color:var(--epdf-text-muted)}@supports (color:color-mix(in lab,red,red)){.text-fg-disabled{color:color-mix(in srgb,var(--epdf-text-muted)60%,var(--epdf-surface))}}.text-fg-muted{color:var(--epdf-text-muted)}.text-fg-secondary{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.text-fg-secondary{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.text-green-600{color:var(--color-green-600)}.text-on-accent{color:var(--epdf-surface)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-tooltip-fg{color:var(--epdf-tooltip-text)}.text-white{color:var(--color-white)}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.accent-accent{accent-color:var(--epdf-accent)}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-accent{--tw-ring-color:var(--epdf-accent)}.ring-accent-light{--tw-ring-color:var(--embedpdf-accent-tint)}.ring-accent\\/40{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/40{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.ring-accent\\/60{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/60{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)60%,transparent)}}.ring-offset-1{--tw-ring-offset-width:1px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.\\!outline{outline-style:var(--tw-outline-style)!important;outline-width:1px!important}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-2{outline-offset:2px}.outline-accent{outline-color:var(--epdf-accent)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,)}.transition-\\[translate\\,height\\]{transition-property:translate,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\]{transition-property:translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[contain\\:inline-size\\]{contain:inline-size}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[font-variant-emoji\\:text\\]{font-variant-emoji:text}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){.group-hover\\:opacity-100:is(:where(.group):hover *),.group-hover\\/body\\:opacity-100:is(:where(.group\\/body):hover *){opacity:1}}.peer-checked\\:opacity-100:is(:where(.peer):checked~*){opacity:1}.selection\\:underline ::selection{text-decoration-line:underline}.selection\\:underline::selection{text-decoration-line:underline}.placeholder\\:text-fg-muted::placeholder{color:var(--epdf-text-muted)}.first\\:mt-0:first-child{margin-top:calc(var(--spacing)*0)}.open\\:flex:is([open],:popover-open,:open){display:flex}.open\\:grid:is([open],:popover-open,:open){display:grid}.open\\:flex-col:is([open],:popover-open,:open){flex-direction:column}.open\\:justify-end:is([open],:popover-open,:open){justify-content:flex-end}.checked\\:border-accent:checked{border-color:var(--epdf-accent)}.checked\\:bg-accent:checked{background-color:var(--epdf-accent)}.focus-within\\:opacity-100:focus-within{opacity:1}@media(hover:hover){.hover\\:border-border:hover{border-color:var(--epdf-border)}.hover\\:border-b-accent:hover{border-bottom-color:var(--epdf-accent)}.hover\\:border-b-fg-muted:hover{border-bottom-color:var(--epdf-text-muted)}.hover\\:bg-accent:hover,.hover\\:bg-accent-hover:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent-hover:hover{background-color:color-mix(in srgb,var(--epdf-accent)80%,black)}}.hover\\:bg-accent\\/20:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent\\/20:hover{background-color:color-mix(in oklab,var(--epdf-accent)20%,transparent)}}.hover\\:bg-hover:hover{background-color:var(--epdf-hover)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-transparent:hover{background-color:#0000}.hover\\:text-fg:hover,.hover\\:text-fg-secondary:hover{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-fg-secondary:hover{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-0:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-accent:hover{--tw-ring-color:var(--epdf-accent)}}.focus\\:border-accent:focus{border-color:var(--epdf-accent)}.focus\\:border-red-400:focus{border-color:var(--color-red-400)}.focus\\:opacity-100:focus{opacity:1}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-accent:focus{--tw-ring-color:var(--epdf-accent)}.focus\\:ring-red-400:focus{--tw-ring-color:var(--color-red-400)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-accent\\/40:focus-visible{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-accent\\/40:focus-visible{background-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.focus-visible\\:bg-hover:focus-visible{background-color:var(--epdf-hover)}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-accent:focus-visible{--tw-ring-color:var(--epdf-accent)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset:inset}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}:where([data-dragging]) .in-data-dragging\\:transition-none{transition-property:none}.aria-disabled\\:cursor-not-allowed[aria-disabled=true]{cursor:not-allowed}.aria-disabled\\:opacity-40[aria-disabled=true]{opacity:.4}@media(hover:hover){.aria-disabled\\:hover\\:bg-transparent[aria-disabled=true]:hover{background-color:#0000}}.aria-\\[invalid\\=true\\]\\:border-red-600[aria-invalid=true]{border-color:var(--color-red-600)}@media(prefers-reduced-motion:no-preference){.motion-safe\\:animate-spin{animation:var(--animate-spin)}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}.rtl\\:origin-top-right:where(:dir(rtl),[dir=rtl],[dir=rtl] *){transform-origin:100% 0}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x: -100% ;scale:var(--tw-scale-x)var(--tw-scale-y)}.rtl\\:-rotate-90:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:-90deg}@starting-style{.starting\\:-translate-x-full{--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-x-full{--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-y-full{--tw-translate-y:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:opacity-0{opacity:0}}@starting-style{.rtl\\:starting\\:-translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.rtl\\:starting\\:translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@media(forced-colors:active){.forced-colors\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.forced-colors\\:-outline-offset-2{outline-offset:-2px}.forced-colors\\:outline-solid{--tw-outline-style:solid;outline-style:solid}}.float-pill\\:pointer-events-auto>div:has(>[data-epdf-toolbar-item]:not(:empty)){pointer-events:auto}.float-pill\\:rounded-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-radius:calc(var(--epdf-radius)*4/3)}.float-pill\\:border>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-style:var(--tw-border-style);border-width:1px}.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.float-pill\\:p-0\\.5>div:has(>[data-epdf-toolbar-item]:not(:empty)){padding:calc(var(--spacing)*.5)}.float-pill\\:shadow-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{--embedpdf-host-accent:var(--epdf-accent);--embedpdf-host-background:var(--epdf-background);--embedpdf-host-surface:var(--epdf-surface);--embedpdf-host-surface-raised:var(--epdf-surface-raised);--embedpdf-host-text:var(--epdf-text);--embedpdf-host-text-muted:var(--epdf-text-muted);--embedpdf-host-border:var(--epdf-border);--embedpdf-host-hover:var(--epdf-hover);--embedpdf-host-canvas:var(--epdf-canvas);--embedpdf-host-page-background:var(--epdf-page-background);--embedpdf-host-page-shadow:var(--epdf-page-shadow);--embedpdf-host-tooltip:var(--epdf-tooltip);--embedpdf-host-tooltip-text:var(--epdf-tooltip-text);--embedpdf-host-radius:var(--epdf-radius);--embedpdf-host-font:var(--epdf-font);--embedpdf-host-scrollbar-thumb:var(--epdf-scrollbar-thumb);--embedpdf-host-toolbar-surface:var(--epdf-toolbar-surface);--embedpdf-host-toolbar-border:var(--epdf-toolbar-border);--embedpdf-host-toolbar-active:var(--epdf-toolbar-active)}:root,[data-embedpdf-root]{--epdf-accent:var(--embedpdf-host-accent,#3b82f6);--epdf-background:var(--embedpdf-host-background,#f3f4f6);--epdf-surface:var(--embedpdf-host-surface,#fff);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#fff);--epdf-text:var(--embedpdf-host-text,#111827);--epdf-text-muted:var(--embedpdf-host-text-muted,#6b7280);--epdf-border:var(--embedpdf-host-border,#d1d5db);--epdf-hover:var(--embedpdf-host-hover,#f3f4f6);--epdf-canvas:var(--embedpdf-host-canvas,#f3f4f6);--epdf-page-background:var(--embedpdf-host-page-background,#fff);--epdf-page-shadow:var(--embedpdf-host-page-shadow,0 6px 18px #0000002e);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-radius:var(--embedpdf-host-radius,6px);--epdf-font:var(--embedpdf-host-font,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)35%,transparent))}}:root,[data-embedpdf-root]{--epdf-toolbar-surface:var(--embedpdf-host-toolbar-surface,var(--epdf-surface-raised));--epdf-toolbar-border:var(--embedpdf-host-toolbar-border,var(--epdf-border));--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,var(--epdf-hover))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,color-mix(in srgb,var(--epdf-hover)90%,var(--epdf-text)))}}:root,[data-embedpdf-root]{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)8%,var(--epdf-surface))}}.dark{--epdf-accent:var(--embedpdf-host-accent,#60a5fa);--epdf-background:var(--embedpdf-host-background,#111827);--epdf-surface:var(--embedpdf-host-surface,#1f2937);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#1f2937);--epdf-text:var(--embedpdf-host-text,#f9fafb);--epdf-text-muted:var(--embedpdf-host-text-muted,#9ca3af);--epdf-border:var(--embedpdf-host-border,#4b5563);--epdf-hover:var(--embedpdf-host-hover,#374151);--epdf-canvas:var(--embedpdf-host-canvas,#0d1117);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){.dark{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)28%,transparent))}}.dark{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.dark{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)25%,var(--epdf-surface))}}html,body,#root{height:100%;margin:0}body{font-family:var(--epdf-font);color:var(--epdf-text);background:var(--epdf-background)}[data-measure-layer]{pointer-events:none}[data-embedpdf-scrollbar-thumb]{transition:background .15s}[data-embedpdf-scrollbar-thumb]:hover,[data-embedpdf-scrollbar][data-dragging] [data-embedpdf-scrollbar-thumb]{background:var(--epdf-text-muted)}[data-epdf-fills-window]:popover-open{border:0;width:auto;max-width:none;height:auto;max-height:none;margin:0;padding:0;position:fixed;inset:0}[data-touch] [role=toolbar] button,[data-touch] [role=tab],[data-touch] [data-epdf-panel-header] button,[data-touch] [role=menu] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox]){min-height:44px}[data-touch] [role=toolbar] button,[data-touch] [data-epdf-panel-header] button{min-width:44px}[data-touch] :is(input,textarea,select){font-size:16px}[data-float] [data-bar]{transition:opacity .15s}[data-float] [data-idle-hidden]{opacity:0;transition:opacity .5s}[data-idle-hidden] *{pointer-events:none}@media(prefers-reduced-motion:reduce){[data-float] [data-bar]{transition:none}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}';
function fr(e) {
  const t = new CSSStyleSheet();
  return t.replaceSync(e), t;
}
let _l = null;
function vu() {
  return _l ?? (_l = fr(R_)), _l;
}
const Hr = Symbol.for("@embedpdf/viewer/placed-components");
function pa(e) {
  const t = e;
  return t[Hr] || Object.defineProperty(t, Hr, { value: w2() }), t[Hr];
}
function D_(e) {
  for (let t = e.parentNode; t; )
    if (t instanceof ShadowRoot) t = t.host;
    else {
      if (t instanceof Element && t.localName === "embedpdf-viewer") return t;
      t = t.parentNode;
    }
  return null;
}
const $_ = ":host{display:inline-flex;vertical-align:middle}:host([hidden]){display:none}";
let xl = null;
const z_ = () => (xl ?? (xl = [vu(), fr($_)]), xl), wu = typeof HTMLElement > "u" ? class {
} : HTMLElement, ze = (e, t) => e.getAttribute(t);
function Ze(e, t, n) {
  n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
const yi = (e) => e.hasAttribute("active"), yu = (e, t) => {
  e.toggleAttribute("active", !!t);
};
var ct, kt;
class _i extends wu {
  constructor() {
    super(...arguments);
    ge(this, ct, null);
    ge(this, kt, null);
  }
  /** Whether what it draws takes focus: a button does, an icon doesn't. */
  get focusable() {
    return !0;
  }
  connectedCallback() {
    I(this, kt) || (de(this, kt, this.attachShadow({ mode: "open", delegatesFocus: this.focusable })), I(this, kt).adoptedStyleSheets = z_()), this.focusable && !this.hasAttribute("tabindex") && (this.tabIndex = 0), de(this, ct, D_(this)), this.changed();
  }
  disconnectedCallback() {
    I(this, ct) && pa(I(this, ct)).remove(this), de(this, ct, null);
  }
  attributeChangedCallback() {
    this.changed();
  }
  /** Tells the viewer what this element says now. */
  changed() {
    I(this, ct) && I(this, kt) && pa(I(this, ct)).place(this.describe(I(this, kt)));
  }
}
ct = new WeakMap(), kt = new WeakMap();
const xi = class xi extends _i {
  /** The command it is, by id. */
  get command() {
    return ze(this, "command");
  }
  set command(t) {
    Ze(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return ze(this, "icon");
  }
  set icon(t) {
    Ze(this, "icon", t);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return ze(this, "label");
  }
  set label(t) {
    Ze(this, "label", t);
  }
  /** Shown pressed: the `active` attribute, there or not. */
  get active() {
    return yi(this);
  }
  set active(t) {
    yu(this, t);
  }
  describe(t) {
    return {
      kind: "button",
      host: this,
      root: t,
      command: this.command,
      icon: this.icon,
      label: this.label,
      active: this.active
    };
  }
};
xi.observedAttributes = ["command", "icon", "label", "active"];
let fa = xi;
class F_ extends wu {
  /** The command it is, by id. */
  get command() {
    return ze(this, "command");
  }
  set command(t) {
    Ze(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return ze(this, "icon");
  }
  set icon(t) {
    Ze(this, "icon", t);
  }
  /** Shown checked: the `active` attribute, there or not. */
  get active() {
    return yi(this);
  }
  set active(t) {
    yu(this, t);
  }
}
var an;
const ki = class ki extends _i {
  constructor() {
    super(...arguments);
    ge(this, an, null);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return ze(this, "icon");
  }
  set icon(n) {
    Ze(this, "icon", n);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return ze(this, "label");
  }
  set label(n) {
    Ze(this, "label", n);
  }
  connectedCallback() {
    I(this, an) ?? de(this, an, new MutationObserver(() => this.changed())), I(this, an).observe(this, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["command", "icon", "active"]
    }), super.connectedCallback();
  }
  disconnectedCallback() {
    I(this, an)?.disconnect(), super.disconnectedCallback();
  }
  describe(n) {
    const o = [...this.children].filter((r) => r.localName === "epdf-menu-item").map(
      (r) => ({
        command: ze(r, "command"),
        icon: ze(r, "icon"),
        label: r.textContent?.trim() ?? "",
        active: yi(r),
        select: () => r.dispatchEvent(new CustomEvent("select", { bubbles: !0 }))
      })
    );
    return { kind: "menu", host: this, root: n, icon: this.icon, label: this.label, items: o };
  }
};
an = new WeakMap(), ki.observedAttributes = ["icon", "label"];
let ma = ki;
const Si = class Si extends _i {
  get focusable() {
    return !1;
  }
  /** The icon, by name: the viewer's or one of yours. */
  get name() {
    return ze(this, "name");
  }
  set name(t) {
    Ze(this, "name", t);
  }
  /** Its width and height in px; null for a toolbar button's. */
  get size() {
    const t = Number.parseFloat(ze(this, "size") ?? "");
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  set size(t) {
    Ze(this, "size", t == null ? null : String(t));
  }
  /** What it shows, for screen readers; without one, they skip it. */
  get label() {
    return ze(this, "label");
  }
  set label(t) {
    Ze(this, "label", t);
  }
  describe(t) {
    return {
      kind: "icon",
      host: this,
      root: t,
      icon: this.name,
      size: this.size,
      label: this.label
    };
  }
};
Si.observedAttributes = ["name", "size", "label"];
let ha = Si;
if (typeof customElements < "u") {
  const e = [
    ["epdf-button", fa],
    ["epdf-menu", ma],
    ["epdf-menu-item", F_],
    ["epdf-icon", ha]
  ];
  for (const [t, n] of e)
    customElements.get(t) || customElements.define(t, n);
}
const _u = "data-embedpdf-root", ga = `[${_u}]`, B_ = `:host{display:block;height:100%}${ga}{all:initial;visibility:inherit;pointer-events:inherit;display:block;position:relative;isolation:isolate;contain:layout;box-sizing:border-box;height:100%;font-family:var(--epdf-font);font-size:16px;line-height:1.5;color:var(--epdf-text);color-scheme:light;tab-size:4;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent}${ga}.dark{color-scheme:dark}`;
let kl = null;
const K_ = () => (kl ?? (kl = [fr(B_), vu()]), kl);
function U_(e) {
  const t = e.engine;
  if (typeof t == "function") return { engine: t };
  if (t && typeof t.open == "function") return { engine: t };
  const n = Bo.defaultEngineProvider;
  if (!n)
    throw new Error(
      "[embedpdf] no engine: this build has no default engine. Pass one in the config (`engine: () => yourEngine()`), or import '@embedpdf/viewer' (which bundles the bundled local engine) instead of '@embedpdf/viewer/core'."
    );
  return n(t);
}
function H_(e) {
  try {
    for (const t of e.commands ?? [])
      t.icon && !(t.icon in ad) && !(e.icons && t.icon in e.icons) && console.warn(`[embedpdf] command "${t.id}": unknown icon "${t.icon}"`);
  } catch (t) {
    console.warn("[embedpdf] invalid config:", t);
  }
}
const j_ = typeof HTMLElement > "u" ? class {
} : HTMLElement, G_ = [
  "config",
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "openUri",
  "saveFile",
  "pickFile",
  "alert",
  "printer",
  "fetch",
  "sync",
  "appState"
], W_ = "data-epdf-wrapped";
var Bt, St, Ue, He, We, Fn, Bn, dt, Kt, Mt, Ut, Kn, Un, K, Pe, ba, xu, va, Ko, Uo, Ho, wa, ku, Su, ya, So;
const jo = class jo extends j_ {
  constructor() {
    super(...arguments);
    ge(this, K);
    ge(this, Bt, null);
    ge(this, St, null);
    ge(this, Ue, null);
    /** The config the running viewer shows, and the props it renders with. */
    ge(this, He, null);
    ge(this, We, null);
    /** What the running viewer's door makes of a `src` (`DoorEngine.sourceOf`). */
    ge(this, Fn, (n) => n);
    /** Whether the running viewer's door keeps a document open under a new `src` (`DoorEngine.follows`). */
    ge(this, Bn);
    ge(this, dt, null);
    ge(this, Kt, null);
    /** A changed `src` waits for the end of the task that changed it. */
    ge(this, Mt, !1);
    /** The ids of `src` documents still closing, which a new one must not take. */
    ge(this, Ut, /* @__PURE__ */ new Set());
    /**
     * The `openUri`, `saveFile`, `pickFile`, `alert`, `printer` and `fetch` the viewer gets for the
     * config's: one of each, which calls the latest one given, so one written again at every render is
     * no change to the viewer.
     */
    ge(this, Kn, Bl());
    /**
     * The `sync` the viewer gets for the config's: one connection per order, whose `connect` is
     * the latest one given, so a connection written again at every render is no change to the
     * viewer.
     */
    ge(this, Un, Fl());
    /** The viewer is live: `src` opens, then `epdf:ready` and the config's `onReady` say so. */
    ge(this, Ko, (n) => {
      de(this, dt, n), te(this, K, wa).call(this), this.dispatchEvent(new CustomEvent("epdf:ready", { detail: { viewer: n } })), I(this, He)?.onReady?.(n);
    });
    /** The active document changed: `epdf:documentchange` and the config's `onDocumentChange`. */
    ge(this, Uo, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:documentchange", { detail: { documentId: n } })), I(this, He)?.onDocumentChange?.(n);
    });
    /** The user resized a panel: `epdf:panelresize` and the config's `onPanelResize`. */
    ge(this, Ho, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:panelresize", { detail: n })), I(this, He)?.onPanelResize?.(n);
    });
  }
  /**
   * The config, over the declarative attributes. Set on a running viewer, the
   * live keys change in place and any other change builds a new viewer.
   */
  set config(n) {
    de(this, Bt, n), te(this, K, ba).call(this);
  }
  get config() {
    return I_(L_(this), I(this, Bt));
  }
  /**
   * The document: a URL, a `File`, or bytes (or what the door's engine opens). Another one opens
   * in its place, `null` closes it, and `undefined` goes back to the `src` attribute.
   */
  set src(n) {
    te(this, K, Pe).call(this, { src: n });
  }
  get src() {
    return this.config.src ?? null;
  }
  /** `'light'`, `'dark'`, `'system'`, or the theme config. */
  set theme(n) {
    te(this, K, Pe).call(this, { theme: n });
  }
  get theme() {
    return this.config.theme;
  }
  /** `'auto'` or a language code. */
  set locale(n) {
    te(this, K, Pe).call(this, { locale: n });
  }
  get locale() {
    return this.config.locale;
  }
  /** What people can do in this viewer: features and their parts, on or off. */
  set features(n) {
    te(this, K, Pe).call(this, { features: n });
  }
  get features() {
    return this.config.features;
  }
  /**
   * The features and commands this viewer doesn't have.
   * @deprecated Use `features`; goes in 4.0.
   */
  set disable(n) {
    te(this, K, Pe).call(this, { disable: n });
  }
  get disable() {
    return this.config.disable;
  }
  /** Every feature that changes the document off, or all but `except`. */
  set readOnly(n) {
    te(this, K, Pe).call(this, { readOnly: n });
  }
  get readOnly() {
    return this.config.readOnly;
  }
  /**
   * How a link in a document opens: your own function, in place of a new browser tab. The next
   * link opens with a new one.
   */
  set openUri(n) {
    te(this, K, Pe).call(this, { openUri: n });
  }
  get openUri() {
    return this.config.openUri;
  }
  /**
   * How the viewer saves a file: your own function, in place of a browser download. The next save
   * uses a new one.
   */
  set saveFile(n) {
    te(this, K, Pe).call(this, { saveFile: n });
  }
  get saveFile() {
    return this.config.saveFile;
  }
  /**
   * How the viewer asks the user for a file: your own function, in place of the browser's file
   * dialog. The next file is asked for with a new one.
   */
  set pickFile(n) {
    te(this, K, Pe).call(this, { pickFile: n });
  }
  get pickFile() {
    return this.config.pickFile;
  }
  /**
   * How the viewer shows a message from the PDF: your own function, in place of the browser's
   * `alert()`. The next message uses a new one.
   */
  set alert(n) {
    te(this, K, Pe).call(this, { alert: n });
  }
  get alert() {
    return this.config.alert;
  }
  /**
   * Where prints go: your own printer, in place of the browser's print dialog. The next print uses
   * a new one.
   */
  set printer(n) {
    te(this, K, Pe).call(this, { printer: n });
  }
  get printer() {
    return this.config.printer;
  }
  /** How a document at a URL downloads: your own `fetch`. The next download uses a new one. */
  set fetch(n) {
    te(this, K, Pe).call(this, { fetch: n });
  }
  get fetch() {
    return this.config.fetch;
  }
  /**
   * Annotation sync for every document that names none of its own: an order, a connection
   * (`clientSync(connect)`, `serverSync(connect)`), or `null` for none. The next document that
   * opens uses a new one; open documents keep their connection.
   */
  set sync(n) {
    te(this, K, Pe).call(this, { sync: n });
  }
  get sync() {
    return this.config.sync;
  }
  /** Your app's state, which your commands read: a new value, and every button asks again. */
  set appState(n) {
    te(this, K, Pe).call(this, { appState: n });
  }
  get appState() {
    return this.config.appState;
  }
  /**
   * The viewer in code: `get(name)`, `documents`, `commands`, `watch`. Null
   * until `epdf:ready` fires (once per mount); a new one after a config change
   * builds a new viewer.
   */
  get viewer() {
    return I(this, dt);
  }
  connectedCallback() {
    for (const n of G_) {
      if (!Object.prototype.hasOwnProperty.call(this, n)) continue;
      const o = Reflect.get(this, n);
      Reflect.deleteProperty(this, n), Reflect.set(this, n, o);
    }
    this.hasAttribute(W_) && I(this, Bt) === null || queueMicrotask(() => {
      this.isConnected && !I(this, Ue) && te(this, K, So).call(this);
    });
  }
  disconnectedCallback() {
    te(this, K, va).call(this);
  }
  attributeChangedCallback() {
    I(this, Ue) && te(this, K, ba).call(this);
  }
};
Bt = new WeakMap(), St = new WeakMap(), Ue = new WeakMap(), He = new WeakMap(), We = new WeakMap(), Fn = new WeakMap(), Bn = new WeakMap(), dt = new WeakMap(), Kt = new WeakMap(), Mt = new WeakMap(), Ut = new WeakMap(), Kn = new WeakMap(), Un = new WeakMap(), K = new WeakSet(), Pe = function(n) {
  this.config = { ...I(this, Bt), ...n };
}, /** Show the current config: in place when only live keys changed, else on a new viewer. */
ba = function() {
  if (!this.isConnected) return;
  const n = I(this, He);
  if (!I(this, Ue) || !n) {
    te(this, K, So).call(this);
    return;
  }
  const o = this.config, r = P_(n, o);
  if (r.length === 0) return;
  if (!r.every(O_)) {
    te(this, K, So).call(this);
    return;
  }
  de(this, He, o), r.includes("theme") && te(this, K, ya).call(this, o.theme);
  const a = { ...I(this, Kn).call(this, o), sync: I(this, Un).call(this, o.sync) }, s = (l) => l === "src" || l in a && a[l] === I(this, We)[l];
  if (!r.every(s)) {
    const { theme: l, locale: d, features: c, disable: p, readOnly: f, appState: u } = o;
    de(this, We, {
      ...I(this, We),
      theme: l,
      locale: d,
      features: c,
      disable: p,
      readOnly: f,
      ...a,
      appState: u
    }), I(this, Ue).render(De(wl, I(this, We)));
  }
  r.includes("src") && te(this, K, xu).call(this);
}, /**
 * Show `src` once the changes made in this task are in. A wrapper sets the element's keys one
 * by one, `src` among them, and its document opens with what was set with it.
 */
xu = function() {
  I(this, Mt) || (de(this, Mt, !0), queueMicrotask(() => {
    I(this, Mt) && te(this, K, wa).call(this);
  }));
}, va = function() {
  de(this, dt, null), de(this, Mt, !1), de(this, Kt, null), I(this, Ut).clear(), de(this, He, null), de(this, We, null), I(this, Ue)?.unmount(), de(this, Ue, null);
}, Ko = new WeakMap(), Uo = new WeakMap(), Ho = new WeakMap(), /**
 * Open the document `src` names in the place of the one the previous `src` opened, which
 * closes. `documents` takes over from `src` when the config has them.
 */
wa = function() {
  var p;
  de(this, Mt, !1);
  const n = I(this, dt), o = I(this, He);
  if (!n || !o || o.documents) return;
  const { documents: r } = n, a = I(this, Kt);
  if (a && o.src != null && ((p = I(this, Bn)) != null && p.call(this, a.input, o.src))) return;
  de(this, Kt, null);
  const s = a && r.has(a.id) ? a.id : a?.reserved, l = s ? r.getOrder().indexOf(s) : -1;
  let d = () => {
  };
  const c = new Promise((f) => d = f);
  if (o.src != null && te(this, K, ku).call(this, o.src, l, a ? c : void 0), a) {
    const f = a.id;
    I(this, Ut).add(f);
    const u = /* @__PURE__ */ new Set([a.reserved, f]), m = () => {
      I(this, Ut).delete(f), d();
    };
    Promise.all([...u].map((g) => r.close(g))).then(() => a.opened).then((g) => g !== null && !u.has(g) ? r.close(g) : void 0).then(m, m);
  }
}, /** Open `src` as the `src` document, at `position` in the tabs, once `after` settles. */
ku = function(n, o, r) {
  const { documents: a } = I(this, dt), s = I(this, Fn).call(this, n), l = te(this, K, Su).call(this, s), { source: d, name: c } = ua(s, l, r), p = new Set(a.getOrder()), f = a.open(d, c !== void 0 ? { name: c } : {}), u = a.getOrder().find((h) => !p.has(h)), m = f.then(
    ({ document: h }) => h.id,
    () => null
  );
  if (!u) return;
  const g = {
    reserved: u,
    id: zn(s) ? u : l,
    opened: m,
    input: s
  };
  de(this, Kt, g), m.then((h) => {
    h !== null && (g.id = h);
  }), o >= 0 && a.move(u, o);
}, /** The id `src` asks for, or with a number after it while a document still has it. */
Su = function(n) {
  const o = bu(n), r = (s) => I(this, Ut).has(s) || !!I(this, dt)?.documents.has(s);
  let a = o;
  for (let s = 2; r(a); s++) a = `${o}#${s}`;
  return a;
}, /** The chrome's sheets, and the theme's tokens after them, so they win over its defaults. */
ya = function(n) {
  const o = Q1(n, ga);
  this.shadowRoot.adoptedStyleSheets = [...K_(), ...o ? [fr(o)] : []];
}, So = function() {
  if (!this.shadowRoot) {
    const _ = this.attachShadow({ mode: "open" });
    de(this, St, document.createElement("div")), I(this, St).setAttribute(_u, ""), _.appendChild(I(this, St));
  }
  te(this, K, va).call(this);
  const n = this.config;
  H_(n);
  const {
    src: o,
    documents: r,
    engine: a,
    theme: s,
    openUri: l,
    saveFile: d,
    pickFile: c,
    alert: p,
    printer: f,
    fetch: u,
    sync: m,
    ...g
  } = n;
  te(this, K, ya).call(this, s), de(this, He, n);
  const { engine: h, sourceOf: w = (_) => _, follows: b, plugins: v } = U_(n);
  de(this, Fn, w), de(this, Bn, b), de(this, We, {
    engine: h,
    initialDocuments: r && A_(r, w, (_) => console.warn(`[embedpdf] ${_}`)),
    ...I(this, Kn).call(this, { openUri: l, saveFile: d, pickFile: c, alert: p, printer: f, fetch: u }),
    sync: I(this, Un).call(this, m),
    theme: s,
    themeTarget: I(this, St),
    // The viewer's own components among the children (`<epdf-button>`, `<epdf-menu>`).
    components: pa(this),
    ...g,
    plugins: C_(v, g.plugins),
    // The element's own, which call the config's after its events.
    onReady: I(this, Ko),
    onDocumentChange: I(this, Uo),
    onPanelResize: I(this, Ho)
  }), de(this, Ue, Xh(I(this, St))), I(this, Ue).render(De(wl, I(this, We)));
}, jo.observedAttributes = ["src", "locale", "theme"], jo.defaultEngineProvider = null;
let Bo = jo;
typeof customElements < "u" && !customElements.get("embedpdf-viewer") && customElements.define("embedpdf-viewer", Bo);
function Qx(e) {
  const { target: t, ...n } = e, o = typeof t == "string" ? document.querySelector(t) : t;
  if (!o) throw new Error(`[embedpdf] init: target not found: ${String(t)}`);
  const r = document.createElement("embedpdf-viewer");
  return r.config = n, o.appendChild(r), r;
}
export {
  Nv as $,
  k as A,
  H as B,
  Ee as C,
  Nb as D,
  Bo as E,
  mt as F,
  Ub as G,
  Hb as H,
  ad as I,
  Ae as J,
  Wx as K,
  Ne as L,
  ur as M,
  Ux as N,
  ib as O,
  j as P,
  li as Q,
  Kb as R,
  D as S,
  _d as T,
  sb as U,
  Me as V,
  Zn as W,
  Tg as X,
  Qg as Y,
  pe as Z,
  re as _,
  fa as a,
  se as a0,
  ja as a1,
  rd as a2,
  rb as a3,
  zc as a4,
  Io as a5,
  nt as a6,
  Fo as a7,
  d0 as a8,
  l0 as a9,
  Zx as aA,
  ar as aB,
  Wa as aC,
  rw as aD,
  qx as aE,
  v0 as aF,
  rr as aG,
  cv as aH,
  Ka as aI,
  cn as aJ,
  or as aK,
  Ao as aL,
  qc as aM,
  u0 as aa,
  ab,
  Wc as ac,
  Pb as ad,
  Gx as ae,
  Hx as af,
  Or as ag,
  io as ah,
  m0 as ai,
  Vx as aj,
  b0 as ak,
  Gc as al,
  $x as am,
  Cg as an,
  Xx as ao,
  Yx as ap,
  ta as aq,
  et as ar,
  L as as,
  zx as at,
  Ec as au,
  ng as av,
  us as aw,
  dv as ax,
  $e as ay,
  Qe as az,
  ha as b,
  ma as c,
  F_ as d,
  Cs as e,
  gv as f,
  ft as g,
  Zg as h,
  Qx as i,
  Fx as j,
  C as k,
  i as l,
  q as m,
  Se as n,
  dw as o,
  x0 as p,
  z as q,
  Be as r,
  Jx as s,
  sw as t,
  Z as u,
  T as v,
  jx as w,
  Rg as x,
  Bx as y,
  Kx as z
};
//# sourceMappingURL=init-AprdfuJS.js.map

var vi = (e) => {
  throw TypeError(e);
};
var dr = (e, t, n) => t.has(e) || vi("Cannot " + n);
var $ = (e, t, n) => (dr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), be = (e, t, n) => t.has(e) ? vi("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), pe = (e, t, n, o) => (dr(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n), fe = (e, t, n) => (dr(e, t, "access private method"), n);
import { formatShortcut as gl, modesOf as bl, barsInMode as wu, modeCommandOf as ho, panelCommandOf as $t, createLayout as yu, EXPANDED_MIN_WIDTH_PX as _u, barsAt as xu, menuOf as vl, compileBar as wl, sameShortcut as ku, normalizeBar as ca, stripGroupsOf as Su, sameStripGroups as Mu, layoutToolbar as Ou, groupMenuView as Nn, VIEW_MODE_COMMAND as yl, resolveLayout as Pu, tabsOf as Cu, edgeStackOf as Tu, hostOf as Eu, sizeOf as Nu, omittedCommandsOf as Au, validateLayout as Lu, floatStackOf as Iu, barsInPanel as Ru, panelPresentationsOf as Du, hideWhenIdleOf as $u, panelWidthFieldsOf as zu, hasVisibleUnits as Fu, commandOfUnit as Bu, didYouMean as Ku } from "@embedpdf/core-ui";
import { standardCommandsBrowser as da, browserTextMeasurer as ju, browserPrinter as Hu, browserClock as Uu, observeAnchoredFit as Gu, sameAnchoredFit as Wu, projectAnchoredTarget as Vu, scrollbarLayout as wi, attachScrollbar as qu, paintDefault as An, stageViewProjector as Yu, createStageSurface as Xu, pageSurfaceLayout as Zu, makePageContext as Ju, stagePageDemand as Qu, paint as We, ZOOM_BOX_DASH as ep, zoomBoxPaint as tp, pageLayersOf as Do, rectInPixels as Ft, SNAPSHOT_BOX_DASH as np, snapshotBoxPaint as op, pictureLayerOptionsOf as _l, partsDrawnTwice as rp, whenPresented as ap, bindPaintedImage as ip, toolCursorsOf as sp, wireSelectionClipboard as lp, mixAccent as cp, svgPoints as dp, quadInPixels as up, attachSelectionHandle as pp, samePageBounds as fp, sameSelectionEndpoints as mp, createFontMounts as hp, fontProgramsOf as gp, sameSelectionAnchor as bp, sameRotationAnchor as vp, pickRequestedFile as wp, installFilePickerProvider as yp, loadAppearanceUrls as xl, editingTextKeyOf as _p, pictureOrPainting as kl, shownAppearance as Sl, rasterInFrame as xp, ghostOpacity as ua, recordAccentStyleOf as kp, recordOutlineStyleOf as Sp, recordPlaceholderStyleOf as Mp, frameInPixels as Lr, annotationDrawingOf as Op, layerTextBoxesOf as Pp, bakedAppearanceOf as Cp, lookFrameOf as Tp, registerRendererBehaviors as Ep, sceneViewBox as Np, svgShapesOf as Ml, freeTextBoxOf as Ap, loadObjectUrl as Lp, PREVIEW_Z_INDEX as Ip, chromeInPixels as Rp, previewZIndexOf as Dp, annotationChromePaint as $p, createTextBoxEditorFollower as zp, createShownUrls as Ol, enrichCommentThreads as Fp, objectUrlOf as Bp, isolateWheel as Kp, ariaRequiredOf as $o, createOptimisticSelection as jp, formFocusRingStyleOf as Hp, fieldControlFor as Up, formColorsOf as Gp, FORM_BUTTON_FILL as pa, listBoxControlStyleOf as Wp, FORM_CONTROL_FILL as Vp, toggleSaysRequired as qp, pressToggle as Yp, createTextFieldEditor as Xp, textFieldEditorStyleOf as Zp, autocompleteOf as Jp, fieldPlaceholderStyleOf as Qp, bindFieldFocus as ef, bindPressFocus as tf, widgetBoxStyleOf as yi, claimClick as nf, isolatePointerDown as fa, fieldControlPlaceOf as of, createFieldControlPress as rf, isClickClaimed as af, runsActionOnClick as sf, navigableLinksOf as lf, linkAnchorOf as cf, linkActivateContextOf as df, sendLinkEvent as Un, hoverLink as uf, isModifiedClick as pf, openExternalUri as ff, bindCommandShortcuts as _i, isMacPlatform as zo, createSurfaceFocusFollower as mf, copySelection as hf, copyImage as gf, saveFile as ma, pickFile as ha, deepActiveElementOf as Pn, moveFocusInto as bf, attachFocusTrap as vf, observeClientGeometry as Fo, directionOf as ga, anchoredViewOf as Pl, fitAnchoredRect as wf, indexedDbByteStore as yf, observeOutsidePress as ba, computeReleaseVelocity as _f, observeContentLength as xf, attachToolbarFocus as kf, toolbarMeasureKey as xi, TOOLBAR_ITEM_ATTRIBUTE as Cl, focusablesIn as Sf, attachMenuKeys as va, observeLength as Tl, observeOwnLength as Mf, createToolbarLengths as Of, ownLengthOf as Pf, isUnavailable as Cf, createDefaultActionsUiAdapter as Tf, searchHighlightsOf as Ef, createClickDetector as Nf, observeWidth as wa, isFromTextField as Af, observeHeight as Lf, vibrationFeedback as If } from "@embedpdf/web";
import { createDocumentCommands as Rf } from "@embedpdf/core/commands";
import { createAnnotationCommands as Df } from "@embedpdf/plugin-annotation/commands";
import { createHistoryCommands as $f } from "@embedpdf/plugin-history/commands";
import { createInteractionCommands as zf } from "@embedpdf/plugin-interaction/commands";
import { createRenderCommands as Ff } from "@embedpdf/plugin-render/commands";
import { createSelectionCommands as Bf } from "@embedpdf/plugin-selection/commands";
import { createStageCommands as Kf } from "@embedpdf/plugin-stage/commands";
import { ShellToken as H, shellState as jf, shellPlugin as Hf } from "@embedpdf/plugin-shell";
import { interactionState as Uf, InteractionToken as Bo, interactionPlugin as Gf, feedbackPlugin as Wf } from "@embedpdf/plugin-interaction";
import { createScrollHandler as Vf, createZoomDragHandler as qf, stageState as ki, ZoomMode as ur, StageToken as ct, stagePlugin as Si } from "@embedpdf/plugin-stage";
import { RenderToken as rn, SNAPSHOT_TOOL as pr, renderPlugin as Yf } from "@embedpdf/plugin-render";
import { standInFor as Xf, documentsState as Mi, DocumentsToken as Te, documentState as Oi, shallowEqual as Ln, viewerSettingsOf as Zf, isLocalEngine as El, createKernel as Jf, toPageRef as go, annotationKey as bo, createCapabilityToken as Qf, mergeSettings as em, isPluginError as Pi, isReadMember as tm, PluginError as vo, isPdf as nm } from "@embedpdf/core";
import { RedactionToken as ht, redactionPlugin as om } from "@embedpdf/plugin-redaction";
import { measurementState as rm, NO_PAGE_SCALE as am, MeasurementToken as xt, measurementPlugin as im } from "@embedpdf/plugin-measurement";
import { StampToken as Ce, stampState as sm, persistStampLibraries as lm, restoreStampLibraries as cm, stampPlugin as dm } from "@embedpdf/plugin-stamp";
import { i18nState as um, I18nToken as Ko, negotiateLocale as jo, i18nPlugin as pm } from "@embedpdf/plugin-i18n";
import { CommandsToken as Fe, resolvedCommandsEqual as fm, unknownCommandWarning as mm, boundCommandOf as hm, unregisteredCommand as gm, commandsPlugin as bm } from "@embedpdf/plugin-commands";
import { LinkToken as wo, linkPlugin as vm } from "@embedpdf/plugin-link";
import { HistoryToken as Gn, historyPlugin as wm } from "@embedpdf/plugin-history";
import { FormToken as Bt, formState as ym, formPlugin as _m } from "@embedpdf/plugin-form";
import { annotationKey as Wt, AnnotationToken as _e, annotationPlugin as xm } from "@embedpdf/plugin-annotation";
import { armSelectionHandle as km, selectionHandleViewOf as Ci, SelectionToken as In, selectionState as Sm, selectionHandleEndpointsOf as Mm, selectionHandleGeometry as Om, HANDLE_BAR as Wn, HANDLE_PAD as Et, HANDLE_HEAD as mn, selectionPlugin as Pm } from "@embedpdf/plugin-selection";
import { outlineState as Cm, OutlineToken as Ho, outlinePlugin as Tm } from "@embedpdf/plugin-outline";
import { attachmentState as Em, AttachmentToken as Uo, attachmentPlugin as Nm } from "@embedpdf/plugin-attachment";
import { PageEditToken as Go, pageEditState as Am, pageEditPlugin as Lm } from "@embedpdf/plugin-page-edit";
import { SignatureToken as an, signatureState as Im, SIGNATURES_LIBRARY_KIND as Rm, signerRowsOf as Dm, signaturePlugin as $m } from "@embedpdf/plugin-signature";
import { LOCALES as zm, loadDefaultLibrary as Fm } from "@embedpdf/default-stamps/library";
import { InteractionToken as Ir } from "@embedpdf/plugin-interaction/contract";
import { InteractionToken as ya } from "@embedpdf/plugin-interaction/contract/host";
import { StageToken as Nl } from "@embedpdf/plugin-stage/contract";
import { CommandsToken as _a } from "@embedpdf/plugin-commands/contract/host";
import { resolvedCommandsEqual as Bm, unregisteredCommand as Km } from "@embedpdf/plugin-commands/contract";
import { fontProgramFamily as jm } from "@embedpdf/core-fonts";
import { DEFAULT_SIGNATURE_FONTS as Hm, loadSignatureFont as Um } from "@embedpdf/default-signature-fonts/library";
import { RenderToken as je } from "@embedpdf/plugin-render/contract/host";
import { SelectionToken as Vt } from "@embedpdf/plugin-selection/contract/host";
import { hasLiveDrawing as Gm, scene as Wm, MITER_LIMIT as Al } from "@embedpdf/core-annotation";
import { AnnotationToken as yt, previewBucket as Vm } from "@embedpdf/plugin-annotation/contract/host";
import { annotationState as qm, AnnotationToken as Ll } from "@embedpdf/plugin-annotation/contract";
import { ActionsToken as Il, actionsPlugin as Ym } from "@embedpdf/plugin-actions";
import { FontsToken as Xm } from "@embedpdf/plugin-fonts/contract";
import { FormToken as ve } from "@embedpdf/plugin-form/contract/host";
import { SignatureToken as Rr } from "@embedpdf/plugin-signature/contract";
import { createHoverPump as Zm, ActionsToken as Jm } from "@embedpdf/plugin-actions/contract";
import { LinkToken as Rl } from "@embedpdf/plugin-link/contract/host";
import { searchState as Qm, SearchToken as sn, searchPlugin as eh } from "@embedpdf/plugin-search";
import { FontsToken as th, fontsPlugin as nh } from "@embedpdf/plugin-fonts";
import { MetadataToken as oh, metadataPlugin as rh } from "@embedpdf/plugin-metadata";
var Rn, L, Dl, ft, Ti, $l, zl, fr, io, yn, Fl, xa, Dr, $r, Bl, yo = {}, _o = [], ah = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Dn = Array.isArray;
function Ge(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function ka(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function Ne(e, t, n) {
  var o, r, a, s = {};
  for (a in t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : s[a] = t[a];
  if (arguments.length > 2 && (s.children = arguments.length > 3 ? Rn.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (a in e.defaultProps) s[a] === void 0 && (s[a] = e.defaultProps[a]);
  return _n(e, s, o, r, null);
}
function _n(e, t, n, o, r) {
  var a = { type: e, props: t, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: r ?? ++Dl, __i: -1, __u: 0 };
  return r == null && L.vnode != null && L.vnode(a), a;
}
function ih() {
  return { current: null };
}
function R(e) {
  return e.children;
}
function ke(e, t) {
  this.props = e, this.context = t;
}
function Qt(e, t) {
  if (t == null) return e.__ ? Qt(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? Qt(e) : null;
}
function sh(e) {
  if (e.__P && e.__d) {
    var t = e.__v, n = t.__e, o = [], r = [], a = Ge({}, t);
    a.__v = t.__v + 1, L.vnode && L.vnode(a), Sa(e.__P, a, t, e.__n, e.__P.namespaceURI, 32 & t.__u ? [n] : null, o, n ?? Qt(t), !!(32 & t.__u), r), a.__v = t.__v, a.__.__k[a.__i] = a, Gl(o, a, r), t.__e = t.__ = null, a.__e != n && Kl(a);
  }
}
function Kl(e) {
  if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
    if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
  }), Kl(e);
}
function zr(e) {
  (!e.__d && (e.__d = !0) && ft.push(e) && !xo.__r++ || Ti != L.debounceRendering) && ((Ti = L.debounceRendering) || $l)(xo);
}
function xo() {
  try {
    for (var e, t = 1; ft.length; ) ft.length > t && ft.sort(zl), e = ft.shift(), t = ft.length, sh(e);
  } finally {
    ft.length = xo.__r = 0;
  }
}
function jl(e, t, n, o, r, a, s, l, d, c, p) {
  var f, u, m, g, h, w, b, v = o && o.__k || _o, _ = t.length;
  for (d = lh(n, t, v, d, _), f = 0; f < _; f++) (m = n.__k[f]) != null && (u = m.__i != -1 && v[m.__i] || yo, m.__i = f, w = Sa(e, m, u, r, a, s, l, d, c, p), g = m.__e, m.ref && u.ref != m.ref && (u.ref && Ma(u.ref, null, m), p.push(m.ref, m.__c || g, m)), h == null && g != null && (h = g), (b = !!(4 & m.__u)) || u.__k === m.__k ? (d = Hl(m, d, e, b), b && u.__e && (u.__e = null)) : typeof m.type == "function" && w !== void 0 ? d = w : g && (d = g.nextSibling), m.__u &= -7);
  return n.__e = h, d;
}
function lh(e, t, n, o, r) {
  var a, s, l, d, c, p = n.length, f = p, u = 0;
  for (e.__k = new Array(r), a = 0; a < r; a++) (s = t[a]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? s = e.__k[a] = _n(null, s, null, null, null) : Dn(s) ? s = e.__k[a] = _n(R, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? s = e.__k[a] = _n(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : e.__k[a] = s, d = a + u, s.__ = e, s.__b = e.__b + 1, l = null, (c = s.__i = ch(s, n, d, f)) != -1 && (f--, (l = n[c]) && (l.__u |= 2)), l == null || l.__v == null ? (c == -1 && (r > p ? u-- : r < p && u++), typeof s.type != "function" && (s.__u |= 4)) : c != d && (c == d - 1 ? u-- : c == d + 1 ? u++ : (c > d ? u-- : u++, s.__u |= 4))) : e.__k[a] = null;
  if (f) for (a = 0; a < p; a++) (l = n[a]) != null && (2 & l.__u) == 0 && (l.__e == o && (o = Qt(l)), Vl(l, l));
  return o;
}
function Hl(e, t, n, o) {
  var r, a;
  if (typeof e.type == "function") {
    for (r = e.__k, a = 0; r && a < r.length; a++) r[a] && (r[a].__ = e, t = Hl(r[a], t, n, o));
    return t;
  }
  e.__e != t && (o && (t && e.type && !t.parentNode && (t = Qt(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
  do
    t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function $e(e, t) {
  return t = t || [], e == null || typeof e == "boolean" || (Dn(e) ? e.some(function(n) {
    $e(n, t);
  }) : t.push(e)), t;
}
function ch(e, t, n, o) {
  var r, a, s, l = e.key, d = e.type, c = t[n], p = c != null && (2 & c.__u) == 0;
  if (c === null && l == null || p && l == c.key && d == c.type) return n;
  if (o > (p ? 1 : 0)) {
    for (r = n - 1, a = n + 1; r >= 0 || a < t.length; ) if ((c = t[s = r >= 0 ? r-- : a++]) != null && (2 & c.__u) == 0 && l == c.key && d == c.type) return s;
  }
  return -1;
}
function Ei(e, t, n) {
  t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || ah.test(t) ? n : n + "px";
}
function Vn(e, t, n, o, r) {
  var a, s;
  e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) n && t in n || Ei(e.style, t, "");
    if (n) for (t in n) o && n[t] == o[t] || Ei(e.style, t, n[t]);
  }
  else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(Fl, "$1")), s = t.toLowerCase(), t = s in e || t == "onFocusOut" || t == "onFocusIn" ? s.slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + a] = n, n ? o ? n[yn] = o[yn] : (n[yn] = xa, e.addEventListener(t, a ? $r : Dr, a)) : e.removeEventListener(t, a ? $r : Dr, a);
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
function Ni(e) {
  return function(t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t[io] == null) t[io] = xa++;
      else if (t[io] < n[yn]) return;
      return n(L.event ? L.event(t) : t);
    }
  };
}
function Sa(e, t, n, o, r, a, s, l, d, c) {
  var p, f, u, m, g, h, w, b, v, _, P, M, x, S, O, E, D = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (d = !!(32 & n.__u), a = [l = t.__e = n.__e]), (p = L.__b) && p(t);
  e: if (typeof D == "function") {
    f = s.length;
    try {
      if (v = t.props, _ = D.prototype && D.prototype.render, P = (p = D.contextType) && o[p.__c], M = p ? P ? P.props.value : p.__ : o, n.__c ? b = (u = t.__c = n.__c).__ = u.__E : (_ ? t.__c = u = new D(v, M) : (t.__c = u = new ke(v, M), u.constructor = D, u.render = uh), P && P.sub(u), u.state || (u.state = {}), u.__n = o, m = u.__d = !0, u.__h = [], u._sb = []), _ && u.__s == null && (u.__s = u.state), _ && D.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ge({}, u.__s)), Ge(u.__s, D.getDerivedStateFromProps(v, u.__s))), g = u.props, h = u.state, u.__v = t, m) _ && D.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), _ && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (_ && D.getDerivedStateFromProps == null && v !== g && u.componentWillReceiveProps != null && u.componentWillReceiveProps(v, M), t.__v == n.__v || !u.__e && u.shouldComponentUpdate != null && u.shouldComponentUpdate(v, u.__s, M) === !1) {
          t.__v != n.__v && (u.props = v, u.state = u.__s, u.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(K) {
            K && (K.__ = t);
          }), _o.push.apply(u.__h, u._sb), u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(v, u.__s, M), _ && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(g, h, w);
        });
      }
      if (u.context = M, u.props = v, u.__P = e, u.__e = !1, x = L.__r, S = 0, _) u.state = u.__s, u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), _o.push.apply(u.__h, u._sb), u._sb = [];
      else do
        u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++S < 25);
      u.state = u.__s, u.getChildContext != null && (o = Ge(Ge({}, o), u.getChildContext())), _ && !m && u.getSnapshotBeforeUpdate != null && (w = u.getSnapshotBeforeUpdate(g, h)), O = p != null && p.type === R && p.key == null ? Wl(p.props.children) : p, l = jl(e, Dn(O) ? O : [O], t, n, o, r, a, s, l, d, c), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), b && (u.__E = u.__ = null);
    } catch (K) {
      if (s.length = f, t.__v = null, d || a != null) {
        if (K.then) {
          for (t.__u |= d ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          a != null && (a[a.indexOf(l)] = null), t.__e = l;
        } else if (a != null) for (E = a.length; E--; ) ka(a[E]);
      } else t.__e = n.__e;
      t.__k == null && (t.__k = n.__k || []), K.then || Ul(t), L.__e(K, t, n);
    }
  } else a == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : l = t.__e = dh(n.__e, t, n, o, r, a, s, d, c);
  return (p = L.diffed) && p(t), 128 & t.__u ? void 0 : l;
}
function Ul(e) {
  e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(Ul));
}
function Gl(e, t, n) {
  for (var o = 0; o < n.length; o++) Ma(n[o], n[++o], n[++o]);
  L.__c && L.__c(t, e), e.some(function(r) {
    try {
      e = r.__h, r.__h = [], e.some(function(a) {
        a.call(r);
      });
    } catch (a) {
      L.__e(a, r.__v);
    }
  });
}
function Wl(e) {
  return typeof e != "object" || e == null || e.__b > 0 ? e : Dn(e) ? e.map(Wl) : e.constructor !== void 0 ? null : Ge({}, e);
}
function dh(e, t, n, o, r, a, s, l, d) {
  var c, p, f, u, m, g, h, w = n.props || yo, b = t.props, v = t.type;
  if (v == "svg" ? r = "http://www.w3.org/2000/svg" : v == "math" ? r = "http://www.w3.org/1998/Math/MathML" : r || (r = "http://www.w3.org/1999/xhtml"), a != null) {
    for (c = 0; c < a.length; c++) if ((m = a[c]) && "setAttribute" in m == !!v && (v ? m.localName == v : m.nodeType == 3)) {
      e = m, a[c] = null;
      break;
    }
  }
  if (e == null) {
    if (v == null) return document.createTextNode(b);
    e = document.createElementNS(r, v, b.is && b), l && (L.__m && L.__m(t, a), l = !1), a = null;
  }
  if (v == null) w === b || l && e.data == b || (e.data = b);
  else {
    if (a = v == "textarea" && b.defaultValue != null ? null : a && Rn.call(e.childNodes), !l && a != null) for (w = {}, c = 0; c < e.attributes.length; c++) w[(m = e.attributes[c]).name] = m.value;
    for (c in w) m = w[c], c == "dangerouslySetInnerHTML" ? f = m : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || Vn(e, c, null, m, r);
    for (c in b) m = b[c], c == "children" ? u = m : c == "dangerouslySetInnerHTML" ? p = m : c == "value" ? g = m : c == "checked" ? h = m : l && typeof m != "function" || w[c] === m || Vn(e, c, m, w[c], r);
    if (p) l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = [];
    else if (f && (e.innerHTML = ""), jl(t.type == "template" ? e.content : e, Dn(u) ? u : [u], t, n, o, v == "foreignObject" ? "http://www.w3.org/1999/xhtml" : r, a, s, a ? a[0] : n.__k && Qt(n, 0), l, d), a != null) for (c = a.length; c--; ) ka(a[c]);
    l && v != "textarea" || (c = "value", v == "progress" && g == null ? e.removeAttribute("value") : g != null && (g !== e[c] || v == "progress" && !g || v == "option" && g != w[c]) && Vn(e, c, g, w[c], r), c = "checked", h != null && h != e[c] && Vn(e, c, h, w[c], r));
  }
  return e;
}
function Ma(e, t, n) {
  try {
    if (typeof e == "function") {
      var o = typeof e.__u == "function";
      o && e.__u(), o && t == null || (e.__u = e(t));
    } else e.current = t;
  } catch (r) {
    L.__e(r, n);
  }
}
function Vl(e, t, n) {
  var o, r;
  if (L.unmount && L.unmount(e), (o = e.ref) && (o.current && o.current != e.__e || Ma(o, null, t)), (o = e.__c) != null) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (a) {
      L.__e(a, t);
    }
    o.base = o.__P = o.__n = null;
  }
  if (o = e.__k) for (r = 0; r < o.length; r++) o[r] && Vl(o[r], t, n || typeof e.type != "function");
  n || ka(e.__e), e.__c = e.__ = e.__e = void 0;
}
function uh(e, t, n) {
  return this.constructor(e, n);
}
function zt(e, t, n) {
  var o, r, a, s;
  t == document && (t = document.documentElement), L.__ && L.__(e, t), r = (o = typeof n == "function") ? null : n && n.__k || t.__k, a = [], s = [], Sa(t, e = (!o && n || t).__k = Ne(R, null, [e]), r || yo, yo, t.namespaceURI, !o && n ? [n] : r ? null : t.firstChild ? Rn.call(t.childNodes) : null, a, !o && n ? n : r ? r.__e : t.firstChild, o, s), Gl(a, e, s), e.props.children = null;
}
function ql(e, t) {
  zt(e, t, ql);
}
function ph(e, t, n) {
  var o, r, a, s, l = Ge({}, e.props);
  for (a in e.type && e.type.defaultProps && (s = e.type.defaultProps), t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : l[a] = t[a] === void 0 && s != null ? s[a] : t[a];
  return arguments.length > 2 && (l.children = arguments.length > 3 ? Rn.call(arguments, 2) : n), _n(e.type, l, o || e.key, r || e.ref, null);
}
function ge(e) {
  function t(n) {
    var o, r;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
      return r;
    }, this.componentWillUnmount = function() {
      o = null;
    }, this.shouldComponentUpdate = function(a) {
      this.props.value != a.value && o.forEach(function(s) {
        s.__e = !0, zr(s);
      });
    }, this.sub = function(a) {
      o.add(a);
      var s = a.componentWillUnmount;
      a.componentWillUnmount = function() {
        o && o.delete(a), s && s.call(a);
      };
    }), n.children;
  }
  return t.__c = "__cC" + Bl++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(n, o) {
    return n.children(o);
  }).contextType = t, t;
}
Rn = _o.slice, L = { __e: function(e, t, n, o) {
  for (var r, a, s; t = t.__; ) if ((r = t.__c) && !r.__) try {
    if ((a = r.constructor) && a.getDerivedStateFromError != null && (r.setState(a.getDerivedStateFromError(e)), s = r.__d), r.componentDidCatch != null && (r.componentDidCatch(e, o || {}), s = r.__d), s) return r.__E = r;
  } catch (l) {
    e = l;
  }
  throw e;
} }, Dl = 0, ke.prototype.setState = function(e, t) {
  var n;
  n = this.__s != null && this.__s != this.state ? this.__s : this.__s = Ge({}, this.state), typeof e == "function" && (e = e(Ge({}, n), this.props)), e && Ge(n, e), e != null && this.__v && (t && this._sb.push(t), zr(this));
}, ke.prototype.forceUpdate = function(e) {
  this.__v && (this.__e = !0, e && this.__h.push(e), zr(this));
}, ke.prototype.render = R, ft = [], $l = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, zl = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, xo.__r = 0, fr = Math.random().toString(8), io = "__d" + fr, yn = "__a" + fr, Fl = /(PointerCapture)$|Capture$/i, xa = 0, Dr = Ni(!1), $r = Ni(!0), Bl = 0;
var kt, se, mr, Ai, en = 0, Yl = [], ue = L, Li = ue.__b, Ii = ue.__r, Ri = ue.diffed, Di = ue.__c, $i = ue.unmount, zi = ue.__;
function ln(e, t) {
  ue.__h && ue.__h(se, e, en || t), en = 0;
  var n = se.__H || (se.__H = { __: [], __h: [] });
  return e >= n.__.length && n.__.push({}), n.__[e];
}
function C(e) {
  return en = 1, St(Zl, e);
}
function St(e, t, n) {
  var o = ln(kt++, 2);
  if (o.t = e, !o.__c && (o.__ = [n ? n(t) : Zl(void 0, t), function(l) {
    var d = o.__N ? o.__N[0] : o.__[0], c = o.t(d, l);
    d !== c && (o.__N = [c, o.__[1]], o.__c.setState({}));
  }], o.__c = se, !se.__f)) {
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
    se.__f = !0;
    var a = se.shouldComponentUpdate, s = se.componentWillUpdate;
    se.componentWillUpdate = function(l, d, c) {
      if (this.__e) {
        var p = a;
        a = void 0, r(l, d, c), a = p;
      }
      s && s.call(this, l, d, c);
    }, se.shouldComponentUpdate = r;
  }
  return o.__N || o.__;
}
function T(e, t) {
  var n = ln(kt++, 3);
  !ue.__s && Pa(n.__H, t) && (n.__ = e, n.u = t, se.__H.__h.push(n));
}
function I(e, t) {
  var n = ln(kt++, 4);
  !ue.__s && Pa(n.__H, t) && (n.__ = e, n.u = t, se.__h.push(n));
}
function k(e) {
  return en = 5, F(function() {
    return { current: e };
  }, []);
}
function Oa(e, t, n) {
  en = 6, I(function() {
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
function F(e, t) {
  var n = ln(kt++, 7);
  return Pa(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function Ve(e, t) {
  return en = 8, F(function() {
    return e;
  }, t);
}
function q(e) {
  var t = se.context[e.__c], n = ln(kt++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(se)), t.props.value) : e.__;
}
function Xl(e, t) {
  ue.useDebugValue && ue.useDebugValue(t ? t(e) : e);
}
function Je() {
  var e = ln(kt++, 11);
  if (!e.__) {
    for (var t = se.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function fh() {
  for (var e; e = Yl.shift(); ) {
    var t = e.__H;
    if (e.__P && t) try {
      t.__h.some(so), t.__h.some(Fr), t.__h = [];
    } catch (n) {
      t.__h = [], ue.__e(n, e.__v);
    }
  }
}
ue.__b = function(e) {
  se = null, Li && Li(e);
}, ue.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), zi && zi(e, t);
}, ue.__r = function(e) {
  Ii && Ii(e), kt = 0;
  var t = (se = e.__c).__H;
  t && (mr === se ? (t.__h = [], se.__h = [], t.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
  })) : (t.__h.some(so), t.__h.some(Fr), t.__h = [], kt = 0)), mr = se;
}, ue.diffed = function(e) {
  Ri && Ri(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (Yl.push(t) !== 1 && Ai === ue.requestAnimationFrame || ((Ai = ue.requestAnimationFrame) || mh)(fh)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u, n.u = void 0);
  })), mr = se = null;
}, ue.__c = function(e, t) {
  t.some(function(n) {
    try {
      n.__h.some(so), n.__h = n.__h.filter(function(o) {
        return !o.__ || Fr(o);
      });
    } catch (o) {
      t.some(function(r) {
        r.__h && (r.__h = []);
      }), t = [], ue.__e(o, n.__v);
    }
  }), Di && Di(e, t);
}, ue.unmount = function(e) {
  $i && $i(e);
  var t, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      so(o);
    } catch (r) {
      t = r;
    }
  }), n.__H = void 0, t && ue.__e(t, n.__v));
};
var Fi = typeof requestAnimationFrame == "function";
function mh(e) {
  var t, n = function() {
    clearTimeout(o), Fi && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(n, 35);
  Fi && (t = requestAnimationFrame(n));
}
function so(e) {
  var t = se, n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), se = t;
}
function Fr(e) {
  var t = se;
  e.__c = e.__(), se = t;
}
function Pa(e, t) {
  return !e || e.length !== t.length || t.some(function(n, o) {
    return n !== e[o];
  });
}
function Zl(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Jl(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Br(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function Xe(e, t) {
  var n = t(), o = C({ t: { __: n, u: t } }), r = o[0].t, a = o[1];
  return I(function() {
    r.__ = n, r.u = t, hr(r) && a({ t: r });
  }, [e, n, t]), T(function() {
    return hr(r) && a({ t: r }), e(function() {
      hr(r) && a({ t: r });
    });
  }, [e]), n;
}
function hr(e) {
  try {
    return !((t = e.__) === (n = e.u()) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
  } catch {
    return !0;
  }
  var t, n;
}
function Ql(e) {
  e();
}
function ec(e) {
  return e;
}
function tc() {
  return [!1, Ql];
}
var Ca = I;
function Kr(e, t) {
  this.props = e, this.context = t;
}
function Qe(e, t) {
  function n(r) {
    var a = this.props.ref;
    return a != r.ref && a && (typeof a == "function" ? a(null) : a.current = null), t ? !t(this.props, r) || a != r.ref : Br(this.props, r);
  }
  function o(r) {
    return this.shouldComponentUpdate = n, Ne(e, r);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.__f = o.prototype.isReactComponent = !0, o.type = e, o;
}
(Kr.prototype = new ke()).isPureReactComponent = !0, Kr.prototype.shouldComponentUpdate = function(e, t) {
  return Br(this.props, e) || Br(this.state, t);
};
var Bi = L.__b;
L.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Bi && Bi(e);
};
var hh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function nc(e) {
  function t(n) {
    var o = Jl({}, n);
    return delete o.ref, e(o, n.ref || null);
  }
  return t.$$typeof = hh, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var Ki = function(e, t) {
  return e == null ? null : $e($e(e).map(t));
}, gh = { map: Ki, forEach: Ki, count: function(e) {
  return e ? $e(e).length : 0;
}, only: function(e) {
  var t = $e(e);
  if (t.length !== 1) throw "Children.only";
  return t[0];
}, toArray: $e }, bh = L.__e;
L.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  bh(e, t, n, o);
};
var ji = L.unmount;
function oc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = Jl({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return oc(o, t, n);
  })), e;
}
function rc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return rc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function xn() {
  this.__u = 0, this.o = null, this.__b = null;
}
function ac(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function ic(e) {
  var t, n, o, r = null;
  function a(s) {
    if (t || (t = e()).then(function(l) {
      l && (r = l.default || l), o = !0;
    }, function(l) {
      n = l, o = !0;
    }), n) throw n;
    if (!o) throw t;
    return r ? Ne(r, s) : null;
  }
  return a.displayName = "Lazy", a.__f = !0, a;
}
function wn() {
  this.i = null, this.l = null;
}
L.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), ji && ji(e);
}, (xn.prototype = new ke()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = ac(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = rc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, xn.prototype.componentWillUnmount = function() {
  this.o = [];
}, xn.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = oc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ne(R, null, e.fallback);
  return r && (r.__u &= -33), [Ne(R, null, t.__a ? null : e.children), r];
};
var Hi = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
function vh(e) {
  return this.getChildContext = function() {
    return e.context;
  }, e.children;
}
function wh(e) {
  var t = this, n = e.h;
  if (t.componentWillUnmount = function() {
    zt(null, t.v), t.v = null, t.h = null;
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
  zt(Ne(vh, { context: t.context }, e.__v), t.v);
}
function Ta(e, t) {
  var n = Ne(wh, { __v: e, h: t });
  return n.containerInfo = t, n;
}
(wn.prototype = new ke()).__a = function(e) {
  var t = this, n = ac(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), Hi(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, wn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = $e(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, wn.prototype.componentDidUpdate = wn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    Hi(e, n, t);
  });
};
var sc = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, yh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, _h = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, xh = /[A-Z0-9]/g, kh = typeof document < "u", Sh = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Mh(e, t, n) {
  return t.__k == null && (t.textContent = ""), zt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Oh(e, t, n) {
  return ql(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
ke.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ke.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Ui = L.event;
L.event = function(e) {
  return Ui && (e = Ui(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ea, Ph = { configurable: !0, get: function() {
  return this.class;
} }, Gi = L.vnode;
L.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || kh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Sh(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : _h.test(s) && (s = d) : d = s = "oninput" : a && yh.test(s) ? s = s.replace(xh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", Ph)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = sc, Gi && Gi(e);
};
var Wi = L.__r;
L.__r = function(e) {
  Wi && Wi(e), Ea = e.__c;
};
var Vi = L.diffed;
L.diffed = function(e) {
  Vi && Vi(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Ea = null;
};
var Ch = { ReactCurrentDispatcher: { current: { readContext: function(e) {
  return Ea.__n[e.__c].props.value;
}, useCallback: Ve, useContext: q, useDebugValue: Xl, useDeferredValue: ec, useEffect: T, useId: Je, useImperativeHandle: Oa, useInsertionEffect: Ca, useLayoutEffect: I, useMemo: F, useReducer: St, useRef: k, useState: C, useSyncExternalStore: Xe, useTransition: tc } } }, Th = "18.3.1";
function Eh(e) {
  return Ne.bind(null, e);
}
function Wo(e) {
  return !!e && e.$$typeof === sc;
}
function Nh(e) {
  return Wo(e) && e.type === R;
}
function Ah(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Lh(e) {
  return Wo(e) ? ph.apply(null, arguments) : e;
}
function Ih(e) {
  return !!e.__k && (zt(null, e), !0);
}
function Rh(e) {
  return e && (e.base || e.nodeType === 1 && e) || null;
}
var Dh = function(e, t) {
  return e(t);
}, $h = function(e, t) {
  var n = L.debounceRendering;
  L.debounceRendering = function(r) {
    return r();
  };
  var o = e(t);
  return L.debounceRendering = n, o;
}, zh = Wo, Fh = { useState: C, useId: Je, useReducer: St, useEffect: T, useLayoutEffect: I, useInsertionEffect: Ca, useTransition: tc, useDeferredValue: ec, useSyncExternalStore: Xe, startTransition: Ql, useRef: k, useImperativeHandle: Oa, useMemo: F, useCallback: Ve, useContext: q, useDebugValue: Xl, version: "18.3.1", Children: gh, render: Mh, hydrate: Oh, unmountComponentAtNode: Ih, createPortal: Ta, createElement: Ne, createContext: ge, createFactory: Eh, cloneElement: Lh, createRef: ih, Fragment: R, isValidElement: Wo, isElement: zh, isFragment: Nh, isMemo: Ah, findDOMNode: Rh, Component: ke, PureComponent: Kr, memo: Qe, forwardRef: nc, flushSync: $h, unstable_batchedUpdates: Dh, StrictMode: R, Suspense: xn, SuspenseList: wn, lazy: ic, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Ch };
function Bh(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function qi(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function Yi(e, t) {
  this.props = e, this.context = t;
}
(Yi.prototype = new ke()).isPureReactComponent = !0, Yi.prototype.shouldComponentUpdate = function(e, t) {
  return qi(this.props, e) || qi(this.state, t);
};
var Xi = L.__b;
L.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Xi && Xi(e);
};
var Kh = L.__e;
L.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  Kh(e, t, n, o);
};
var Zi = L.unmount;
function lc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = Bh({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return lc(o, t, n);
  })), e;
}
function cc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return cc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function gr() {
  this.__u = 0, this.o = null, this.__b = null;
}
function dc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function qn() {
  this.i = null, this.l = null;
}
L.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Zi && Zi(e);
}, (gr.prototype = new ke()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = dc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = cc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, gr.prototype.componentWillUnmount = function() {
  this.o = [];
}, gr.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = lc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ne(R, null, e.fallback);
  return r && (r.__u &= -33), [Ne(R, null, t.__a ? null : e.children), r];
};
var Ji = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
(qn.prototype = new ke()).__a = function(e) {
  var t = this, n = dc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), Ji(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, qn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = $e(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, qn.prototype.componentDidUpdate = qn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    Ji(e, n, t);
  });
};
var jh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Hh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Uh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Gh = /[A-Z0-9]/g, Wh = typeof document < "u", Vh = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function qh(e, t, n) {
  return t.__k == null && (t.textContent = ""), zt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
ke.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(ke.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Qi = L.event;
L.event = function(e) {
  return Qi && (e = Qi(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Yh = { configurable: !0, get: function() {
  return this.class;
} }, es = L.vnode;
L.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || Wh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Vh(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Uh.test(s) && (s = d) : d = s = "oninput" : a && Hh.test(s) ? s = s.replace(Gh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", Yh)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = jh, es && es(e);
};
var ts = L.__r;
L.__r = function(e) {
  ts && ts(e), e.__c;
};
var ns = L.diffed;
L.diffed = function(e) {
  ns && ns(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value);
};
function Xh(e) {
  return !!e.__k && (zt(null, e), !0);
}
function Zh(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      qh(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Xh(e);
    }
  };
}
var Jh = 0;
function i(e, t, n, o, r, a) {
  t || (t = {});
  var s, l, d = t;
  if ("ref" in d) for (l in d = {}, t) l == "ref" ? s = t[l] : d[l] = t[l];
  var c = { type: e, props: d, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Jh, __i: -1, __u: 0, __source: r, __self: a };
  if (typeof e == "function" && (s = e.defaultProps)) for (l in s) d[l] === void 0 && (d[l] = s[l]);
  return L.vnode && L.vnode(c), c;
}
const Qh = /* @__PURE__ */ Kf(), eg = /* @__PURE__ */ zf(), tg = /* @__PURE__ */ Bf(da), ng = /* @__PURE__ */ Df(), og = /* @__PURE__ */ $f(), rg = /* @__PURE__ */ Ff(da), ag = /* @__PURE__ */ Rf(da), ig = (...e) => e.flat(), sg = /* @__PURE__ */ ig(
  Qh,
  eg,
  tg,
  ng,
  og,
  rg,
  ag
), os = /* @__PURE__ */ new Set();
function uc() {
  try {
    return !1;
  } catch {
    return !0;
  }
}
function $n(e, t) {
  !uc() || os.has(e) || (os.add(e), console.warn(`[embedpdf] ${t}`));
}
const pc = ge(null), lg = ge(null);
function dt() {
  const e = q(pc);
  if (!e) throw new Error("useKernel must be used within <Viewer>/<EmbedPDF>");
  return e;
}
const qe = (e, t) => e === t || e.length === t.length && e.every((n, o) => n === t[o]);
function le(e, t = Object.is) {
  const n = dt(), o = k(null), r = () => {
    const a = e(n);
    return o.current && t(o.current.v, a) ? o.current.v : (o.current = { v: a }, a);
  };
  return Xe(n.subscribe, r);
}
function cg() {
  return le((e) => e.documents.getActiveId());
}
function xe() {
  const e = Ze(), t = cg();
  return e ?? t;
}
function Ze() {
  return q(lg);
}
function dg({ fallback: e = null, locked: t, error: n, children: o }) {
  const r = ko();
  return r.status === "ready" ? /* @__PURE__ */ i(R, { children: o }) : r.status === "locked" && t ? /* @__PURE__ */ i(R, { children: t(r) }) : r.status === "error" && n ? /* @__PURE__ */ i(R, { children: n(r) }) : /* @__PURE__ */ i(R, { children: e });
}
function U(e) {
  const t = dt(), n = Q(e);
  return n || (t.scopeOf(e) === "document" ? Xf(t, e) : t.capability(e));
}
function Q(e) {
  const t = Ze();
  return le((n) => n.tryCapability(e, t ?? void 0));
}
function W(e, t, n = Object.is) {
  const o = dt(), r = Ze(), a = Q(e) ?? o.capability(e, r ?? void 0), s = k(null), l = () => {
    const d = t(a);
    return s.current && n(s.current.v, d) ? s.current.v : (s.current = { v: d }, d);
  };
  return Xe(o.subscribe, l);
}
function ae(e, t, n, o = Object.is) {
  const r = dt(), a = Q(e), s = k(null), l = () => {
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
  return Xe(r.subscribe, l);
}
function Na(e, t, n) {
  const o = Q(e), r = k(n);
  r.current = n;
  const a = k(t);
  a.current = t, T(() => {
    if (o)
      return a.current(o)((s) => r.current(s));
  }, [o]);
}
function Aa() {
  return U(Te);
}
function fc(e, t, n, o) {
  const r = Ze();
  return le((a) => {
    const s = a.tryCapability(e, r ?? void 0), l = s ? t(s) : n;
    return o ? o(l) : l;
  }, Ln);
}
function ko(e) {
  return fc(Te, Oi.read, Oi.empty, e);
}
function Vo(e) {
  return fc(Te, Mi.read, Mi.empty, e);
}
const ug = Object.freeze([]);
function pg() {
  const e = xe();
  return le(
    (t) => e ? t.documents.listPages(e) : ug
  );
}
function Mt(e) {
  return le((t) => {
    const n = t.getSettings();
    return e ? e(n) : n;
  }, Ln);
}
const fg = nc(function({
  engine: t,
  plugins: n,
  initialDocuments: o,
  fallback: r,
  renderError: a,
  onReady: s,
  identity: l,
  scope: d,
  accent: c,
  page: p,
  fetch: f,
  children: u
}, m) {
  const g = k({ engine: t, plugins: n, initialDocuments: o }), h = Zf({ identity: l, scope: d, accent: c, page: p }), w = k(h);
  w.current = h;
  const b = k(!1);
  uc() && !b.current && (g.current.engine !== t || g.current.plugins !== n) && (b.current = !0, console.warn(
    "[embedpdf] <Viewer> engine/plugins are init-only. A changed identity is ignored — pass stable references (module scope, useState, or useMemo). An inline `plugins={[...]}` array recreates its identity every render."
  ));
  const [v, _] = C({ phase: "booting", kernel: null }), P = k(s);
  P.current = s;
  const M = k(f);
  M.current = f, Oa(
    m,
    () => v.phase === "ready" ? v.kernel : null,
    [v]
  ), T(() => {
    const S = g.current, O = typeof S.engine == "function", E = O ? S.engine() : S.engine;
    El(E) && E.warmup();
    let D;
    try {
      D = Jf({
        engine: E,
        plugins: S.plugins,
        settings: w.current,
        clock: Uu(),
        printer: Hu(),
        measurer: ju(),
        fetch: (A, B) => (M.current ?? globalThis.fetch)(A, B)
      });
    } catch (A) {
      _({ phase: "error", error: A }), O && E.destroy();
      return;
    }
    let K = !0;
    return _({ phase: "booting", kernel: D }), D.start().then(
      () => {
        K && (P.current?.(D), _({ phase: "ready", kernel: D }), D.documents.openAll(S.initialDocuments ?? []));
      },
      (A) => {
        K && _({ phase: "error", error: A });
      }
    ), () => {
      K = !1, D.destroy().then(() => {
        O && E.destroy();
      });
    };
  }, []);
  const x = v.phase === "error" ? null : v.kernel;
  return T(() => {
    x?.updateSettings(w.current);
  }), v.phase === "error" ? /* @__PURE__ */ i(R, { children: a ? a(v.error) : null }) : v.kernel ? /* @__PURE__ */ i(pc.Provider, { value: v.kernel, children: v.phase === "ready" ? u : r ?? null }) : null;
}), mc = ge(null), mg = mc.Provider;
function Be() {
  const e = q(mc);
  if (!e) throw new Error("usePage must be used inside <PageView> or a <Stage> page");
  return e;
}
const La = ge(null), hg = La.Provider, hc = ge(null), gg = hc.Provider;
function bg() {
  return q(La);
}
function gc() {
  const e = q(La);
  if (!e)
    throw new Error(
      "No ViewProjector in scope: mount anchored UI under <Stage> (overlay slot) or <PageView>."
    );
  return e;
}
function qo(e) {
  const t = q(hc);
  return !e.anchor?.bounds || t && !t.has(e.anchor.page.objectNumber) ? null : /* @__PURE__ */ i(vg, { ...e });
}
function vg({
  anchor: e,
  placement: t = "top",
  gap: n = 8,
  pinned: o = !1,
  children: r
}) {
  const { projector: a, subscribe: s } = gc(), [l, d] = C(null), [c, p] = C(null), [, f] = St((g) => g + 1, 0);
  if (I(() => s ? s(f) : void 0, [s]), I(() => {
    a.space === "client" && f();
  }, [a, e]), I(() => {
    if (l)
      return Gu(
        l,
        a.space,
        (g) => p((h) => Wu(h, g) ? h : g)
      );
  }, [l, a.space]), T(() => {
    if (!l) return;
    const g = (h) => h.stopPropagation();
    return l.addEventListener("pointerdown", g), () => l.removeEventListener("pointerdown", g);
  }, [l]), !e?.bounds) return null;
  const u = Vu(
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
  return a.space === "client" ? typeof document > "u" ? null : Ta(m, document.body) : m;
}
const bc = ge(null);
function wg({ token: e, children: t }) {
  return /* @__PURE__ */ i(bc.Provider, { value: e, children: t });
}
function Kt(e) {
  const t = q(bc);
  return e ?? t ?? Nl;
}
const yg = Object.freeze({
  scrollLeft: 0,
  scrollTop: 0,
  scrollWidth: 0,
  scrollHeight: 0,
  clientWidth: 0,
  clientHeight: 0,
  scrollableX: !1,
  scrollableY: !1
});
function _g(e) {
  const t = vc(Kt(e)), n = Ze();
  return le(
    (o) => o.tryCapability(t, n ?? void 0)?.getScrollMetrics() ?? yg
  );
}
const vc = (e) => e;
function jr({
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
  const c = Kt(t), p = U(vc(c)), f = _g(c), u = e === "y", m = u ? f.scrollableY : f.scrollableX, g = k(null), [h, w] = C(0), [b, v] = C(!1), [_, P] = C(!1), [M, x] = C(!0), S = wi(f, u, h, o), O = n === !1 ? 0 : n;
  T(() => {
    if (!O) return;
    x(!0);
    const de = setTimeout(() => x(!1), O);
    return () => clearTimeout(de);
  }, [f, O]);
  const E = !O || M || _ || b;
  T(() => {
    const de = g.current;
    if (!de) return;
    const Me = () => w(u ? de.clientHeight : de.clientWidth), te = new ResizeObserver(Me);
    return te.observe(de), Me(), () => te.disconnect();
  }, [u, m]);
  const D = {
    stage: p,
    vertical: u,
    layout: S,
    // Fresh geometry for paging steps — read from the capability, never a stale render.
    liveLayout: () => wi(p.getScrollMetrics(), u, h, o),
    trackPress: r
  }, K = k(D);
  if (K.current = D, T(
    () => g.current ? qu(g.current, { bar: () => K.current, onDragging: v }) : void 0,
    [m]
  ), !m) return null;
  const A = u ? { position: "absolute", top: 0, right: 0, bottom: 0, width: 12 } : { position: "absolute", left: 0, right: 0, bottom: 0, height: 12 }, B = u ? {
    position: "absolute",
    left: 2,
    right: 2,
    top: S.thumbPosition,
    height: S.thumbLength
  } : {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: S.thumbPosition,
    width: S.thumbLength
  };
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      role: "scrollbar",
      "aria-orientation": u ? "vertical" : "horizontal",
      "aria-valuemin": 0,
      "aria-valuemax": Math.round(S.maxOffset),
      "aria-valuenow": Math.round(S.offset),
      "data-embedpdf-scrollbar": "",
      "data-axis": e,
      "data-state": E ? "visible" : "hidden",
      "data-dragging": b ? "" : void 0,
      className: a,
      style: {
        ...A,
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
            ...B,
            borderRadius: 6,
            background: An("scrollbar-thumb"),
            ...d
          }
        }
      )
    }
  );
}
function xg({
  documentId: e,
  page: t,
  frame: n,
  stage: o,
  render: r,
  chrome: a
}) {
  const s = k(null), l = t.transform, d = Mt((m) => m.page), c = Zu(l, n, { x: t.screenX, y: t.screenY }), p = t.ref.objectNumber, f = F(() => go(p), [p]), u = F(
    () => Ju(
      e,
      // the hosting lens — per-view raster planning keys tile state by it,
      // so a thumbnail rail and the main view never fight over one plan
      o.getLensId(),
      f,
      t.pageIndex,
      n,
      l,
      () => s.current.getBoundingClientRect(),
      () => Qu(o, p, l.deviceWidth)
    ),
    [e, f, p, t.pageIndex, n, l, o]
  );
  return /* @__PURE__ */ i("div", { style: { position: "absolute", ...c.outer }, children: /* @__PURE__ */ i(mg, { value: u, children: [
    /* @__PURE__ */ i(
      "div",
      {
        style: {
          position: "absolute",
          ...c.shadow,
          boxShadow: We("page-shadow", d.shadow)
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
          background: We("page-background", d.background),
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
function kg({ token: e }) {
  const n = W(e, (a) => a.getZoomBox()), o = W(e, (a) => a.getSettings().zoomBox), r = Mt((a) => a.accent);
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
          strokeDasharray: ep,
          style: tp(o, r)
        }
      )
    }
  ) : null;
}
function wc({
  children: e,
  pageChrome: t,
  overlay: n,
  tool: o,
  onToolChange: r,
  token: a,
  className: s,
  style: l
}) {
  const d = Kt(a), c = U(d), p = Q(ya);
  T(() => {
    o === void 0 || !p || p.getActiveToolId() !== o && p.activateTool(o);
  }, [o, p]), Na(
    Ir,
    (O) => O.onToolChanged,
    (O) => r?.(O.toolId)
  );
  const f = W(d, (O) => O.getSettings().interaction), u = W(d, (O) => O.getSettings().panFallback), m = W(d, (O) => O.getSettings().zoomGestures), g = f && !!p, h = le(() => p?.getCursor() ?? "default"), w = k(null), b = xe(), v = W(d, (O) => O.listVisiblePages()), _ = W(
    d,
    (O) => O.getSettings().pageFrame,
    (O, E) => O.top === E.top && O.right === E.right && O.bottom === E.bottom && O.left === E.left
  ), P = F(() => Yu(() => c), [c]), M = F(
    () => ({ projector: P, revision: v }),
    [P, v]
  ), x = v.map((O) => O.ref.objectNumber).join(","), S = F(
    () => new Set(x ? x.split(",").map(Number) : []),
    [x]
  );
  return I(() => {
    const O = w.current, E = Xu(O, c, {
      hub: g ? p : null,
      source: c.getLensId(),
      zoomGestures: m
    }), D = g && p ? p.registerHandler(Vf(c, p, { panFallback: u }), {
      source: c.getLensId()
    }) : null, K = g && p ? p.registerHandler(qf(c, p), { source: c.getLensId() }) : null;
    return () => {
      K?.(), D?.(), E();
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
      children: /* @__PURE__ */ i(wg, { token: d, children: [
        v.map((O) => /* @__PURE__ */ i(
          xg,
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
        /* @__PURE__ */ i(kg, { token: d }),
        /* @__PURE__ */ i(gg, { value: S, children: /* @__PURE__ */ i(hg, { value: M, children: n }) })
      ] })
    }
  );
}
function rs(e) {
  return U(Kt(e));
}
function tn(e, t) {
  const n = Kt(t), o = Ze();
  return le((r) => {
    const a = r.tryCapability(n, o ?? void 0), s = a ? ki.read(a) : ki.empty;
    return e ? e(s) : s;
  }, Ln);
}
function yc(e, t) {
  Ca(() => Do(e).paint(t), [e, t]);
}
function Sg(e) {
  const t = Do(e);
  return Xe(t.subscribe, t.painted, t.painted);
}
function Ae(e) {
  const { ensure: t } = e, n = function(r) {
    const a = Ze();
    return le((s) => {
      const l = s.tryCapability(e.token, a ?? void 0), d = l ? e.read(l) : e.empty;
      return r ? r(d) : d;
    }, Ln);
  };
  return t ? function(r) {
    const a = Ze(), s = le(
      (l) => l.tryCapability(e.token, a ?? void 0),
      Object.is
    );
    return T(() => {
      s && t(s).catch(() => {
      });
    }, [s]), n(r);
  } : n;
}
function cn(e) {
  return function(n) {
    return le((o) => {
      const r = o.settingsOf(e).getSettings();
      return n ? n(r) : r;
    }, Ln);
  };
}
const Mg = cn(rn), Og = Object.freeze({ status: "idle", slow: !1 });
function Pg() {
  const e = Be();
  return ae(
    rn,
    (t) => t.getPictureState(e.ref, e.view),
    Og
  );
}
let as = !1;
function _c(e = {}) {
  const t = Be(), n = W(je, (o) => o.getPicturePainter());
  return n?.paints(t.view) ? /* @__PURE__ */ i(Cg, { painter: n }) : /* @__PURE__ */ i(Tg, { ...e });
}
function Cg({ painter: e }) {
  const t = Be(), n = k(null), o = U(je), r = k(null);
  return I(() => {
    const a = o.reportPicture(t.view, t.ref);
    return r.current = { picture: e.paint(n.current, t, a), page: t }, () => {
      r.current?.picture.destroy(), r.current = null, a.close();
    };
  }, [o, e, t.ref]), I(() => {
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
function Tg({
  annotations: e,
  formFields: t,
  tiles: n = !0,
  thumbnail: o = !1
}) {
  const r = Be(), a = U(je), s = W(je, (h) => h.getPaintSettings()), l = k(null), d = k(null), c = { annotations: e, formFields: t }, p = Sg(r.ref), f = W(je, (h) => h.getLayerRights()), u = _l(p, c, f);
  rp(p, c).length > 0 && $n(
    "render-layer-draws-what-a-layer-paints",
    "<RenderLayer annotations> or <RenderLayer formFields> draws what an <AnnotationLayer> or a <FormLayer> on the page paints too, so it shows twice. Leave the prop out: the picture leaves out what a layer paints."
  );
  const m = o ? { thumbnail: !0 } : {}, g = W(
    je,
    (h) => h.getSourceKey(r.ref, { scale: r.transform.renderScale, ...m, ...u })
  );
  return I(() => {
    const h = a.reportPicture(r.view, r.ref);
    d.current = h;
    const w = ap(l.current, () => h.shown());
    return () => {
      w(), h.close(), d.current === h && (d.current = null);
    };
  }, [a, r.view, r.ref]), T(() => {
    if (Do(r.ref).painted() !== p) return;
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
  }, [a, r.ref, g, p]), /* @__PURE__ */ i(R, { children: [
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
    n && !o && s.tiles ? /* @__PURE__ */ i(Eg, { parts: c }) : null
  ] });
}
function Eg({ parts: e }) {
  const t = Be(), n = U(je), o = t.getViewDemand?.() ?? {
    desiredDeviceWidth: t.transform.deviceWidth
  }, r = F(() => n.createViewDemand(t.view), [n, t.view]);
  T(() => () => r.destroy(), [r]), I(() => {
    const d = Do(t.ref).painted(), c = _l(d, e, n.getLayerRights());
    r.setDemand(t.ref, o, c);
  });
  const a = W(je, () => r.getPlan(t.ref));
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
        Ng,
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
function Ng({
  source: e,
  view: t,
  onPainted: n,
  onUnpainted: o
}) {
  const r = k(null);
  return I(() => {
    if (r.current)
      return ip(r.current, e.handle, { onPainted: n, onUnpainted: o });
  }, [e.handle]), /* @__PURE__ */ i(
    "img",
    {
      ref: r,
      alt: "",
      draggable: !1,
      onLoad: (a) => {
        const s = a.currentTarget.naturalWidth;
        if (s > 0 && !as) {
          const l = Math.round(e.rect.width * e.scale);
          Math.abs(s - l) > 1 && (as = !0, console.warn(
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
function Ag() {
  return ae(rn, (e) => e.getSnapshot(), null);
}
function Lg({ children: e, gap: t = 8, placement: n = "bottom" }) {
  const o = Ag(), r = F(
    () => o && { page: o.page, bounds: o.rect },
    [o]
  );
  return r ? /* @__PURE__ */ i(qo, { anchor: r, placement: n, gap: t, children: e }) : null;
}
function Ig() {
  const e = Be(), t = ae(je, (d) => d.getSnapshotBox(e.ref), null), n = Mg((d) => d.snapshot.box), o = Mt((d) => d.accent);
  if (!t) return null;
  const { left: r, top: a, width: s, height: l } = Ft(t, e.transform);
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
          strokeDasharray: np,
          style: op(n, o)
        }
      )
    }
  );
}
function Rg() {
  return U(Go);
}
const Dg = Ae(Am);
function Hx() {
  return U(Ho);
}
const $g = Ae(Cm);
function Ux() {
  return U(Uo);
}
const xc = Ae(Em), zg = Ae(Uf);
function Fg(e) {
  const t = Q(ya), n = e && JSON.stringify(e), o = k(e);
  o.current = e, T(() => {
    const r = o.current;
    if (!(!r || !t))
      return t.setToolCursor(r.toolId, sp(r.cursors)), () => t.setToolCursor(r.toolId, null);
  }, [t, n]);
}
function Bg() {
  const e = Be(), t = U(Vt), n = W(
    Vt,
    (l) => l.listSegments(e.ref),
    qe
  ), o = W(Vt, (l) => l.isHighlightVisible()), r = Sc((l) => l.color), a = Mt((l) => l.accent);
  if (T(() => {
    t.ensureLoaded(e.ref);
  }, [t, e.ref]), !o) return null;
  const s = We("text-selection", r ?? cp("text-selection", a));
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
            points: dp(up(l.quad, e.transform)),
            style: { fill: s }
          },
          d
        )
      ))
    }
  );
}
const kc = Ae(Sm), Sc = cn(In);
function Kg({ children: e, gap: t = 8, placement: n = "top" }) {
  const o = kc((a) => a.isSelecting), r = W(In, (a) => a.getAnchor(), fp);
  return o || !r ? null : /* @__PURE__ */ i(qo, { anchor: r, placement: n, gap: t, children: e });
}
function jg({ token: e } = {}) {
  const t = Kt(e), n = U(Vt), o = Q(t), r = bg();
  (!r || r.projector.space !== "overlay") && $n(
    "selection-handles-outside-stage",
    "<SelectionHandles> renders nothing here: mount it in the <Stage> overlay slot (a <PageView> has no camera to project the handles through)."
  );
  const a = kc((v) => v.isSelecting), s = W(Vt, (v) => v.isHighlightVisible()), l = Sc((v) => v.handles), d = Mt((v) => v.accent), c = W(
    Vt,
    (v) => Mm(v.getSnapshot()),
    mp
  );
  le(() => o?.listVisiblePages() ?? null);
  const [p, f] = C(null), u = k(
    null
  );
  u.current = o && c ? { stage: o, endpoints: c } : null;
  const m = F(() => {
    const v = {}, _ = (P) => (M) => {
      v[P]?.(), delete v[P], M && (v[P] = pp(M, {
        arm: () => {
          const x = u.current;
          if (!x) return null;
          const S = km(
            n,
            Ci(x.stage),
            x.endpoints,
            P
          );
          return S ? (f(P), {
            // the point the user grabbed: the bar's midpoint
            base: S.base,
            session: {
              move: S.drag.move,
              end: () => {
                S.drag.end(), f(null);
              }
            }
          }) : null;
        }
      }));
    };
    return { start: _("start"), end: _("end") };
  }, [n]);
  if (!o || !c || !s || a && !p) return null;
  const g = Ci(o), h = We("text-selection-handle", l.color ?? d), w = We("text-selection-handle-shadow", l.shadow), b = (v) => {
    const _ = Om(g, c[v], v);
    if (!_) return null;
    const P = Et + (v === "start" ? mn : 0), M = Et + Wn / 2;
    return /* @__PURE__ */ i(
      "div",
      {
        ref: m[v],
        style: {
          position: "absolute",
          left: _.bar.from.x - M,
          top: _.bar.from.y - P,
          width: Wn + 2 * Et,
          height: _.length + mn + 2 * Et,
          // Upright text carries no transform — pixel-identical to an
          // axis-aligned box (the geometry's float-noise guard decides).
          ..._.upright ? null : {
            transform: `rotate(${_.rotation}deg)`,
            transformOrigin: `${M}px ${P}px`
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
                left: Et,
                top: P,
                width: Wn,
                height: _.length,
                background: h,
                borderRadius: Wn / 2
              }
            }
          ),
          /* @__PURE__ */ i(
            "div",
            {
              style: {
                position: "absolute",
                left: M - mn / 2,
                top: v === "start" ? Et : Et + _.length,
                width: mn,
                height: mn,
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
  return /* @__PURE__ */ i(R, { children: [
    b("start"),
    b("end")
  ] });
}
function Hg({ prefetch: e, onRefused: t, target: n } = {}) {
  const o = Q(In), r = k(t);
  return r.current = t, T(() => {
    const a = n ? n.current : void 0;
    if (!(!o || a === null))
      return lp(o, {
        ...e === void 0 ? {} : { prefetch: e },
        ...a ? { target: a } : {},
        onRefused: () => r.current?.()
      });
  }, [o, e, n]), null;
}
function Yo(e) {
  const [t] = C(() => hp());
  T(() => () => t.release(), [t]), T(() => t.mount(e));
}
const Ug = Ae(qm), Mc = cn(Ll), Ia = Number.parseInt(Th, 10) >= 19 ? { inert: !0 } : { inert: "true" };
function Oc({ shapes: e }) {
  return Yo(gp(e)), /* @__PURE__ */ i(R, { children: Cc(e) });
}
const Pc = (e) => e.replace(/-([a-z])/g, (t, n) => n.toUpperCase());
function Gg(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Pc(t), n])
  );
}
function Wg(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Pc(t), n])
  );
}
function Cc(e) {
  return e.map(
    (t, n) => Fh.createElement(
      t.tag,
      {
        key: n,
        ...Gg(t.attributes),
        ...t.style ? { style: Wg(t.style) } : {}
      },
      t.children ? Cc(t.children) : t.text
    )
  );
}
function Vg({ children: e, gap: t = 15, placement: n = "top" }) {
  const { projector: o } = gc(), r = ae(
    yt,
    (a) => {
      const s = a.selection.getAnchor();
      if (!s) return null;
      const l = o.viewEnv(s.page);
      return l ? a.getSelectionAnchorIn(l) : s;
    },
    null,
    bp
  );
  return r ? /* @__PURE__ */ i(
    qo,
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
function qg({
  children: e,
  gap: t = 16,
  placement: n = "right"
}) {
  const o = ae(
    Ll,
    (a) => a.selection.getRotationAnchor(),
    null,
    vp
  ), r = Mc((a) => a.chrome.readout);
  return !o || !e && !r.enabled ? null : /* @__PURE__ */ i(
    qo,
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
            fontFamily: An("font-mono"),
            fontSize: 12,
            background: We("readout-background", r.background),
            color: We("readout-color", r.color)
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
const Yg = ge(1);
function Xg({
  item: e,
  page: t,
  interactive: n = !1,
  inert: o = !1,
  children: r
}) {
  const a = Lr(e.frame, t.transform);
  return /* @__PURE__ */ i(
    "div",
    {
      ...o ? Ia : {},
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
        zIndex: Dp(e.source)
      },
      children: r
    }
  );
}
function Zg({ item: e }) {
  const t = Np(e.box);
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
        ...e.source === "ghost" ? { opacity: ua(e.ghostOpacity ?? 0.5) } : {}
      },
      children: /* @__PURE__ */ i(Oc, { shapes: Ml(Wm(e), { miterLimit: Al }) })
    }
  ) : null;
}
function Jg({ url: e, box: t }) {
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
function Qg({ page: e }) {
  const t = W(
    yt,
    (l) => l.getImageGhost(e.ref)
  ), n = t?.preview ?? null, [o, r] = C(null), a = t ? Vm(t.box.width * e.transform.renderScale) : 0;
  if (T(() => {
    if (!n || !a) {
      r(null);
      return;
    }
    return Lp(() => n(a), r);
  }, [n, a]), !t || !o) return null;
  const s = Ft(t.box, e.transform);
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
        zIndex: Ip,
        opacity: ua(t.opacity),
        ...t.rot ? { transform: `rotate(${t.rot}deg)`, transformOrigin: "center" } : {}
      }
    }
  );
}
function Tc() {
  const e = Mc((o) => o.chrome), t = Mt((o) => o.accent), n = F(() => $p(e, t), [e, t]);
  return { chrome: e, painted: n };
}
function eb({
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
function tb({
  page: e,
  components: t
}) {
  const n = e.transform.viewScale, o = e.transform.rotation, r = e.transform.zoom, a = W(
    yt,
    (u) => u.listChromeNodes(e.ref, n, o, r),
    qe
  ), { chrome: s, painted: l } = Tc(), d = t?.Handle, c = t?.RotationHandle, p = [], f = Rp(a, e.transform).map((u, m) => {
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
          eb,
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
  return /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ i("svg", { style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }, children: f }),
    p.length > 0 && /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: p })
  ] });
}
function nb(e, t) {
  const n = U(yt), [o, r] = C(null), [a] = C(() => zp());
  return T(
    () => a.follow(o, n, e, t),
    [a, n, o, e, t]
  ), T(() => () => a.detach(), [a]), r;
}
function ob({ item: e, page: t }) {
  const { painted: n } = Tc();
  Yo(e.programs);
  const o = Ap(e, t.transform, n.textOutline), r = nb(e, o.scale);
  return /* @__PURE__ */ i("div", { ref: r, suppressContentEditableWarning: !0, style: o.style });
}
function rb(e, t, n) {
  const o = k(t);
  o.current = t;
  const [, r] = C(0);
  T(() => {
    if (!n) return;
    const a = Ep(e, n, () => o.current());
    return r((s) => s + 1), a;
  }, [e, n]);
}
function ab({ renderers: e, components: t } = {}) {
  const n = Be(), o = U(yt);
  ae(Ir, (b) => b.getActiveToolId(), "");
  const r = Q(Ir), a = n.transform.zoom, s = n.transform.rotation, l = Mt((b) => b.accent), d = W(
    yt,
    (b) => b.listPageItems(n.ref, { zoom: a, rotation: s }),
    qe
  ), c = W(
    yt,
    (b) => b.listTextItems(n.ref, { zoom: a, rotation: s }),
    qe
  ), [p, f] = C(null), [u] = C(Ol);
  T(() => () => u.release(), [u]), rb(o, () => r?.getActiveToolId() ?? "", e), yc(n.ref, "annotations");
  const m = k(e);
  e && m.current && e !== m.current && qe(e, m.current) && $n(
    "annotation-renderers-inline",
    "<AnnotationLayer renderers> was given a new array with the same entries — define it outside render (module scope or useMemo), because entry identity keys the behavior registration."
  ), m.current = e;
  const g = W(
    yt,
    (b) => b.getAppearanceEpoch(n.ref)
  ), h = ae(
    je,
    (b) => b.getAppearanceScale(n.transform.renderScale),
    n.transform.renderScale
  );
  T(
    () => xl(
      u,
      (b) => o.renderAppearances(n.ref, h, b),
      Wt,
      f
    ),
    [u, o, n.ref, h, g]
  );
  const w = _p(c, Wt);
  return /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: [
    d.map((b) => {
      const v = b.annotation?.appearanceState ?? null, _ = kl({
        pending: b.source !== "baked",
        picture: p && Sl(p, b.id, v),
        version: b.pictureVersion ?? 0,
        loaded: p !== null,
        paint: () => Gm(b) ? b : null
      }), P = _?.kind === "painting" ? (
        // shapes, cloudy, markup: all painted via scene()
        /* @__PURE__ */ i(Zg, { item: b })
      ) : _?.kind === "picture" && b.raster ? /* @__PURE__ */ i(Jg, { url: _.picture.url, box: xp(b.raster, b.frame) }) : null, M = b.source === "ghost" ? { opacity: ua(b.ghostOpacity ?? 0.5) } : null, x = b.accent || b.outline || b.placeholder ? /* @__PURE__ */ i(R, { children: [
        P,
        b.accent ? /* @__PURE__ */ i("div", { style: { ...kp(b.accent), ...M } }) : null,
        b.outline ? /* @__PURE__ */ i(
          "div",
          {
            "data-epdf-outline": "",
            style: { ...Sp(b.outline, l), ...M }
          }
        ) : null,
        b.placeholder ? /* @__PURE__ */ i(
          "span",
          {
            "aria-hidden": "true",
            "data-epdf-placeholder": "",
            style: {
              ...Mp(
                b.placeholder,
                // A ghost has no record yet: its text style is the field's to be.
                b.annotation ?? b.text ?? null,
                b.frame.box,
                Lr(b.frame, n.transform)
              ),
              ...M
            },
            children: b.placeholder.text
          }
        ) : null
      ] }) : P, S = (A, B) => /* @__PURE__ */ i(Xg, { item: b, page: n, ...B, children: A }, b.id), O = b.annotation;
      if (!O) return S(x);
      const E = (A, B) => {
        const de = Lr(b.frame, n.transform), Me = A.scale !== !1, te = A.component, Le = /* @__PURE__ */ i(
          te,
          {
            annotation: O,
            frame: Tp(de, Me),
            native: x,
            appearance: p && Cp(p, b.id, v),
            hovered: b.hovered ?? !1,
            selected: b.selected,
            interactive: B
          }
        );
        return Me ? /* @__PURE__ */ i(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              width: de.design.width,
              height: de.design.height,
              transform: `scale(${de.scale})`,
              transformOrigin: "0 0"
            },
            children: /* @__PURE__ */ i(Yg.Provider, { value: de.scale, children: Le })
          }
        ) : Le;
      }, D = w !== null && Wt(O.ref) === w, K = Op(O, o, e, D);
      switch (K.kind) {
        case "owned": {
          const A = K.entry.component;
          return /* @__PURE__ */ i(
            A,
            {
              annotation: O,
              item: b,
              page: n,
              native: S(x),
              hovered: b.hovered ?? !1,
              selected: b.selected,
              interactive: !0
            },
            b.id
          );
        }
        case "look":
          return S(E(K.entry, K.interactive), {
            interactive: K.interactive,
            inert: K.inert
          });
        case "native":
          return S(x, { inert: K.inert });
      }
    }),
    Pp(c, d, e, Wt).map((b) => /* @__PURE__ */ i(ob, { item: b, page: n }, b.id)),
    /* @__PURE__ */ i(Qg, { page: n }),
    /* @__PURE__ */ i(tb, { page: n, components: t })
  ] });
}
const ib = wp;
function sb(e = ib) {
  const t = Q(_e);
  T(() => {
    if (t)
      return yp(
        t,
        e,
        () => $n(
          "file-picker-provider-twice",
          "useFilePickerProvider() is called from two mounted components for the same document — the later one wins. Call it once, at a document-scoped spot."
        )
      );
  }, [t, e]);
}
function lb() {
  return U(_e);
}
const cb = {};
function db(e) {
  return ae(
    _e,
    (t) => t.tools.getDefaults(e),
    cb
  );
}
const ub = { properties: [], values: {}, mixed: [] };
function Gx(e) {
  return ae(
    _e,
    (t) => e === void 0 ? t.selection.getProperties() : t.tools.getProperties(e),
    ub
  );
}
function Wx() {
  return U(_e).comments;
}
const pb = [], fb = [];
function Vx() {
  const e = xe(), t = ae(
    _e,
    (o) => o.comments.listThreads(),
    fb
  ), n = le(
    (o) => e ? o.documents.listPages(e) : pb
  );
  return F(() => Fp(t, n), [t, n]);
}
function Ra() {
  return U(Ce);
}
const mb = Ae(sm);
function hb(e) {
  const t = e?.kind === void 0 ? void 0 : [].concat(e.kind).join("\0");
  return W(
    Ce,
    (n) => n.listLibraries(t === void 0 ? void 0 : { kind: t.split("\0") }),
    qe
  );
}
function Ec(e) {
  const t = e?.libraryId, n = e?.kind, o = e?.category;
  return W(
    Ce,
    (r) => r.listAssets({ libraryId: t, kind: n, category: o }),
    qe
  );
}
function gb(e) {
  const t = Ra(), [n, o] = C(null);
  return T(() => {
    const r = e ? t.getAssetPreview(e) : null;
    if (!r) {
      o(null);
      return;
    }
    const a = Bp(r);
    return o(a.url), () => {
      a.revoke(), o(null);
    };
  }, [t, e]), n;
}
function qx() {
  return U(xt);
}
const bb = Ae(rm);
function vb(e) {
  const t = Ze();
  return le((n) => e === null ? null : n.tryCapability(xt, t ?? void 0)?.getPageScale(e) ?? am);
}
function wb({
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
  const [p] = C(() => jp(a)), f = Xe(p.subscribe, p.get, p.get), u = k(null);
  return T(() => u.current ? Kp(u.current) : void 0, []), T(() => p.setConfirmed(a), [p, a]), /* @__PURE__ */ i(
    "select",
    {
      ref: u,
      "aria-label": e,
      ...$o(t),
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
function dn({ visible: e, color: t }) {
  return e ? /* @__PURE__ */ i("span", { "aria-hidden": "true", "data-embedpdf-form-focus-ring": "", style: Hp(t) }) : null;
}
function yb() {
  const e = Mt((o) => o.accent), t = is((o) => o.focus), n = is((o) => o.fields);
  return F(() => Gp({ focus: t, fields: n }, e), [e, t, n]);
}
function _b(e, t = !0) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current && t ? fa(n.current, () => o.current?.()) : void 0,
    [t]
  ), n;
}
const Nc = ge(!1);
function xb(e, t) {
  const n = U(ve), o = k(t);
  return o.current = t, F(() => {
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
function un(e) {
  const t = U(ve), n = k(e);
  return n.current = e, Ve(() => {
    const o = n.current;
    o && t.activateWidget(o);
  }, [t]);
}
function Ot({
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
  const c = U(ve), p = q(Nc), { onPress: f, ...u } = xb(e.fieldRef, e.annotationRef), m = _b(f, !p), g = Ft(e.box, t.transform), h = e.annotationRef, w = W(ve, (_) => _.getLayerMode() === "fill"), b = !e.disabled && !p && w, v = e.control === "toggle" && e.kind === "radio";
  return T(
    () => m.current && h && b ? ef(m.current, c, h, { radio: v, custom: a, focusable: r }) : void 0,
    [m, c, h, b, v, a, r]
  ), T(
    () => m.current && !a ? tf(m.current) : void 0,
    [m, a]
  ), p ? /* @__PURE__ */ i(
    "div",
    {
      ref: m,
      ...d,
      onClick: (_) => {
        nf(_.nativeEvent), s?.(_);
      },
      style: {
        ...yi(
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
      style: { ...yi(e, g, n, { edge: o }), ...d.style },
      children: l
    }
  );
}
function Xo({ item: e, page: t }) {
  const n = W(ve, (r) => r.getSettings().fields.placeholder), o = Ft(e.box, t.transform);
  return /* @__PURE__ */ i(
    "span",
    {
      "aria-hidden": "true",
      "data-epdf-placeholder": "",
      style: Qp(e, o, n),
      children: e.placeholder
    }
  );
}
function Ac(e) {
  const [t, n] = C(!1);
  return T(() => {
    e || n(!1);
  }, [e]), [t && e, n];
}
const kb = Qe(function({ item: t, page: n, colors: o }) {
  const r = U(ve), a = un(t.annotationRef), s = F(
    () => Xp(r, t.fieldRef, t.value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t.key]
  ), { focused: l, draft: d } = Xe(
    s.subscribe,
    s.getState,
    s.getState
  );
  T(() => s.setValue(t.value), [s, t.value]);
  const c = Ft(t.box, n.transform);
  ae(Xm, (u) => u.getPaintFontsEpoch(), 0);
  const p = t.annotationRef ? r.getTextEditorLayout(t.annotationRef, d) : null;
  Yo(p ? p.programs : Rc);
  const f = {
    value: d,
    maxLength: t.maxLength ?? void 0,
    "aria-label": t.label,
    // What the field is for: the browser may offer the person's saved value, and a screen
    // reader hears what an empty box asks for.
    autoComplete: Jp(t.purpose),
    "aria-placeholder": t.placeholder ?? void 0,
    "aria-description": t.hint ?? void 0,
    ...$o(t.required),
    disabled: t.disabled,
    onFocus: s.focus,
    onChange: (u) => s.input(u.target.value),
    onBlur: s.blur,
    onKeyDown: (u) => {
      s.keyDown(u.key, t.multiline) && u.currentTarget.blur();
    },
    style: Zp(t, c, o, l, p)
  };
  return (
    // A click runs the widget's action too, as in Acrobat: the editor's
    // focus click bubbles here, a read-only field's lands here directly.
    /* @__PURE__ */ i(
      Ot,
      {
        item: t,
        page: n,
        colors: o,
        onClick: a,
        title: t.hint ?? void 0,
        children: [
          t.multiline ? /* @__PURE__ */ i("textarea", { ...f }) : /* @__PURE__ */ i("input", { ...f, type: t.password ? "password" : "text" }),
          t.placeholder !== null && d === "" ? /* @__PURE__ */ i(Xo, { item: t, page: n }) : null
        ]
      }
    )
  );
}), Sb = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ve), a = un(t.annotationRef), [s, l] = C(!1), d = () => Yp(r, t, a), c = t.kind === "radio" ? t.inGroup : null;
  return /* @__PURE__ */ i(
    Ot,
    {
      item: t,
      page: n,
      colors: o,
      role: t.kind === "checkbox" ? "checkbox" : "radio",
      "aria-checked": t.checked,
      "aria-label": t.label,
      "aria-posinset": c?.position,
      "aria-setsize": c?.size,
      ...$o(qp(t)),
      tabIndex: t.disabled ? -1 : 0,
      onClick: d,
      onFocus: () => l(!0),
      onBlur: () => l(!1),
      onKeyDown: (p) => {
        (p.key === " " || p.key === "Enter") && (p.preventDefault(), d());
      },
      style: { cursor: t.disabled ? "default" : "pointer", outline: "none" },
      children: /* @__PURE__ */ i(dn, { visible: s, color: o.focus })
    }
  );
}), Mb = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ve), a = un(t.annotationRef), [s, l] = C(!1);
  return /* @__PURE__ */ i(
    Ot,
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
            ...$o(t.required),
            disabled: t.disabled,
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            onChange: (d) => void r.setValue(t.fieldRef, { value: d.currentTarget.value || null }),
            style: {
              ...Vp,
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
        t.placeholder !== null ? /* @__PURE__ */ i(Xo, { item: t, page: n }) : null,
        /* @__PURE__ */ i(dn, { visible: s, color: o.focus })
      ]
    }
  );
}), Ob = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ve), a = un(t.annotationRef), [s, l] = C(!1), d = Ft(t.box, n.transform), c = W(
    ve,
    (p) => t.annotationRef ? p.getWidgetFontCss(t.annotationRef) : null
  );
  return Yo(c ? c.programs : Rc), /* @__PURE__ */ i(Ot, { item: t, page: n, colors: o, edge: !1, onClick: a, children: [
    /* @__PURE__ */ i(
      wb,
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
        style: Wp(t, d, o, c)
      }
    ),
    /* @__PURE__ */ i(dn, { visible: s, color: o.focus })
  ] });
}), Pb = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = un(t.annotationRef), [a, s] = C(!1);
  return /* @__PURE__ */ i(
    Ot,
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
              ...pa,
              // The box is the event surface; a disabled button must not swallow the pointer.
              pointerEvents: t.disabled ? "none" : "auto"
            }
          }
        ),
        /* @__PURE__ */ i(dn, { visible: a && !t.disabled, color: o.focus })
      ]
    }
  );
}), Cb = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = Q(Rr), a = t.fieldRef, s = ae(
    Rr,
    (p) => p.getSignature(a)?.signed ?? t.signed,
    t.signed
  ), l = r !== null && (s || !t.disabled), [d, c] = Ac(l);
  return /* @__PURE__ */ i(
    Ot,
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
            style: pa
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(Xo, { item: t, page: n }) : null,
        /* @__PURE__ */ i(dn, { visible: d, color: o.focus })
      ]
    }
  );
}), Tb = Qe(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = Q(Rr), a = r !== null && !t.disabled, [s, l] = Ac(a);
  return /* @__PURE__ */ i(
    Ot,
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
            style: pa
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(Xo, { item: t, page: n }) : null,
        /* @__PURE__ */ i(dn, { visible: s, color: o.focus })
      ]
    }
  );
});
function Lc(e, t, n, o) {
  switch (e.control) {
    case "text":
      return /* @__PURE__ */ i(kb, { item: e, page: t, colors: n }, o);
    case "toggle":
      return /* @__PURE__ */ i(Sb, { item: e, page: t, colors: n }, o);
    case "choice":
      return e.kind === "list" ? /* @__PURE__ */ i(Ob, { item: e, page: t, colors: n }, o) : /* @__PURE__ */ i(Mb, { item: e, page: t, colors: n }, o);
    case "button":
      return /* @__PURE__ */ i(Pb, { item: e, page: t, colors: n }, o);
    case "signature":
      return /* @__PURE__ */ i(Cb, { item: e, page: t, colors: n }, o);
    case "image":
      return /* @__PURE__ */ i(Tb, { item: e, page: t, colors: n }, o);
  }
}
const Eb = (e, t) => e === t ? !0 : !e || !t ? !1 : e.kind === "picture" ? t.kind === "picture" && e.picture === t.picture : t.kind === "painting" && e.painting === t.painting, Nb = Qe(function({
  item: t,
  control: n,
  page: o,
  colors: r,
  look: a
}) {
  const s = U(ve), l = un(t.annotationRef), d = W(ve, (g) => g.isWidgetFocused(t.ref)), c = of(t, o.transform), p = k({ form: s, field: t.fieldRef, activate: l });
  p.current = { form: s, field: t.fieldRef, activate: l };
  const f = F(
    () => rf(
      (g) => p.current.form.setValue(p.current.field, g),
      () => p.current.activate()
    ),
    []
  ), u = n.component, m = /* @__PURE__ */ i("div", { style: c.nativeStyle, children: [
    a && Ic(a, t.rect, c.pictureStyle),
    /* @__PURE__ */ i(Nc.Provider, { value: !0, children: Lc(t, o, r) })
  ] });
  return /* @__PURE__ */ i(
    Ot,
    {
      item: t,
      page: o,
      colors: r,
      edge: !1,
      custom: !0,
      onClick: (g) => {
        !af(g.nativeEvent) && sf(t) && f.click();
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
}, Ab);
function Ab(e, t) {
  return e.item === t.item && e.control === t.control && e.page === t.page && e.colors === t.colors && Eb(e.look, t.look);
}
function Lb({ controls: e }) {
  const t = Be(), n = U(ve), o = yb(), r = W(ve, (f) => f.getLayerMode());
  yc(t.ref, "formFields"), T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]);
  const a = W(
    ve,
    (f) => f.listWidgets(t.ref),
    qe
  ), s = Db(t), l = r === "design" ? Ib : a, d = F(() => {
    const f = /* @__PURE__ */ new Map();
    if (e?.length)
      for (const u of l) {
        const m = Up(u, e);
        m && f.set(bo(u.ref), m);
      }
    return f;
  }, [l, e]), c = F(
    () => d.size === 0 ? s : s.filter(({ key: f }) => !d.has(f)),
    [s, d]
  ), p = F(
    () => d.size === 0 ? Rb : new Map(s.map(({ key: f, look: u }) => [f, u])),
    [s, d]
  );
  return /* @__PURE__ */ i(
    "div",
    {
      style: { position: "absolute", inset: 0, pointerEvents: "none" },
      ...r === "show" ? Ia : {},
      children: [
        /* @__PURE__ */ i($b, { page: t, looks: c }),
        l.map((f) => {
          const u = `${f.key}:${f.annotObjectNumber}`, m = bo(f.ref), g = d.get(m);
          return g ? /* @__PURE__ */ i(
            Nb,
            {
              item: f,
              control: g,
              page: t,
              colors: o,
              look: p.get(m) ?? null
            },
            u
          ) : Lc(f, t, o, u);
        })
      ]
    }
  );
}
const Ib = Object.freeze([]), Rb = /* @__PURE__ */ new Map();
function Db(e) {
  const t = U(ve), n = W(
    ve,
    (d) => d.listShownWidgets(e.ref),
    qe
  ), o = W(ve, (d) => d.getAppearanceEpoch(e.ref)), r = ae(
    je,
    (d) => d.getAppearanceScale(e.transform.renderScale),
    0
  ), [a, s] = C(null), [l] = C(Ol);
  return T(() => () => l.release(), [l]), T(() => {
    if (r)
      return xl(
        l,
        (d) => t.renderAppearances(e.ref, r, d),
        bo,
        s
      );
  }, [l, t, e.ref, r, o]), F(
    () => n.map((d) => {
      const c = bo(d.ref);
      return {
        key: c,
        widget: d,
        look: kl({
          pending: d.pending,
          picture: a && Sl(a, c, d.appearanceState),
          version: d.pictureVersion,
          loaded: a !== null,
          paint: () => t.getWidgetPainting(d.ref)
        })
      };
    }),
    [t, n, a]
  );
}
const $b = Qe(function({
  page: t,
  looks: n
}) {
  return /* @__PURE__ */ i(R, { children: n.map(({ key: o, widget: r, look: a }) => {
    if (!a) return null;
    const s = Ft(r.rect, t.transform);
    return Ic(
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
function Ic(e, t, n, o) {
  if (e.kind === "painting") {
    const { x: r, y: a, width: s, height: l } = t;
    return /* @__PURE__ */ i(
      "svg",
      {
        viewBox: `${r} ${a} ${s} ${l}`,
        style: { ...n, overflow: "visible", pointerEvents: "none" },
        children: /* @__PURE__ */ i(Oc, { shapes: Ml(e.painting.scene, { miterLimit: Al }) })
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
const Rc = Object.freeze([]);
Ae(ym);
const is = cn(Bt);
function Yx() {
  return U(an);
}
const Xx = Ae(Im);
function Yn(e, t) {
  Na(an, e, t);
}
function Zx() {
  const e = hb({ kind: Rm }), t = Ec();
  return F(() => Dm(e, t), [e, t]);
}
function zb({
  onPress: e,
  ...t
}) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current ? fa(n.current, () => o.current()) : void 0,
    []
  ), /* @__PURE__ */ i("a", { ref: n, ...t });
}
function Fb() {
  const e = Q(Rl);
  T(() => e?.registerUriOpener(ff), [e]);
}
function Bb({ renderLink: e } = {}) {
  const t = Be(), n = U(wo);
  Fb();
  const o = Q(Kt()), r = Q(Jm), a = F(() => r ? Zm(r.dispatch) : null, [r]), s = W(wo, (p) => p.listLinks(t.ref), qe), l = W(Rl, (p) => p.isNavigationEngaged()), d = ae(
    ya,
    (p) => p.activeToolEnables("annotation-edit"),
    !1
  );
  if (T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]), !l || !s.length) return null;
  const c = lf(s, d);
  return c.length ? /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: c.map((p) => {
    const { box: f, href: u, label: m } = cf(
      p,
      t.transform,
      (b) => n.getLabel(b)
    ), g = df(p, t.ref, o), h = /* @__PURE__ */ i(
      zb,
      {
        onPress: () => Un(r, p, t.ref, "mouseDown"),
        href: u ?? void 0,
        target: "_blank",
        rel: "noopener noreferrer",
        role: "link",
        tabIndex: 0,
        title: m,
        "aria-label": m,
        onClick: (b) => {
          u && pf(b) || (b.preventDefault(), n.activate(p, g));
        },
        onKeyDown: (b) => {
          (b.key === "Enter" || b.key === " ") && (b.preventDefault(), n.activate(p, g));
        },
        onPointerEnter: () => uf(a, p, t.ref),
        onPointerLeave: () => a?.hover(null),
        onPointerUp: () => Un(r, p, t.ref, "mouseUp"),
        onFocus: () => Un(r, p, t.ref, "focus"),
        onBlur: () => Un(r, p, t.ref, "blur"),
        style: {
          position: "absolute",
          left: f.left,
          top: f.top,
          width: f.width,
          height: f.height,
          cursor: "pointer",
          pointerEvents: "auto"
        }
      }
    ), w = e?.({ link: p, native: h }) ?? h;
    return /* @__PURE__ */ i(R, { children: w }, p.id);
  }) }) : null;
}
const So = Ae(um);
function ee() {
  return W(Ko, (e) => e.getTranslator());
}
function Se() {
  return U(Fe);
}
const Kb = cn(Fe);
function Dc(e, t = {}) {
  return gl(e, { isMac: t.isMac ?? zo() });
}
function Ee(e) {
  const t = U(Fe), n = xe() ?? void 0, o = le(
    () => t.resolveCommand(e, n),
    fm
  );
  return o === null && $n(`useCommand:${e}`, `useCommand(): ${mm(e, t.listCommandIds())}`), F(
    () => hm(
      o ?? gm(e),
      (r) => t.execute(r, { documentId: n }),
      { isMac: zo() }
    ),
    [o, t, n, e]
  );
}
function jb(e) {
  const t = U(_a), n = e?.isMac, o = e?.target, r = k(e?.onRefused);
  r.current = e?.onRefused, T(() => {
    const a = (s, l) => r.current?.(s, l);
    return o ? o.current ? _i(t, { isMac: n, target: o.current, onRefused: a }) : void 0 : _i(t, { isMac: n, onRefused: a });
  }, [t, n, o]);
}
function Hb() {
  return U(H);
}
function Ub(e, t) {
  Na(H, e, t);
}
const Gb = Ae(jf), ss = Object.freeze({});
function et(e) {
  const t = Q(H), n = ae(H, (r) => r.isOpen(e), !1), o = ae(
    H,
    (r) => r.getSurface(e)?.props ?? ss,
    ss
  );
  return F(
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
function Jx(e, t, n = {}) {
  const o = Q(H), r = ae(
    H,
    (l) => l.getSurface(e)?.focusRequest ?? 0,
    0
  ), [a] = C(mf), s = n.select ?? !1;
  T(() => a.follow(t.current, o, r, { select: s }));
}
const Wb = "attachments", Vb = "attachment-item", Ue = (e) => e.tryGet(Uo), Nt = (e) => Ue(e)?.getSelected()[0] ?? null;
async function ls(e, t) {
  const { bytes: n, name: o, mimeType: r } = await e.download(t);
  ma(n, o, r ?? void 0);
}
const cs = (e) => {
  const t = e.tryGet(_e)?.selection.getSelected() ?? [], [n] = t;
  if (t.length !== 1 || n?.subtype !== "file-attachment") return null;
  const o = Wt(n.ref);
  return (Ue(e)?.list() ?? []).find((r) => r.home.kind === "page" && Wt(r.home.ref) === o) ?? null;
}, ds = {
  categories: ["documents.download"],
  allowed: (e) => Ue(e)?.canDownload() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-download"
}, us = {
  categories: ["attachments.adding"],
  allowed: (e) => Ue(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-attachments-modify"
}, qb = [
  {
    id: "attachment:add",
    labelKey: "commands.attachment.add",
    icon: "plus",
    ...us,
    run: async (e) => {
      const t = Ue(e);
      if (!t) return;
      const n = e.args?.files ?? [await ha()].filter((o) => o !== null);
      n.length !== 0 && (e.tryGet(H)?.open(Wb), await t.create(n.map((o) => ({ data: o }))));
    }
  },
  {
    id: "attachment:save",
    labelKey: "commands.attachment.save",
    icon: "download",
    ...ds,
    enabled: (e) => Nt(e) !== null,
    run: async (e) => {
      const t = Ue(e), n = Nt(e);
      t && n && await ls(t, n);
    }
  },
  {
    id: "attachment:go-to",
    labelKey: "commands.attachment.goTo",
    visible: (e) => Nt(e)?.home.kind === "page",
    run: (e) => {
      const t = Nt(e);
      t && Ue(e)?.reveal(t);
    }
  },
  {
    id: "attachment:delete",
    labelKey: "commands.attachment.delete",
    icon: "trash",
    ...us,
    allowed: (e) => {
      const t = Ue(e), n = Nt(e);
      return t ? n ? t.canDelete(n) : t.canCreate() : !0;
    },
    enabled: (e) => Nt(e) !== null,
    run: async (e) => {
      const t = Ue(e), n = Nt(e);
      t && n && await t.delete(n);
    }
  },
  {
    id: "menu:attachment-item",
    labelKey: "commands.attachment.more",
    icon: "dots",
    menu: Vb,
    categories: ["attachments"]
  },
  {
    id: "annotation:save-file",
    labelKey: "commands.annotate.saveFile",
    icon: "download",
    ...ds,
    visible: (e) => cs(e) !== null,
    run: async (e) => {
      const t = Ue(e), n = cs(e);
      t && n && await ls(t, n);
    }
  }
], Yb = "comment-item", Xb = [
  "accepted",
  "rejected",
  "cancelled",
  "completed",
  "none"
], Zb = {
  none: "comments.statusNone",
  accepted: "comments.statusAccepted",
  rejected: "comments.statusRejected",
  cancelled: "comments.statusCancelled",
  completed: "comments.statusCompleted"
}, Jb = (e) => !!e.root.contents?.trim() || e.replies.length > 0, Qb = (e) => e.review.lastChange?.state ?? "none", Mo = (e) => e.tryGet(_e)?.comments ?? null, Cn = (e) => {
  const t = e.tryGet(_e), [n] = t?.selection.getSelected() ?? [];
  return n ? t?.comments.getThread(n.ref) ?? null : null;
}, ev = (e) => {
  const t = Cn(e);
  return t !== null && Jb(t) && !!Mo(e)?.canSetStatus(t.root.ref);
}, tv = (e) => ({
  id: `comment:status-${e}`,
  labelKey: Zb[e],
  categories: ["comments.writing"],
  visible: ev,
  active: (t) => {
    const n = Cn(t);
    return n !== null && Qb(n) === e;
  },
  run: async (t) => {
    const n = Cn(t);
    n && await Mo(t)?.setStatus(n.root.ref, e);
  }
}), nv = [
  ...Xb.map(tv),
  {
    id: "comment:delete-thread",
    labelKey: "comments.deleteThread",
    icon: "trash",
    categories: ["comments.writing"],
    enabled: (e) => {
      const t = Cn(e);
      return t !== null && !!Mo(e)?.canDeleteThread(t.root.ref);
    },
    run: async (e) => {
      const t = Cn(e);
      t && await Mo(e)?.deleteThread(t.root.ref);
    }
  },
  {
    id: "menu:comment-item",
    labelKey: "commands.commentThread.more",
    icon: "dots",
    menu: Yb,
    categories: ["comments.writing"]
  }
], ov = "mode";
function Oo(e) {
  return e.listOpenSurfaces().find((t) => t.exclusive === "mode")?.id ?? null;
}
function rv(e) {
  return bl(e).map((t) => {
    const n = wu(e, t).map((o) => e.bars[o]).find((o) => o.title !== void 0 || o.titleKey !== void 0);
    return {
      mode: t,
      title: n?.title,
      titleKey: n?.titleKey
    };
  });
}
const av = (e, t) => e.length === t.length && e.every((n, o) => n.mode === t[o].mode && n.title === t[o].title && n.titleKey === t[o].titleKey);
function iv(e, t) {
  return e.filter((n) => !t(ho(n.mode))).map((n) => {
    const o = ho(n.mode);
    return {
      id: o,
      label: n.title ?? (n.titleKey === void 0 ? n.mode : void 0),
      labelKey: n.titleKey,
      run: (r) => {
        r.tryGet(H)?.toggle(o, { exclusive: ov }), r.tryGet(Bo)?.activateTool("pointer");
      },
      active: (r) => r.tryGet(H)?.isOpen(o) ?? !1
    };
  });
}
const Hr = "document:open", Da = "application/pdf", $a = (e) => e.type === Da || /\.pdf$/i.test(e.name);
function $c(e) {
  if (!e || !Array.from(e.types).includes("Files")) return !1;
  const t = Array.from(e.items ?? []).filter((n) => n.kind === "file");
  return t.length === 0 || t.some((n) => n.type === Da || n.type === "");
}
const sv = (e) => {
  const t = e?.files;
  return Array.isArray(t) ? t : null;
}, lv = () => ha({ accept: `.pdf,${Da}` }).then((e) => e ? [e] : []);
function cv(e, t) {
  e.openAll(t.map((n) => ({
    name: n.name.replace(/\.pdf$/i, "") || n.name,
    source: async () => ({
      kind: "bytes",
      bytes: new Uint8Array(await n.arrayBuffer())
    })
  })));
}
const dv = {
  id: Hr,
  labelKey: "commands.open",
  icon: "fileImport",
  shortcut: "Mod+O",
  categories: ["documents.open"],
  visible: (e) => e.tryGet(Te)?.canOpenFiles() ?? !1,
  run: async (e) => {
    const t = e.tryGet(Te);
    t && cv(t, sv(e.args) ?? await lv());
  }
}, uv = "outline", Ur = "outline-rename", zc = "outline-properties", pv = "outline-item", gt = (e) => e.tryGet(Ho), kn = (e) => {
  const t = gt(e), [n] = t?.getSelected() ?? [];
  return n ? t?.get(n) ?? null : null;
}, hn = (e) => kn(e) !== null, At = {
  categories: ["outline.editing"],
  allowed: (e) => gt(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-outline-modify"
};
async function ps(e, t) {
  const n = gt(e);
  if (!n) return;
  const o = e.tryGet(H), r = kn(e);
  o?.open(uv), o?.open(Ur, { props: { after: r?.ref.objectNumber ?? null } });
  try {
    await n.create(t(r), { select: !0 });
  } catch (a) {
    throw o?.close(Ur), a;
  }
}
const fv = [
  {
    id: "outline:add",
    labelKey: "commands.outline.add",
    icon: "plus",
    shortcut: "Mod+B",
    ...At,
    run: (e) => ps(e, (t) => t ? {
      parent: t.parent,
      position: { after: t.ref }
    } : {})
  },
  {
    id: "outline:add-child",
    labelKey: "commands.outline.addChild",
    ...At,
    enabled: hn,
    run: (e) => ps(e, (t) => t ? { parent: t.ref } : {})
  },
  {
    id: "outline:rename",
    labelKey: "commands.outline.rename",
    ...At,
    enabled: hn,
    run: (e) => {
      const t = kn(e);
      t && e.tryGet(H)?.open(Ur, { props: { item: t.ref.objectNumber } });
    }
  },
  {
    id: "outline:set-destination",
    labelKey: "commands.outline.setDestination",
    ...At,
    enabled: (e) => hn(e) && gt(e)?.getCurrentViewTarget() != null,
    run: async (e) => {
      const t = gt(e), n = kn(e), o = t?.getCurrentViewTarget() ?? null;
      t && n && o && await t.update(n.ref, { target: o });
    }
  },
  {
    id: "outline:properties",
    labelKey: "commands.outline.properties",
    ...At,
    enabled: hn,
    run: (e) => {
      const t = kn(e);
      t && e.tryGet(H)?.open(zc, {
        exclusive: "modal",
        props: { item: t.ref.objectNumber }
      });
    }
  },
  {
    id: "outline:delete",
    labelKey: "commands.outline.delete",
    icon: "trash",
    ...At,
    enabled: hn,
    run: async (e) => {
      const t = gt(e), n = t?.getSelected() ?? [];
      t && n.length > 0 && await t.delete(n);
    }
  },
  {
    id: "menu:outline-item",
    labelKey: "commands.outline.more",
    icon: "dots",
    menu: pv,
    ...At
  },
  {
    id: "outline:expand-all",
    labelKey: "commands.outline.expandAll",
    icon: "chevronsDown",
    categories: ["outline"],
    run: (e) => gt(e)?.expandAll()
  },
  {
    id: "outline:collapse-all",
    labelKey: "commands.outline.collapseAll",
    icon: "chevronsUp",
    categories: ["outline"],
    run: (e) => gt(e)?.collapseAll()
  }
], mv = "page", Fc = "application/pdf", He = (e) => e.tryGet(Go), bt = (e) => He(e)?.getSelected() ?? [], Gr = (e) => bt(e).length > 0, lo = (e) => e.tryGet(Te)?.listPages(e.documentId ?? void 0) ?? [], Bc = (e) => e.args ?? {}, Lt = {
  categories: ["pages"],
  allowed: (e) => He(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-pages-assemble"
};
function fs(e) {
  const t = Bc(e).position;
  if (t) return t;
  const n = new Set(bt(e).map((r) => r.objectNumber)), o = lo(e).filter((r) => n.has(r.ref.objectNumber)).pop();
  return o ? { after: o.ref } : "end";
}
async function hv(e) {
  const t = Bc(e).files;
  if (t) return t.filter($a);
  const n = await ha({ accept: `.pdf,${Fc}` });
  return n ? [n] : [];
}
function gv(e) {
  const t = e.documentId ?? void 0;
  return `${e.tryGet(Te)?.get(t)?.name?.replace(/\.pdf$/i, "") || "document"}-pages.pdf`;
}
const ms = (e, t, n, o) => ({
  id: e,
  labelKey: t,
  icon: n,
  ...Lt,
  enabled: Gr,
  run: async (r) => {
    const a = bt(r);
    a.length > 0 && await He(r)?.rotateBy(a, o);
  }
}), bv = [
  ms("page:rotate-clockwise", "commands.pages.rotateClockwise", "pageRotateClockwise", 90),
  ms("page:rotate-counterclockwise", "commands.pages.rotateCounterclockwise", "pageRotateCounterClockwise", -90),
  {
    id: "page:delete",
    labelKey: "commands.pages.delete",
    icon: "trash",
    ...Lt,
    enabled: (e) => {
      const t = bt(e).length;
      return t > 0 && t < lo(e).length;
    },
    run: async (e) => {
      const t = bt(e);
      t.length > 0 && await He(e)?.delete(t);
    }
  },
  {
    id: "page:duplicate",
    labelKey: "commands.pages.duplicate",
    icon: "copy",
    ...Lt,
    enabled: Gr,
    run: async (e) => {
      const t = He(e), n = bt(e);
      if (!t || n.length === 0) return;
      const { pages: o } = await t.duplicate(n);
      t.select(o);
    }
  },
  {
    id: "page:insert-blank",
    labelKey: "commands.pages.insertBlank",
    icon: "filePlus",
    ...Lt,
    run: async (e) => {
      const t = He(e);
      if (!t) return;
      const { pages: n } = await t.insertBlank({ position: fs(e) });
      t.select(n);
    }
  },
  {
    id: "page:insert-file",
    labelKey: "commands.pages.insertFile",
    icon: "fileImport",
    ...Lt,
    run: async (e) => {
      const t = He(e);
      if (!t) return;
      let n = fs(e);
      const o = await hv(e), r = [];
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
    allowed: (e) => He(e)?.canExtract() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    enabled: Gr,
    run: async (e) => {
      const t = bt(e), n = He(e);
      !n || t.length === 0 || ma(await n.extract(t), gv(e), Fc);
    }
  },
  {
    id: "page:select-all",
    labelKey: "commands.pages.selectAll",
    categories: Lt.categories,
    enabled: (e) => bt(e).length < lo(e).length,
    run: (e) => He(e)?.select(lo(e).map((t) => t.ref))
  },
  {
    id: "menu:page",
    labelKey: "commands.pages.more",
    icon: "dots",
    menu: mv,
    ...Lt
  }
], Kc = "go-to-page", jc = "shortcuts", hs = "redact-confirm", vv = "print", gs = "form-design", wv = "form-edit", bs = (e) => e.tryGet(Bt)?.isDesigning() ?? !1, yv = "embedpdf-custom", z = (e) => e.tryGet(ct), Xn = (e) => (z(e)?.getPageCount() ?? 0) > 1, he = (e) => e.tryGet(Bo), ne = (e) => e.tryGet(_e), co = (e) => e.tryGet(In), uo = (e) => e.tryGet(rn), Zn = (e) => uo(e)?.getSnapshot() ?? null, _v = sg.find((e) => "id" in e && e.id === "document:download"), xv = (e, t) => {
  const n = e.tryGet(Te), o = e.documentId ?? void 0;
  return `${(n?.get(o)?.name ?? "document").replace(/\.pdf$/i, "")} p${(n?.listPages(o).findIndex((r) => r.ref.objectNumber === t.objectNumber) ?? -1) + 1}.png`;
}, re = {
  allowed: (e) => ne(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, pt = {
  allowed: (e) => e.tryGet(Bt)?.canDesign() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-forms-modify"
}, vs = {
  allowed: (e) => e.tryGet(Ce)?.canPlace(e.documentId ?? void 0) ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, kv = (e, t) => e === t || !!e && !!t && e.start.page.objectNumber === t.start.page.objectNumber && e.start.index === t.start.index && e.end.page.objectNumber === t.end.page.objectNumber && e.end.index === t.end.index, Jn = (e, t) => ({
  run: (n) => n.tryGet(Fe)?.execute($t(e), { documentId: n.documentId ?? void 0 }),
  active: (n) => n.tryGet(H)?.isOpen(e) ?? !1,
  visible: (n) => (n.tryGet(Fe)?.hasCommand($t(e)) ?? !1) && (t?.(n) ?? !0)
}), br = (e) => {
  const t = z(e)?.getCurrentPage();
  return t != null && (e.tryGet(xt)?.canMeasure(t) ?? !1);
}, vr = (e) => (ne(e)?.selection.getSelected().length ?? 0) > 0, wr = (e) => {
  const t = ne(e);
  return (t?.selection.getSelected() ?? []).every(({ ref: n }) => t.isEditable(n));
}, ws = (e) => (ne(e)?.selection.getProperties().properties ?? []).some((t) => t.key === "orientation"), yr = (e) => new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.subtype)), _r = (e) => {
  const t = ne(e)?.selection.getSelected() ?? [];
  return t.every((n) => n.subtype === "redact") ? t.map((n) => n.ref) : [];
}, Qn = (e) => {
  const t = ne(e)?.selection.getProperties();
  if (!(!t || !t.properties.some((n) => n.key === "link") || t.mixed.includes("link")))
    return t.values.link ?? null;
}, qt = {};
qt.stamp = { icon: "rubberStamp" };
const Hc = (e, t, n) => {
  if (!n) return null;
  const o = e.tryGet(_e);
  if (!o) return null;
  const r = o.tools.getDefaults(t), a = (s) => r[s] ?? void 0;
  return {
    primary: a(n.primary),
    secondary: n.secondary ? a(n.secondary) : void 0
  };
}, Uc = {}, Gc = (e, t, n, { feature: o, check: r, accent: a }) => (n && (qt[t] = {
  icon: n,
  ...a ? { accent: a } : {}
}), Uc[t] = o, {
  id: e,
  ...n ? { icon: n } : {},
  categories: [o],
  ...r,
  run: (s) => he(s)?.activateTool(t),
  active: (s) => he(s)?.getActiveToolId() === t,
  enabled: (s) => he(s) != null,
  iconAccent: (s) => Hc(s, t, a)
}), Z = (e, t, n, o, r) => ({
  ...Gc(e, t, o, r),
  labelKey: n
}), xr = (e, t, n, o, r) => ({
  id: e,
  labelKey: n,
  icon: o,
  categories: [r],
  ...re,
  visible: (a) => co(a)?.hasSelection() ?? !1,
  run: (a) => ne(a)?.createFromSelection(t),
  iconAccent: (a) => Hc(a, t, { primary: "color" })
}), Sv = (e) => {
  const t = e?.page;
  return typeof t == "number" && Number.isFinite(t) ? Math.round(t) : null;
}, gn = (e, t, n) => ({
  id: e,
  labelKey: n,
  run: (o) => z(o)?.zoomTo({ level: t }),
  enabled: (o) => z(o) != null
}), kr = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => z(r)?.updateSettings({ spread: t }),
  active: (r) => z(r)?.getSettings().spread === t,
  enabled: (r) => z(r) != null,
  locked: (r) => z(r)?.getLock("spread") ?? null
}), ys = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => z(r)?.updateSettings({
    flow: "continuous",
    layout: t
  }),
  active: (r) => {
    const a = z(r)?.getSettings();
    return a?.flow === "continuous" && a.layout === t;
  },
  enabled: (r) => z(r) != null,
  locked: (r) => z(r)?.getLock("flow") ?? z(r)?.getLock("layout") ?? null
}), _s = [
  {
    id: "zoom:in",
    labelKey: "commands.zoom.in",
    icon: "zoomIn",
    shortcut: ["Mod+=", "Mod+NumpadAdd"],
    run: (e) => z(e)?.zoomIn(),
    enabled: (e) => z(e)?.canZoomIn() ?? !1
  },
  {
    id: "zoom:out",
    labelKey: "commands.zoom.out",
    icon: "zoomOut",
    shortcut: ["Mod+-", "Mod+NumpadSubtract"],
    run: (e) => z(e)?.zoomOut(),
    enabled: (e) => z(e)?.canZoomOut() ?? !1
  },
  {
    id: "zoom:fit-page",
    labelKey: "commands.zoom.fitPage",
    icon: "fitToPage",
    shortcut: "Mod+0",
    run: (e) => z(e)?.fitPage(),
    active: (e) => z(e)?.getZoomMode() === ur.FitPage,
    enabled: (e) => z(e) != null
  },
  {
    id: "zoom:fit-width",
    labelKey: "commands.zoom.fitWidth",
    icon: "fitToWidth",
    shortcut: "Mod+1",
    run: (e) => z(e)?.fitWidth(),
    active: (e) => z(e)?.getZoomMode() === ur.FitWidth,
    enabled: (e) => z(e) != null
  },
  {
    id: "zoom:automatic",
    labelKey: "commands.zoom.automatic",
    run: (e) => z(e)?.fitAutomatic(),
    active: (e) => z(e)?.getZoomMode() === ur.Automatic,
    enabled: (e) => z(e) != null
  },
  gn("zoom:50", 0.5, "commands.zoom.p50"),
  gn("zoom:100", 1, "commands.zoom.p100"),
  gn("zoom:150", 1.5, "commands.zoom.p150"),
  gn("zoom:200", 2, "commands.zoom.p200"),
  gn("zoom:400", 4, "commands.zoom.p400"),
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
    run: (e) => z(e)?.nextPage(),
    enabled: (e) => z(e)?.canGoNext() ?? !1,
    visible: Xn
  },
  {
    id: "page:previous",
    labelKey: "commands.page.previous",
    icon: "chevronLeft",
    shortcut: "ArrowLeft",
    run: (e) => z(e)?.previousPage(),
    enabled: (e) => z(e)?.canGoPrevious() ?? !1,
    visible: Xn
  },
  {
    id: "page:first",
    labelKey: "commands.page.first",
    shortcut: "Home",
    run: (e) => z(e)?.goToFirstPage(),
    enabled: (e) => z(e)?.canGoPrevious() ?? !1,
    visible: Xn
  },
  {
    id: "page:last",
    labelKey: "commands.page.last",
    shortcut: "End",
    run: (e) => z(e)?.goToLastPage(),
    enabled: (e) => z(e)?.canGoNext() ?? !1,
    visible: Xn
  },
  {
    id: "page:go-to",
    labelKey: "commands.page.goTo",
    run: (e) => {
      const t = z(e);
      if (!t) return;
      const n = Sv(e.args);
      if (n === null) {
        e.tryGet(H)?.open(Kc, { exclusive: "modal" });
        return;
      }
      t.goToPage(Math.min(Math.max(n, 1), t.getPageCount()) - 1);
    },
    enabled: (e) => (z(e)?.getPageCount() ?? 0) > 0
  },
  {
    id: "tool:pan",
    labelKey: "commands.pan",
    icon: "hand",
    run: (e) => he(e)?.activateTool("pan"),
    active: (e) => he(e)?.getActiveToolId() === "pan",
    enabled: (e) => he(e) != null
  },
  {
    id: "tool:pointer",
    labelKey: "commands.pointer",
    icon: "pointer",
    run: (e) => he(e)?.activateTool("pointer"),
    active: (e) => he(e)?.getActiveToolId() === "pointer",
    enabled: (e) => he(e) != null
  },
  {
    id: "tool:zoom",
    labelKey: "commands.zoom.marquee",
    icon: "zoomInArea",
    run: (e) => he(e)?.activateTool("zoom"),
    active: (e) => he(e)?.getActiveToolId() === "zoom",
    enabled: (e) => he(e) != null
  },
  {
    id: "tool:snapshot",
    labelKey: "commands.snapshot.tool",
    icon: "screenshot",
    categories: ["snapshots"],
    allowed: (e) => uo(e)?.canSnapshot() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-content-copy",
    run: (e) => he(e)?.activateTool(pr),
    active: (e) => he(e)?.getActiveToolId() === pr,
    enabled: (e) => he(e)?.hasTool(pr) ?? !1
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
  ...fv,
  ...qb,
  ...nv,
  ...bv,
  dv,
  {
    id: "document:download",
    labelKey: "commands.download",
    icon: "download",
    shortcut: "Mod+S",
    categories: ["documents.download"],
    allowed: (e) => e.tryGet(Te)?.canDownload() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      e.tryGet(Te) && Promise.resolve(_v.run?.(e)).catch((t) => console.warn("[embedpdf] download failed", t));
    },
    enabled: (e) => e.documentId != null
  },
  {
    id: "document:print",
    labelKey: "commands.print",
    icon: "print",
    shortcut: "Mod+P",
    categories: ["documents.print"],
    allowed: (e) => e.tryGet(Te)?.canPrint() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-print",
    modal: vv,
    enabled: (e) => e.documentId != null
  },
  kr("view:single-page", "none", "commands.spread.none", "singlePage"),
  kr("view:two-pages", "odd", "commands.spread.odd", "doublePage"),
  kr("view:cover-page", "even", "commands.spread.even", "book2"),
  ys("view:scroll-vertical", "vertical", "commands.scroll.vertical", "vertical"),
  ys("view:scroll-horizontal", "horizontal", "commands.scroll.horizontal", "horizontal"),
  {
    id: "view:scroll-paged",
    labelKey: "commands.scroll.paged",
    icon: "pageByPage",
    run: (e) => z(e)?.updateSettings({ flow: "paged" }),
    active: (e) => z(e)?.getSettings().flow === "paged",
    enabled: (e) => z(e) != null,
    locked: (e) => z(e)?.getLock("flow") ?? null
  },
  {
    id: "view:rotate-clockwise",
    labelKey: "commands.rotate.clockwise",
    icon: "rotateClockwise",
    run: (e) => z(e)?.rotateViewBy(90),
    enabled: (e) => z(e) != null,
    locked: (e) => z(e)?.getLock("viewRotation") ?? null
  },
  {
    id: "view:rotate-counterclockwise",
    labelKey: "commands.rotate.counterclockwise",
    icon: "rotateCounterClockwise",
    run: (e) => z(e)?.rotateViewBy(-90),
    enabled: (e) => z(e) != null,
    locked: (e) => z(e)?.getLock("viewRotation") ?? null
  },
  {
    id: "mode:view",
    labelKey: "commands.mode.view",
    run: (e) => {
      const t = e.tryGet(H), n = t ? Oo(t) : null;
      n && t?.close(n), he(e)?.activateTool("pointer");
    },
    active: (e) => {
      const t = e.tryGet(H);
      return t ? Oo(t) === null : !0;
    }
  },
  jt("mode:annotate", "commands.mode.annotate", { feature: "annotations" }),
  jt("mode:shapes", "commands.mode.shapes", { feature: "shapes" }),
  jt("mode:insert", "commands.mode.insert"),
  jt("mode:form", "commands.mode.form", { feature: "forms.building" }),
  jt("mode:redact", "commands.mode.redact", { feature: "redaction" }),
  jt("mode:measure", "commands.mode.measure", { feature: "measurement" }),
  Z("tool:highlight", "highlight", "commands.annotate.highlight", "highlight", {
    feature: "annotations.highlight",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", {
    feature: "annotations.markup",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:underline", "underline", "commands.annotate.underline", "underline", {
    feature: "annotations.markup",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:squiggly", "squiggly", "commands.annotate.squiggly", "squiggly", {
    feature: "annotations.markup",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:ink", "ink", "commands.annotate.ink", "pencilMarker", {
    feature: "annotations.drawing",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:ink-highlight", "ink-highlight", "commands.annotate.inkHighlight", "inkHighlighter", {
    feature: "annotations.drawing",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:free-text", "free-text", "commands.annotate.text", "freeText", {
    feature: "annotations.text",
    check: re,
    accent: { primary: "fontColor" }
  }),
  Z("tool:insert-text", "insert-text", "commands.annotate.insertText", "insertText", {
    feature: "annotations.text",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:replace-text", "replace-text", "commands.annotate.replaceText", "replaceText", {
    feature: "annotations.text",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:callout", "free-text-callout", "commands.annotate.callout", "callout", {
    feature: "annotations.text",
    check: re,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Z("tool:note", "note", "commands.annotate.note", "message", {
    feature: "annotations.notes",
    check: re
  }),
  Z("tool:link", "link", "commands.annotate.link", "link", {
    feature: "annotations.links",
    check: re
  }),
  Z("tool:square", "square", "commands.shapes.rectangle", "square", {
    feature: "shapes",
    check: re,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Z("tool:circle", "circle", "commands.shapes.circle", "circle", {
    feature: "shapes",
    check: re,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Z("tool:line", "line", "commands.shapes.line", "line", {
    feature: "shapes",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:arrow", "arrow", "commands.shapes.arrow", "lineArrow", {
    feature: "shapes",
    check: re,
    accent: { primary: "color" }
  }),
  Z("tool:polygon", "polygon", "commands.shapes.polygon", "polygon", {
    feature: "shapes",
    check: re,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  Z("tool:polyline", "polyline", "commands.shapes.polyline", "zigzag", {
    feature: "shapes",
    check: re,
    accent: { primary: "color" }
  }),
  {
    id: "tool:stamp",
    labelKey: "commands.insert.stamp",
    icon: "rubberStamp",
    categories: ["stamps"],
    ...vs,
    ...Jn("stamps", (e) => e.tryGet(Ce) != null)
  },
  Z("tool:attachment", "attachment", "commands.insert.attachment", "paperclip", {
    feature: "attachments.adding",
    check: re
  }),
  {
    id: "tool:signature",
    labelKey: "commands.insert.signature",
    icon: "signature",
    categories: ["signatures.signing"],
    ...vs,
    ...Jn("signatures", (e) => e.tryGet(Ce) != null && e.tryGet(an) != null)
  },
  Z("tool:image", "image", "commands.insert.image", "photo", {
    feature: "stamps",
    check: re
  }),
  {
    id: "form:design",
    labelKey: "commands.form.design",
    icon: "formDesign",
    categories: ["forms.building"],
    ...pt,
    run: (e) => {
      const t = he(e), n = e.tryGet(H);
      if (t) {
        if (bs(e)) {
          t.activateTool("pointer"), n?.close(gs);
          return;
        }
        n && !n.isOpen("mode:form") && n.open("mode:form", { exclusive: "mode" }), t.activateTool(wv), n?.open(gs);
      }
    },
    active: bs,
    enabled: (e) => he(e) != null
  },
  Z("tool:text-field", "form-text", "commands.form.textfield", "formTextfield", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:checkbox", "form-checkbox", "commands.form.checkbox", "formCheckbox", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:radio", "form-radio", "commands.form.radio", "formRadio", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:combo-box", "form-combobox", "commands.form.select", "formSelect", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:list-box", "form-listbox", "commands.form.listbox", "formListbox", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:button", "form-button", "commands.form.button", "formButton", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:signature-field", "form-signature", "commands.form.signature", "signature", {
    feature: "forms.building",
    check: pt
  }),
  Z("tool:redact", "redact", "commands.redact.mark", "redactArea", {
    feature: "redaction",
    check: {
      allowed: (e) => e.tryGet(ht)?.canMark() ?? !0,
      notAllowedKey: "commands.notAllowed.annotations-create"
    }
  }),
  {
    id: "redaction:apply",
    labelKey: "commands.redact.applyAll",
    icon: "redact",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(ht)?.canApply() ?? !0,
    modal: hs,
    enabled: (e) => {
      const t = e.tryGet(ht);
      return !!t && t.getPendingCount() > 0 && !t.isApplying();
    }
  },
  {
    id: "annotation:apply-redaction",
    labelKey: "commands.redact.apply",
    labelParams: (e) => ({ count: _r(e).length }),
    icon: "check",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(ht)?.canApply() ?? !0,
    run: (e) => e.tryGet(H)?.open(hs, {
      exclusive: "modal",
      props: { refs: _r(e) }
    }),
    visible: (e) => _r(e).length > 0,
    enabled: (e) => {
      const t = e.tryGet(ht);
      return !!t && !t.isApplying();
    }
  },
  {
    ...Z("tool:distance", "distance", "measurement.distance", "distance", {
      feature: "measurement",
      check: re,
      accent: { primary: "color" }
    }),
    enabled: br
  },
  {
    ...Z("tool:perimeter", "perimeter", "measurement.perimeter", "perimeter", {
      feature: "measurement",
      check: re,
      accent: { primary: "color" }
    }),
    enabled: br
  },
  {
    ...Z("tool:area", "area", "measurement.area", "area", {
      feature: "measurement",
      check: re,
      accent: { primary: "color" }
    }),
    enabled: br
  },
  {
    id: "measurement:calibrate",
    labelKey: "measurement.calibrate",
    icon: "calibrate",
    categories: ["measurement"],
    allowed: (e) => e.tryGet(xt)?.canCalibrate() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-annotate-modify",
    enabled: (e) => e.tryGet(xt) != null,
    active: (e) => he(e)?.getActiveToolId() === "calibrate",
    run: (e) => e.tryGet(xt)?.startCalibration()
  },
  {
    id: "annotation:cancel-creation",
    labelKey: "commands.annotate.cancelCreation",
    shortcut: "Escape",
    enabled: (e) => ne(e)?.draft.get() != null,
    run: (e) => ne(e)?.draft.cancel()
  },
  {
    id: "annotation:disarm-stamp",
    labelKey: "commands.annotate.disarmStamp",
    shortcut: "Escape",
    enabled: (e) => ne(e)?.stamps.isArmed() ?? !1,
    run: (e) => ne(e)?.stamps.disarm()
  },
  {
    id: "annotation:delete",
    labelKey: "commands.annotate.delete",
    icon: "trash",
    shortcut: ["Delete", "Backspace"],
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.delete(),
    visible: vr,
    enabled: (e) => {
      const t = ne(e), n = t?.selection.getSelected() ?? [];
      return n.length > 0 && n.every(({ ref: o }) => t.canDelete(o) && t.isEditable(o));
    }
  },
  {
    id: "annotation:comment",
    labelKey: "commands.comment",
    icon: "comment",
    categories: ["comments"],
    ...Jn("comments", (e) => vr(e) && !yr(e).has("widget"))
  },
  {
    id: "annotation:style",
    labelKey: "commands.style",
    icon: "palette",
    categories: ["annotations"],
    ...Jn("style", (e) => (ne(e)?.selection.getProperties().properties.length ?? 0) > 0)
  },
  {
    id: "annotation:stamp-from-selection",
    labelKey: "commands.annotate.stampFromSelection",
    icon: "rubberStampPlus",
    categories: ["stamps"],
    allowed: (e) => e.tryGet(Ce)?.canCreateFromAnnotations(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      const t = ne(e), n = e.tryGet(Ce), o = e.documentId;
      if (!t || !n || o == null) return;
      const r = t.selection.getSelected(), a = r[0]?.ref.page;
      if (a === void 0) return;
      const s = e.tryGet(Ko), l = s?.t("demo.stampsCustomLabel") ?? "Custom stamp", d = s?.t("demo.stampsCustomLibrary") ?? "My stamps", c = yv;
      (n.getLibrary(c) ? Promise.resolve(c) : n.createLibrary(d, {
        id: c,
        categories: ["custom"]
      }).then(({ library: p }) => p.id)).then((p) => n.createAssetFromAnnotations(a, r.map((f) => f.ref), {
        libraryId: p,
        label: `${l} ${n.listAssets({ libraryId: p }).length + 1}`
      }, { documentId: o })).then(async () => {
        const p = e.tryGet(H);
        p && (p.isOpen("stamps") || await e.tryGet(Fe)?.execute($t("stamps"), { documentId: o }), p.updateSurfaceProps("stamps", { libraryId: c }));
      }).catch((p) => console.warn("[embedpdf] stamp from selection failed", p));
    },
    visible: (e) => e.tryGet(Ce) != null && vr(e) && !yr(e).has("widget") && !yr(e).has("redact") && new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.ref.page.objectNumber)).size === 1
  },
  {
    id: "annotation:duplicate",
    labelKey: "commands.annotate.duplicate",
    icon: "duplicate",
    shortcut: "Mod+D",
    categories: ["annotations"],
    allowed: (e) => {
      const t = ne(e);
      return (t?.selection.getSelected() ?? []).some(({ subtype: n }) => n !== "widget") ? t?.canCreate() ?? !0 : !0;
    },
    notAllowedKey: re.notAllowedKey,
    run: (e) => void ne(e)?.selection.duplicate().catch(() => {
    }),
    visible: (e) => {
      const t = ne(e), n = t?.selection.getSelected() ?? [];
      return n.length > 0 && wr(e) && n.every(({ ref: o }) => t.isMovable(o));
    },
    enabled: (e) => ne(e)?.selection.canDuplicate() ?? !1
  },
  {
    id: "annotation:rotate-counterclockwise",
    labelKey: "commands.annotate.rotateCounterclockwise",
    icon: "rotateCounterClockwise",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.rotateBy(-90).catch(() => {
    }),
    visible: ws
  },
  {
    id: "annotation:rotate-clockwise",
    labelKey: "commands.annotate.rotateClockwise",
    icon: "rotateClockwise",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.rotateBy(90).catch(() => {
    }),
    visible: ws
  },
  {
    id: "annotation:group",
    labelKey: "commands.annotate.group",
    icon: "group",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.group(),
    visible: (e) => (ne(e)?.selection.canGroup() ?? !1) && wr(e)
  },
  {
    id: "annotation:ungroup",
    labelKey: "commands.annotate.ungroup",
    icon: "ungroup",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.ungroup(),
    visible: (e) => (ne(e)?.selection.canUngroup() ?? !1) && wr(e)
  },
  {
    id: "selection:copy",
    labelKey: "commands.selection.copy",
    icon: "copy",
    categories: ["text.copy"],
    allowed: (e) => co(e)?.canCopy() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-text-copy",
    visible: (e) => co(e)?.hasSelection() ?? !1,
    run: (e) => {
      const t = co(e);
      if (!t) return;
      const n = t.getRange();
      hf(t).then((o) => {
        o !== "" && kv(t.getRange(), n) && t.clear();
      }, () => {
      });
    }
  },
  xr("selection:highlight", "highlight", "commands.annotate.highlight", "highlight", "annotations.highlight"),
  xr("selection:underline", "underline", "commands.annotate.underline", "underline", "annotations.markup"),
  xr("selection:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", "annotations.markup"),
  {
    id: "snapshot:copy",
    labelKey: "commands.snapshot.copy",
    icon: "copy",
    shortcut: "Mod+C",
    categories: ["snapshots"],
    visible: (e) => Zn(e) != null,
    run: (e) => {
      const t = uo(e), n = t?.getSnapshot();
      !t || !n || gf(n.image).then(() => {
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
    visible: (e) => Zn(e) != null,
    run: (e) => {
      const t = Zn(e);
      if (!t) return;
      const n = xv(e, t.page);
      t.image.then((o) => o.blob()).then((o) => ma(o, n, "image/png")).catch((o) => console.warn("[snippet-react] snapshot save failed", o));
    }
  },
  {
    id: "snapshot:clear",
    labelKey: "commands.snapshot.clear",
    icon: "x",
    shortcut: "Escape",
    categories: ["snapshots"],
    visible: (e) => Zn(e) != null,
    run: (e) => uo(e)?.clearSnapshot()
  },
  {
    id: "annotation:link",
    labelKey: "commands.annotate.link",
    icon: "link",
    categories: ["annotations.links"],
    run: (e) => e.tryGet(H)?.toggle("link-editor"),
    active: (e) => e.tryGet(H)?.isOpen("link-editor") ?? !1,
    visible: (e) => Qn(e) === null
  },
  {
    id: "annotation:goto-link",
    labelKey: "commands.annotate.gotoLink",
    icon: "externalLink",
    run: (e) => {
      const t = Qn(e);
      t && e.tryGet(wo)?.activate(t);
    },
    visible: (e) => Qn(e) != null
  },
  {
    id: "annotation:remove-link",
    labelKey: "commands.annotate.removeLink",
    icon: "linkOff",
    categories: ["annotations.links"],
    run: (e) => ne(e)?.selection.updateLink(null),
    visible: (e) => Qn(e) != null
  },
  {
    id: "help:shortcuts",
    labelKey: "commands.shortcuts",
    shortcut: "?",
    modal: jc,
    enabled: (e) => e.tryGet(H) != null
  },
  {
    id: "history:undo",
    labelKey: "commands.undo",
    icon: "arrowBackUp",
    shortcut: "Mod+z",
    run: (e) => e.tryGet(Gn)?.undo(),
    enabled: (e) => e.tryGet(Gn)?.canUndo() ?? !1
  },
  {
    id: "history:redo",
    labelKey: "commands.redo",
    icon: "arrowForwardUp",
    shortcut: ["Shift+Mod+z", "Mod+y"],
    run: (e) => e.tryGet(Gn)?.redo(),
    enabled: (e) => e.tryGet(Gn)?.canRedo() ?? !1
  }
];
function jt(e, t, { feature: n } = {}) {
  return {
    id: e,
    labelKey: t,
    ...n ? { categories: [n] } : {},
    run: (o) => {
      o.tryGet(H)?.toggle(e, { exclusive: "mode" }), he(o)?.activateTool("pointer");
    },
    active: (o) => o.tryGet(H)?.isOpen(e) ?? !1
  };
}
function Mv(e, t) {
  return e.flatMap((n) => {
    const o = `tool:${n.id}`;
    if (t(o)) return [];
    const r = n.extends, a = n.meta ?? {}, s = typeof a.icon == "string" ? a.icon : r && qt[r]?.icon;
    return [{
      ...Gc(o, n.id, s || void 0, {
        feature: r && Uc[r] || "annotations",
        check: re,
        ...r && qt[r]?.accent ? { accent: qt[r].accent } : {}
      }),
      label: typeof a.label == "string" ? a.label : n.id
    }];
  });
}
const Ht = {
  id: "style",
  items: ["panel:style"],
  importance: 4,
  dependent: !0
}, Ut = {
  id: "history",
  items: ["history:undo", "history:redo"],
  importance: 3,
  dependent: !0
}, Wc = {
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
        Ht,
        Ut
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
        Ht,
        Ut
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
        Ht,
        Ut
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
        Ht,
        Ut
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
        Ht,
        Ut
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
        Ht
      ]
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
      end: [Ut]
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
}, Ov = yu(Wc), Pv = [
  "iconAccent",
  "allowed",
  "enabled",
  "active",
  "visible",
  "labelParams",
  "run"
], Cv = [["label", "labelKey"], [
  "run",
  "menu",
  "panel",
  "modal"
]];
function Tv(e, t) {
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
function Ev(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = (a) => {
    let s = n.get(a);
    return s || (s = Tv(a, t), n.set(a, s)), s;
  }, r = { ...e };
  for (const a of Pv) {
    const s = e[a];
    s && (r[a] = (l) => s(o(l)));
  }
  return r;
}
function Nv(e, t) {
  const n = { ...e };
  for (const o of Cv)
    if (o.some((r) => t[r] !== void 0))
      for (const r of o) delete n[r];
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
const xs = (e) => e.shortcut === void 0 ? [] : [].concat(e.shortcut), Av = {
  commands: [],
  isYours: () => !1,
  over: (e) => e
};
function Lv(e, t, n, o) {
  const r = /* @__PURE__ */ new Map();
  for (const c of t) r.set(c.id, Ev(c, n));
  const a = [...r.values()].flatMap(xs), s = (c) => a.some((p) => {
    try {
      return ku(p, c, o);
    } catch {
      return !1;
    }
  }), l = (c) => {
    const p = xs(c), f = p.filter((g) => !s(g)), u = f.length === p.length ? c : {
      ...c,
      shortcut: f
    }, m = r.get(c.id);
    return m ? Nv(u, m) : u;
  }, d = new Set(e.map((c) => c.id));
  return {
    commands: [...e.map(l), ...[...r.values()].filter((c) => !d.has(c.id))],
    isYours: (c) => r.has(c) && !d.has(c),
    over: l
  };
}
const tt = ge({
  icons: {},
  viewerCommands: Av,
  stamp: {},
  signature: {},
  fonts: [],
  warnBeforeLeaving: !0
}), Iv = tt.Provider;
function Rv() {
  return q(tt).layout;
}
function Dv() {
  const { size: e, touch: t } = q(tt);
  return {
    size: e,
    touch: t
  };
}
function $v() {
  return q(tt).warnBeforeLeaving;
}
function Vc() {
  const { onPanelResize: e } = q(tt);
  return (t) => e?.(t);
}
const za = {
  size: "expanded",
  width: _u,
  touch: !1,
  dir: "ltr"
};
function po(e, t, n) {
  const o = xu(e, t).map(n).filter((a) => a !== null);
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
function zv(e, t) {
  const n = (o) => wl(e, o);
  return {
    data: e,
    env: t,
    bar: n,
    strip: (o) => po(e, o, n),
    menu: (o) => vl(e, o)
  };
}
const zn = ge(zv(Wc, za)), Fv = zn.Provider;
function nt() {
  return q(zn);
}
function ut() {
  return q(zn).env;
}
function Bv(e) {
  return q(zn).menu(e);
}
function Fa(e) {
  return q(zn).strip(e) ?? void 0;
}
function Ba() {
  return q(tt).viewerCommands;
}
function qc() {
  return q(tt).icons;
}
function Yc() {
  return q(tt).stamp;
}
function Qx() {
  return q(tt).signature;
}
function Kv() {
  return q(tt).fonts;
}
const jv = (e) => Array.isArray(e);
function Hv(e) {
  if (typeof e == "string") return [e];
  if (jv(e)) return e;
  const t = typeof e.paths == "string" ? [e.paths] : e.paths;
  return e.fill ? t.map((n) => typeof n == "string" ? {
    d: n,
    fill: !0
  } : n) : t;
}
const ks = [{
  d: "M5 4H19M20 5V19M19 20H5M4 19V5",
  stroke: "primary"
}, {
  d: "M3.1 3.1h1.8v1.8H3.1zM19.1 3.1h1.8v1.8h-1.8zM3.1 19.1h1.8v1.8H3.1zM19.1 19.1h1.8v1.8h-1.8z",
  stroke: "primary"
}], Xc = {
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
  perimeter: ks,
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
    ...ks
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
}, Zc = Xc, Uv = (e) => Object.prototype.hasOwnProperty.call(Zc, e);
function Jc(e, t) {
  const n = Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
  return n !== void 0 ? Hv(n) : Uv(e) ? Zc[e] : null;
}
const Gv = /* @__PURE__ */ new Set(["chevronLeft", "chevronRight"]), nn = (e) => Gv.has(e) ? "rtl:-scale-x-100" : "";
function X({ name: e, size: t = 20, strokeWidth: n = 2, className: o, title: r, accent: a }) {
  const s = Jc(e, qc());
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
const Ss = {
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
      inspectReason: "Reason",
      inspectLocation: "Location",
      inspectTime: "Time",
      inspectTimestamp: "Timestamp",
      inspectIntegrity: "Document",
      inspectCryptography: "Signature",
      inspectTrust: "Signer",
      inspectChanges: "Changes since",
      inspectDownload: "Download signed version",
      verdictValid: "Valid",
      verdictValidUntrusted: "Valid, signer not trusted",
      verdictInvalid: "Invalid — modified after signing",
      verdictWillInvalidate: "Valid, invalid once saved",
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
}, Ms = {
  de: () => import("./de-6cXNeK6E-DS-oB_xt.js").then((e) => e.de),
  fr: () => import("./fr-C5L_QfZw-DV__1uew.js").then((e) => e.fr),
  es: () => import("./es-BHGhlRww-Dkm_-QAJ.js").then((e) => e.es),
  it: () => import("./it-B-xkg6dk-DlW01IqP.js").then((e) => e.it),
  nl: () => import("./nl-Dk3NlGPP-C3D43ATQ.js").then((e) => e.nl),
  pt: () => import("./pt-DgUN-Z2T-CVOVFAYA.js").then((e) => e.pt),
  pl: () => import("./pl-DRynpEH--B14c9ldR.js").then((e) => e.pl),
  sv: () => import("./sv-CuqZyhHm-5vH96NOo.js").then((e) => e.sv),
  ja: () => import("./ja-BsKG4RRh-BJPE7dOG.js").then((e) => e.ja),
  "zh-CN": () => import("./zh-cn-C58XfPtu-BL_yoohZ.js").then((e) => e.zhCN),
  "zh-TW": () => import("./zh-tw-CDVGOVMy-BpJ0TWJ9.js").then((e) => e.zhTW),
  ko: () => import("./ko-BPu8AXoT-Dc6c49It.js").then((e) => e.ko),
  ar: () => import("./ar-B8QkaZlT-BUvn_KM-.js").then((e) => e.ar),
  he: () => import("./he-D2R1pM0G-DPArm230.js").then((e) => e.he)
}, Qc = () => typeof navigator < "u" ? navigator.languages ?? [] : [], Os = (e, t, n = "en") => jo(t, e !== "auto" ? [e] : Qc()) ?? n, Wv = (e) => [...e !== "auto" ? [e] : [], ...Qc()];
function Vv(e) {
  try {
    return new Intl.Locale(e).region;
  } catch {
    return;
  }
}
function qv(e, t, n) {
  const o = n.find((r) => Vv(r) !== void 0 && jo(t, [r]) === e);
  try {
    return Intl.getCanonicalLocales(o ?? e)[0];
  } catch {
    return;
  }
}
const Yv = (e, t) => e === void 0 ? "en" : jo(t, [e]), Wr = (e) => typeof e == "object" && e !== null;
function Po(e, t) {
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) {
    const a = o.split(".");
    let s = n;
    for (let c = 0; c < a.length - 1; c++) {
      const p = s[a[c]];
      s = s[a[c]] = Wr(p) ? { ...p } : {};
    }
    const l = a[a.length - 1], d = s[l];
    s[l] = typeof r == "string" ? r : Po(Wr(d) ? d : {}, r);
  }
  return n;
}
const eo = (e, t) => t ? {
  ...e,
  translations: Po(e.translations, t)
} : e, Sr = (e) => typeof e == "function", Xv = (e) => Wr(e.default) ? e.default : e;
function Zv(e) {
  const t = e.filter((o) => !Sr(o)).reduce((o, r) => Po(o ?? {}, r), void 0);
  return e.some(Sr) ? {
    words: t,
    load: () => Promise.all(e.map((o) => Sr(o) ? o().then(Xv) : Promise.resolve(o))).then((o) => o.reduce(Po, {}))
  } : {
    words: t,
    load: void 0
  };
}
const Jv = /* @__PURE__ */ new Set([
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
function Qv(e) {
  try {
    const { script: t } = new Intl.Locale(e).maximize();
    return t !== void 0 && Jv.has(t) ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
}
function e0(e) {
  try {
    return new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
  } catch {
    return e;
  }
}
function t0(e = {}) {
  const t = ["en", ...Object.keys(Ms)], n = (d) => t.find((c) => c.toLowerCase() === d.toLowerCase()), o = /* @__PURE__ */ new Map();
  for (const [d, c] of Object.entries(e)) {
    const p = n(d) ?? d;
    o.set(p, [...o.get(p) ?? [], c]);
  }
  const r = new Map([...o].map(([d, c]) => [d, Zv(c)])), a = r.get("en"), s = [eo(Ss, a?.words)], l = {};
  if (a?.load) {
    const d = a.load;
    l.en = () => d().then((c) => eo(Ss, c));
  }
  for (const [d, c] of Object.entries(Ms)) {
    const p = r.get(d), f = p?.load, u = p?.words;
    l[d] = f ? () => Promise.all([c(), f()]).then(([m, g]) => eo(m, g)) : u ? () => c().then((m) => eo(m, u)) : c;
  }
  for (const [d, { words: c, load: p }] of r) {
    if (n(d) !== void 0) continue;
    const f = {
      code: d,
      name: e0(d),
      direction: Qv(d)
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
const ed = ge(void 0);
function n0({ locale: e, children: t }) {
  const n = So((a) => a.locale), o = So((a) => a.locales), r = F(() => qv(n, o.map((a) => a.code), Wv(e)), [
    n,
    o,
    e
  ]);
  return /* @__PURE__ */ i(ed.Provider, {
    value: r,
    children: t
  });
}
function ek() {
  return q(ed);
}
const o0 = {
  top: !1,
  right: !1,
  bottom: !1,
  left: !1
}, to = 1;
function td(e, t) {
  const n = e.right > 0 && e.left < t.width, o = e.bottom > 0 && e.top < t.height;
  return {
    top: n && e.top <= to && e.bottom > 0,
    right: o && e.right >= t.width - to && e.left < t.width,
    bottom: n && e.bottom >= t.height - to && e.top < t.height,
    left: o && e.left <= to && e.right > 0
  };
}
const r0 = (e, t) => e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left, a0 = {
  top: "paddingTop",
  right: "paddingRight",
  bottom: "paddingBottom",
  left: "paddingLeft"
};
function nd(e, t = [
  "top",
  "right",
  "bottom",
  "left"
]) {
  const n = {};
  for (const o of t) e[o] && (n[a0[o]] = `env(safe-area-inset-${o}, 0px)`);
  return n;
}
function od(e) {
  const { clientWidth: t, clientHeight: n } = e.ownerDocument.documentElement;
  return {
    width: t,
    height: n
  };
}
const Ka = { popover: "manual" }, rd = "text-fg m-0 overflow-clip border-0 bg-transparent", i0 = "data-epdf-focus-root", Vr = (e) => e.getRootNode().fullscreenElement === e;
function s0(e) {
  for (let t = e; t; ) {
    if (Vr(t)) return !0;
    t = t.parentElement ?? t.getRootNode().host ?? null;
  }
  return !1;
}
function l0(e, t) {
  e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
  const n = e.getBoundingClientRect();
  (Math.abs(n.left - t.left) > 0.5 || Math.abs(n.top - t.top) > 0.5) && (e.style.left = `${2 * t.left - n.left}px`, e.style.top = `${2 * t.top - n.top}px`);
}
function ad(e, t) {
  const n = e.parentElement?.closest("[data-embedpdf-root]") ?? null;
  typeof e.showPopover == "function" && e.showPopover();
  let o = "";
  const r = () => {
    const f = od(e), u = n?.getBoundingClientRect() ?? {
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
    w !== o && (o = w, l0(e, h), t?.(td(u, f)));
  };
  r();
  const a = new ResizeObserver(r);
  n && a.observe(n);
  const s = Fo(r), l = e.ownerDocument, d = () => {
    if (typeof e.showPopover != "function" || !e.matches(":popover-open")) return;
    const f = Pn(l);
    e.hidePopover(), e.showPopover(), f && f !== Pn(l) && f.focus({ preventScroll: !0 });
  }, c = () => {
    n && s0(n) && d();
  }, p = (f) => {
    f.newState === "open" && d();
  };
  return l.addEventListener("fullscreenchange", c), n?.addEventListener("toggle", p), () => {
    l.removeEventListener("fullscreenchange", c), n?.removeEventListener("toggle", p), s(), a.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function Zo(e, t) {
  const n = e.ownerDocument, o = Pn(n), r = (l) => {
    l.key !== "Escape" || l.defaultPrevented || (l.preventDefault(), l.stopPropagation(), t.onEscape());
  };
  e.addEventListener("keydown", r);
  let a = null;
  t.trap === !1 ? bf(e, t.initialFocus) : a = vf(e, {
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
      const l = Pn(n), d = l === null || e.contains(l) || l.hasAttribute("data-epdf-focus-root");
      o?.isConnected && d && o.focus();
    }
  };
}
const id = ge("top"), Fn = id.Provider;
function ja() {
  return q(id);
}
function sd(e, t, n = "start", o = "above") {
  return e === "start" || e === "end" ? `${e === "start" == (t === "ltr") ? "right" : "left"}-${n}` : `${e === "bottom" || e === "float-bottom" || e === "selection" && o === "above" ? "top" : "bottom"}-${n === "start" == (t === "ltr") ? "start" : "end"}`;
}
function ld(e) {
  return e === "ltr" ? "right-start" : "left-start";
}
function c0(e, t, n = !1, o = "above") {
  return (n ? ld(t) : sd(e, t, "start", o)).split("-")[0];
}
function cd(e) {
  return e === "ltr" ? {
    open: "ArrowRight",
    close: "ArrowLeft"
  } : {
    open: "ArrowLeft",
    close: "ArrowRight"
  };
}
const Co = (e) => {
  const t = e.getBoundingClientRect();
  return {
    x: t.left,
    y: t.top,
    width: t.width,
    height: t.height
  };
}, dd = (e) => e.closest("[data-placement]")?.getAttribute("data-placement")?.startsWith("bottom") ? "below" : "above";
function ud(e, t, n, o) {
  const r = Pl(e, "client");
  if (!r) return;
  const { left: a, top: s } = wf(t, n, o, {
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
let Gt = null, Ps = Number.NEGATIVE_INFINITY;
const Cs = (e) => e.pointerType === "touch";
function d0(e, t, n) {
  let o = null, r = !1, a = !1, s = !1, l = !1, d, c;
  const p = { hide: () => h() }, f = () => {
    clearTimeout(d), clearTimeout(c);
  }, u = () => e.getAttribute("aria-expanded") === "true", m = () => Gt !== null || Date.now() - Ps < 300, g = (S) => {
    if (f(), !(o === S || o === "pointer")) {
      if (o === null) {
        if (t.canShow && !t.canShow()) return;
        Gt !== p && Gt?.hide(), Gt = p, n.addEventListener("keydown", x, !0);
      }
      o = S, t.show(S);
    }
  }, h = () => {
    f(), o !== null && (o = null, Gt === p && (Gt = null), Ps = Date.now(), n.removeEventListener("keydown", x, !0), t.hide());
  }, w = () => {
    clearTimeout(c), c = setTimeout(h, 100);
  }, b = (S) => {
    Cs(S) || (r = !0, clearTimeout(c), !(l || u()) && (o !== null || m() ? g("pointer") : d = setTimeout(() => g("pointer"), 500)));
  }, v = (S) => {
    Cs(S) || (r = !1, clearTimeout(d), !s && (l = !1, o !== null && !a && w()));
  }, _ = () => {
    e.matches(":focus-visible") && (s = !0, !l && !u() && g("focus"));
  }, P = () => {
    s = !1, !(r || a) && (l = !1, h());
  }, M = () => {
    l = !0, h();
  }, x = (S) => {
    S.key === "Escape" && (l = !0, h());
  };
  return e.addEventListener("pointerenter", b), e.addEventListener("pointerleave", v), e.addEventListener("focus", _), e.addEventListener("blur", P), e.addEventListener("pointerdown", M), {
    enterTooltip() {
      a = !0, clearTimeout(c);
    },
    leaveTooltip() {
      a = !1, !r && !s && w();
    },
    detach() {
      e.removeEventListener("pointerenter", b), e.removeEventListener("pointerleave", v), e.removeEventListener("focus", _), e.removeEventListener("blur", P), e.removeEventListener("pointerdown", M), h();
    }
  };
}
const u0 = 6, p0 = '[inert], [aria-hidden="true"]', f0 = "bg-tooltip text-tooltip-fg m-0 max-w-64 overflow-visible rounded-sm border border-transparent px-2 py-1 text-start text-xs font-normal leading-4 tracking-normal normal-case whitespace-normal shadow-md transition-opacity duration-100 starting:opacity-0 motion-reduce:transition-none", Ts = (e) => e.label !== "" && (!e.labelShown || !!e.shortcut || !!e.reason), m0 = (e) => e !== null && (e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight);
function ye(e, t = {}) {
  const [n, o] = C(null), [r, a] = C(null), s = k(null), l = ja(), d = Je(), c = t.clipped !== void 0 && e !== null && !Ts(e), p = e !== null && (Ts(e) || c && e.label !== ""), f = k(t.clipped);
  f.current = t.clipped, I(() => {
    if (!n || !p || n.closest(p0)) return;
    const g = n.ownerDocument.defaultView ?? n.ownerDocument, h = d0(n, {
      show: a,
      hide: () => a(null),
      canShow: c ? () => m0(f.current?.(n) ?? null) : void 0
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
    element: u ? /* @__PURE__ */ i(h0, {
      id: d,
      button: n,
      content: e,
      named: m,
      interactive: r === "pointer",
      placement: () => c0(l, ga(n), t.inMenu === !0, l === "selection" ? dd(n) : void 0),
      timing: s
    }) : null
  };
}
function Jo({ content: e, options: t, children: n }) {
  const o = ye(e, t);
  return /* @__PURE__ */ i(R, { children: [n(o.trigger), o.element] });
}
function pd({ label: e, reason: t, inMenu: n, ...o }) {
  const r = ye({
    label: e,
    reason: t
  }, { inMenu: n });
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    type: "button",
    "aria-label": e,
    ...o,
    ...r.trigger
  }), r.element] });
}
function h0({ id: e, button: t, content: n, named: o, interactive: r, placement: a, timing: s }) {
  const l = k(null), d = k(a);
  return d.current = a, I(() => {
    const c = l.current;
    if (!c) return;
    typeof c.showPopover == "function" && c.showPopover();
    const p = () => ud(c, Co(t), d.current(), u0);
    p();
    const f = new ResizeObserver(p);
    f.observe(c), f.observe(t);
    const u = Fo(p);
    return () => {
      u(), f.disconnect(), typeof c.hidePopover == "function" && c.matches(":popover-open") && c.hidePopover();
    };
  }, [t]), /* @__PURE__ */ i("div", {
    ref: l,
    ...Ka,
    id: e,
    role: "tooltip",
    part: "tooltip",
    className: `${f0} ${r ? "pointer-events-auto" : "pointer-events-none"}`,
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
async function fd(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`${e}: HTTP ${t.status}`);
  return new Uint8Array(await t.arrayBuffer());
}
async function Ha(e, t) {
  if (e.data) return new Uint8Array(e.data);
  if (!e.url) throw new Error(`[embedpdf] ${t} has no url or data`);
  return fd(e.url);
}
const Yt = "embedpdf-standard", g0 = "standard";
function b0(e) {
  const t = `${g0}:`;
  return e.startsWith(t) ? `${Yt}:${e.slice(t.length)}` : e;
}
function v0(e) {
  return jo(zm, [e, ...typeof navigator < "u" ? navigator.languages ?? [] : []]) ?? "en";
}
const w0 = (e, t) => t ? fd(t.replace("{locale}", e)) : Fm(e), Es = /* @__PURE__ */ new WeakMap();
function y0(e, t, n) {
  if (n === !1) return Promise.resolve();
  const o = typeof n == "string" ? n : void 0, r = Es.get(e);
  if (r?.locale === t) return r.promise;
  const s = (async () => {
    await r?.promise.catch(() => {
    });
    const l = e.getLibrary(Yt);
    l?.locale !== t && (r && !l || (l && await e.deleteLibrary(Yt), await e.importLibrary(await w0(t, o), { id: Yt })));
  })();
  return Es.set(e, {
    locale: t,
    promise: s
  }), s;
}
const Ns = /* @__PURE__ */ new WeakMap();
function _0(e, t) {
  let n = Ns.get(e);
  n || Ns.set(e, n = /* @__PURE__ */ new Map());
  const o = n, r = (a) => {
    const s = o.get(a.id);
    if (s) return s;
    const l = (async () => {
      if (e.getLibrary(a.id)) return;
      const d = await Ha(a, `stamp library "${a.id}"`);
      await e.importLibrary(d, { id: a.id });
    })().catch((d) => {
      throw o.delete(a.id), d;
    });
    return o.set(a.id, l), l;
  };
  return Promise.all(t.map(r)).then(() => {
  });
}
const To = typeof indexedDB > "u" ? null : yf("embedpdf-stamps", { storeName: "libraries" }), As = /* @__PURE__ */ new WeakMap(), md = (e) => {
  let t = As.get(e);
  return t || (t = To ? cm(e, To) : Promise.resolve(), As.set(e, t)), t;
};
function x0() {
  const e = Ra(), { libraries: t } = Yc();
  return T(() => {
    md(e).then(() => _0(e, t ?? [])).catch((o) => console.error("[embedpdf] stamp libraries failed:", o));
    const n = [Yt, ...(t ?? []).map((o) => o.id)];
    return To ? lm(e, To, { except: n }) : void 0;
  }, [e]), null;
}
const k0 = 0.5;
function S0(e, t, n) {
  if (e.length === 0) return null;
  if (n >= 500) {
    const o = e.filter((r) => r < t - 1);
    return o.length > 0 ? o[o.length - 1] : null;
  }
  return n <= -500 ? e.find((o) => o > t + 1) ?? e[e.length - 1] : t < e[0] / 2 ? null : e.reduce((o, r) => Math.abs(r - t) < Math.abs(o - t) ? r : o);
}
function Ls(e) {
  const t = Math.max(0, Math.round(e - 40)), n = Math.min(t, Math.round(e * k0));
  return n < t ? [n, t] : [t];
}
const M0 = 'button, a[href], input, select, textarea, [role="tab"], [contenteditable]:not([contenteditable="false"])', Ua = "bg-black/30 transition-opacity duration-200 starting:opacity-0", hd = () => {
}, gd = ge(hd), bd = gd.Provider;
function O0() {
  return q(gd);
}
const P0 = (e, t) => e.composedPath().some((n) => n instanceof Element && n !== t && n.matches('[aria-modal="true"]')), C0 = (e) => Object.fromEntries(Object.entries(e ?? {}).map(([t, n]) => [`data-${t}`, n])), T0 = 8;
function vd({ label: e, onClose: t, size: n = "content", list: o = !1, trapFocus: r = !0, header: a, width: s, part: l, data: d, children: c }) {
  const p = k(null), f = k(null), u = k(null), m = k(t);
  m.current = t;
  const g = k(0), h = k(null), w = () => n === "panel" ? Ls(p.current?.offsetHeight ?? 0) : [u.current?.offsetHeight ?? 0], b = (M, x) => {
    const S = u.current;
    if (!S || x.length === 0) return;
    const O = x[0], E = x[x.length - 1];
    n === "panel" && (S.style.height = `${Math.min(E, Math.max(O, M))}px`);
    const D = Math.max(0, O - M);
    S.style.translate = D > 0 ? `0 ${D}px` : "", f.current && (f.current.style.opacity = D > 0 ? `${Math.max(0, 1 - D / O)}` : "");
  };
  I(() => {
    const M = p.current, x = u.current;
    if (!M || !x) return;
    const S = ad(M, (D) => {
      const K = nd(D, [
        "right",
        "bottom",
        "left"
      ]);
      if (x.style.paddingLeft = K.paddingLeft ?? "", x.style.paddingRight = K.paddingRight ?? "", x.style.paddingBottom = K.paddingBottom ?? "", x.style.maxHeight = `${Math.max(0, M.offsetHeight - 40)}px`, n === "panel" && !h.current) {
        const A = Ls(M.offsetHeight);
        b(A[Math.min(g.current, A.length - 1)], A);
      }
    }), O = r ? Zo(x, { onEscape: () => m.current() }) : null, E = ba(M, (D) => {
      P0(D, x) || m.current();
    });
    return () => {
      E(), O?.release(), S();
    };
  }, []);
  const v = (M) => {
    if (M.pointerType === "mouse" && M.button !== 0 || M.target.closest(M0)) return;
    const x = u.current;
    if (!x) return;
    M.currentTarget.setPointerCapture(M.pointerId);
    const S = x.offsetHeight;
    h.current = {
      pointerId: M.pointerId,
      startY: M.clientY,
      startHeight: S,
      heights: w(),
      samples: [{
        t: M.timeStamp,
        x: M.clientX,
        y: M.clientY
      }],
      height: S
    }, p.current?.setAttribute("data-dragging", "");
  }, _ = (M) => {
    const x = h.current;
    !x || x.pointerId !== M.pointerId || (x.height = x.startHeight - (M.clientY - x.startY), x.samples.push({
      t: M.timeStamp,
      x: M.clientX,
      y: M.clientY
    }), x.samples.length > T0 && x.samples.shift(), b(x.height, x.heights));
  }, P = (M) => {
    const x = h.current;
    if (!x || x.pointerId !== M.pointerId) return;
    h.current = null, p.current?.removeAttribute("data-dragging");
    const S = M.type === "pointercancel", O = S ? 0 : _f(x.samples, M.timeStamp)?.vy ?? 0, E = S ? x.heights[g.current] : S0(x.heights, x.height, O);
    if (E === null) {
      m.current();
      return;
    }
    g.current = Math.max(0, x.heights.indexOf(E)), b(E, x.heights);
  };
  return /* @__PURE__ */ i("div", {
    ref: p,
    ...Ka,
    "data-epdf-layer": "",
    className: `${rd} p-0 open:flex open:flex-col open:justify-end`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      ref: f,
      "aria-hidden": "true",
      className: `absolute inset-0 ${Ua} in-data-dragging:transition-none`,
      onClick: () => m.current()
    }), /* @__PURE__ */ i("div", {
      ref: u,
      role: r ? "dialog" : void 0,
      "aria-modal": r ? !0 : void 0,
      "aria-label": r ? e : void 0,
      part: l,
      ...C0(d),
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
        children: /* @__PURE__ */ i(bd, {
          value: o ? () => m.current() : hd,
          children: c
        })
      })]
    })]
  });
}
const E0 = (e, t) => Mu(e, t, Bm), N0 = [];
function Ga(e) {
  const t = U(_a), n = xe(), o = F(() => e ? ca(e) : null, [e]), r = le(
    () => o ? Su(o, (a) => t.resolveCommand(a, n ?? void 0)) : N0,
    E0
  );
  return F(
    () => r.length === 0 ? null : {
      groups: r,
      execute: (a) => void t.execute(a, { documentId: n ?? void 0 })
    },
    [r, t, n]
  );
}
function Is({
  k: e,
  orientation: t,
  onLength: n,
  children: o
}) {
  const r = k(null);
  return I(
    () => r.current ? Tl(r.current, t, (a) => n(e, a)) : void 0,
    [e, t, n]
  ), /* @__PURE__ */ i("span", { ref: r, style: { display: "inline-flex", flexShrink: 0 }, children: o });
}
function A0({
  name: e,
  k: t,
  orientation: n,
  grow: o,
  onLength: r,
  children: a
}) {
  const s = k(null);
  return I(() => {
    const l = s.current;
    if (!l) return;
    const d = (c) => r(t, c);
    return o ? Mf(l, n, d) : Tl(l, n, d);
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
const L0 = (e) => ({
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
}), Rs = { [Cl]: "" }, I0 = { display: "contents" }, R0 = (e) => ({
  display: "flex",
  flexDirection: e === "vertical" ? "column" : "row",
  alignItems: "center",
  flex: "1 0 auto"
}), wd = An("toolbar-surface"), on = An("toolbar-border"), Wa = An("toolbar-active"), D0 = (e, t, n) => /* @__PURE__ */ i(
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
      background: e.active ? Wa : "transparent",
      border: `1px solid ${on}`,
      borderRadius: 4,
      cursor: e.enabled ? "pointer" : "default",
      opacity: e.enabled ? 1 : 0.4
    },
    children: e.label
  }
);
function $0({ orientation: e }) {
  return /* @__PURE__ */ i(
    "span",
    {
      style: { ...e === "vertical" ? { height: 1 } : { width: 1 }, alignSelf: "stretch", background: "currentColor", opacity: 0.2 }
    }
  );
}
const yd = (e, t) => /* @__PURE__ */ i(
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
      border: `1px solid ${on}`,
      borderRadius: 4,
      background: e ? Wa : "transparent",
      cursor: "pointer"
    },
    children: "⋯"
  }
), z0 = (e) => e === "vertical" ? { top: 0, insetInlineStart: "100%" } : { top: "100%", insetInlineEnd: 0 };
function Va({
  view: e,
  orientation: t
}) {
  const n = k(null), o = k(e.close);
  return o.current = e.close, I(() => {
    const r = n.current;
    if (!e.isOpen || !r) return;
    const a = r.parentElement ?? r, s = Sf(a).find((c) => !r.contains(c)) ?? null, l = ba(a, () => o.current()), d = va(r, { trigger: s, close: () => o.current() });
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
        ...z0(t),
        zIndex: 41,
        minWidth: 200,
        padding: 4,
        background: wd,
        border: `1px solid ${on}`,
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)"
      },
      children: e.sections.map((r, a) => /* @__PURE__ */ i(R, { children: [
        a > 0 && /* @__PURE__ */ i("div", { style: { height: 1, background: on, margin: "4px 0" } }),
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
function F0({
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
          border: `1px solid ${on}`,
          background: wd
        },
        children: e.commands.map((o) => /* @__PURE__ */ i("option", { value: o.id, disabled: !o.enabled, children: o.label }, o.id))
      }
    );
  }
  return /* @__PURE__ */ i(B0, { view: e, orientation: t });
}
function B0({
  view: e,
  orientation: t
}) {
  const [n, o] = C(!1);
  return /* @__PURE__ */ i("span", { style: { position: "relative", display: "inline-flex" }, children: [
    yd(n, () => o((r) => !r)),
    /* @__PURE__ */ i(
      Va,
      {
        view: Nn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function K0({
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
          border: `1px solid ${on}`,
          borderRadius: 4,
          // A hint that the active item is in here.
          background: n || r ? Wa : "transparent",
          cursor: "pointer"
        },
        children: "▾"
      }
    ),
    /* @__PURE__ */ i(
      Va,
      {
        view: Nn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function j0({
  bar: e,
  orientation: t = "horizontal",
  gap: n = 8,
  separatorWidth: o = 1,
  "aria-label": r,
  className: a,
  style: s,
  renderCommand: l = D0,
  renderCustom: d,
  renderCollapsed: c,
  renderGroupTrigger: p,
  renderSeparator: f,
  renderOverflowTrigger: u = yd,
  renderOverflowMenu: m
}) {
  const g = dt(), h = U(_a), w = xe(), b = t === "vertical", [, v] = St((N) => N + 1, 0);
  T(() => g.subscribe(v), [g]);
  const _ = k(null), [P, M] = C(0);
  I(
    () => _.current ? xf(_.current, t, M) : void 0,
    [t]
  );
  const [x] = C(Of), [, S] = St((N) => N + 1, 0), O = F(
    () => (N, ie) => {
      x.report(t, N, ie) && S();
    },
    [x, t]
  ), E = k(null);
  I(() => {
    const N = _.current;
    if (!N) return;
    const ie = kf(N, t);
    return E.current = ie, () => {
      ie.detach(), E.current = null;
    };
  }, [t]), I(() => E.current?.refresh());
  const D = (N) => h.resolveCommand(N, w ?? void 0), K = (N) => void h.execute(N, { documentId: w ?? void 0 }), A = F(() => ca(e), [e]), B = Ou({
    bar: A,
    resolve: D,
    unregistered: Km,
    execute: K,
    menuTarget: (N) => h.getMenuTarget(N),
    metrics: x.metrics(t, n, o),
    measureKey: xi,
    containerLength: P,
    orientation: t
  }), [de, Me] = C(!1);
  T(() => {
    B.hasOverflow || Me(!1);
  }, [B.hasOverflow]);
  const te = (N) => N.kind === "custom" && !d?.[N.name], Le = (N, ie) => {
    switch (N.kind) {
      case "command":
        return l(N.command, N.variant, N.run);
      case "custom": {
        const we = () => N.terminal ? l(N.terminal, "icon", N.runTerminal) : null, Oe = d?.[N.name];
        if (Oe) {
          const Ct = Oe(N.variant, {
            layer: ie,
            measure: (Tt) => O(N.measureKey, Tt)
          });
          return Ct === void 0 ? we() : Ct;
        }
        return ie === "measure" ? null : /* @__PURE__ */ i(
          A0,
          {
            name: N.name,
            k: N.measureKey,
            orientation: t,
            grow: N.grow,
            onLength: O,
            children: we()
          }
        );
      }
      case "collapsed": {
        const we = c?.(N.view);
        return we === void 0 ? /* @__PURE__ */ i(F0, { view: N.view, orientation: t }) : we;
      }
      case "disclosure": {
        const we = p?.(N.view);
        return we === void 0 ? /* @__PURE__ */ i(K0, { view: N.view, orientation: t }) : we;
      }
    }
  }, pn = (N) => N.groups.map((ie, we) => /* @__PURE__ */ i(R, { children: [
    we > 0 && (f ? f() : /* @__PURE__ */ i($0, { orientation: t })),
    ie.parts.map((Oe) => /* @__PURE__ */ i(
      "span",
      {
        ...Rs,
        style: Oe.kind === "custom" && Oe.grow ? R0(t) : I0,
        children: Le(Oe, "live")
      },
      Oe.key
    ))
  ] }, ie.id)), Pt = (N) => ({
    display: "flex",
    flexDirection: b ? "column" : "row",
    alignItems: "center",
    gap: n,
    flex: N.grows ? "1 0 auto" : "0 0 auto",
    ...N.spacing === "balance" ? b ? { marginTop: "auto", marginBottom: "auto" } : { marginLeft: "auto", marginRight: "auto" } : N.spacing === "gap" ? b ? { marginTop: n } : { marginInlineStart: n } : null
  }), ot = {
    sections: B.overflow,
    isOpen: de,
    close: () => Me(!1),
    resolve: D,
    execute: K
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
        B.sections.map((N) => /* @__PURE__ */ i("div", { style: Pt(N), children: [
          pn(N),
          N.name === "end" && B.hasOverflow && /* @__PURE__ */ i("span", { ...Rs, style: { position: "relative", display: "inline-flex" }, children: [
            u(de, () => Me((ie) => !ie)),
            m ? m(ot) : /* @__PURE__ */ i(Va, { view: ot, orientation: t })
          ] })
        ] }, N.name)),
        /* @__PURE__ */ i("div", { "aria-hidden": !0, ...Ia, style: L0(t), children: [
          B.measured.filter((N) => !te(N)).map((N) => {
            const ie = Le(N, "measure");
            return N.kind === "custom" && ie === null ? null : /* @__PURE__ */ i(
              Is,
              {
                k: N.measureKey,
                orientation: t,
                onLength: O,
                children: ie
              },
              N.measureKey
            );
          }),
          /* @__PURE__ */ i(
            Is,
            {
              k: xi.overflowTrigger,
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
const _d = {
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
  signatures: ["signing", "checking"],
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
}, H0 = [
  "forms.building",
  "redaction",
  "measurement",
  "snapshots"
], xd = [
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
], qr = (e, t) => e === t || e.startsWith(`${t}.`), U0 = (e) => xd.every(e), G0 = {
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
}, W0 = {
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
function Ds(e, t) {
  const n = Object.keys(e), o = n.filter((r) => !t.some((a) => qr(r, a)));
  return o.length === n.length ? !0 : o.length === 0 ? !1 : o.flatMap((r) => e[r]);
}
const V0 = (e) => _d[e] ?? [];
function q0(e) {
  if (!e) return [];
  const t = e === !0 ? [] : e.except, n = [], o = (r) => {
    if (t.some((s) => qr(r, s))) return;
    const a = V0(r);
    if (a.length === 0 || !t.some((s) => qr(s, r))) {
      n.push(r);
      return;
    }
    for (const s of a) o(`${r}.${s}`);
  };
  for (const r of xd) o(r);
  return n;
}
const qa = (e) => {
  const t = e.indexOf(".");
  return t < 0 ? [e, void 0] : [e.slice(0, t), e.slice(t + 1)];
};
function kd(e) {
  const t = new Map(Object.entries(_d).map(([n, o]) => [n, [...o]]));
  for (const n of e) {
    const [o, r] = qa(n), a = t.get(o) ?? [];
    r !== void 0 && !a.includes(r) && a.push(r), t.set(o, a);
  }
  return t;
}
function Sd({ features: e, disable: t, readOnly: n }, o) {
  const r = kd(o), a = /* @__PURE__ */ new Map(), s = (c) => {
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
      const [m, g] = qa(f), h = s(m);
      if (g !== void 0) {
        h.parts.set(g, u);
        continue;
      }
      h.on = u;
      for (const w of h.parts.keys()) h.parts.set(w, u);
    }
  }, d = (c) => c.map((p) => [p, !1]);
  return l(d(H0)), l(d((t ?? []).filter((c) => !c.includes(":")))), l(Object.entries(e ?? {}).filter((c) => typeof c[1] == "boolean")), l(d(q0(n))), [...r.keys(), ...a.keys()].filter((c, p, f) => f.indexOf(c) === p && a.has(c)).flatMap((c) => {
    const { on: p, parts: f } = a.get(c), u = [...f].filter(([, m]) => !m);
    return !p && u.length === f.size ? [c] : u.map(([m]) => `${c}.${m}`);
  });
}
function Y0(e, t) {
  const n = kd(t);
  return Object.keys(e ?? {}).filter((o) => {
    const [r, a] = qa(o), s = n.get(r);
    return !s || a !== void 0 && !s.includes(a);
  });
}
function X0(e, t = []) {
  const n = new Set((e.disable ?? []).filter((o) => o.includes(":")));
  return {
    disabledCategories: Sd(e, t),
    disabledCommands: [...n]
  };
}
function Z0(e, t = []) {
  const n = Sd(e, t);
  return {
    editable: Ds(G0, n),
    fillable: Ds(W0, n)
  };
}
function $s(e, t) {
  return e === !0 ? t : t === !0 ? e : e === !1 || t === !1 ? !1 : e.filter((n) => t.includes(n));
}
const zs = (e, t) => typeof e == "boolean" || typeof t == "boolean" ? e === t : e.length === t.length && e.every((n, o) => n === t[o]);
function J0() {
  const e = ee(), t = vb(W(ct, (r) => r.getCurrentPage())), n = et("measurement"), o = ye({ label: e("measurement.title") });
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    part: Pe(n.isOpen),
    className: ze(n.isOpen),
    "aria-pressed": n.isOpen,
    onClick: () => n.toggle(),
    children: /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [/* @__PURE__ */ i(X, {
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
function Q0() {
  const e = ee(), { files: t } = xc();
  return /* @__PURE__ */ i("span", {
    className: "text-fg-muted whitespace-nowrap text-xs",
    children: e("attachments.count", { params: { count: t.length } })
  });
}
const Ya = ge(null);
function e1({ children: e }) {
  const t = xe() ?? "", [n, o] = C(() => /* @__PURE__ */ new Map()), r = Ve((l) => o((d) => new Map(d).set(t, l)), [t]), a = n.get(t) ?? "", s = F(() => [a, r], [a, r]);
  return /* @__PURE__ */ i(Ya.Provider, {
    value: s,
    children: e
  });
}
const t1 = ["", () => {
}];
function tk() {
  return q(Ya) ?? t1;
}
function n1({ variant: e }) {
  const t = ee(), n = q(Ya);
  if (!n) return null;
  const [o, r] = n;
  return /* @__PURE__ */ i("div", {
    className: `relative ${e === "narrow" ? "w-24" : "w-36"}`,
    children: [/* @__PURE__ */ i("div", {
      className: "text-fg-muted pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2",
      children: /* @__PURE__ */ i(X, {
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
function o1(e) {
  const t = e.listCurrentPages().map((n) => n.index + 1);
  return t.length ? {
    first: Math.min(...t),
    last: Math.max(...t)
  } : null;
}
const r1 = (e, t) => e?.first === t?.first && e?.last === t?.last;
function a1() {
  const e = ee(), t = Q(ct), n = tn((P) => P.currentPageIndex + 1), o = tn((P) => P.pageCount), r = ae(ct, o1, null, r1), a = r !== null && r.last > r.first, s = a ? r.first : n, [l, d] = C(null), c = k(null), p = k(null), f = k(!1), u = l !== null, m = ye({ label: e("pageNumber.goToPage") }), g = m.trigger.ref, h = Ve((P) => {
    p.current = P, g(P);
  }, [g]);
  if (I(() => {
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
    }) : /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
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
function i1() {
  const e = ee(), t = Ra(), { standard: n, quick: o } = Yc(), { locale: r } = So(), a = Ec(), s = xe(), l = ae(Bo, (u) => u.getActiveToolId(), null), d = mb((u) => u.armedAsset?.id ?? null), c = (o ?? []).map(b0), p = c.some((u) => u.startsWith(`${Yt}:`));
  T(() => {
    p && md(t).then(() => y0(t, v0(r), n)).catch((u) => console.error("[embedpdf] quick stamps failed:", u));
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
    children: f.map((u) => /* @__PURE__ */ i(s1, {
      asset: u,
      active: l === "stamp" && d === u.id,
      onArm: () => void t.armAsset(u.id).catch((m) => console.error("[embedpdf] arm failed", m))
    }, u.id))
  });
}
function s1({ asset: e, active: t, onArm: n }) {
  const o = gb(e.id), r = ye({
    label: e.label,
    labelShown: !o
  });
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...r.trigger,
    type: "button",
    onClick: n,
    "aria-label": e.label,
    "aria-pressed": t,
    part: Pe(t),
    className: ze(t, !0),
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
function l1(e) {
  return e.canCreate() ? !0 : e.list().some(({ ref: t }) => e.canUpdate(t) || e.canDelete(t));
}
function c1(e, t) {
  return e.canDesign() ? !0 : e.list().some((n) => n.kind === "signature" ? t?.canSign(n.ref) ?? !1 : e.canFill(n.ref));
}
function d1() {
  const e = Q(_e) !== null, t = Q(an), n = ae(_e, l1, !1), o = ae(Bt, (s) => c1(s, t), !1), r = ae(Go, (s) => s.canEdit(), !1), a = ae(ht, (s) => s.canApply(), !1);
  return e && !n && !o && !r && !a;
}
function u1({ compact: e = !1 }) {
  const t = ee(), n = Se();
  Kb((a) => a.disabledCategories);
  const o = U0((a) => n.isCategoryDisabled(a)), r = d1();
  return !o && !r ? null : /* @__PURE__ */ i(Jo, {
    content: { label: t(o ? "viewOnly.turnedOff" : "viewOnly.notAllowed") },
    children: (a) => /* @__PURE__ */ i("span", {
      ...a,
      className: "bg-hover text-fg-secondary flex h-7 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
      children: [/* @__PURE__ */ i(X, {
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
const p1 = {
  orientation: "data-orientation",
  edge: "data-edge",
  variant: "data-variant",
  size: "data-size"
}, f1 = (e) => e === "float-top" || e === "float-bottom" ? "float" : e;
function m1(e, t) {
  for (const [n, o] of Object.entries(p1)) {
    const r = t[n];
    r === null ? e.removeAttribute(o) : e.getAttribute(o) !== r && e.setAttribute(o, r);
  }
}
const h1 = (e) => e.parentElement ?? e.getRootNode().host ?? null;
function Md() {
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
      for (let r = o; r; r = h1(r)) {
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
const Od = ge(Md()), g1 = Od.Provider;
function Pd() {
  return q(Od);
}
const Cd = {
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0
}, b1 = {
  ...Cd,
  flexGrow: 1
};
function v1({ id: e, variant: t, orientation: n, grow: o = !1, measure: r, children: a }) {
  const s = k(null), l = ja(), { size: d } = ut(), c = Pd(), p = k(r);
  p.current = r;
  const f = k(null), u = t !== null;
  return I(() => {
    const m = s.current;
    if (!m) return;
    const g = n === "vertical" ? "height" : "width", h = () => p.current(o ? Pf(m, n) : m.getBoundingClientRect()[g]);
    u || h();
    const w = new ResizeObserver(h);
    return w.observe(m), f.current = w, () => {
      w.disconnect(), f.current = null;
    };
  }, [
    n,
    u,
    o
  ]), I(() => {
    const m = s.current, g = f.current;
    !m || !g || (g.unobserve(m), g.observe(m));
  }, [t]), I(() => {
    const m = s.current;
    if (!m) return;
    const g = {
      orientation: n,
      edge: f1(l),
      variant: t,
      size: d
    }, h = () => {
      for (const w of m.assignedElements())
        m1(w, g), c.set(w, l);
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
    style: o ? b1 : Cd,
    children: a
  });
}
const Td = 4, w1 = { popover: "manual" }, y1 = '[role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]', Ed = '[inert], [aria-hidden="true"]', Yr = ge(!1), Sn = (e) => [...e.querySelectorAll(y1)].filter((t) => t.closest('[role="menu"]') === e), Nd = (e) => e?.getAttribute("aria-label") || e?.textContent?.trim() || void 0, Ad = (e, t) => [...e.querySelectorAll("[aria-haspopup]")].find((n) => !t.contains(n)) ?? null;
function _1(e, t) {
  const n = Co(e), o = e.closest('[role="menu"]'), r = o ? Co(o) : n, a = t.clientTop + parseFloat(getComputedStyle(t).paddingTop || "0");
  return {
    x: r.x,
    y: n.y - a,
    width: r.width,
    height: n.height
  };
}
function x1(e, t, n, o) {
  const r = Pl(e, "client");
  r && (e.style.maxHeight = `${Math.max(0, r.height - 2 * Td)}px`, ud(e, t, n, o));
}
function k1(e, t, n) {
  const { nested: o, close: r } = n, a = Ad(t, e), s = ga(t), l = n.placement(s), d = Nd(a);
  d && e.setAttribute("aria-label", d), typeof e.showPopover == "function" && e.showPopover();
  const c = () => x1(e, o ? _1(t, e) : Co(t), l, o ? 0 : Td);
  c();
  const p = new ResizeObserver(c);
  p.observe(e), p.observe(t);
  const f = Fo(c), u = ba(e, (w) => {
    (!a || !w.composedPath().includes(a)) && r();
  }), m = va(e, {
    trigger: a,
    close: r,
    items: () => Sn(e)
  }), g = cd(s), h = (w) => {
    const b = w.target, v = !w.defaultPrevented, _ = b.getAttribute("aria-haspopup") === "menu";
    if (v && w.key === g.open && _ && Sn(e).includes(b))
      if (w.preventDefault(), b.getAttribute("aria-expanded") !== "true") b.click();
      else {
        const P = b.parentElement?.querySelector('[role="menu"]');
        P && Sn(P)[0]?.focus();
      }
    else v && w.key === g.close && o && (w.preventDefault(), r(), a?.focus());
    o && w.key !== "Tab" && w.stopPropagation();
  };
  return e.addEventListener("keydown", h), () => {
    e.removeEventListener("keydown", h), m(), u(), f(), p.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function Bn(e) {
  const t = k(null), [n, o] = C(!1), r = ut().size === "compact";
  return I(() => {
    const a = t.current?.parentElement;
    a && !a.closest(Ed) && o(!0);
  }, []), n ? r ? /* @__PURE__ */ i(O1, { ...e }) : /* @__PURE__ */ i(S1, { ...e }) : /* @__PURE__ */ i("span", {
    ref: t,
    hidden: !0
  });
}
function S1({ children: e, onClose: t, align: n = "start" }) {
  const o = k(null), r = ja(), a = q(Yr), s = k(t);
  return s.current = t, I(() => {
    const l = o.current, d = l?.parentElement;
    if (!(!l || !d))
      return k1(l, d, {
        placement: (c) => a ? ld(c) : sd(r, c, n, r === "selection" ? dd(d) : void 0),
        nested: a,
        close: () => s.current()
      });
  }, []), /* @__PURE__ */ i("div", {
    ref: o,
    ...w1,
    role: "menu",
    part: "menu",
    className: "border-border-subtle bg-elevated text-fg z-50 overflow-y-auto rounded-lg border shadow-xl",
    style: {
      position: "fixed",
      right: "auto",
      bottom: "auto",
      margin: 0
    },
    children: /* @__PURE__ */ i(Yr.Provider, {
      value: !0,
      children: e
    })
  });
}
const Ld = ge(null);
function M1(e) {
  const t = e.closest("[data-epdf-layer]"), n = t?.parentElement;
  return t && n ? Ad(n, t) : null;
}
function O1({ children: e, onClose: t }) {
  const [n, o] = C([]), r = k(n);
  r.current = n;
  const a = k(null), s = k(t);
  s.current = t;
  const l = (c) => o([...r.current, c]), d = () => {
    const c = r.current;
    c.length !== 0 && (a.current = c[c.length - 1].opener, o(c.slice(0, -1)));
  };
  return I(() => {
    a.current?.focus(), a.current = null;
  }, [n]), /* @__PURE__ */ i(vd, {
    label: "",
    onClose: t,
    trapFocus: !1,
    children: /* @__PURE__ */ i(Ld.Provider, {
      value: l,
      children: /* @__PURE__ */ i("div", {
        className: "grid",
        children: [/* @__PURE__ */ i(Fs, {
          covered: n.length > 0,
          close: () => s.current(),
          children: e
        }), n.map((c, p) => /* @__PURE__ */ i(Fs, {
          covered: p < n.length - 1,
          close: d,
          opener: c.opener,
          label: c.label,
          onBack: d,
          children: /* @__PURE__ */ i(Za, {
            menuId: c.menuId,
            onRun: c.onRun
          })
        }, p))]
      })
    })
  });
}
function Fs({ covered: e, close: t, opener: n, label: o, onBack: r, children: a }) {
  const s = ee(), l = k(null), d = k({
    close: t,
    onBack: r
  });
  return d.current = {
    close: t,
    onBack: r
  }, I(() => {
    const c = l.current;
    if (!c) return;
    const p = n ?? M1(c), f = o ?? Nd(p);
    f && c.setAttribute("aria-label", f);
    const u = va(c, {
      trigger: p,
      close: () => d.current.close(),
      items: () => Sn(c),
      initialFocus: "none"
    });
    queueMicrotask(() => {
      c.isConnected && !c.inert && Sn(c).find((h) => !Cf(h))?.focus();
    });
    const m = cd(ga(c)), g = (h) => {
      if (h.defaultPrevented) return;
      const w = h.target;
      h.key === m.open && w.getAttribute("aria-haspopup") === "menu" ? (h.preventDefault(), w.click()) : h.key === m.close && d.current.onBack && (h.preventDefault(), d.current.onBack());
    };
    return c.addEventListener("keydown", g), () => {
      c.removeEventListener("keydown", g), u();
    };
  }, []), I(() => {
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
        className: Xa,
        children: [/* @__PURE__ */ i(X, {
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
    }), /* @__PURE__ */ i(Yr.Provider, {
      value: !0,
      children: a
    })]
  });
}
const Bs = /* @__PURE__ */ new WeakMap();
function Mr(e) {
  let t = Bs.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Bs.set(e, t)), t;
}
function Qo({ menuId: e, className: t = "relative inline-flex", children: n }) {
  const o = Q(H), r = Gb((c) => c.openMenus.includes(e)), a = k(null), [, s] = St((c) => c + 1, 0), l = o ? Mr(o).get(e) : void 0, d = r && l !== void 0 && l === a.current;
  return I(() => {
    const c = a.current;
    if (!o || !c) return;
    const p = Mr(o), f = p.get(e);
    if (!r) {
      f === c && p.delete(e);
      return;
    }
    !f?.isConnected && !c.closest(Ed) && (p.set(e, c), s());
  }), /* @__PURE__ */ i("span", {
    ref: a,
    className: t,
    onClickCapture: (c) => {
      const p = c.target, f = p.closest("[aria-haspopup]") && !p.closest('[role="menu"]');
      o && a.current && f && Mr(o).set(e, a.current);
    },
    children: [n(d), d && /* @__PURE__ */ i(Bn, {
      onClose: () => o?.closeMenu(e),
      children: /* @__PURE__ */ i(Za, {
        menuId: e,
        onRun: () => o?.closeMenu(e)
      })
    })]
  });
}
const Id = (e) => {
  const t = e.filter((o) => !o.menu), n = t.filter((o) => o.active).length;
  return n === 0 ? "none" : n === 1 && t.length > 1 ? "radio" : "checkbox";
}, P1 = {
  none: "menuitem",
  radio: "menuitemradio",
  checkbox: "menuitemcheckbox"
}, Rd = "flex w-full items-center gap-3 rounded-md px-2.5 py-1.5 text-start text-sm outline-none transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-40", Xa = `${Rd} text-fg-secondary hover:bg-hover focus-visible:bg-hover aria-disabled:hover:bg-transparent`, C1 = `${Rd} bg-selected text-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2`, Dd = (e) => ye(e.enabled ? null : {
  label: e.label,
  reason: e.disabledReason,
  labelShown: !0
}, { inMenu: !0 });
function Kn({ command: e, choice: t, onSelect: n }) {
  const o = t !== "none" && e.active, [r] = e.shortcuts, a = Dd(e);
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    tabIndex: -1,
    role: P1[t],
    "aria-checked": t === "none" ? void 0 : e.active,
    "aria-disabled": e.enabled ? void 0 : !0,
    part: o ? "menu-item menu-item-active" : "menu-item",
    onClick: () => {
      e.enabled && n();
    },
    className: o ? C1 : Xa,
    children: [
      e.icon && /* @__PURE__ */ i(X, {
        name: e.icon,
        size: 16,
        accent: e.iconAccent,
        className: `${o ? "text-accent" : "text-fg-muted"} ${nn(e.icon)}`
      }),
      /* @__PURE__ */ i("span", {
        className: "flex-1 truncate",
        children: e.label
      }),
      r && /* @__PURE__ */ i("span", {
        className: "text-fg-muted ms-4 text-xs [font-variant-emoji:text]",
        children: Dc(r)
      })
    ]
  }), a.element] });
}
function $d({ command: e, menuId: t, onRun: n }) {
  const [o, r] = C(!1), a = q(Ld), s = Dd(e);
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
        className: `${Xa} ${o ? "bg-hover" : ""}`,
        children: [
          e.icon && /* @__PURE__ */ i(X, {
            name: e.icon,
            size: 16,
            accent: e.iconAccent,
            className: `text-fg-muted ${nn(e.icon)}`
          }),
          /* @__PURE__ */ i("span", {
            className: "flex-1 truncate",
            children: e.label
          }),
          /* @__PURE__ */ i(X, {
            name: "chevronRight",
            size: 16,
            className: "text-fg-muted rtl:-scale-x-100"
          })
        ]
      }),
      s.element,
      o && /* @__PURE__ */ i(Bn, {
        onClose: () => r(!1),
        children: /* @__PURE__ */ i(Za, {
          menuId: t,
          onRun: n
        })
      })
    ]
  });
}
function T1({ commandId: e, choice: t, onRun: n }) {
  const o = Ee(e);
  return o.visible ? o.menu ? /* @__PURE__ */ i($d, {
    command: o,
    menuId: o.menu,
    onRun: n
  }) : /* @__PURE__ */ i(Kn, {
    command: o,
    choice: t,
    onSelect: () => {
      o.run(), n?.();
    }
  }) : null;
}
function zd({ title: e, first: t, children: n }) {
  const o = Je();
  return /* @__PURE__ */ i(R, { children: [!t && /* @__PURE__ */ i("div", {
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
const E1 = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function Za({ menuId: e, onRun: t }) {
  const n = ee(), o = Bv(e), r = Se(), a = xe() ?? void 0, s = le(() => (o ?? []).map((d) => {
    const c = d.items.map((p) => r.resolveCommand(p, a)).filter((p) => p?.visible === !0);
    return c.length === 0 ? null : Id(c);
  }), E1);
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
    children: l.map(({ section: d, choice: c }, p) => /* @__PURE__ */ i(zd, {
      first: p === 0,
      title: d.title ?? (d.titleKey ? n(d.titleKey) : void 0),
      children: d.items.map((f) => /* @__PURE__ */ i(T1, {
        commandId: f,
        choice: c,
        onRun: t
      }, f))
    }, p))
  });
}
function er({ view: e, align: t }) {
  const n = ee();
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
      choice: r.role === "radio" ? "radio" : Id(a.map(({ command: s }) => s))
    };
  });
  return /* @__PURE__ */ i(Bn, {
    onClose: e.close,
    align: t,
    children: /* @__PURE__ */ i("div", {
      className: "min-w-56 p-1",
      children: o.map(({ section: r, rows: a, choice: s }, l) => /* @__PURE__ */ i(zd, {
        first: l === 0,
        title: r.labelKey ? n(r.labelKey) : void 0,
        children: a.map(({ row: d, command: c }) => d.kind === "submenu" ? /* @__PURE__ */ i($d, {
          command: c,
          menuId: d.menu,
          onRun: e.close
        }, d.command) : /* @__PURE__ */ i(Kn, {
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
const Ks = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-md p-[5px] transition-colors", N1 = "hover:bg-hover hover:ring hover:ring-accent", A1 = "border-none bg-selected text-accent shadow ring ring-accent", L1 = "cursor-not-allowed opacity-50 hover:bg-transparent hover:ring-0", I1 = "bg-accent text-on-accent hover:bg-accent-hover", R1 = "border-none bg-accent-active text-on-accent shadow", D1 = "cursor-not-allowed opacity-50 hover:bg-accent";
function ze(e, t = !0, n) {
  return n === "primary" ? `${Ks} ${e ? R1 : I1} ${t ? "" : D1}` : `${Ks} ${e ? A1 : N1} ${t ? "" : L1}`;
}
const Pe = (e, t) => [
  "toolbar-button",
  t === "primary" ? "toolbar-button-primary" : null,
  e ? "toolbar-button-active" : null
].filter(Boolean).join(" "), tr = (e) => `toolbar toolbar-${e}`, Fd = (e) => e ? "mode-tab mode-tab-active" : "mode-tab", $1 = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-none border-b-2 px-2 py-1 text-sm transition-colors hover:bg-transparent hover:border-b-fg-muted", z1 = "border-b-accent text-accent hover:border-b-accent", F1 = "border-b-transparent", Bd = (e, t = !0) => `${$1} ${e ? z1 : F1} ${t ? "" : "cursor-not-allowed opacity-50"}`;
function Xt(e, t = !1) {
  const [n] = e.shortcuts;
  return {
    label: e.label,
    shortcut: n === void 0 ? null : Dc(n),
    reason: e.enabled ? null : e.disabledReason ?? null,
    labelShown: t
  };
}
function nr({ cmd: e, variant: t, run: n, emphasis: o }) {
  const r = t === "label", a = ye(Xt(e, r || t === "icon+label" || !e.icon)), s = (l) => /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    onClick: n,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? l : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? l : void 0,
    "aria-label": e.label,
    part: r ? Fd(l) : Pe(l, o),
    className: r ? Bd(l, e.enabled) : `${ze(l, e.enabled, o)} ${o === "primary" && t === "icon+label" ? "px-2.5" : ""}`,
    children: r ? /* @__PURE__ */ i("span", {
      className: "whitespace-nowrap px-1",
      children: e.label
    }) : t === "icon+label" ? /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [e.icon && /* @__PURE__ */ i(X, {
        name: e.icon,
        size: 20,
        accent: e.iconAccent,
        className: `me-1.5 shrink-0 ${nn(e.icon)}`
      }), /* @__PURE__ */ i("span", { children: e.label })]
    }) : e.icon ? /* @__PURE__ */ i(X, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: nn(e.icon)
    }) : /* @__PURE__ */ i("span", {
      className: "text-sm",
      children: e.label
    })
  }), a.element] });
  return e.menu ? /* @__PURE__ */ i(Qo, {
    menuId: e.menu,
    children: s
  }) : s(e.active);
}
const Or = {
  [Cl]: "",
  className: "contents"
};
function B1() {
  const e = ee(), t = Se(), n = Ee("zoom:in"), o = Ee("zoom:out"), r = Ee("menu:zoom"), a = ye(Xt(n)), s = ye(Xt(o)), l = ye(Xt(r)), d = Q(H), c = Q(ct), p = ae(ct, (h) => h.getZoomLevel(), 1), f = Math.round((p ?? 1) * 100), [u, m] = C(String(f));
  T(() => m(String(f)), [f]);
  const g = (h) => {
    h.preventDefault();
    const w = parseFloat(u);
    !isNaN(w) && w > 0 && c?.zoomTo({ level: w / 100 });
  };
  return /* @__PURE__ */ i(Qo, {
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
          ...Or,
          children: [/* @__PURE__ */ i("button", {
            ...l.trigger,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": h,
            "aria-label": r.label,
            part: Pe(!1),
            className: ze(!1),
            onClick: () => d?.toggleMenu("zoom"),
            children: /* @__PURE__ */ i(X, {
              name: "chevronDown",
              size: 20
            })
          }), l.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Or,
          children: [/* @__PURE__ */ i("button", {
            ...s.trigger,
            type: "button",
            "aria-label": o.label,
            disabled: !o.enabled,
            part: Pe(!1),
            className: ze(!1, o.enabled),
            onClick: () => t.execute("zoom:out"),
            children: /* @__PURE__ */ i(X, {
              name: "zoomOut",
              size: 20
            })
          }), s.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Or,
          children: [/* @__PURE__ */ i("button", {
            ...a.trigger,
            type: "button",
            "aria-label": n.label,
            disabled: !n.enabled,
            part: Pe(!1),
            className: ze(!1, n.enabled),
            onClick: () => t.execute("zoom:in"),
            children: /* @__PURE__ */ i(X, {
              name: "zoomIn",
              size: 20
            })
          }), a.element]
        })
      ]
    })
  });
}
function K1() {
  const e = Q(H), t = Ee("menu:zoom"), n = ye(Xt(t));
  return /* @__PURE__ */ i(Qo, {
    menuId: "zoom",
    children: (o) => /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
      ...n.trigger,
      type: "button",
      "aria-label": t.label,
      "aria-haspopup": "menu",
      "aria-expanded": o,
      part: Pe(o),
      className: ze(o),
      onClick: () => e?.toggleMenu("zoom"),
      children: /* @__PURE__ */ i(X, {
        name: "zoomIn",
        size: 20
      })
    }), n.element] })
  });
}
function j1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.some((r) => r.active);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((r) => !r),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: e.id === "modes" ? Fd(o) : Pe(t),
      className: Bd(o),
      children: /* @__PURE__ */ i(X, {
        name: "chevronDown",
        size: 18
      })
    }), /* @__PURE__ */ i(er, { view: Nn(e, t, () => n(!1)) })]
  });
}
function H1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.find((a) => a.active) ?? e.commands[0], r = !!(o?.active && o.id !== yl);
  return /* @__PURE__ */ i("div", {
    style: { width: 100 },
    className: "relative",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((a) => !a),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: Pe(t),
      className: "bg-surface hover:bg-hover flex w-full cursor-pointer appearance-none items-center rounded-md py-1.5 pe-2 ps-3 text-[13px] transition-colors",
      children: [/* @__PURE__ */ i("span", {
        className: `min-w-0 flex-1 truncate text-start ${r ? "text-accent" : "text-fg"}`,
        children: o?.label
      }), /* @__PURE__ */ i(X, {
        name: "chevronDown",
        size: 16,
        className: r ? "text-accent" : "text-fg-secondary"
      })]
    }), /* @__PURE__ */ i(er, { view: Nn(e, t, () => n(!1)) })]
  });
}
function U1({ view: e }) {
  const t = ee(), [n, o] = C(!1), r = e.commands.find((l) => l.active) ?? e.commands[0], a = e.labelKey ? t(e.labelKey) : r?.label, s = ye(a ? {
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
        part: Pe(n),
        className: ze(n),
        children: [r?.icon ? /* @__PURE__ */ i(X, {
          name: r.icon,
          size: 20,
          accent: r.iconAccent,
          className: nn(r.icon)
        }) : /* @__PURE__ */ i("span", {
          className: "whitespace-nowrap px-1 text-sm",
          children: a
        }), /* @__PURE__ */ i(X, {
          name: "chevronDown",
          size: 14,
          className: "text-fg-secondary"
        })]
      }),
      s.element,
      /* @__PURE__ */ i(er, { view: Nn(e, n, () => o(!1)) })
    ]
  });
}
function G1({ view: e }) {
  return /* @__PURE__ */ i(er, {
    view: e,
    align: "end"
  });
}
function W1({ isOpen: e, toggle: t }) {
  const n = ee()("demo.more"), o = ye({ label: n });
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    "aria-haspopup": "menu",
    "aria-expanded": e,
    "aria-label": n,
    part: Pe(e),
    className: ze(e),
    children: /* @__PURE__ */ i(X, {
      name: "dots",
      size: 20
    })
  }), o.element] });
}
const Kd = (e) => [
  ...e.sections.start ?? [],
  ...e.sections.center ?? [],
  ...e.sections.end ?? []
].flatMap((t) => t.items);
function V1(e) {
  return Kd(e).filter((t) => typeof t == "object" && "slot" in t);
}
function jd(e) {
  return new Set(Kd(e).flatMap((t) => typeof t == "object" && "command" in t && t.emphasis === "primary" ? [t.command] : []));
}
function q1({ commandId: e }) {
  const t = Ee(e);
  return t.visible ? /* @__PURE__ */ i(nr, {
    cmd: t,
    variant: "icon",
    run: () => void t.run()
  }) : null;
}
function Ja({ bar: e, orientation: t = "horizontal", gap: n = 8, className: o }) {
  const r = t === "vertical", a = F(() => jd(e), [e]), s = {
    "measurement-scale": () => /* @__PURE__ */ i(J0, {}),
    zoom: (l) => l === "button" || r ? /* @__PURE__ */ i(K1, {}) : /* @__PURE__ */ i(B1, {}),
    "quick-stamps": () => /* @__PURE__ */ i(i1, {}),
    "page-number": () => /* @__PURE__ */ i(a1, {}),
    "view-only": (l) => /* @__PURE__ */ i(u1, { compact: l === "icon" || r }),
    "outline-filter": (l) => /* @__PURE__ */ i(n1, { variant: l }),
    "attachments-count": () => /* @__PURE__ */ i(Q0, {})
  };
  return /* @__PURE__ */ i(j0, {
    bar: e,
    orientation: t,
    gap: n,
    separatorWidth: 1,
    className: o,
    renderCommand: (l, d, c) => /* @__PURE__ */ i(nr, {
      cmd: l,
      variant: d,
      run: c,
      emphasis: a.has(l.id) ? "primary" : void 0
    }),
    renderCustom: {
      ...Object.fromEntries(V1(e).filter((l) => !Object.prototype.hasOwnProperty.call(s, l.slot)).map((l) => [l.slot, (d, c) => c.layer === "measure" ? null : /* @__PURE__ */ i(v1, {
        id: l.slot,
        variant: l.variants ? d : null,
        orientation: t,
        grow: l.grow === !0,
        measure: c.measure,
        children: l.terminal ? /* @__PURE__ */ i(q1, { commandId: l.terminal }) : null
      })])),
      ...s
    },
    renderCollapsed: (l) => l.id === "modes" ? /* @__PURE__ */ i(H1, { view: l }) : l.collapse === "menu" ? /* @__PURE__ */ i(U1, { view: l }) : void 0,
    renderGroupTrigger: (l) => /* @__PURE__ */ i(j1, { view: l }),
    renderSeparator: () => /* @__PURE__ */ i("span", { className: `bg-border self-center ${r ? "h-px w-6" : "h-6 w-px"}` }),
    renderOverflowTrigger: (l, d) => /* @__PURE__ */ i(W1, {
      isOpen: l,
      toggle: d
    }),
    renderOverflowMenu: (l) => /* @__PURE__ */ i(G1, { view: l })
  });
}
const Y1 = [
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
], Hd = (e) => typeof e == "string" ? { preference: e } : e ?? {}, X1 = (e) => Y1.includes(e);
function Z1(e) {
  return Object.entries(e).filter(([t, n]) => n === void 0 ? !1 : X1(t) ? typeof n != "string" || /[{};]/.test(n) ? (console.warn(`[embedpdf] theme: ignoring the invalid value of "${t}"`), !1) : !0 : (console.warn(`[embedpdf] theme: "${t}" isn't a token, ignored`), !1)).map(([t, n]) => `--epdf-${t}:var(--embedpdf-host-${t},${n});`).join("");
}
function Pr(e, t) {
  const n = t ? Z1(t) : "";
  return n ? `${e}{${n}}` : "";
}
function J1(e, t) {
  const { accent: n, tokens: o, light: r, dark: a } = Hd(e);
  return Pr(t, {
    ...n === void 0 ? null : { accent: n },
    ...o
  }) + Pr(`${t}:not(.dark)`, r) + Pr(`${t}.dark`, a);
}
const Ud = ge(null), Gd = "(prefers-color-scheme: dark)", Q1 = () => typeof window < "u" && window.matchMedia?.(Gd).matches ? "dark" : "light";
function ew({ children: e, preference: t = "system", target: n }) {
  const [o, r] = C(Q1);
  T(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const l = window.matchMedia(Gd), d = () => r(l.matches ? "dark" : "light");
    return d(), l.addEventListener("change", d), () => l.removeEventListener("change", d);
  }, [t]);
  const a = t === "system" ? o : t;
  I(() => {
    (n ?? document.documentElement).classList.toggle("dark", a === "dark");
  }, [a, n]);
  const s = F(() => ({ mode: a }), [a]);
  return /* @__PURE__ */ i(Ud.Provider, {
    value: s,
    children: e
  });
}
function nk() {
  const e = q(Ud);
  if (!e) throw new Error("useTheme must be used within <ThemeProvider>");
  return e;
}
function Qa({ labelledBy: e, onClose: t, className: n, children: o }) {
  const r = k(null), a = k(null), s = k(t);
  return s.current = t, I(() => {
    const l = r.current, d = a.current;
    if (!l || !d) return;
    const c = ad(l), p = Zo(d, { onEscape: () => s.current() });
    return () => {
      p.release(), c();
    };
  }, []), /* @__PURE__ */ i("div", {
    ref: r,
    ...Ka,
    "data-epdf-layer": "",
    className: `${rd} place-items-center p-4 open:grid`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      "aria-hidden": "true",
      className: `absolute inset-0 ${Ua}`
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
function Wd(e) {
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
const tw = Hm.map((e) => ({
  key: e.key,
  label: e.label,
  bytes: Wd(() => Um(e.key))
})), nw = (e) => () => Ha(e, `signature font "${e.key}"`), js = /* @__PURE__ */ new WeakMap();
function ow(e) {
  if (!e) return tw;
  let t = js.get(e);
  return t || (t = e.map((n) => ({
    key: n.key,
    label: n.label,
    bytes: Wd(nw(n))
  })), js.set(e, t)), t;
}
const rw = (e) => ow(e).map((t) => ({
  key: t.key,
  load: t.bytes
})), Cr = /* @__PURE__ */ new WeakMap();
function ok(e) {
  let t = Cr.get(e);
  return t || (t = (async () => {
    if (!globalThis.crypto?.subtle) return null;
    const n = await e.bytes(), o = new Uint8Array(await crypto.subtle.digest("SHA-256", n)), r = Array.from(o, (a) => a.toString(16).padStart(2, "0")).join("");
    return {
      hash: r,
      family: jm(r),
      weight: 400,
      style: "normal",
      load: async () => n
    };
  })(), Cr.set(e, t), t.catch(() => Cr.delete(e))), t;
}
function aw(e) {
  const t = Q(Il), n = Q(Nl), o = k(e);
  o.current = e, T(() => {
    if (!t) return;
    const r = Tf({
      overrides: () => o.current,
      goToPage: (a) => n?.goToPage(a)
    });
    return t.setUiAdapter(r);
  }, [t, n]);
}
function iw({ onHitClick: e }) {
  const t = Be(), n = dw(t.ref), o = sw((u) => u.activeHit), r = lw((u) => u.highlight), [a] = C(Nf);
  if (n.length === 0) return null;
  const s = We("search-highlight", r.color), l = We("search-highlight-active", r.activeColor), d = We(
    "search-blend-mode",
    r.blendMode
  ), c = e ? { pointerEvents: "auto", cursor: "pointer" } : null, p = (u) => e && {
    onPointerDown: (m) => a.press(m),
    onClick: (m) => {
      a.isClick(m) && e(u);
    }
  }, f = Ef(n, {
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
function rk() {
  return U(sn);
}
const sw = Ae(Qm), lw = cn(sn), cw = Object.freeze([]);
function dw(e) {
  const t = Ze();
  return le(
    (n) => n.tryCapability(sn, t ?? void 0)?.listHits(e === void 0 ? void 0 : { page: e }) ?? cw
  );
}
const Mn = Qf("stage-thumbs"), ei = {
  stage: ct,
  thumbnails: Mn,
  render: rn,
  link: wo,
  selection: In,
  search: sn,
  annotation: _e,
  stamp: Ce,
  measurement: xt,
  redaction: ht,
  form: Bt,
  signature: an,
  pageEdit: Go,
  metadata: oh,
  fonts: th,
  outline: Ho,
  attachment: Uo,
  actions: Il,
  documents: Te,
  interaction: Bo,
  commands: Fe,
  shell: H,
  i18n: Ko
}, uw = Symbol.for("@embedpdf/viewer/kernel"), pw = "this viewer is gone: it was unmounted, or mounted again with a new config. Use the viewer the new onReady gives you.", fw = /^(?:on|register)(?:[A-Z]|$)/, mw = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function hw(e, t) {
  let n = !1;
  const o = /* @__PURE__ */ new Set(), r = (h) => new vo("instance-closed", h, pw), a = (h) => {
    const w = () => {
      o.delete(w), h();
    };
    return o.add(w), w;
  }, s = /* @__PURE__ */ new WeakMap(), l = (h, w) => {
    const b = s.get(h);
    if (b) return b;
    const v = /* @__PURE__ */ new Map(), _ = (x, S) => fw.test(x) ? (...O) => {
      if (n) return () => {
      };
      const E = S.apply(h, O);
      return typeof E == "function" ? a(E) : E;
    } : tm(x) ? (...O) => {
      if (n) throw r(w);
      return S.apply(h, O);
    } : (...O) => n ? Promise.reject(r(w)) : S.apply(h, O), P = (x) => {
      const S = Reflect.get(h, x, h);
      if (typeof x == "symbol") return S;
      if (mw(S)) return l(S, w);
      if (typeof S != "function") return S;
      const O = v.get(x);
      if (O?.value === S) return O.member;
      const E = _(x, S);
      return v.set(x, {
        value: S,
        member: E
      }), E;
    }, M = new Proxy({}, {
      get: (x, S) => P(S),
      has: (x, S) => Reflect.has(h, S),
      ownKeys: () => Reflect.ownKeys(h),
      getOwnPropertyDescriptor: (x, S) => {
        const O = Reflect.getOwnPropertyDescriptor(h, S);
        return O && {
          configurable: !0,
          enumerable: O.enumerable,
          value: P(S)
        };
      }
    });
    return s.set(h, M), M;
  }, d = (h) => Object.prototype.hasOwnProperty.call(t, h) ? t[h] ?? null : null, c = (h) => {
    if (typeof h != "string") return h;
    const w = d(h);
    if (!w) throw new Error(`[embedpdf] the viewer has no plugin named "${h}". Its plugins: ${Object.keys(t).join(", ")}.`);
    return w;
  }, p = (h, w) => {
    try {
      return e.capability(h, w);
    } catch (b) {
      if (Pi(b) || e.scopeOf(h) !== "document") throw b;
      const v = b instanceof Error ? b.message : String(b);
      throw new vo("not-ready", h.name, v, { cause: b });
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
    let M = null;
    const x = () => {
      let S;
      try {
        S = h();
      } catch (E) {
        if (Pi(E, "not-ready")) return;
        throw E;
      }
      if (M === null) {
        M = { value: S }, v && P(S, void 0);
        return;
      }
      if (_(M.value, S)) return;
      const O = M.value;
      M = { value: S }, P(S, O);
    };
    return x(), a(e.subscribe(x));
  }, m = {
    ...f(void 0),
    documents: l(e.documents, Te.name),
    commands: l(e.capability(Fe), Fe.name),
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
]), yw = (e) => Object.prototype.hasOwnProperty.call(ei, e), Vd = (e) => typeof e == "object" && e !== null;
function Hs(e) {
  if (!Vd(e)) return !1;
  const { id: t, create: n } = e;
  return typeof t == "string" && typeof n == "function";
}
function _w(e) {
  const t = {}, n = [], o = [];
  for (const [r, a] of Object.entries(e ?? {}))
    a !== void 0 && (yw(r) ? Hs(a) ? o.push(`"${r}" is the viewer's own ${r} plugin: give it settings, or give your plugin a name of its own`) : ww.has(r) ? o.push(`the ${r} plugin takes no settings`) : !Vd(a) || Array.isArray(a) ? o.push(`the ${r} plugin's settings are an object`) : t[r] = a : Hs(a) ? n.push({
      name: r,
      plugin: a
    }) : o.push(`"${r}" is not one of the viewer's plugins, and not a plugin definition` + Ku(r, Object.keys(ei))));
  return t.i18n && (t.i18n = xw(t.i18n, o)), {
    settings: t,
    viewer: {
      stamp: Us(t, "stamp", bw),
      signature: Us(t, "signature", vw)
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
function Us(e, t, n) {
  const o = e[t];
  if (!o) return {};
  const r = {}, a = { ...o };
  for (const s of n)
    a[s] !== void 0 && (r[s] = a[s]), delete a[s];
  return e[t] = a, r;
}
function Gs(e, t) {
  return em(e, t);
}
function kw(e) {
  return e.screen ? "screen" : e.topLevel && e.popover ? "window" : null;
}
function qd(e) {
  const t = e.ownerDocument, n = t.defaultView;
  return {
    screen: t.fullscreenEnabled === !0 && typeof e.requestFullscreen == "function",
    topLevel: n !== null && n.top === n,
    popover: typeof e.showPopover == "function"
  };
}
const Yd = (e) => e.closest("[data-embedpdf-root]") ?? e, ti = "data-epdf-fills-window";
function Zt(e) {
  if (e.hasAttribute(ti)) return "window";
  const t = e.getRootNode().host ?? null;
  return Vr(e) || t !== null && Vr(t) ? "screen" : null;
}
async function Sw(e) {
  if (Zt(e) !== null) return;
  const t = qd(e);
  if (t.screen) try {
    await e.requestFullscreen({ navigationUI: "hide" });
    return;
  } catch {
  }
  t.topLevel && t.popover && Ow(e);
}
async function Mw(e) {
  const t = Zt(e);
  t === "window" ? Xr(e) : t === "screen" && await e.ownerDocument.exitFullscreen();
}
function Ow(e) {
  e.setAttribute(ti, ""), e.setAttribute("popover", "manual"), e.showPopover();
}
function Xr(e) {
  e.matches(":popover-open") && e.hidePopover(), e.removeAttribute("popover"), e.removeAttribute(ti);
}
const Pw = {
  way: null,
  current: null
};
function Cw(e) {
  const [t, n] = C(Pw);
  return I(() => {
    const o = e.current;
    if (!o) return;
    const r = Yd(o), a = kw(qd(r)), s = () => {
      const c = Zt(r);
      n((p) => p.way === a && p.current === c ? p : {
        way: a,
        current: c
      });
    }, l = (c) => {
      c.key !== "Escape" || c.defaultPrevented || Af(c) || Zt(r) === "window" && (c.preventDefault(), Xr(r));
    }, d = r.ownerDocument;
    return s(), d.addEventListener("fullscreenchange", s), r.addEventListener("toggle", s), r.addEventListener("keydown", l), () => {
      d.removeEventListener("fullscreenchange", s), r.removeEventListener("toggle", s), r.removeEventListener("keydown", l), Zt(r) === "window" && Xr(r);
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
    run: () => Zt(e) === null ? Sw(e) : Mw(e)
  };
}
const ni = (e) => typeof e == "object" && e !== null, Nw = (e) => e.side === "start" ? "start" : "end";
function Aw(e, t) {
  return Object.entries(e.panels ?? {}).filter(([, n]) => ni(n) && Nw(n) === t).map(([n]) => n);
}
function Lw(e, t, n) {
  const o = t.ids.filter((a) => t.shown.includes(a) && ni(e[a])), r = o.filter((a) => e[a].open === !0 && !n.has(a));
  return t.current !== null ? {
    open: null,
    started: r
  } : {
    open: o.find((a) => t.docks(a) && (e[a].closable === !1 || r.includes(a))) ?? null,
    started: r
  };
}
const Ws = (e, t, n, o) => t > 0 || n && !(e.tryGet(Fe)?.isCategoryDisabled(o) ?? !1), oi = "search", Xd = {
  categories: ["search"],
  allowed: (e) => e.tryGet(sn)?.canSearch() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-text-search"
}, Vs = {
  id: "search:find",
  labelKey: "commands.find",
  icon: "search",
  shortcut: "Mod+F",
  shortcutInTextFields: !0,
  ...Xd,
  run: (e) => e.tryGet(H)?.open(oi, { focus: !0 })
}, Iw = /* @__PURE__ */ new Map([
  ["thumbnails", {
    titleKey: "panels.thumbnails",
    icon: "sidebar",
    categories: ["thumbnails"],
    allowed: (e) => e.tryGet(rn)?.canRenderThumbnail() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-render-thumbnail"
  }],
  ["outline", {
    titleKey: "panels.outline",
    icon: "listTree",
    categories: ["outline"],
    visible: (e) => {
      const t = e.tryGet(Ho);
      return t != null && Ws(e, t.list().length, t.canEdit(), "outline.editing");
    }
  }],
  ["attachments", {
    titleKey: "panels.attachments",
    icon: "paperclip",
    categories: ["attachments"],
    visible: (e) => {
      const t = e.tryGet(Uo);
      return t != null && Ws(e, t.list().length, t.canCreate(), "attachments.adding");
    }
  }],
  [oi, {
    titleKey: "panels.search",
    icon: "search",
    ...Xd,
    focus: !0
  }],
  ["comments", {
    titleKey: "panels.comments",
    icon: "comment",
    categories: ["comments"],
    allowed: (e) => e.tryGet(_e)?.canRead() ?? !0,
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
    allowed: (e) => e.tryGet(Ce)?.canPlace(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.annotations-create",
    visible: (e) => e.tryGet(Ce) != null
  }],
  ["signatures", {
    titleKey: "panels.signatures",
    icon: "signature",
    categories: ["signatures"],
    visible: (e) => e.tryGet(Ce) != null && e.tryGet(an) != null
  }],
  ["redaction", {
    titleKey: "panels.redaction",
    icon: "redactionSidebar",
    categories: ["redaction"],
    allowed: (e) => {
      const t = e.tryGet(ht);
      return t ? t.canMark() || t.canApply() : !0;
    }
  }],
  ["measurement", {
    titleKey: "panels.measurement",
    icon: "updateScale",
    categories: ["measurement"],
    allowed: (e) => {
      const t = e.tryGet(xt), n = e.tryGet(_e);
      return t ? t.canCalibrate() || (n?.canCreate() ?? !0) : !0;
    }
  }],
  ["form-design", {
    titleKey: "panels.formDesign",
    icon: "formDesign",
    categories: ["forms.building"],
    allowed: (e) => e.tryGet(Bt)?.canDesign() ?? !0,
    visible: (e) => e.tryGet(H)?.isOpen("mode:form") ?? !1
  }]
]), Rw = (e, t, n) => n ? { panel: t ? {
  id: e,
  focus: t
} : e } : {
  run: (o) => o.tryGet(H)?.open(e, t ? { focus: t } : void 0),
  active: (o) => o.tryGet(H)?.isOpen(e) ?? !1
};
function Dw(e, t) {
  return Object.entries(e ?? {}).flatMap(([n, o]) => {
    const r = $t(n);
    if (!ni(o)) return [];
    const a = n === oi && !t(Vs.id) ? [Vs] : [];
    if (t(r)) return a;
    const s = Iw.get(n), { focus: l, titleKey: d, icon: c, ...p } = s ?? {}, f = o.titleKey ?? (o.title === void 0 ? s?.titleKey : void 0);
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
  const n = Q(ct), [o, r] = C(!1);
  return T(() => {
    const a = t.current;
    if (!e || !a) return;
    let s = !1, l;
    const d = () => {
      const w = Pn(a.ownerDocument);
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
function jw(e) {
  const [t, n] = C(o0);
  return I(() => {
    const o = e.current;
    if (!o) return;
    const r = () => {
      const l = td(o.getBoundingClientRect(), od(o));
      n((d) => r0(d, l) ? d : l);
    };
    r();
    const a = new ResizeObserver(r);
    a.observe(o);
    const s = Fo(r);
    return () => {
      s(), a.disconnect();
    };
  }, [e]), t;
}
const Zd = "(pointer: coarse)", Hw = () => typeof matchMedia == "function" && matchMedia(Zd).matches, qs = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function Ys(e, t) {
  const n = k(e);
  return n.current !== e && !t(n.current, e) && (n.current = e), n.current;
}
const Xs = [
  "compact",
  "medium",
  "expanded"
];
function Uw(e, t) {
  const n = [], o = (r) => r === void 0 || r === "auto";
  return !o(e) && !Xs.includes(e) && n.push(`size: ${JSON.stringify(e)} is not auto, compact, medium or expanded; the viewer measures its width`), !o(t) && typeof t != "boolean" && n.push(`touch: ${JSON.stringify(t)} is not auto, true or false; the viewer asks the browser`), {
    size: Xs.includes(e) ? e : null,
    touch: typeof t == "boolean" ? t : null,
    problems: n
  };
}
function Gw(e, t) {
  const n = So((p) => p.direction), [o, r] = C(null), [a, s] = C(Hw);
  I(() => {
    const p = e.current;
    return p ? wa(p, (f) => r(Math.round(f))) : void 0;
  }, [e]);
  const l = t.touch === null;
  T(() => {
    if (!l || typeof matchMedia != "function") return;
    const p = matchMedia(Zd), f = () => s(p.matches);
    return p.addEventListener("change", f), () => p.removeEventListener("change", f);
  }, [l]);
  const d = t.size, c = t.touch ?? a;
  return F(() => o === null ? null : {
    size: d ?? Nu(o),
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
  const o = k(null), r = t ?? o, a = Dv(), [s] = C(() => Uw(a.size, a.touch));
  T(() => {
    for (const _ of s.problems) console.warn(`[embedpdf] ${_}`);
  }, [s]);
  const l = Gw(r, s), d = l ?? za, c = Rv(), p = F(() => Pu(c, Ov, d), [c, d]), f = p.toJSON(), u = Se(), m = xe() ?? void 0, g = le(() => Au(f, (_) => u.resolveCommand(_, m), (_) => u.getCommand(_)), qs), h = k(/* @__PURE__ */ new Map()), w = F(() => {
    const _ = (E, D) => {
      const K = JSON.stringify(D), A = h.current.get(E);
      return A?.key === K ? A.value : (h.current.set(E, {
        key: K,
        value: D
      }), D);
    }, P = new Set(g), M = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.bars ?? {})) M.set(E, _(`bar:${E}`, wl(f, E, { omit: P })));
    const x = (E) => M.get(E) ?? null, S = {
      selection: _("strip:selection", po(f, "selection", x)),
      annotation: _("strip:annotation", po(f, "annotation", x)),
      snapshot: _("strip:snapshot", po(f, "snapshot", x))
    }, O = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.menus ?? {})) O.set(E, _(`menu:${E}`, vl(f, E)));
    return {
      data: f,
      env: d,
      bar: x,
      strip: (E) => S[E],
      menu: (E) => O.get(E) ?? null
    };
  }, [
    f,
    d,
    g
  ]), b = le(() => bl(f).map(ho).filter((_) => !g.includes(_) && u.resolveCommand(_, m)?.visible === !0), qs);
  Vw(Ys(rv(f), av)), qw(Ys(f.panels, $w)), Xw(b), Zw(l === null ? null : p);
  const v = jw(r);
  return Yw(r, v.top && v.right && v.bottom && v.left), /* @__PURE__ */ i("div", {
    ref: r,
    tabIndex: -1,
    [i0]: "",
    dir: d.dir,
    "data-touch": d.touch ? "" : void 0,
    className: e,
    style: nd(v),
    children: /* @__PURE__ */ i(Fv, {
      value: w,
      children: n
    })
  });
}
function Vw(e) {
  const t = Se(), n = Ba();
  I(() => {
    const o = iv(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function qw(e) {
  const t = Se(), n = Ba();
  I(() => {
    const o = Dw(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function Yw(e, t) {
  const n = Se(), o = Ba(), r = Cw(e);
  I(() => {
    const a = e.current;
    if (!a) return;
    const s = Ew(Yd(a), r, t);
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
  const t = Se(), n = Q(H), o = ae(H, Oo, null);
  T(() => {
    o === null || e.includes(o) || (n?.close(o), t.execute(yl).catch(() => {
    }));
  }, [
    t,
    n,
    o,
    e
  ]);
}
function Zw(e) {
  const t = Se(), n = k(/* @__PURE__ */ new Set());
  T(() => {
    if (e === null) return;
    const o = Lu(e, {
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
}, at = {
  insetStart: 0,
  insetEnd: 0,
  offset: 0
}, mt = (e) => e !== null && e.width > 0;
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
  const a = mt(n) ? n.width + t : 0, s = mt(r) ? r.width + t : 0, l = mt(o) ? Qw(e, o.width, a, s) : null, d = mt(o) && l === null ? o.height + t : 0, c = mt(n) && mt(r) && n.width + t + r.width > e;
  return {
    start: {
      ...at,
      offset: d
    },
    middle: l ?? at,
    end: {
      ...at,
      offset: d + (c ? n.height + t : 0)
    }
  };
}
function ty({ length: e, gap: t, start: n, end: o }) {
  return mt(n) && mt(o) && n.width + t + o.width > e ? {
    start: {
      ...at,
      offset: o.height + t
    },
    middle: at,
    end: {
      ...at,
      offset: n.height + t
    }
  } : {
    start: at,
    middle: at,
    end: at
  };
}
function ri(e) {
  const t = Se(), n = xe() ?? void 0, o = F(() => e ? ca(e) : null, [e]);
  return le(() => o !== null && Fu(o, (r) => {
    const a = Bu(r);
    return a !== null && t.resolveCommand(a, n)?.visible === !0;
  }));
}
function ai(e) {
  const { data: t } = nt(), n = ae(H, Oo, null);
  return e.filter((o) => {
    const r = t.bars?.[o]?.mode;
    return r === void 0 || n === ho(r);
  });
}
const ny = {
  top: "border-b",
  bottom: "border-t",
  start: "border-e",
  end: "border-s"
};
function oy({ id: e, edge: t, rides: n }) {
  const o = nt().bar(e), r = ri(o);
  if (!o || !r) return null;
  const a = t === "start" || t === "end";
  return /* @__PURE__ */ i(Fn, {
    value: t,
    children: /* @__PURE__ */ i("div", {
      part: tr(e),
      "data-bar": e,
      className: `border-border flex shrink-0 ${a ? "flex-col px-2 py-4" : "items-center px-4 py-2"} ${n ? "bg-surface-alt" : "bg-surface"} ${ny[t]}`,
      children: /* @__PURE__ */ i(Ja, {
        bar: o,
        orientation: a ? "vertical" : "horizontal",
        className: a ? "min-h-0 flex-1" : "w-full"
      })
    })
  });
}
function no({ edge: e }) {
  const { data: t } = nt(), n = ai(F(() => Tu(t, e), [t, e]));
  return /* @__PURE__ */ i(R, { children: (e === "top" || e === "start" ? n : [...n].reverse()).map((o) => /* @__PURE__ */ i(oy, {
    id: o,
    edge: e,
    rides: Eu(t.bars?.[o]?.place) !== null
  }, o)) });
}
const Zs = {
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
const Jd = ge(() => {
});
function sy({ id: e, position: t }) {
  const { data: n, bar: o } = nt(), r = o(e), a = ri(r), s = F(() => r ? iy(r, Zs[t]) : null, [r, t]), l = k(null), d = s !== null && a;
  T(() => d && l.current ? fa(l.current) : void 0, [d]);
  const c = Kw(d && Bw($u(n, e), r), l), p = q(Jd);
  return I(() => {
    let f = null;
    if (l.current?.querySelectorAll(':scope > [role="toolbar"] > div')?.forEach((m, g) => {
      ry[g] === Zs[t] ? (m.setAttribute("part", tr(e)), f = m) : m.removeAttribute("part");
    }), f === null) return;
    const u = wa(f, (m) => p(e, m));
    return () => {
      u(), p(e, null);
    };
  }, [
    d,
    t,
    e,
    p
  ]), d ? /* @__PURE__ */ i(Fn, {
    value: ay(t),
    children: /* @__PURE__ */ i("div", {
      ref: l,
      "data-bar": e,
      "data-idle-hidden": c ? "" : void 0,
      className: "flex w-full",
      children: /* @__PURE__ */ i(Ja, {
        bar: s,
        className: "float-pill:pointer-events-auto float-pill:rounded-lg float-pill:border float-pill:border-border-subtle float-pill:bg-elevated/95 float-pill:p-0.5 float-pill:shadow-lg pointer-events-none w-full"
      })
    })
  }) : null;
}
const ly = 8, _t = 20, cy = [
  "top",
  "sides",
  "bottom"
], dy = [
  "start",
  "middle",
  "end"
], uy = {
  top: { top: _t },
  sides: {
    top: _t,
    bottom: _t,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  bottom: { bottom: _t }
}, py = (e, t) => e === "top" || e === "sides" && t === "end" ? "paddingTop" : "paddingBottom";
function fy() {
  const e = k(null), [t, n] = C(0);
  return I(() => e.current ? wa(e.current, n) : void 0, []), /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("div", {
    ref: e,
    "aria-hidden": !0,
    className: "pointer-events-none absolute top-0 h-0",
    style: {
      insetInlineStart: _t,
      insetInlineEnd: _t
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
  const { data: n } = nt(), o = Jw[e], [r, a] = C(my), s = Ve((d, c) => a((p) => hy(p[d], c) ? p : {
    ...p,
    [d]: c
  }), []), l = (e === "sides" ? ty : ey)({
    length: t,
    gap: ly,
    ...r
  });
  return /* @__PURE__ */ i(R, { children: dy.map((d) => {
    const c = o[d];
    return c === null ? null : /* @__PURE__ */ i(by, {
      row: e,
      slot: d,
      position: c,
      stack: Iu(n, c),
      spot: l[d],
      onColumn: s
    }, c);
  }) });
}
function by({ row: e, slot: t, position: n, stack: o, spot: r, onColumn: a }) {
  const s = ai(o), l = k(null), [d, c] = C(0), [p, f] = C(() => /* @__PURE__ */ new Map()), u = Ve((h, w) => f((b) => {
    const v = b.get(h);
    if (w === null ? v === void 0 : v !== void 0 && Math.abs(v - w) <= 0.5) return b;
    const _ = new Map(b);
    return w === null ? _.delete(h) : _.set(h, w), _;
  }), []), m = o.length > 0;
  I(() => m && l.current ? Lf(l.current, c) : void 0, [m]);
  const g = Math.max(0, ...p.values());
  return I(() => {
    a(t, g > 0 ? {
      width: g,
      height: d
    } : null);
  }, [
    a,
    t,
    g,
    d
  ]), I(() => () => a(t, null), [a, t]), m ? /* @__PURE__ */ i("div", {
    "data-float": n,
    className: "pointer-events-none absolute",
    style: {
      ...uy[e],
      insetInlineStart: _t + r.insetStart,
      insetInlineEnd: _t + r.insetEnd,
      [py(e, t)]: r.offset
    },
    children: /* @__PURE__ */ i("div", {
      ref: l,
      className: `flex gap-2 ${e === "bottom" ? "flex-col-reverse" : "flex-col"}`,
      children: /* @__PURE__ */ i(Jd.Provider, {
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
  const t = nt().bar(e), n = ri(t);
  return !t || !n ? null : /* @__PURE__ */ i(Fn, {
    value: "top",
    children: /* @__PURE__ */ i("div", {
      part: tr(e),
      "data-bar": e,
      className: "border-border-subtle flex shrink-0 items-center border-b p-2",
      children: /* @__PURE__ */ i(Ja, {
        bar: t,
        gap: 4,
        className: "w-full"
      })
    })
  });
}
function wy({ panel: e }) {
  const { data: t } = nt();
  return /* @__PURE__ */ i(R, { children: ai(F(() => Ru(t, e), [t, e])).map((n) => /* @__PURE__ */ i(vy, { id: n }, n)) });
}
const yy = (e) => Ha(e, `font "${e.key}"`);
function _y() {
  const e = dt(), t = Kv();
  return T(() => {
    if (!t.length) return;
    if (!El(e.engine)) {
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
const Qd = [];
function me(e, { shownWhile: t, prefetch: n = !0 } = {}) {
  let o = null;
  const r = () => o ?? (o = e().catch((l) => {
    throw o = null, l;
  }));
  n && Qd.push(r);
  const a = ic(async () => ({ default: await r() })), s = (l) => /* @__PURE__ */ i(xn, {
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
let bn = "not-yet";
function My() {
  if (bn !== "not-yet") return () => {
  };
  bn = "running";
  const e = [...Qd];
  let t = () => {
  }, n = !1;
  const o = () => {
    const r = e.shift();
    if (!n) {
      if (!r) {
        bn = "done";
        return;
      }
      t = Sy(() => {
        r().catch(() => {
        }).finally(o);
      });
    }
  };
  return o(), () => {
    n = !0, t(), bn === "running" && (bn = "not-yet");
  };
}
function Oy() {
  return T(() => My(), []), null;
}
function Py({ cmd: e, run: t, emphasis: n }) {
  const o = ye(Xt(e)), r = (a) => /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? a : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? a : void 0,
    "aria-label": e.label,
    part: Pe(a, n),
    className: ze(a, e.enabled, n),
    children: e.icon && /* @__PURE__ */ i(X, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: nn(e.icon)
    })
  }), o.element] });
  return e.menu ? /* @__PURE__ */ i(Qo, {
    menuId: e.menu,
    children: r
  }) : r(e.active);
}
function ii({ bar: e, view: t, label: n }) {
  const o = F(() => jd(e), [e]);
  return /* @__PURE__ */ i(Fn, {
    value: "selection",
    children: /* @__PURE__ */ i("div", {
      role: "toolbar",
      "aria-label": n,
      part: tr(e.id),
      className: "border-border-subtle bg-elevated flex items-center gap-1 rounded-lg border p-1 shadow-xl",
      children: t.groups.map((r, a) => /* @__PURE__ */ i(R, { children: [a > 0 && /* @__PURE__ */ i("span", {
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
const Cy = me(() => import("./link-editor-BQl5WwML-i6PJV427.js").then((e) => e.LinkEditorCard));
function Ty() {
  const e = ee(), t = Fa("annotation"), n = Ga(t), o = et("link-editor"), r = Ug((a) => a.selected);
  return T(() => {
    !r.length && o.isOpen && o.close();
  }, [r.length, o.isOpen]), !t || !n ? null : /* @__PURE__ */ i(Vg, {
    placement: "bottom",
    gap: 15,
    children: o.isOpen ? /* @__PURE__ */ i(Cy, { onClose: o.close }) : /* @__PURE__ */ i(ii, {
      bar: t,
      view: n,
      label: e("commands.annotate.strip")
    })
  });
}
function Ey() {
  const e = xe(), { unlock: t, close: n } = Aa(), o = Vo((g) => g.documents), r = ee(), [a, s] = C(""), [l, d] = C(!1), [c, p] = C(!1), f = o.find((g) => g.id === e);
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
              children: /* @__PURE__ */ i(X, {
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
          children: [/* @__PURE__ */ i(X, {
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
function Zr(e) {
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
  const e = xe(), { close: t, retry: n } = Aa(), o = Vo((s) => s.documents), r = ee(), a = o.find((s) => s.id === e);
  return !e || !a ? null : /* @__PURE__ */ i("div", {
    className: "bg-app flex h-full w-full items-center justify-center p-8",
    children: /* @__PURE__ */ i("div", {
      role: "alert",
      className: "bg-surface border-border flex max-w-sm flex-col items-center rounded-xl border p-6 text-center shadow-lg",
      children: [
        /* @__PURE__ */ i("div", {
          className: "mb-4 rounded-full bg-red-500/10 p-4",
          children: /* @__PURE__ */ i(X, {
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
          children: r(Zr(a.error))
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
  const n = ee(), o = Se(), r = Ee(Hr), a = r.visible && r.enabled, s = k(0), [l, d] = C(!1), c = (f) => a && $c(f.dataTransfer), p = () => {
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
      const u = Array.from(f.dataTransfer.files).filter($a);
      if (u.length === 0) return;
      const m = { files: u };
      o.execute(Hr, { args: m }).catch(() => {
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
function Ly() {
  const e = et(Kc);
  return e.isOpen ? /* @__PURE__ */ i(Iy, { onClose: e.close }) : null;
}
function Iy({ onClose: e }) {
  const t = ee(), n = Je(), o = Q(ct), r = tn((f) => f.currentPageIndex + 1), a = tn((f) => f.pageCount), [s, l] = C(() => String(r)), d = () => {
    const f = Number.parseInt(s, 10);
    Number.isFinite(f) && a > 0 && o?.goToPage(Math.min(Math.max(f, 1), a) - 1), e();
  }, [c, p = ""] = t("pageNumber.page", { params: {
    current: "",
    total: a
  } }).split("");
  return /* @__PURE__ */ i(Qa, {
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
function eu({ small: e = !1 }) {
  const t = ee(), n = Be(), { status: o, slow: r } = Pg(), a = o === "loading" && r;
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
const Tr = {
  initial: 288,
  min: 200,
  max: 640
}, Ry = {
  compact: "sheet",
  medium: "overlay",
  expanded: "dock"
};
function tu(e, t) {
  return (t === void 0 ? void 0 : Du(t)[e]) ?? Ry[e];
}
function si(e) {
  const t = e === void 0 ? {} : zu(e), n = t.max ?? Tr.max, o = Math.min(t.min ?? Tr.min, n);
  return {
    initial: t.initial ?? Tr.initial,
    min: o,
    max: n
  };
}
function li(e, t) {
  return Math.max(t.min, Math.min(t.max, Math.floor(e / 2)));
}
function or(e, t, n) {
  const o = li(t, n);
  return Math.round(Math.min(o, Math.max(n.min, e)));
}
function Dy(e, t) {
  return Math.round(Math.max(0, Math.min(e, t - 48)));
}
function $y(e, t, n) {
  const o = Math.min(n.max, Math.max(n.min, e));
  return Math.round(Math.max(0, Math.min(o, t)));
}
const zy = (e, t) => tu(e, t) === "dock";
function Fy(e, t) {
  return e === "start" == (t === "ltr") ? 1 : -1;
}
function Jr(e, t, n) {
  return or(e + t * Fy(n.side, n.dir), n.viewerWidth, n.widths);
}
function By(e, t, n, o) {
  const r = 16 * (n ? 4 : 1);
  return t === "ArrowRight" ? Jr(e, r, o) : t === "ArrowLeft" ? Jr(e, -r, o) : t === "Home" ? or(o.widths.min, o.viewerWidth, o.widths) : t === "End" ? li(o.viewerWidth, o.widths) : null;
}
function Ky(e) {
  const { size: t } = ut(), n = tu(t, e.present);
  return n === "sheet" ? /* @__PURE__ */ i(Wy, { ...e }) : n === "overlay" ? /* @__PURE__ */ i(Gy, { ...e }) : /* @__PURE__ */ i(Hy, { ...e });
}
function ci({ title: e, header: t, onClose: n }) {
  const o = ee();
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
    }), n && /* @__PURE__ */ i(Jo, {
      content: { label: o("panel.close") },
      children: (r) => /* @__PURE__ */ i("button", {
        ...r,
        type: "button",
        onClick: n,
        "aria-label": o("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-7 w-7 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(X, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
const Js = /* @__PURE__ */ new WeakMap();
function jy(e) {
  let t = Js.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Js.set(e, t)), t;
}
function di(e, t) {
  const n = jy(dt()), [, o] = St((s) => s + 1, 0);
  return [n.get(e) ?? t.initial, (s) => {
    n.get(e) !== s && (n.set(e, s), o());
  }];
}
function Hy({ id: e, side: t, width: n, resizable: o = !0, closable: r = !0, title: a, onClose: s, header: l, bars: d, children: c }) {
  const p = ut(), f = Je(), u = si(n), [m, g] = di(e, u), h = or(m, p.width, u), w = Vc(), b = {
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
      /* @__PURE__ */ i(ci, {
        title: a,
        header: l,
        onClose: r ? s : void 0
      }),
      d,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: c
      }),
      o && /* @__PURE__ */ i(nu, {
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
function nu({ regionId: e, edge: t, title: n, width: o, onWidth: r, onResized: a }) {
  const s = ee(), l = k(null), d = (f) => {
    f.pointerType === "mouse" && f.button !== 0 || (f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId), l.current = {
      pointerId: f.pointerId,
      startX: f.clientX,
      startWidth: o,
      width: o
    });
  }, c = (f) => {
    const u = l.current;
    !u || u.pointerId !== f.pointerId || (u.width = Jr(u.startWidth, f.clientX - u.startX, t), r(u.width));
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
    "aria-valuemax": li(t.viewerWidth, t.widths),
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
const Uy = {
  start: "start-0 border-e starting:-translate-x-full rtl:starting:translate-x-full",
  end: "end-0 border-s starting:translate-x-full rtl:starting:-translate-x-full"
};
function Gy({ id: e, side: t, width: n, resizable: o = !0, title: r, onClose: a, header: s, bars: l, list: d, children: c }) {
  const p = ut(), f = Je(), u = si(n), [m, g] = di(e, u), h = or(m, p.width, u), w = Vc(), b = {
    side: t,
    dir: p.dir,
    viewerWidth: p.width,
    widths: u
  }, v = k(null), _ = k(a);
  return _.current = a, I(() => {
    const P = v.current;
    if (!P) return;
    const M = Zo(P, {
      onEscape: () => _.current(),
      trap: !1
    });
    return () => M.release();
  }, []), /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("div", {
    "aria-hidden": "true",
    "data-epdf-scrim": "",
    className: `absolute inset-0 z-30 ${Ua}`,
    onClick: () => _.current()
  }), /* @__PURE__ */ i("section", {
    ref: v,
    id: f,
    role: "dialog",
    "aria-label": r,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "overlay",
    className: `bg-surface border-border-subtle absolute inset-y-0 z-40 flex flex-col shadow-xl transition-[translate] duration-200 ease-out motion-reduce:transition-none ${Uy[t]}`,
    style: { width: Dy(h, p.width) },
    children: [
      /* @__PURE__ */ i(ci, {
        title: r,
        header: s,
        onClose: a
      }),
      l,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: /* @__PURE__ */ i(bd, {
          value: d ? () => _.current() : () => {
          },
          children: c
        })
      }),
      o && /* @__PURE__ */ i(nu, {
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
  const d = ut(), c = si(t), [p] = di(e, c);
  return /* @__PURE__ */ i(vd, {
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
    header: /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i(ci, {
      title: n,
      header: r,
      onClose: o
    }), a] }),
    children: l
  });
}
function Vy({ id: e, side: t, title: n, onClose: o, children: r }) {
  const a = ee(), { size: s } = ut(), l = k(null), d = k(o);
  return d.current = o, I(() => {
    const c = l.current;
    if (!c) return;
    const p = Zo(c, {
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
    }), /* @__PURE__ */ i(Jo, {
      content: { label: a("panel.close") },
      children: (c) => /* @__PURE__ */ i("button", {
        ...c,
        type: "button",
        onClick: o,
        "aria-label": a("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-8 w-8 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(X, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
function qy({ id: e, title: t, panels: n }) {
  const o = ee(), [r, a] = C(!1), s = ye({ label: o("panels.switch") });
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
        }), /* @__PURE__ */ i(X, {
          name: "chevronDown",
          size: 16,
          className: "text-fg-muted shrink-0"
        })]
      }),
      s.element,
      r && /* @__PURE__ */ i(Bn, {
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
  const o = Ee($t(e));
  return o.visible ? /* @__PURE__ */ i(Kn, {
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
const oo = 2;
function ou(e) {
  const t = e[0];
  return t ? Math.max(1, e.filter((n) => Math.abs(n.y - t.y) < 1).length) : 1;
}
function Qs(e, t, n) {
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
  for (const p of e) (!a || Qs(p, t.x, t.y) < Qs(a, t.x, t.y)) && (a = p);
  if (!a || r.has(a.page)) return null;
  const s = ou(e) > 1, l = s ? t.x < a.x + a.width / 2 : t.y < a.y + a.height / 2, d = l ? { before: a.page } : { after: a.page };
  if (r.size > 0 && Xy(o, r, d).every((p, f) => p === o[f]))
    return null;
  const c = n.gap / 2;
  return {
    position: d,
    line: s ? {
      x: (l ? a.x - c : a.x + a.width + c) - oo / 2,
      y: a.y,
      width: oo,
      height: a.height
    } : {
      x: a.x,
      y: (l ? a.y - c : a.y + a.height + n.band + c) - oo / 2,
      width: a.width,
      height: oo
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
const Qy = 4, e2 = 450, el = 28, t2 = 16;
function tl(e) {
  return e.listVisiblePages().map((t) => ({
    page: t.ref.objectNumber,
    x: t.screenX,
    y: t.screenY,
    width: t.transform.viewWidth,
    height: t.transform.viewHeight
  }));
}
const Er = (e) => "before" in e ? { before: go(e.before) } : { after: go(e.after) };
function n2() {
  const e = ee(), t = Je(), n = rs(), o = rs(Mn), r = tn((y) => y.currentPageIndex), a = pg(), s = Rg(), l = Dg((y) => y.selected), d = Se(), c = Ee("page:insert-file"), p = Ee("page:insert-blank"), f = p.visible && p.enabled, u = O0(), m = k(null), [g, h] = C(null), [w, b] = C(null), [v, _] = C(!1), [P, M] = C(null), x = k(null);
  x.current = P;
  const [S, O] = C(null), E = k(null), D = k(!1), K = a.map((y) => y.ref.objectNumber), A = (y) => y === null ? -1 : K.indexOf(y), B = new Set(l.map((y) => y.objectNumber)), de = A(g) >= 0 ? A(g) : r;
  T(() => o.reveal(r), [r, o]);
  const Me = tn((y) => y.pageCount, Mn), te = l[l.length - 1]?.objectNumber ?? null, Le = te === null ? -1 : K.indexOf(te);
  T(() => {
    Le >= 0 && Le < Me && o.reveal(Le);
  }, [
    Le,
    Me,
    o
  ]);
  const pn = () => {
    const { gap: y, pageFrame: j } = o.getSettings();
    return {
      gap: typeof y == "object" && y !== null && "px" in y ? y.px : t2,
      band: j.bottom
    };
  }, Pt = (y, j) => {
    const V = m.current?.getBoundingClientRect();
    return V ? {
      x: y - V.left,
      y: j - V.top
    } : null;
  }, ot = (y, j, V) => {
    const oe = Pt(y, j);
    return oe ? Zy(tl(o), oe, pn(), K, V) : null;
  }, N = (y) => {
    n.goToPage(y), u();
  }, ie = (y) => s.select(y), we = (y, j, V) => {
    if (D.current) {
      D.current = !1;
      return;
    }
    const oe = y.objectNumber;
    if (h(oe), f && (V.metaKey || V.ctrlKey)) {
      ie(B.has(oe) ? l.filter((G) => G.objectNumber !== oe) : [...l, y]), b(oe);
      return;
    }
    if (f && V.shiftKey && A(w) >= 0) {
      const G = A(w), [ce, Y] = G < j ? [G, j] : [j, G];
      ie(a.slice(ce, Y + 1).map((lr) => lr.ref));
      return;
    }
    b(oe), f && ie([y]), N(j);
  }, Oe = (y) => {
    h(y.objectNumber), B.has(y.objectNumber) || ie([y]);
  }, Ct = (y) => m.current?.querySelector(`[data-epdf-page-menu="${y}"] button`)?.click(), Tt = () => {
    E.current !== null && clearTimeout(E.current), E.current = null;
  }, jn = (y, j) => {
    if (!f || j.button !== 0 || j.target.closest("[data-epdf-page-menu]")) return;
    const V = y.objectNumber, oe = B.has(V) ? B : /* @__PURE__ */ new Set([V]);
    M({
      pointerId: j.pointerId,
      startX: j.clientX,
      startY: j.clientY,
      page: V,
      moving: oe,
      held: !1,
      active: !1,
      drop: null
    }), j.pointerType !== "mouse" && (E.current = setTimeout(() => {
      const G = x.current;
      G && !G.active && M({
        ...G,
        held: !0
      });
    }, e2));
  }, Ie = P?.active === !0, Hn = P !== null;
  T(() => {
    if (!Hn) return;
    const y = (G) => {
      const ce = x.current;
      if (!ce || G.pointerId !== ce.pointerId) return;
      if (!ce.active) {
        if (Math.hypot(G.clientX - ce.startX, G.clientY - ce.startY) <= Qy) return;
        if (G.pointerType !== "mouse" && !ce.held) {
          Tt(), M(null);
          return;
        }
      }
      const Y = m.current?.getBoundingClientRect();
      Y && G.clientY < Y.top + el ? o.scrollBy({ top: -8 }) : Y && G.clientY > Y.bottom - el && o.scrollBy({ top: 8 }), M({
        ...ce,
        active: !0,
        drop: ot(G.clientX, G.clientY, ce.moving)
      });
    }, j = (G, ce) => {
      Tt();
      const Y = x.current;
      if (!Y || G.pointerId !== Y.pointerId) return;
      if (M(null), !Y.active) {
        Y.held && ce && (D.current = !0, Oe(go(Y.page)), Ct(Y.page));
        return;
      }
      if (D.current = !0, setTimeout(() => {
        D.current = !1;
      }, 0), !ce || !Y.drop) return;
      const lr = a.filter((cr) => Y.moving.has(cr.ref.objectNumber));
      s.reorder(lr.map((cr) => cr.ref), Er(Y.drop.position)).catch(() => {
      });
    }, V = (G) => j(G, !0), oe = (G) => j(G, !1);
    return window.addEventListener("pointermove", y), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", oe), () => {
      window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", oe);
    };
  }), T(() => {
    if (!Ie) return;
    const y = (j) => j.preventDefault();
    return document.addEventListener("touchmove", y, { passive: !1 }), () => document.removeEventListener("touchmove", y);
  }, [Ie]), T(() => Tt, []);
  const ir = (y) => f && c.visible && c.enabled && $c(y.dataTransfer), gi = (y) => {
    ir(y) && (y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "copy", O(ot(y.clientX, y.clientY, /* @__PURE__ */ new Set())));
  }, gu = (y) => {
    if (!ir(y)) return;
    y.stopPropagation();
    const j = y.relatedTarget;
    (!j || !m.current?.contains(j)) && O(null);
  }, bu = (y) => {
    if (!ir(y)) return;
    y.preventDefault(), y.stopPropagation();
    const j = ot(y.clientX, y.clientY, /* @__PURE__ */ new Set());
    O(null);
    const V = Array.from(y.dataTransfer.files).filter($a);
    if (V.length === 0) return;
    const oe = {
      files: V,
      ...j ? { position: Er(j.position) } : {}
    };
    d.execute("page:insert-file", { args: oe }).catch(() => {
    });
  }, bi = (y, j) => {
    const V = a[y];
    if (V) {
      if (h(V.ref.objectNumber), o.reveal(y), !f) {
        n.goToPage(y);
        return;
      }
      if (j && A(w) >= 0) {
        const oe = A(w), [G, ce] = oe < y ? [oe, y] : [y, oe];
        ie(a.slice(G, ce + 1).map((Y) => Y.ref));
        return;
      }
      b(V.ref.objectNumber), ie([V.ref]), n.goToPage(y);
    }
  }, vu = (y) => {
    if (y.target !== y.currentTarget || a.length === 0) return;
    _(!0);
    const j = ou(tl(o)), V = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -j,
      ArrowDown: j
    }[y.key], oe = y.metaKey || y.ctrlKey;
    if (V !== void 0 && y.altKey && f) {
      y.preventDefault();
      const G = Jy(K, B, V < 0 ? -1 : 1), ce = a.filter((Y) => B.has(Y.ref.objectNumber));
      G && ce.length > 0 && s.reorder(ce.map((Y) => Y.ref), Er(G)).catch(() => {
      });
      return;
    }
    if (V !== void 0) {
      y.preventDefault(), bi(Math.max(0, Math.min(a.length - 1, de + V)), y.shiftKey);
      return;
    }
    switch (y.key) {
      case "Home":
      case "End":
        y.preventDefault(), bi(y.key === "Home" ? 0 : a.length - 1, y.shiftKey);
        return;
      case "Enter":
        y.preventDefault(), N(de);
        return;
      case " ": {
        if (!f) return;
        y.preventDefault();
        const G = a[de];
        if (!G) return;
        const ce = G.ref.objectNumber;
        b(ce), ie(B.has(ce) ? l.filter((Y) => Y.objectNumber !== ce) : [...l, G.ref]);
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
        if (!oe || !f) return;
        y.preventDefault(), d.execute("page:select-all").catch(() => {
        });
        return;
    }
  }, sr = a[de]?.ref ?? null, fn = Ie ? P.drop : S;
  return /* @__PURE__ */ i("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: /* @__PURE__ */ i("div", {
      ref: m,
      role: "listbox",
      "aria-label": e("panels.thumbnails"),
      "aria-multiselectable": f || void 0,
      tabIndex: 0,
      "aria-activedescendant": v && sr ? `${t}-${sr.objectNumber}` : void 0,
      onKeyDown: vu,
      onFocus: (y) => y.target === y.currentTarget && _(y.currentTarget.matches(":focus-visible")),
      onBlur: (y) => y.target === y.currentTarget && _(!1),
      onDragEnter: gi,
      onDragOver: gi,
      onDragLeave: gu,
      onDrop: bu,
      className: "focus-visible:ring-accent relative flex min-h-0 flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset",
      children: /* @__PURE__ */ i(wc, {
        token: Mn,
        className: "flex-1",
        style: { position: "relative" },
        overlay: /* @__PURE__ */ i(R, { children: [fn && /* @__PURE__ */ i("div", {
          "aria-hidden": !0,
          className: "bg-accent pointer-events-none absolute rounded-full",
          style: {
            left: fn.line.x,
            top: fn.line.y,
            width: fn.line.width,
            height: fn.line.height
          }
        }), /* @__PURE__ */ i(jr, { axis: "y" })] }),
        pageChrome: (y) => {
          const j = y.ref.objectNumber, V = f && B.has(j), oe = y.pageIndex === r, G = v && sr?.objectNumber === j, ce = Ie && P.moving.has(j);
          return /* @__PURE__ */ i("div", {
            className: "group",
            style: {
              position: "absolute",
              inset: 0
            },
            children: [
              /* @__PURE__ */ i(pd, {
                label: e("thumbnails.page", { params: { page: y.pageIndex + 1 } }),
                id: `${t}-${j}`,
                role: "option",
                "aria-selected": f ? V : oe,
                "aria-current": oe ? "page" : void 0,
                tabIndex: -1,
                onClick: (Y) => we(y.ref, y.pageIndex, Y),
                onPointerDown: (Y) => jn(y.ref, Y),
                onContextMenu: (Y) => {
                  f && (Y.preventDefault(), Oe(y.ref), Ct(j));
                },
                className: `box-border cursor-pointer touch-manipulation rounded ${V || oe ? "border-accent border-2" : "border-border-subtle border"} ${oe ? "ring-accent-light ring-2" : ""} ${V ? "bg-accent/10" : ""} ${G ? "outline-accent outline outline-2 outline-offset-2" : ""} ${ce ? "bg-surface/60" : ""}`,
                style: {
                  position: "absolute",
                  top: y.frame.top,
                  left: y.frame.left,
                  right: y.frame.right,
                  bottom: y.frame.bottom
                }
              }),
              f && /* @__PURE__ */ i("span", {
                "data-epdf-page-menu": j,
                onClick: (Y) => Y.stopPropagation(),
                onPointerDownCapture: () => Oe(y.ref),
                className: `bg-elevated absolute rounded shadow-sm ${V || G ? "" : "opacity-0 focus-within:opacity-100 group-hover:opacity-100"}`,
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
        children: () => /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i(_c, { thumbnail: !0 }), /* @__PURE__ */ i(eu, { small: !0 })] })
      })
    })
  });
}
function o2() {
  const e = Ee("menu:page");
  return e.visible ? /* @__PURE__ */ i(nr, {
    cmd: e,
    variant: "icon",
    run: () => void e.run()
  }) : null;
}
const r2 = me(() => import("./search-panel-BsY-2v13-BlfnSd9d.js").then((e) => e.SearchPanel)), a2 = me(() => import("./search-panel-BsY-2v13-BlfnSd9d.js").then((e) => e.FindBar)), i2 = me(() => import("./comments-panel-BJ1GRhZ0-zy16IExe.js").then((e) => e.CommentsPanel)), s2 = me(() => import("./measurement-6M_KEsFK-DYvg8L8y.js").then((e) => e.MeasurementSection)), l2 = me(() => import("./annotation-style-BZv7nj7j-CVMCxllf.js").then((e) => e.AnnotationStylePanel)), c2 = me(() => import("./stamps-panel-BfRJ9uBl-BduO9DRT.js").then((e) => e.StampsPanel)), d2 = me(() => import("./signatures-panel-smWbAS42-BHhlWq7N.js").then((e) => e.SignaturesPanel)), u2 = me(() => import("./redaction-panel-Djm12Ydh-DLAfvX9D.js").then((e) => e.RedactionPanel)), p2 = me(() => import("./outline-panel-BfusJ14a-Bv6GumYv.js").then((e) => e.OutlinePanel)), f2 = me(() => import("./attachments-panel-CBvOCDpU-DSGNev1J.js").then((e) => e.AttachmentsPanel)), m2 = me(() => import("./form-design-panel-B4qGH4r--g_to9CsV.js").then((e) => e.FormDesignPanel)), ru = /* @__PURE__ */ new Map([
  ["thumbnails", {
    draw: () => /* @__PURE__ */ i(n2, {}),
    list: !0
  }],
  ["outline", {
    draw: (e) => /* @__PURE__ */ i(p2, {}, e ?? "none"),
    list: !0,
    scope: e1
  }],
  ["attachments", {
    draw: (e) => /* @__PURE__ */ i(f2, {}, e ?? "none"),
    list: !0
  }],
  ["search", {
    draw: (e) => /* @__PURE__ */ i(r2, {}, e ?? "none"),
    list: !0,
    bar: {
      when: (e, t) => e.tryCapability(sn, t ?? void 0)?.canSearch({ snippets: !0 }) === !1,
      draw: (e) => /* @__PURE__ */ i(a2, {}, e ?? "none")
    }
  }],
  ["comments", { draw: (e) => /* @__PURE__ */ i(i2, {}, e ?? "none") }],
  ["measurement", { draw: (e) => /* @__PURE__ */ i(s2, {}, e ?? "none") }],
  ["style", { draw: () => /* @__PURE__ */ i(l2, {}) }],
  ["stamps", { draw: () => /* @__PURE__ */ i(c2, {}) }],
  ["signatures", { draw: () => /* @__PURE__ */ i(d2, {}) }],
  ["redaction", { draw: () => /* @__PURE__ */ i(u2, {}) }],
  ["form-design", { draw: (e) => /* @__PURE__ */ i(m2, {}, e ?? "none") }]
]), h2 = [], ro = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]), g2 = (e, t) => ro(e.shown, t.shown) && ro(e.off, t.off) && ro(e.open, t.open) && ro(e.bars, t.bars), nl = /* @__PURE__ */ new WeakMap();
function b2(e, t) {
  let n = nl.get(e);
  return n || (n = {
    start: /* @__PURE__ */ new Set(),
    end: /* @__PURE__ */ new Set()
  }, nl.set(e, n)), n[t];
}
function ol({ side: e }) {
  const { data: t, env: n } = nt(), o = Se(), r = Q(H), a = xe(), s = F(() => Aw(t, e), [t, e]), { shown: l, off: d, open: c, bars: p } = le((u) => {
    const m = (g) => o.resolveCommand($t(g), a ?? void 0)?.visible;
    return {
      shown: s.filter((g) => m(g) === !0),
      off: s.filter((g) => m(g) === !1),
      open: r ? s.filter((g) => r.isOpen(g)) : h2,
      bars: s.filter((g) => ru.get(g)?.bar?.when(u, a) === !0)
    };
  }, g2);
  Ub((u) => u.onSurfaceOpened, (u) => {
    if (!(!r || !s.includes(u.id)))
      for (const m of s) m !== u.id && r.isOpen(m) && r.close(m);
  });
  const f = c.find((u) => l.includes(u)) ?? null;
  return I(() => {
    if (!r) return;
    for (const h of c) h !== f && (f !== null || d.includes(h)) && r.close(h);
    if (n === za) return;
    const u = t.panels ?? {}, m = b2(r, e), g = Lw(u, {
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
  const o = nt().data.panels?.[e], r = Se(), a = Q(H), s = xe(), l = ru.get(e), d = le((f) => l?.bar?.when(f, s) === !0), c = le(() => r.resolveCommand($t(e), s ?? void 0)?.label ?? null);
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
  }) : /* @__PURE__ */ i(l?.scope ?? R, { children: /* @__PURE__ */ i(Ky, {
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
const Nr = /* @__PURE__ */ new WeakSet();
function y2(e, t) {
  const { visible: n, enabled: o } = t;
  I(() => {
    !n && !e.hidden ? (e.hidden = !0, Nr.add(e)) : n && Nr.has(e) && (e.hidden = !1, Nr.delete(e)), o ? e.removeAttribute("aria-disabled") : e.setAttribute("aria-disabled", "true");
  }, [
    e,
    n,
    o
  ]);
}
function au({ icon: e, label: t }) {
  return e ? /* @__PURE__ */ i(X, {
    name: e,
    size: 20
  }) : /* @__PURE__ */ i("span", {
    className: "whitespace-nowrap px-1 text-sm",
    children: t
  });
}
function _2({ host: e, commandId: t, active: n }) {
  const o = Ee(t);
  return y2(e, o), o.visible ? /* @__PURE__ */ i(nr, {
    cmd: n ? {
      ...o,
      active: n
    } : o,
    variant: "icon",
    run: () => void o.run()
  }) : null;
}
function x2({ icon: e, label: t, active: n }) {
  const o = ye(t ? {
    label: t,
    labelShown: !e
  } : null);
  return /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    "aria-label": t ?? void 0,
    "aria-pressed": n || void 0,
    part: Pe(n),
    className: ze(n),
    children: /* @__PURE__ */ i(au, {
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
  const o = Ee(t);
  if (!o.visible) return null;
  const r = {
    ...o,
    label: e.label || o.label,
    icon: e.icon ?? o.icon,
    active: e.active || o.active
  };
  return /* @__PURE__ */ i(Kn, {
    command: r,
    choice: r.active ? "checkbox" : "none",
    onSelect: () => {
      o.run(), e.select(), n();
    }
  });
}
function O2({ menu: e }) {
  const [t, n] = C(!1), o = () => n(!1), r = ye(e.label ? {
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
        part: Pe(t),
        className: ze(t),
        onClick: () => n((a) => !a),
        children: /* @__PURE__ */ i(au, {
          icon: e.icon,
          label: e.label
        })
      }),
      r.element,
      t && /* @__PURE__ */ i(Bn, {
        onClose: o,
        children: /* @__PURE__ */ i("div", {
          className: "min-w-52 p-1",
          children: e.items.map((a, s) => a.command ? /* @__PURE__ */ i(M2, {
            item: a,
            commandId: a.command,
            onPicked: o
          }, s) : /* @__PURE__ */ i(Kn, {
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
  return e.icon ? /* @__PURE__ */ i(X, {
    name: e.icon,
    size: e.size ?? 20,
    title: e.label ?? void 0,
    className: "block"
  }) : null;
}
const rl = /* @__PURE__ */ new WeakMap();
let C2 = 0;
const T2 = (e) => {
  let t = rl.get(e);
  return t === void 0 && (t = C2++, rl.set(e, t)), t;
};
function E2({ components: e }) {
  const t = Xe(e.subscribe, e.list, e.list), n = Pd();
  return Xe(n.subscribe, n.version, n.version), /* @__PURE__ */ i(R, { children: t.map((o) => /* @__PURE__ */ i(R, { children: Ta(/* @__PURE__ */ i(Fn, {
    value: n.edgeOf(o.host),
    children: o.kind === "button" ? /* @__PURE__ */ i(k2, { button: o }) : o.kind === "menu" ? /* @__PURE__ */ i(O2, { menu: o }) : /* @__PURE__ */ i(P2, { icon: o })
  }), o.root) }, T2(o.host))) });
}
const N2 = 2500;
function A2() {
  const e = ee(), [t, n] = C(null), o = Ve((r) => n((a) => ({
    message: r,
    count: (a?.count ?? 0) + 1
  })), []);
  return T(() => {
    if (!t) return;
    const r = setTimeout(() => n(null), N2);
    return () => clearTimeout(r);
  }, [t]), {
    onShortcutRefused: Ve((r, a) => o(a.message), [o]),
    onCopyRefused: Ve(() => o(e("commands.notAllowed.doc-text-copy", { fallback: "Copying isn't allowed" })), [o, e]),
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
function L2() {
  return /* @__PURE__ */ i(qg, { children: ({ angle: e }) => /* @__PURE__ */ i("div", {
    className: "pointer-events-none whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs text-white",
    children: [e, "°"]
  }) });
}
const I2 = 12, R2 = 38;
function D2() {
  const e = ee(), { touch: t } = ut(), n = Fa("selection"), o = Ga(n);
  return !n || !o ? null : /* @__PURE__ */ i(Kg, {
    placement: "bottom",
    gap: t ? R2 : I2,
    children: /* @__PURE__ */ i(ii, {
      bar: n,
      view: o,
      label: e("commands.selection.strip")
    })
  });
}
const $2 = 12;
function z2() {
  const e = ee(), t = Fa("snapshot"), n = Ga(t);
  return !t || !n ? null : /* @__PURE__ */ i(Lg, {
    placement: "bottom",
    gap: $2,
    children: /* @__PURE__ */ i(ii, {
      bar: t,
      view: n,
      label: e("commands.snapshot.strip")
    })
  });
}
const al = [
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
], il = "shortcuts.other", F2 = /* @__PURE__ */ new Set([
  "selection",
  "annotation",
  "snapshot"
]), sl = (e) => e.split(":")[0] ?? e;
function B2(e, t) {
  const n = [...new Set(e.listShortcuts().map((r) => r.commandId))].flatMap((r) => {
    if (e.getRefusal(r, t)) return [];
    const a = e.resolveCommand(r, t);
    return !a || a.shortcuts.length === 0 ? [] : !a.visible && !F2.has(sl(r)) ? [] : [{
      commandId: r,
      label: a.label,
      shortcuts: a.shortcuts
    }];
  }), o = (r) => al.find((a) => a.areas.includes(sl(r.commandId)))?.titleKey ?? il;
  return [...al.map((r) => r.titleKey), il].map((r) => ({
    titleKey: r,
    rows: n.filter((a) => o(a) === r)
  })).filter((r) => r.rows.length > 0);
}
const K2 = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function j2() {
  const e = et(jc);
  return e.isOpen ? /* @__PURE__ */ i(H2, { onClose: e.close }) : null;
}
function H2({ onClose: e }) {
  const t = ee(), n = Je(), o = Se(), r = xe() ?? void 0, a = le(() => B2(o, r), K2), s = zo();
  return /* @__PURE__ */ i(Qa, {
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
        }), /* @__PURE__ */ i(pd, {
          label: t("panel.close"),
          onClick: e,
          className: "text-fg-muted hover:bg-hover hover:text-fg grid h-7 w-7 place-items-center rounded-md",
          children: /* @__PURE__ */ i(X, {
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
                children: gl(c, { isMac: s })
              }, c))
            })]
          }, d.commandId))
        })]
      }, l.titleKey))]
    })
  });
}
function U2() {
  return $g((e) => e.status), xc((e) => e.status), null;
}
function G2() {
  const e = Hb();
  return Yn((t) => t.onTargetChanged, (t) => {
    t.field && e.open("signatures");
  }), Yn((t) => t.onSignRequested, (t) => e.open("signature-sign", {
    exclusive: "modal",
    props: {
      field: t.field,
      mark: t.mark
    }
  })), Yn((t) => t.onInspectionRequested, (t) => e.open("signature-inspector", { props: { field: t.field } })), Yn((t) => t.onInvalidationPredicted, () => e.open("signatures")), null;
}
function W2() {
  const e = $v(), t = Vo((n) => n.documents.some((o) => o.hasUnsavedChanges));
  return T(() => {
    if (!e || !t) return;
    const n = (o) => {
      o.preventDefault(), o.returnValue = "";
    };
    return window.addEventListener("beforeunload", n), () => window.removeEventListener("beforeunload", n);
  }, [e, t]), null;
}
function V2({ name: e, onCancel: t, onClose: n }) {
  const o = ee(), r = Je();
  return /* @__PURE__ */ i(Qa, {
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
  const { setActive: t, close: n } = Aa(), { documents: o, activeId: r } = Vo(), a = ee(), [s, l] = C(null);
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
            c.status === "locked" && /* @__PURE__ */ i(X, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && c.openRequest && /* @__PURE__ */ i(X, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && !c.openRequest && /* @__PURE__ */ i(Jo, {
              content: { label: a(Zr(c.error)) },
              children: (u) => /* @__PURE__ */ i("span", {
                ...u,
                className: "flex flex-shrink-0",
                role: "img",
                "aria-label": a(Zr(c.error)),
                children: /* @__PURE__ */ i(X, {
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
              children: /* @__PURE__ */ i(X, {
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
const ao = 40, iu = {
  x: 8,
  y: 28
}, fo = "#1a1a1a", On = "#ffffff", Y2 = "#34a853";
function X2(e, t, n) {
  const o = Jc(e, n);
  if (!o) return null;
  const r = [], a = [];
  for (const s of o) {
    const l = typeof s == "string" ? {
      d: s,
      fill: void 0,
      stroke: void 0
    } : s, d = l.fill === !0 ? fo : l.fill ? t?.[l.fill] : void 0, c = l.stroke ? t?.[l.stroke] ?? fo : l.fill ? "none" : fo;
    r.push(`<path d="${l.d}" fill="none" stroke="${On}" stroke-width="3.5"/>`);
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
const vn = (e, t, n, o) => `<line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${On}" stroke-width="3"/><line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${fo}" stroke-width="1.25"/>`;
function Z2(e) {
  const { x: t, y: n } = iu;
  return e === "crosshair" ? vn(t, n - 6, t, n + 6) + vn(t - 6, n, t + 6, n) : e === "ibeam" ? vn(t, n - 6.5, t, n + 6.5) + vn(t - 2.5, n - 6.5, t + 2.5, n - 6.5) + vn(t - 2.5, n + 6.5, t + 2.5, n + 6.5) : `<circle cx="${t}" cy="${n}" r="7.5" fill="${Y2}" stroke="${On}" stroke-width="1.5"/><line x1="${t}" y1="${n - 3.5}" x2="${t}" y2="${n + 3.5}" stroke="${On}" stroke-width="2"/><line x1="${t - 3.5}" y1="${n}" x2="${t + 3.5}" y2="${n}" stroke="${On}" stroke-width="2"/>`;
}
function J2(e, t, n, o) {
  const r = X2(t, n, o);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ao}" height="${ao}" viewBox="0 0 ${ao} ${ao}" fill="none" stroke-linecap="round" stroke-linejoin="round">` + Z2(e) + (r ? `<g transform="translate(17 3) scale(${(20 / 24).toFixed(4)})" stroke-width="2">${r}</g>` : "") + "</svg>";
}
const Q2 = {
  crosshair: "crosshair",
  text: "ibeam",
  copy: "plus"
};
function e_() {
  const e = zg((s) => s.activeToolId) ?? "pointer", t = db(e), n = qc(), o = lb().tools.get(e)?.ghost ? void 0 : qt[e], r = (s) => t[s] ?? void 0, a = o?.accent ? {
    primary: r(o.accent.primary),
    secondary: o.accent.secondary ? r(o.accent.secondary) : void 0
  } : void 0;
  return Fg(o ? {
    toolId: e,
    cursors: Object.fromEntries(Object.entries(Q2).map(([s, l]) => [s, {
      svg: J2(l, o.icon, a, n),
      hotspot: iu
    }]))
  } : null), null;
}
const t_ = () => et("redact-confirm").isOpen, n_ = () => bb((e) => e.calibrationRequest !== null), o_ = () => et("signature-sign").isOpen, r_ = () => et("signature-maker").isOpen, a_ = () => et("signature-inspector").isOpen, i_ = () => et("print").isOpen, s_ = me(() => import("./redact-confirm-C0AI8Tbt-DXMcZklC.js").then((e) => e.RedactConfirmModal), { shownWhile: t_ }), l_ = me(() => import("./measurement-6M_KEsFK-DYvg8L8y.js").then((e) => e.CalibrationDialog), { shownWhile: n_ }), c_ = me(() => import("./sign-dialog-BZ-u3DaO-CilpzX8q.js").then((e) => e.SignDialog), { shownWhile: o_ }), d_ = me(() => import("./signature-maker-Lp7uuutB-Bdm7eQMk.js").then((e) => e.SignatureMakerModal), { shownWhile: r_ }), u_ = me(() => import("./signature-inspector-DgkYwQHv-BHuwQWBC.js").then((e) => e.SignatureInspector), { shownWhile: a_ }), p_ = me(() => import("./print-dialog-DPur4IlU-DVP-GA5k.js").then((e) => e.PrintDialog), { shownWhile: i_ }), f_ = () => et(zc).isOpen, ll = me(() => import("./grant-prompt-Co4bzHaR-DqsqFBYp.js").then((e) => e.GrantPrompt), { prefetch: !1 }), m_ = () => ko((e) => e.identityRequest !== void 0), h_ = me(() => import("./grant-prompt-Co4bzHaR-DqsqFBYp.js").then((e) => e.VisitorIdentityDialog), {
  shownWhile: m_,
  prefetch: !1
}), g_ = me(() => import("./outline-properties-D2EBON1r-vU1rituo.js").then((e) => e.OutlinePropertiesDialog), { shownWhile: f_ });
function b_() {
  const e = Cu(nt().data);
  return e === "never" ? null : /* @__PURE__ */ i("slot", {
    name: "tabs",
    children: /* @__PURE__ */ i(q2, { visibility: e })
  });
}
function v_() {
  const e = ee();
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
  const t = xe(), n = ko((r) => r.status), o = ko((r) => r.openRequest !== void 0);
  return t === null ? /* @__PURE__ */ i("div", {
    className: "min-w-0 flex-1 overflow-auto",
    children: /* @__PURE__ */ i("slot", { name: "empty" })
  }) : n === "locked" ? /* @__PURE__ */ i(Ey, {}, t) : n === "error" ? o ? /* @__PURE__ */ i(ll, {}, t) : /* @__PURE__ */ i(Ny, {}, t) : /* @__PURE__ */ i(dg, {
    fallback: /* @__PURE__ */ i(v_, {}),
    children: [e, o && /* @__PURE__ */ i("div", {
      className: "absolute inset-0 z-40",
      children: /* @__PURE__ */ i(ll, {}, t)
    })]
  });
}
function y_({ children: e }) {
  const { dir: t } = ut();
  return /* @__PURE__ */ i("div", {
    dir: t,
    className: "contents",
    children: e
  });
}
function __({ components: e }) {
  const t = A2(), n = k(null);
  return jb({
    target: n,
    onRefused: t.onShortcutRefused
  }), sb(), aw(), /* @__PURE__ */ i(R, { children: [/* @__PURE__ */ i(_y, {}), /* @__PURE__ */ i(Ww, {
    rootRef: n,
    className: "bg-app text-fg flex h-full flex-col outline-none",
    children: [
      e && /* @__PURE__ */ i(E2, { components: e }),
      /* @__PURE__ */ i(x0, {}),
      /* @__PURE__ */ i(W2, {}),
      /* @__PURE__ */ i("slot", { name: "header" }),
      /* @__PURE__ */ i(b_, {}),
      /* @__PURE__ */ i(no, { edge: "top" }),
      /* @__PURE__ */ i("div", {
        className: "relative flex min-h-0 flex-1",
        children: [
          t.element,
          /* @__PURE__ */ i(no, { edge: "start" }),
          /* @__PURE__ */ i(Ay, {
            className: "relative flex min-w-0 flex-1",
            children: /* @__PURE__ */ i(w_, { children: [
              /* @__PURE__ */ i(ol, { side: "start" }),
              /* @__PURE__ */ i("div", {
                className: "relative min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ i(e_, {}),
                  /* @__PURE__ */ i(Hg, {
                    target: n,
                    onRefused: t.onCopyRefused
                  }),
                  /* @__PURE__ */ i(wc, {
                    overlay: /* @__PURE__ */ i(y_, { children: [
                      /* @__PURE__ */ i(fy, {}),
                      /* @__PURE__ */ i(Ty, {}),
                      /* @__PURE__ */ i(L2, {}),
                      /* @__PURE__ */ i(D2, {}),
                      /* @__PURE__ */ i(z2, {}),
                      /* @__PURE__ */ i(u_, {}),
                      /* @__PURE__ */ i(jg, {}),
                      /* @__PURE__ */ i(jr, { axis: "y" }),
                      /* @__PURE__ */ i(jr, { axis: "x" })
                    ] }),
                    className: "h-full w-full",
                    style: {
                      background: "var(--epdf-canvas)",
                      direction: "ltr"
                    },
                    children: () => /* @__PURE__ */ i(R, { children: [
                      /* @__PURE__ */ i(_c, {}),
                      /* @__PURE__ */ i(eu, {}),
                      /* @__PURE__ */ i(Bg, {}),
                      /* @__PURE__ */ i(iw, {}),
                      /* @__PURE__ */ i(Bb, {}),
                      /* @__PURE__ */ i(ab, {}),
                      /* @__PURE__ */ i(Lb, {}),
                      /* @__PURE__ */ i(Ig, {})
                    ] })
                  })
                ]
              }),
              /* @__PURE__ */ i(ol, { side: "end" }),
              /* @__PURE__ */ i(s_, {}),
              /* @__PURE__ */ i(l_, {}),
              /* @__PURE__ */ i(Ly, {}),
              /* @__PURE__ */ i(p_, {}),
              /* @__PURE__ */ i(g_, {}),
              /* @__PURE__ */ i(j2, {}),
              /* @__PURE__ */ i(G2, {}),
              /* @__PURE__ */ i(U2, {}),
              /* @__PURE__ */ i(Oy, {}),
              /* @__PURE__ */ i(c_, {}),
              /* @__PURE__ */ i(d_, {}),
              /* @__PURE__ */ i(h_, {})
            ] })
          }),
          /* @__PURE__ */ i(no, { edge: "end" })
        ]
      }),
      /* @__PURE__ */ i(no, { edge: "bottom" }),
      /* @__PURE__ */ i("slot", { name: "footer" })
    ]
  })] });
}
function x_({ slot: e, onReady: t, onDocumentChange: n }) {
  const o = dt();
  return I(() => {
    const r = e.attach(o);
    if (t?.(r), n) {
      r.watch(() => r.documents.getActiveId(), (s) => n(s));
      const a = r.documents.getActiveId();
      a !== null && n(a);
    }
    return () => e.release(o);
  }, [o]), null;
}
const cl = /* @__PURE__ */ new Set(), dl = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function su(e, t, n) {
  const o = X0(e, t), r = Z0(e, t), a = (s, l) => l?.length ? [.../* @__PURE__ */ new Set([...s, ...l])] : s;
  return {
    disabled: {
      disabledCategories: a(o.disabledCategories, n.commands?.disabledCategories),
      disabledCommands: a(o.disabledCommands, n.commands?.disabledCommands)
    },
    byHand: {
      editable: $s(n.annotation?.editable ?? !0, r.editable),
      fillable: $s(n.form?.fillable ?? !0, r.fillable)
    }
  };
}
function k_({ registered: e, settings: t, yours: n, locale: o, features: r, disable: a, readOnly: s, appState: l }) {
  const d = dt(), c = k(e);
  return I(() => {
    const { disabled: p, byHand: f } = su({
      features: r,
      disable: a,
      readOnly: s
    }, n, t), u = c.current;
    c.current = {
      locale: o,
      disabled: p,
      byHand: f,
      appState: l
    }, Object.is(u.appState, l) || d.capability(Fe).updateSettings({ appState: l }), zs(u.byHand.editable, f.editable) || d.settingsOf(_e).updateSettings({ editable: f.editable }), zs(u.byHand.fillable, f.fillable) || d.settingsOf(Bt).updateSettings({ fillable: f.fillable }), (!dl(u.disabled.disabledCategories, p.disabledCategories) || !dl(u.disabled.disabledCommands, p.disabledCommands)) && d.capability(Fe).updateSettings(p), u.locale !== o && d.capability(Ko).setLocale(o).catch(() => {
    });
  }), null;
}
function S_() {
  return /* @__PURE__ */ i("div", {
    className: "bg-app text-fg-muted grid h-full place-items-center",
    children: /* @__PURE__ */ i("div", {
      className: "animate-pulse text-sm",
      children: ee()("demo.starting")
    })
  });
}
function ul({ engine: e, initialDocuments: t, fetch: n, fallback: o, commands: r, appState: a, icons: s, strings: l, locale: d = "auto", features: c, disable: p, readOnly: f, scope: u, identity: m, notAllowed: g, layout: h, size: w, touch: b, plugins: v, fonts: _, warnBeforeLeaving: P, theme: M, themeTarget: x, components: S, onReady: O, onDocumentChange: E, onPanelResize: D }) {
  const [K] = C(Md), [A] = C(() => {
    const te = _w(v), { locales: Le, loaders: pn, codes: Pt } = t0(l), ot = te.settings.i18n?.fallbackLocale, N = Yv(ot, Pt), ie = N === null ? [`the viewer has no language "${ot}" to fall back to, so it falls back to English: give its words in \`strings\``] : [], we = { ...ei };
    for (const { name: Ie, plugin: Hn } of te.own) Hn.token && (we[Ie] = Hn.token);
    const Oe = gw(we), Ct = new Set(_s.map((Ie) => Ie.id)), Tt = Lv([..._s, ...Mv(te.settings.annotation?.tools ?? [], (Ie) => Ct.has(Ie))], r ?? [], {
      plugins: we,
      viewer: Oe.current
    }, { isMac: zo() }), jn = (r ?? []).flatMap((Ie) => Ie.categories ?? []);
    return {
      slot: Oe,
      viewerCommands: Tt,
      layout: h,
      size: w,
      touch: b,
      icons: s ?? {},
      stamp: te.viewer.stamp,
      signature: te.viewer.signature,
      fonts: _ ?? [],
      warnBeforeLeaving: P !== !1,
      onPanelResize: D,
      i18n: {
        locales: Le,
        loaders: pn,
        codes: Pt,
        fallback: N ?? "en",
        initial: Os(d, Pt, N ?? "en")
      },
      plugins: {
        ...te,
        problems: [...te.problems, ...ie]
      },
      tokens: we,
      yourCategories: jn,
      ...su({
        features: c,
        disable: p,
        readOnly: f
      }, jn, te.settings),
      appState: a
    };
  });
  T(() => {
  }, [A]), T(() => {
    for (const te of A.plugins.problems) console.warn(`[embedpdf] plugins: ${te}`);
  }, [A]), T(() => {
    for (const te of Y0(c, A.yourCategories))
      cl.has(te) || (cl.add(te), console.warn(`[embedpdf] features: no feature or part is called "${te}"`));
  }, [c, A]);
  const { settings: B } = A.plugins, [de] = C(() => [
    Si(Gs({ layout: "vertical" }, B.stage)),
    Si({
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
      ...B.thumbnails,
      id: "stage-thumbs",
      token: Mn
    }),
    Yf(B.render),
    Lm(),
    rh(),
    nh(),
    Tm(),
    Nm(),
    Gf(B.interaction),
    Wf({ provider: If }),
    Pm(B.selection),
    xm({
      ...B.annotation,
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
        ...B.annotation?.tools ?? []
      ],
      editable: A.byHand.editable
    }),
    wm(),
    dm({
      fonts: rw(A.signature.fonts),
      ...B.stamp
    }),
    Ym(Gs({ javascript: { enabled: !0 } }, B.actions)),
    _m({
      ...B.form,
      fillable: A.byHand.fillable
    }),
    $m(B.signature),
    vm(),
    om(B.redaction),
    im(B.measurement),
    eh(B.search),
    pm({
      locale: A.i18n.initial,
      fallbackLocale: A.i18n.fallback,
      locales: A.i18n.locales,
      loaders: A.i18n.loaders
    }),
    bm({
      ...B.commands,
      commands: [...A.viewerCommands.commands, ...B.commands?.commands ?? []],
      ...A.appState === void 0 ? {} : { appState: A.appState },
      ...A.disabled,
      ...g ? { notAllowed: g } : {}
    }),
    Hf(),
    ...A.plugins.own.map(({ plugin: te }) => te)
  ]), Me = A;
  return /* @__PURE__ */ i(ew, {
    preference: Hd(M).preference,
    target: x,
    children: /* @__PURE__ */ i(fg, {
      engine: e,
      plugins: de,
      initialDocuments: t,
      fetch: n,
      scope: u,
      identity: m,
      fallback: o ?? /* @__PURE__ */ i(S_, {}),
      onReady: (te) => void A.slot.attach(te),
      children: /* @__PURE__ */ i(Iv, {
        value: Me,
        children: [
          /* @__PURE__ */ i(k_, {
            registered: {
              locale: A.i18n.initial,
              disabled: A.disabled,
              byHand: A.byHand,
              appState: A.appState
            },
            settings: B,
            yours: A.yourCategories,
            locale: Os(d, A.i18n.codes, A.i18n.fallback),
            features: c,
            disable: p,
            readOnly: f,
            appState: a
          }),
          /* @__PURE__ */ i(x_, {
            slot: A.slot,
            onReady: O,
            onDocumentChange: E
          }),
          /* @__PURE__ */ i(g1, {
            value: K,
            children: /* @__PURE__ */ i(n0, {
              locale: d,
              children: /* @__PURE__ */ i(__, { components: S })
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
  "fetch",
  "appState"
]), O_ = (e) => M_.has(e), pl = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function Qr(e, t) {
  return Object.is(e, t) ? !0 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((n, o) => Qr(n, t[o])) : pl(e) && pl(t) ? [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].every((o) => Qr(e[o], t[o])) : !1;
}
function P_(e, t) {
  const n = e, o = t;
  return [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(o)])].filter((a) => !Qr(n[a], o[a]));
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
const rr = (e) => typeof e == "object" && "kind" in e, T_ = (e) => typeof e == "string" || e instanceof ArrayBuffer || e instanceof Uint8Array || typeof Blob < "u" && e instanceof Blob;
function E_(e) {
  return (typeof e == "string" ? decodeURIComponent(e.split("?")[0].split("/").pop() ?? "") : typeof File < "u" && e instanceof File ? e.name : "").replace(/\.pdf$/i, "") || "Document";
}
const lu = (e) => typeof e == "string" ? e : rr(e) ? "id" in e && typeof e.id == "string" ? e.id : "document" : typeof File < "u" && e instanceof File ? e.name : "document";
function cu(e, t, n = Promise.resolve()) {
  if (rr(e))
    return {
      source: async () => (await n, e)
    };
  if (!T_(e))
    return {
      source: async () => {
        throw new vo("invalid-input", "documents", "this viewer can't open that document");
      }
    };
  const o = E_(e);
  return typeof e == "string" ? { name: o, source: async () => ({ kind: "url", url: e, id: t }) } : {
    name: o,
    source: async () => {
      const r = e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : new Uint8Array(e);
      if (!nm(r)) throw new vo("invalid-input", "documents", `${o} isn't a PDF`);
      return { kind: "bytes", id: t, bytes: r };
    }
  };
}
function N_(e, t = (n) => n) {
  const n = /* @__PURE__ */ new Set(), o = (r) => {
    let a = r;
    for (let s = 2; n.has(a); s++) a = `${r}#${s}`;
    return n.add(a), a;
  };
  return e.map(({ src: r, name: a, password: s, active: l }) => {
    const d = t(r);
    return {
      ...rr(d) ? { source: d } : cu(d, o(lu(d))),
      ...a !== void 0 ? { name: a } : {},
      ...s !== void 0 ? { password: s } : {},
      ...l ? { active: l } : {}
    };
  });
}
function A_(e, t) {
  if (!t) return e;
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
function L_(e) {
  const t = {}, n = e.getAttribute("src"), o = e.getAttribute("locale"), r = e.getAttribute("theme");
  return n && (t.src = n), o && (t.locale = o), (r === "light" || r === "dark" || r === "system") && (t.theme = r), t;
}
const I_ = '/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-green-600:oklch(62.7% .194 149.214);--color-black:#000;--color-white:#fff;--spacing:4px;--container-sm:384px;--text-xs:12px;--text-xs--line-height:calc(1/.75);--text-sm:14px;--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg:18px;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-normal:0em;--tracking-wide:.025em;--ease-out:cubic-bezier(0,0,.2,1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-1{inset:calc(var(--spacing)*1)}.inset-2{inset:calc(var(--spacing)*2)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-2{inset-inline:calc(var(--spacing)*2)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.inset-y-1{inset-block:calc(var(--spacing)*1)}.-start-1{inset-inline-start:calc(var(--spacing)*-1)}.start-0{inset-inline-start:calc(var(--spacing)*0)}.start-2{inset-inline-start:calc(var(--spacing)*2)}.-end-1{inset-inline-end:calc(var(--spacing)*-1)}.end-0{inset-inline-end:calc(var(--spacing)*0)}.end-1{inset-inline-end:calc(var(--spacing)*1)}.end-2{inset-inline-end:calc(var(--spacing)*2)}.end-4{inset-inline-end:calc(var(--spacing)*4)}.top-0{top:calc(var(--spacing)*0)}.top-1{top:calc(var(--spacing)*1)}.top-2{top:calc(var(--spacing)*2)}.top-4{top:calc(var(--spacing)*4)}.bottom-16{bottom:calc(var(--spacing)*16)}.isolate{isolation:isolate}.z-10{z-index:10}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[35\\]{z-index:35}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.m-0{margin:calc(var(--spacing)*0)}.my-1{margin-block:calc(var(--spacing)*1)}.-ms-1\\.5{margin-inline-start:calc(var(--spacing)*-1.5)}.ms-1{margin-inline-start:calc(var(--spacing)*1)}.ms-1\\.5{margin-inline-start:calc(var(--spacing)*1.5)}.ms-4{margin-inline-start:calc(var(--spacing)*4)}.me-1\\.5{margin-inline-end:calc(var(--spacing)*1.5)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-2\\.5{margin-top:calc(var(--spacing)*2.5)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-5{margin-top:calc(var(--spacing)*5)}.mt-6{margin-top:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-5{margin-bottom:calc(var(--spacing)*5)}.box-border{box-sizing:border-box}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.h-0{height:calc(var(--spacing)*0)}.h-0\\.5{height:calc(var(--spacing)*.5)}.h-1{height:calc(var(--spacing)*1)}.h-1\\.5{height:calc(var(--spacing)*1.5)}.h-3{height:calc(var(--spacing)*3)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-6{height:calc(var(--spacing)*6)}.h-7{height:calc(var(--spacing)*7)}.h-8{height:calc(var(--spacing)*8)}.h-9{height:calc(var(--spacing)*9)}.h-16{height:calc(var(--spacing)*16)}.h-24{height:calc(var(--spacing)*24)}.h-\\[22px\\]{height:22px}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:calc(var(--spacing)*48)}.max-h-60{max-height:calc(var(--spacing)*60)}.max-h-full{max-height:100%}.min-h-0{min-height:calc(var(--spacing)*0)}.min-h-5{min-height:calc(var(--spacing)*5)}.min-h-11{min-height:calc(var(--spacing)*11)}.w-0\\.5{width:calc(var(--spacing)*.5)}.w-2{width:calc(var(--spacing)*2)}.w-3{width:calc(var(--spacing)*3)}.w-4{width:calc(var(--spacing)*4)}.w-5{width:calc(var(--spacing)*5)}.w-6{width:calc(var(--spacing)*6)}.w-7{width:calc(var(--spacing)*7)}.w-8{width:calc(var(--spacing)*8)}.w-9{width:calc(var(--spacing)*9)}.w-10{width:calc(var(--spacing)*10)}.w-24{width:calc(var(--spacing)*24)}.w-36{width:calc(var(--spacing)*36)}.w-64{width:calc(var(--spacing)*64)}.w-72{width:calc(var(--spacing)*72)}.w-80{width:calc(var(--spacing)*80)}.w-96{width:calc(var(--spacing)*96)}.w-\\[24rem\\]{width:384px}.w-\\[26rem\\]{width:416px}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.max-w-24{max-width:calc(var(--spacing)*24)}.max-w-64{max-width:calc(var(--spacing)*64)}.max-w-\\[16rem\\]{max-width:256px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[calc\\(100\\%-1rem\\)\\]{max-width:calc(100% - 16px)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 32px)}.max-w-full{max-width:100%}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-8{min-width:calc(var(--spacing)*8)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-52{min-width:calc(var(--spacing)*52)}.min-w-56{min-width:calc(var(--spacing)*56)}.min-w-\\[120px\\]{min-width:120px}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.rotate-90{rotate:90deg}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-col-resize{cursor:col-resize}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-pan-x{--tw-pan-x:pan-x;touch-action:var(--tw-pan-x,)var(--tw-pan-y,)var(--tw-pinch-zoom,)}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.resize{resize:both}.resize-none{resize:none}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-\\[2fr_1fr\\]{grid-template-columns:2fr 1fr}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-nowrap{flex-wrap:nowrap}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-2\\.5{gap:calc(var(--spacing)*2.5)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-x-1{column-gap:calc(var(--spacing)*1)}.gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}.gap-x-4{column-gap:calc(var(--spacing)*4)}.gap-y-0\\.5{row-gap:calc(var(--spacing)*.5)}.gap-y-2{row-gap:calc(var(--spacing)*2)}.gap-y-3{row-gap:calc(var(--spacing)*3)}.self-center{align-self:center}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-clip{overflow:clip}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:calc(var(--epdf-radius)*4/3)}.rounded-md{border-radius:var(--epdf-radius)}.rounded-none{border-radius:0}.rounded-sm{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-xl{border-radius:calc(var(--epdf-radius)*2)}.rounded-xs{border-radius:calc(var(--epdf-radius)/2)}.rounded-t-2xl{border-top-left-radius:calc(var(--epdf-radius)*8/3);border-top-right-radius:calc(var(--epdf-radius)*8/3)}.rounded-t-lg{border-top-left-radius:calc(var(--epdf-radius)*4/3);border-top-right-radius:calc(var(--epdf-radius)*4/3)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-s-2{border-inline-start-style:var(--tw-border-style);border-inline-start-width:2px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-none{--tw-border-style:none;border-style:none}.border-accent{border-color:var(--epdf-accent)}.border-border,.border-border-strong{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-strong{border-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.border-border-subtle{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-subtle{border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.border-red-400{border-color:var(--color-red-400)}.border-red-500\\/40{border-color:#fb2c3666}@supports (color:color-mix(in lab,red,red)){.border-red-500\\/40{border-color:color-mix(in oklab,var(--color-red-500)40%,transparent)}}.border-transparent{border-color:#0000}.border-t-accent{border-top-color:var(--epdf-accent)}.border-b-accent{border-bottom-color:var(--epdf-accent)}.border-b-transparent{border-bottom-color:#0000}.bg-accent,.bg-accent-active{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent-active{background-color:color-mix(in srgb,var(--epdf-accent)65%,black)}}.bg-accent-light,.bg-accent-light\\/60{background-color:var(--embedpdf-accent-tint)}@supports (color:color-mix(in lab,red,red)){.bg-accent-light\\/60{background-color:color-mix(in oklab,var(--embedpdf-accent-tint)60%,transparent)}}.bg-accent\\/10{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent\\/10{background-color:color-mix(in oklab,var(--epdf-accent)10%,transparent)}}.bg-app{background-color:var(--epdf-background)}.bg-black\\/30{background-color:#0000004d}@supports (color:color-mix(in lab,red,red)){.bg-black\\/30{background-color:color-mix(in oklab,var(--color-black)30%,transparent)}}.bg-black\\/80{background-color:#000c}@supports (color:color-mix(in lab,red,red)){.bg-black\\/80{background-color:color-mix(in oklab,var(--color-black)80%,transparent)}}.bg-border,.bg-border-strong{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-strong{background-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.bg-border-subtle{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-subtle{background-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.bg-elevated,.bg-elevated\\/95{background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.bg-elevated\\/95{background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.bg-hover{background-color:var(--epdf-hover)}.bg-red-500\\/10{background-color:#fb2c361a}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}}.bg-red-600{background-color:var(--color-red-600)}.bg-selected{background-color:var(--embedpdf-accent-tint)}.bg-surface,.bg-surface-alt{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface-alt{background-color:color-mix(in srgb,var(--epdf-surface),var(--epdf-text)6%)}}.bg-surface\\/60{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/60{background-color:color-mix(in oklab,var(--epdf-surface)60%,transparent)}}.bg-surface\\/80{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/80{background-color:color-mix(in oklab,var(--epdf-surface)80%,transparent)}}.bg-tooltip{background-color:var(--epdf-tooltip)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:calc(var(--spacing)*0)}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-5{padding:calc(var(--spacing)*5)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.p-\\[5px\\]{padding:5px}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.py-4{padding-block:calc(var(--spacing)*4)}.py-8{padding-block:calc(var(--spacing)*8)}.py-10{padding-block:calc(var(--spacing)*10)}.ps-2{padding-inline-start:calc(var(--spacing)*2)}.ps-2\\.5{padding-inline-start:calc(var(--spacing)*2.5)}.ps-3{padding-inline-start:calc(var(--spacing)*3)}.ps-7{padding-inline-start:calc(var(--spacing)*7)}.ps-8{padding-inline-start:calc(var(--spacing)*8)}.pe-1{padding-inline-end:calc(var(--spacing)*1)}.pe-2{padding-inline-end:calc(var(--spacing)*2)}.pe-2\\.5{padding-inline-end:calc(var(--spacing)*2.5)}.pe-7{padding-inline-end:calc(var(--spacing)*7)}.pe-9{padding-inline-end:calc(var(--spacing)*9)}.pt-1\\.5{padding-top:calc(var(--spacing)*1.5)}.pt-2{padding-top:calc(var(--spacing)*2)}.pt-3{padding-top:calc(var(--spacing)*3)}.pt-4{padding-top:calc(var(--spacing)*4)}.pr-2{padding-right:calc(var(--spacing)*2)}.pb-0{padding-bottom:calc(var(--spacing)*0)}.pb-1{padding-bottom:calc(var(--spacing)*1)}.pb-1\\.5{padding-bottom:calc(var(--spacing)*1.5)}.pb-3{padding-bottom:calc(var(--spacing)*3)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-end{text-align:end}.text-left{text-align:left}.text-start{text-align:start}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-8{--tw-leading:calc(var(--spacing)*8);line-height:calc(var(--spacing)*8)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-normal{--tw-tracking:var(--tracking-normal);letter-spacing:var(--tracking-normal)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent{color:var(--epdf-accent)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-fg{color:var(--epdf-text)}.text-fg-disabled{color:var(--epdf-text-muted)}@supports (color:color-mix(in lab,red,red)){.text-fg-disabled{color:color-mix(in srgb,var(--epdf-text-muted)60%,var(--epdf-surface))}}.text-fg-muted{color:var(--epdf-text-muted)}.text-fg-secondary{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.text-fg-secondary{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.text-green-600{color:var(--color-green-600)}.text-on-accent{color:var(--epdf-surface)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-tooltip-fg{color:var(--epdf-tooltip-text)}.text-white{color:var(--color-white)}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.accent-accent{accent-color:var(--epdf-accent)}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-accent{--tw-ring-color:var(--epdf-accent)}.ring-accent-light{--tw-ring-color:var(--embedpdf-accent-tint)}.ring-accent\\/40{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/40{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.ring-accent\\/60{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/60{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)60%,transparent)}}.ring-offset-1{--tw-ring-offset-width:1px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.\\!outline{outline-style:var(--tw-outline-style)!important;outline-width:1px!important}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-2{outline-offset:2px}.outline-accent{outline-color:var(--epdf-accent)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,)}.transition-\\[translate\\,height\\]{transition-property:translate,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\]{transition-property:translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[font-variant-emoji\\:text\\]{font-variant-emoji:text}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){.group-hover\\:opacity-100:is(:where(.group):hover *),.group-hover\\/body\\:opacity-100:is(:where(.group\\/body):hover *){opacity:1}}.peer-checked\\:opacity-100:is(:where(.peer):checked~*){opacity:1}.selection\\:underline ::selection{text-decoration-line:underline}.selection\\:underline::selection{text-decoration-line:underline}.placeholder\\:text-fg-muted::placeholder{color:var(--epdf-text-muted)}.first\\:mt-0:first-child{margin-top:calc(var(--spacing)*0)}.open\\:flex:is([open],:popover-open,:open){display:flex}.open\\:grid:is([open],:popover-open,:open){display:grid}.open\\:flex-col:is([open],:popover-open,:open){flex-direction:column}.open\\:justify-end:is([open],:popover-open,:open){justify-content:flex-end}.checked\\:border-accent:checked{border-color:var(--epdf-accent)}.checked\\:bg-accent:checked{background-color:var(--epdf-accent)}.focus-within\\:opacity-100:focus-within{opacity:1}@media(hover:hover){.hover\\:border-border:hover{border-color:var(--epdf-border)}.hover\\:border-b-accent:hover{border-bottom-color:var(--epdf-accent)}.hover\\:border-b-fg-muted:hover{border-bottom-color:var(--epdf-text-muted)}.hover\\:bg-accent:hover,.hover\\:bg-accent-hover:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent-hover:hover{background-color:color-mix(in srgb,var(--epdf-accent)80%,black)}}.hover\\:bg-accent\\/20:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent\\/20:hover{background-color:color-mix(in oklab,var(--epdf-accent)20%,transparent)}}.hover\\:bg-hover:hover{background-color:var(--epdf-hover)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-transparent:hover{background-color:#0000}.hover\\:text-fg:hover,.hover\\:text-fg-secondary:hover{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-fg-secondary:hover{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-0:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-accent:hover{--tw-ring-color:var(--epdf-accent)}}.focus\\:border-accent:focus{border-color:var(--epdf-accent)}.focus\\:border-red-400:focus{border-color:var(--color-red-400)}.focus\\:opacity-100:focus{opacity:1}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-accent:focus{--tw-ring-color:var(--epdf-accent)}.focus\\:ring-red-400:focus{--tw-ring-color:var(--color-red-400)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-accent\\/40:focus-visible{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-accent\\/40:focus-visible{background-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.focus-visible\\:bg-hover:focus-visible{background-color:var(--epdf-hover)}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-accent:focus-visible{--tw-ring-color:var(--epdf-accent)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset:inset}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}:where([data-dragging]) .in-data-dragging\\:transition-none{transition-property:none}.aria-disabled\\:cursor-not-allowed[aria-disabled=true]{cursor:not-allowed}.aria-disabled\\:opacity-40[aria-disabled=true]{opacity:.4}@media(hover:hover){.aria-disabled\\:hover\\:bg-transparent[aria-disabled=true]:hover{background-color:#0000}}.aria-\\[invalid\\=true\\]\\:border-red-600[aria-invalid=true]{border-color:var(--color-red-600)}@media(prefers-reduced-motion:no-preference){.motion-safe\\:animate-spin{animation:var(--animate-spin)}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}.rtl\\:origin-top-right:where(:dir(rtl),[dir=rtl],[dir=rtl] *){transform-origin:100% 0}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x: -100% ;scale:var(--tw-scale-x)var(--tw-scale-y)}.rtl\\:-rotate-90:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:-90deg}@starting-style{.starting\\:-translate-x-full{--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-x-full{--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-y-full{--tw-translate-y:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:opacity-0{opacity:0}}@starting-style{.rtl\\:starting\\:-translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.rtl\\:starting\\:translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@media(forced-colors:active){.forced-colors\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.forced-colors\\:-outline-offset-2{outline-offset:-2px}.forced-colors\\:outline-solid{--tw-outline-style:solid;outline-style:solid}}.float-pill\\:pointer-events-auto>div:has(>[data-epdf-toolbar-item]:not(:empty)){pointer-events:auto}.float-pill\\:rounded-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-radius:calc(var(--epdf-radius)*4/3)}.float-pill\\:border>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-style:var(--tw-border-style);border-width:1px}.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.float-pill\\:p-0\\.5>div:has(>[data-epdf-toolbar-item]:not(:empty)){padding:calc(var(--spacing)*.5)}.float-pill\\:shadow-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{--embedpdf-host-accent:var(--epdf-accent);--embedpdf-host-background:var(--epdf-background);--embedpdf-host-surface:var(--epdf-surface);--embedpdf-host-surface-raised:var(--epdf-surface-raised);--embedpdf-host-text:var(--epdf-text);--embedpdf-host-text-muted:var(--epdf-text-muted);--embedpdf-host-border:var(--epdf-border);--embedpdf-host-hover:var(--epdf-hover);--embedpdf-host-canvas:var(--epdf-canvas);--embedpdf-host-page-background:var(--epdf-page-background);--embedpdf-host-page-shadow:var(--epdf-page-shadow);--embedpdf-host-tooltip:var(--epdf-tooltip);--embedpdf-host-tooltip-text:var(--epdf-tooltip-text);--embedpdf-host-radius:var(--epdf-radius);--embedpdf-host-font:var(--epdf-font);--embedpdf-host-scrollbar-thumb:var(--epdf-scrollbar-thumb);--embedpdf-host-toolbar-surface:var(--epdf-toolbar-surface);--embedpdf-host-toolbar-border:var(--epdf-toolbar-border);--embedpdf-host-toolbar-active:var(--epdf-toolbar-active)}:root,[data-embedpdf-root]{--epdf-accent:var(--embedpdf-host-accent,#3b82f6);--epdf-background:var(--embedpdf-host-background,#f3f4f6);--epdf-surface:var(--embedpdf-host-surface,#fff);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#fff);--epdf-text:var(--embedpdf-host-text,#111827);--epdf-text-muted:var(--embedpdf-host-text-muted,#6b7280);--epdf-border:var(--embedpdf-host-border,#d1d5db);--epdf-hover:var(--embedpdf-host-hover,#f3f4f6);--epdf-canvas:var(--embedpdf-host-canvas,#f3f4f6);--epdf-page-background:var(--embedpdf-host-page-background,#fff);--epdf-page-shadow:var(--embedpdf-host-page-shadow,0 6px 18px #0000002e);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-radius:var(--embedpdf-host-radius,6px);--epdf-font:var(--embedpdf-host-font,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)35%,transparent))}}:root,[data-embedpdf-root]{--epdf-toolbar-surface:var(--embedpdf-host-toolbar-surface,var(--epdf-surface-raised));--epdf-toolbar-border:var(--embedpdf-host-toolbar-border,var(--epdf-border));--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,var(--epdf-hover))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,color-mix(in srgb,var(--epdf-hover)90%,var(--epdf-text)))}}:root,[data-embedpdf-root]{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)8%,var(--epdf-surface))}}.dark{--epdf-accent:var(--embedpdf-host-accent,#60a5fa);--epdf-background:var(--embedpdf-host-background,#111827);--epdf-surface:var(--embedpdf-host-surface,#1f2937);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#1f2937);--epdf-text:var(--embedpdf-host-text,#f9fafb);--epdf-text-muted:var(--embedpdf-host-text-muted,#9ca3af);--epdf-border:var(--embedpdf-host-border,#4b5563);--epdf-hover:var(--embedpdf-host-hover,#374151);--epdf-canvas:var(--embedpdf-host-canvas,#0d1117);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){.dark{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)28%,transparent))}}.dark{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.dark{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)25%,var(--epdf-surface))}}html,body,#root{height:100%;margin:0}body{font-family:var(--epdf-font);color:var(--epdf-text);background:var(--epdf-background)}[data-measure-layer]{pointer-events:none}[data-embedpdf-scrollbar-thumb]{transition:background .15s}[data-embedpdf-scrollbar-thumb]:hover,[data-embedpdf-scrollbar][data-dragging] [data-embedpdf-scrollbar-thumb]{background:var(--epdf-text-muted)}[data-epdf-fills-window]:popover-open{border:0;width:auto;max-width:none;height:auto;max-height:none;margin:0;padding:0;position:fixed;inset:0}[data-touch] [role=toolbar] button,[data-touch] [role=tab],[data-touch] [data-epdf-panel-header] button,[data-touch] [role=menu] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox]){min-height:44px}[data-touch] [role=toolbar] button,[data-touch] [data-epdf-panel-header] button{min-width:44px}[data-touch] :is(input,textarea,select){font-size:16px}[data-float] [data-bar]{transition:opacity .15s}[data-float] [data-idle-hidden]{opacity:0;transition:opacity .5s}[data-idle-hidden] *{pointer-events:none}@media(prefers-reduced-motion:reduce){[data-float] [data-bar]{transition:none}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}';
function ar(e) {
  const t = new CSSStyleSheet();
  return t.replaceSync(e), t;
}
let fl = null;
function du() {
  return fl ?? (fl = ar(I_)), fl;
}
const Ar = Symbol.for("@embedpdf/viewer/placed-components");
function ea(e) {
  const t = e;
  return t[Ar] || Object.defineProperty(t, Ar, { value: w2() }), t[Ar];
}
function R_(e) {
  for (let t = e.parentNode; t; )
    if (t instanceof ShadowRoot) t = t.host;
    else {
      if (t instanceof Element && t.localName === "embedpdf-viewer") return t;
      t = t.parentNode;
    }
  return null;
}
const D_ = ":host{display:inline-flex;vertical-align:middle}:host([hidden]){display:none}";
let ml = null;
const $_ = () => (ml ?? (ml = [du(), ar(D_)]), ml), uu = typeof HTMLElement > "u" ? class {
} : HTMLElement, De = (e, t) => e.getAttribute(t);
function Ye(e, t, n) {
  n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
const ui = (e) => e.hasAttribute("active"), pu = (e, t) => {
  e.toggleAttribute("active", !!t);
};
var it, vt;
class pi extends uu {
  constructor() {
    super(...arguments);
    be(this, it, null);
    be(this, vt, null);
  }
  /** Whether what it draws takes focus: a button does, an icon doesn't. */
  get focusable() {
    return !0;
  }
  connectedCallback() {
    $(this, vt) || (pe(this, vt, this.attachShadow({ mode: "open", delegatesFocus: this.focusable })), $(this, vt).adoptedStyleSheets = $_()), this.focusable && !this.hasAttribute("tabindex") && (this.tabIndex = 0), pe(this, it, R_(this)), this.changed();
  }
  disconnectedCallback() {
    $(this, it) && ea($(this, it)).remove(this), pe(this, it, null);
  }
  attributeChangedCallback() {
    this.changed();
  }
  /** Tells the viewer what this element says now. */
  changed() {
    $(this, it) && $(this, vt) && ea($(this, it)).place(this.describe($(this, vt)));
  }
}
it = new WeakMap(), vt = new WeakMap();
const fi = class fi extends pi {
  /** The command it is, by id. */
  get command() {
    return De(this, "command");
  }
  set command(t) {
    Ye(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(t) {
    Ye(this, "icon", t);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return De(this, "label");
  }
  set label(t) {
    Ye(this, "label", t);
  }
  /** Shown pressed: the `active` attribute, there or not. */
  get active() {
    return ui(this);
  }
  set active(t) {
    pu(this, t);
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
fi.observedAttributes = ["command", "icon", "label", "active"];
let ta = fi;
class z_ extends uu {
  /** The command it is, by id. */
  get command() {
    return De(this, "command");
  }
  set command(t) {
    Ye(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(t) {
    Ye(this, "icon", t);
  }
  /** Shown checked: the `active` attribute, there or not. */
  get active() {
    return ui(this);
  }
  set active(t) {
    pu(this, t);
  }
}
var Jt;
const mi = class mi extends pi {
  constructor() {
    super(...arguments);
    be(this, Jt, null);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(n) {
    Ye(this, "icon", n);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return De(this, "label");
  }
  set label(n) {
    Ye(this, "label", n);
  }
  connectedCallback() {
    $(this, Jt) ?? pe(this, Jt, new MutationObserver(() => this.changed())), $(this, Jt).observe(this, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["command", "icon", "active"]
    }), super.connectedCallback();
  }
  disconnectedCallback() {
    $(this, Jt)?.disconnect(), super.disconnectedCallback();
  }
  describe(n) {
    const o = [...this.children].filter((r) => r.localName === "epdf-menu-item").map(
      (r) => ({
        command: De(r, "command"),
        icon: De(r, "icon"),
        label: r.textContent?.trim() ?? "",
        active: ui(r),
        select: () => r.dispatchEvent(new CustomEvent("select", { bubbles: !0 }))
      })
    );
    return { kind: "menu", host: this, root: n, icon: this.icon, label: this.label, items: o };
  }
};
Jt = new WeakMap(), mi.observedAttributes = ["icon", "label"];
let na = mi;
const hi = class hi extends pi {
  get focusable() {
    return !1;
  }
  /** The icon, by name: the viewer's or one of yours. */
  get name() {
    return De(this, "name");
  }
  set name(t) {
    Ye(this, "name", t);
  }
  /** Its width and height in px; null for a toolbar button's. */
  get size() {
    const t = Number.parseFloat(De(this, "size") ?? "");
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  set size(t) {
    Ye(this, "size", t == null ? null : String(t));
  }
  /** What it shows, for screen readers; without one, they skip it. */
  get label() {
    return De(this, "label");
  }
  set label(t) {
    Ye(this, "label", t);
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
hi.observedAttributes = ["name", "size", "label"];
let oa = hi;
if (typeof customElements < "u") {
  const e = [
    ["epdf-button", ta],
    ["epdf-menu", na],
    ["epdf-menu-item", z_],
    ["epdf-icon", oa]
  ];
  for (const [t, n] of e)
    customElements.get(t) || customElements.define(t, n);
}
const fu = "data-embedpdf-root", ra = `[${fu}]`, F_ = `:host{display:block;height:100%}${ra}{all:initial;visibility:inherit;pointer-events:inherit;display:block;position:relative;isolation:isolate;contain:layout;box-sizing:border-box;height:100%;font-family:var(--epdf-font);font-size:16px;line-height:1.5;color:var(--epdf-text);color-scheme:light;tab-size:4;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent}${ra}.dark{color-scheme:dark}`;
let hl = null;
const B_ = () => (hl ?? (hl = [ar(F_), du()]), hl);
function K_(e) {
  const t = e.engine;
  if (typeof t == "function") return { engine: t };
  if (t && typeof t.open == "function") return { engine: t };
  const n = Eo.defaultEngineProvider;
  if (!n)
    throw new Error(
      "[embedpdf] no engine: this build has no default engine. Pass one in the config (`engine: () => yourEngine()`), or import '@embedpdf/viewer' (which bundles the bundled local engine) instead of '@embedpdf/viewer/core'."
    );
  return n(t);
}
function j_(e) {
  try {
    for (const t of e.commands ?? [])
      t.icon && !(t.icon in Xc) && !(e.icons && t.icon in e.icons) && console.warn(`[embedpdf] command "${t.id}": unknown icon "${t.icon}"`);
  } catch (t) {
    console.warn("[embedpdf] invalid config:", t);
  }
}
const H_ = typeof HTMLElement > "u" ? class {
} : HTMLElement, U_ = [
  "config",
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "fetch",
  "appState"
], G_ = "data-epdf-wrapped";
var It, wt, Ke, Re, st, Tn, En, lt, Rt, Dt, No, J, rt, aa, ia, Ao, Lo, Io, sa, mu, hu, la, mo;
const Ro = class Ro extends H_ {
  constructor() {
    super(...arguments);
    be(this, J);
    be(this, It, null);
    be(this, wt, null);
    be(this, Ke, null);
    /** The config the running viewer shows, and the props it renders with. */
    be(this, Re, null);
    be(this, st, null);
    /** What the running viewer's door makes of a `src` (`DoorEngine.sourceOf`). */
    be(this, Tn, (n) => n);
    /** Whether the running viewer's door keeps a document open under a new `src` (`DoorEngine.follows`). */
    be(this, En);
    be(this, lt, null);
    be(this, Rt, null);
    /** The ids of `src` documents still closing, which a new one must not take. */
    be(this, Dt, /* @__PURE__ */ new Set());
    /**
     * How the viewer downloads a URL: the shown config's `fetch`, read at each download, so a new
     * one needs no new viewer.
     */
    be(this, No, (n, o) => ($(this, Re)?.fetch ?? globalThis.fetch)(n, o));
    /** The viewer is live: `src` opens, then `epdf:ready` and the config's `onReady` say so. */
    be(this, Ao, (n) => {
      pe(this, lt, n), fe(this, J, sa).call(this), this.dispatchEvent(new CustomEvent("epdf:ready", { detail: { viewer: n } })), $(this, Re)?.onReady?.(n);
    });
    /** The active document changed: `epdf:documentchange` and the config's `onDocumentChange`. */
    be(this, Lo, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:documentchange", { detail: { documentId: n } })), $(this, Re)?.onDocumentChange?.(n);
    });
    /** The user resized a panel: `epdf:panelresize` and the config's `onPanelResize`. */
    be(this, Io, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:panelresize", { detail: n })), $(this, Re)?.onPanelResize?.(n);
    });
  }
  /**
   * The config, over the declarative attributes. Set on a running viewer, the
   * live keys change in place and any other change builds a new viewer.
   */
  set config(n) {
    pe(this, It, n), fe(this, J, aa).call(this);
  }
  get config() {
    return A_(L_(this), $(this, It));
  }
  /**
   * The document: a URL, a `File`, or bytes (or what the door's engine opens). Another one opens
   * in its place, `null` closes it, and `undefined` goes back to the `src` attribute.
   */
  set src(n) {
    fe(this, J, rt).call(this, { src: n });
  }
  get src() {
    return this.config.src ?? null;
  }
  /** `'light'`, `'dark'`, `'system'`, or the theme config. */
  set theme(n) {
    fe(this, J, rt).call(this, { theme: n });
  }
  get theme() {
    return this.config.theme;
  }
  /** `'auto'` or a language code. */
  set locale(n) {
    fe(this, J, rt).call(this, { locale: n });
  }
  get locale() {
    return this.config.locale;
  }
  /** What people can do in this viewer: features and their parts, on or off. */
  set features(n) {
    fe(this, J, rt).call(this, { features: n });
  }
  get features() {
    return this.config.features;
  }
  /**
   * The features and commands this viewer doesn't have.
   * @deprecated Use `features`; goes in 4.0.
   */
  set disable(n) {
    fe(this, J, rt).call(this, { disable: n });
  }
  get disable() {
    return this.config.disable;
  }
  /** Every feature that changes the document off, or all but `except`. */
  set readOnly(n) {
    fe(this, J, rt).call(this, { readOnly: n });
  }
  get readOnly() {
    return this.config.readOnly;
  }
  /** How a document at a URL downloads: your own `fetch`. The next download uses a new one. */
  set fetch(n) {
    fe(this, J, rt).call(this, { fetch: n });
  }
  get fetch() {
    return this.config.fetch;
  }
  /** Your app's state, which your commands read: a new value, and every button asks again. */
  set appState(n) {
    fe(this, J, rt).call(this, { appState: n });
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
    return $(this, lt);
  }
  connectedCallback() {
    for (const n of U_) {
      if (!Object.prototype.hasOwnProperty.call(this, n)) continue;
      const o = Reflect.get(this, n);
      Reflect.deleteProperty(this, n), Reflect.set(this, n, o);
    }
    this.hasAttribute(G_) && $(this, It) === null || queueMicrotask(() => {
      this.isConnected && !$(this, Ke) && fe(this, J, mo).call(this);
    });
  }
  disconnectedCallback() {
    fe(this, J, ia).call(this);
  }
  attributeChangedCallback() {
    $(this, Ke) && fe(this, J, aa).call(this);
  }
};
It = new WeakMap(), wt = new WeakMap(), Ke = new WeakMap(), Re = new WeakMap(), st = new WeakMap(), Tn = new WeakMap(), En = new WeakMap(), lt = new WeakMap(), Rt = new WeakMap(), Dt = new WeakMap(), No = new WeakMap(), J = new WeakSet(), rt = function(n) {
  this.config = { ...$(this, It), ...n };
}, /** Show the current config: in place when only live keys changed, else on a new viewer. */
aa = function() {
  if (!this.isConnected) return;
  const n = $(this, Re);
  if (!$(this, Ke) || !n) {
    fe(this, J, mo).call(this);
    return;
  }
  const o = this.config, r = P_(n, o);
  if (r.length !== 0) {
    if (!r.every(O_)) {
      fe(this, J, mo).call(this);
      return;
    }
    if (pe(this, Re, o), r.includes("theme") && fe(this, J, la).call(this, o.theme), r.some((a) => a !== "src" && a !== "fetch")) {
      const { theme: a, locale: s, features: l, disable: d, readOnly: c, appState: p } = o;
      pe(this, st, { ...$(this, st), theme: a, locale: s, features: l, disable: d, readOnly: c, appState: p }), $(this, Ke).render(Ne(ul, $(this, st)));
    }
    r.includes("src") && fe(this, J, sa).call(this);
  }
}, ia = function() {
  pe(this, lt, null), pe(this, Rt, null), $(this, Dt).clear(), pe(this, Re, null), pe(this, st, null), $(this, Ke)?.unmount(), pe(this, Ke, null);
}, Ao = new WeakMap(), Lo = new WeakMap(), Io = new WeakMap(), /**
 * Open the document `src` names in the place of the one the previous `src` opened, which
 * closes. `documents` takes over from `src` when the config has them.
 */
sa = function() {
  var p;
  const n = $(this, lt), o = $(this, Re);
  if (!n || !o || o.documents) return;
  const { documents: r } = n, a = $(this, Rt);
  if (a && o.src != null && ((p = $(this, En)) != null && p.call(this, a.input, o.src))) return;
  pe(this, Rt, null);
  const s = a && r.has(a.id) ? a.id : a?.reserved, l = s ? r.getOrder().indexOf(s) : -1;
  let d = () => {
  };
  const c = new Promise((f) => d = f);
  if (o.src != null && fe(this, J, mu).call(this, o.src, l, a ? c : void 0), a) {
    const f = a.id;
    $(this, Dt).add(f);
    const u = /* @__PURE__ */ new Set([a.reserved, f]), m = () => {
      $(this, Dt).delete(f), d();
    };
    Promise.all([...u].map((g) => r.close(g))).then(() => a.opened).then((g) => g !== null && !u.has(g) ? r.close(g) : void 0).then(m, m);
  }
}, /** Open `src` as the `src` document, at `position` in the tabs, once `after` settles. */
mu = function(n, o, r) {
  const { documents: a } = $(this, lt), s = $(this, Tn).call(this, n), l = fe(this, J, hu).call(this, s), { source: d, name: c } = cu(s, l, r), p = new Set(a.getOrder()), f = a.open(d, c !== void 0 ? { name: c } : {}), u = a.getOrder().find((h) => !p.has(h)), m = f.then(
    ({ document: h }) => h.id,
    () => null
  );
  if (!u) return;
  const g = {
    reserved: u,
    id: rr(s) ? u : l,
    opened: m,
    input: s
  };
  pe(this, Rt, g), m.then((h) => {
    h !== null && (g.id = h);
  }), o >= 0 && a.move(u, o);
}, /** The id `src` asks for, or with a number after it while a document still has it. */
hu = function(n) {
  const o = lu(n), r = (s) => $(this, Dt).has(s) || !!$(this, lt)?.documents.has(s);
  let a = o;
  for (let s = 2; r(a); s++) a = `${o}#${s}`;
  return a;
}, /** The chrome's sheets, and the theme's tokens after them, so they win over its defaults. */
la = function(n) {
  const o = J1(n, ra);
  this.shadowRoot.adoptedStyleSheets = [...B_(), ...o ? [ar(o)] : []];
}, mo = function() {
  if (!this.shadowRoot) {
    const m = this.attachShadow({ mode: "open" });
    pe(this, wt, document.createElement("div")), $(this, wt).setAttribute(fu, ""), m.appendChild($(this, wt));
  }
  fe(this, J, ia).call(this);
  const n = this.config;
  j_(n);
  const {
    src: o,
    documents: r,
    engine: a,
    theme: s,
    fetch: l,
    ...d
  } = n;
  fe(this, J, la).call(this, s), pe(this, Re, n);
  const { engine: c, sourceOf: p = (m) => m, follows: f, plugins: u } = K_(n);
  pe(this, Tn, p), pe(this, En, f), pe(this, st, {
    engine: c,
    initialDocuments: r && N_(r, p),
    fetch: $(this, No),
    theme: s,
    themeTarget: $(this, wt),
    // The viewer's own components among the children (`<epdf-button>`, `<epdf-menu>`).
    components: ea(this),
    ...d,
    plugins: C_(u, d.plugins),
    // The element's own, which call the config's after its events.
    onReady: $(this, Ao),
    onDocumentChange: $(this, Lo),
    onPanelResize: $(this, Io)
  }), pe(this, Ke, Zh($(this, wt))), $(this, Ke).render(Ne(ul, $(this, st)));
}, Ro.observedAttributes = ["src", "locale", "theme"], Ro.defaultEngineProvider = null;
let Eo = Ro;
typeof customElements < "u" && !customElements.get("embedpdf-viewer") && customElements.define("embedpdf-viewer", Eo);
function ak(e) {
  const { target: t, ...n } = e, o = typeof t == "string" ? document.querySelector(t) : t;
  if (!o) throw new Error(`[embedpdf] init: target not found: ${String(t)}`);
  const r = document.createElement("embedpdf-viewer");
  return r.config = n, o.appendChild(r), r;
}
export {
  Kv as $,
  k as A,
  U as B,
  Se as C,
  Kb as D,
  Eo as E,
  ut as F,
  Jb as G,
  Qb as H,
  Xc as I,
  Pe as J,
  ek as K,
  Ee as L,
  nr as M,
  qx as N,
  bb as O,
  W as P,
  Qa as Q,
  Zb as R,
  R as S,
  pd as T,
  vb as U,
  xe as V,
  Jo as W,
  zg as X,
  db as Y,
  le as Z,
  Q as _,
  ta as a,
  ae as a0,
  Ra as a1,
  Yc as a2,
  hb as a3,
  Ec as a4,
  So as a5,
  et as a6,
  md as a7,
  y0 as a8,
  v0 as a9,
  Aa as aA,
  tn as aB,
  Vo as aC,
  ko as aD,
  zc as aE,
  _0 as aa,
  gb as ab,
  Yx as ac,
  Qx as ad,
  Zx as ae,
  Xx as af,
  Yn as ag,
  Hx as ah,
  $g as ai,
  nk as aj,
  tk as ak,
  Ur as al,
  Je as am,
  I as an,
  Ux as ao,
  xc as ap,
  pg as aq,
  rs as ar,
  wv as as,
  Ae as at,
  Ze as au,
  ok as av,
  Yo as aw,
  ow as ax,
  qo as ay,
  vv as az,
  oa as b,
  na as c,
  z_ as d,
  _s as e,
  Ov as f,
  dt as g,
  lb as h,
  ak as i,
  Gx as j,
  C as k,
  i as l,
  X as m,
  ye as n,
  dw as o,
  O0 as p,
  F as q,
  ze as r,
  rk as s,
  sw as t,
  ee as u,
  T as v,
  Jx as w,
  Ug as x,
  Wx as y,
  Vx as z
};
//# sourceMappingURL=init-BYWqN7Ch.js.map

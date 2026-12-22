var xi = (e) => {
  throw TypeError(e);
};
var fr = (e, t, n) => t.has(e) || xi("Cannot " + n);
var L = (e, t, n) => (fr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), he = (e, t, n) => t.has(e) ? xi("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), le = (e, t, n, o) => (fr(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n), pe = (e, t, n) => (fr(e, t, "access private method"), n);
import { formatShortcut as _l, modesOf as xl, barsInMode as Ou, modeCommandOf as _o, panelCommandOf as Pt, createLayout as Pu, EXPANDED_MIN_WIDTH_PX as Cu, barsAt as Tu, menuOf as kl, compileBar as Sl, sameShortcut as Eu, normalizeBar as ma, stripGroupsOf as Nu, sameStripGroups as Au, layoutToolbar as Iu, groupMenuView as zn, VIEW_MODE_COMMAND as Ml, resolveLayout as Lu, tabsOf as Ru, edgeStackOf as Du, hostOf as $u, sizeOf as zu, omittedCommandsOf as Fu, validateLayout as Bu, floatStackOf as Ku, barsInPanel as Hu, panelPresentationsOf as Uu, hideWhenIdleOf as ju, panelWidthFieldsOf as Gu, hasVisibleUnits as Wu, commandOfUnit as Vu, didYouMean as qu } from "@embedpdf/core-ui";
import { standardCommandsBrowser as ha, browserTextMeasurer as Yu, browserPrinter as Xu, browserClock as Zu, observeAnchoredFit as Ju, sameAnchoredFit as Qu, projectAnchoredTarget as ep, scrollbarLayout as ki, attachScrollbar as tp, paintDefault as Fn, stageViewProjector as np, createStageSurface as op, pageSurfaceLayout as rp, makePageContext as ap, stagePageDemand as ip, paint as Xe, ZOOM_BOX_DASH as sp, zoomBoxPaint as lp, pageLayersOf as Ko, rectInPixels as Kt, SNAPSHOT_BOX_DASH as cp, snapshotBoxPaint as dp, pictureLayerOptionsOf as Ol, partsDrawnTwice as up, whenPresented as pp, bindPaintedImage as fp, toolCursorsOf as mp, wireSelectionClipboard as hp, mixAccent as gp, svgPoints as bp, quadInPixels as vp, attachSelectionHandle as yp, samePageBounds as wp, sameSelectionEndpoints as _p, createFontMounts as xp, fontProgramsOf as kp, sameSelectionAnchor as Sp, sameRotationAnchor as Mp, pickRequestedFile as Op, installFilePickerProvider as Pp, loadAppearanceUrls as Pl, editingTextKeyOf as Cp, pictureOrPainting as Cl, shownAppearance as Tl, rasterInFrame as Tp, ghostOpacity as ga, recordAccentStyleOf as Ep, recordOutlineStyleOf as Np, recordPlaceholderStyleOf as Ap, frameInPixels as $r, annotationDrawingOf as Ip, layerTextBoxesOf as Lp, bakedAppearanceOf as Rp, lookFrameOf as Dp, registerRendererBehaviors as $p, sceneViewBox as zp, svgShapesOf as El, freeTextBoxOf as Fp, loadObjectUrl as Bp, PREVIEW_Z_INDEX as Kp, chromeInPixels as Hp, previewZIndexOf as Up, annotationChromePaint as jp, createTextBoxEditorFollower as Gp, createShownUrls as Nl, enrichCommentThreads as Wp, objectUrlOf as Vp, isolateWheel as qp, ariaRequiredOf as Ho, createOptimisticSelection as Yp, formFocusRingStyleOf as Xp, fieldControlFor as Zp, formColorsOf as Jp, FORM_BUTTON_FILL as ba, listBoxControlStyleOf as Qp, FORM_CONTROL_FILL as ef, toggleSaysRequired as tf, pressToggle as nf, createTextFieldEditor as of, textFieldEditorStyleOf as rf, autocompleteOf as af, fieldPlaceholderStyleOf as sf, bindFieldFocus as lf, bindPressFocus as cf, widgetBoxStyleOf as Si, claimClick as df, isolatePointerDown as va, fieldControlPlaceOf as uf, createFieldControlPress as pf, isClickClaimed as ff, runsActionOnClick as mf, navigableLinksOf as hf, linkAnchorOf as gf, linkActivateContextOf as bf, sendLinkEvent as Zn, hoverLink as vf, isModifiedClick as yf, openExternalUri as wf, bindCommandShortcuts as Mi, isMacPlatform as Uo, createSurfaceFocusFollower as _f, copySelection as xf, copyImage as kf, saveFile as ya, pickFile as wa, deepActiveElementOf as Nn, moveFocusInto as Sf, attachFocusTrap as Mf, observeClientGeometry as jo, directionOf as _a, anchoredViewOf as Al, fitAnchoredRect as Of, indexedDbByteStore as Pf, observeOutsidePress as xa, computeReleaseVelocity as Cf, observeContentLength as Tf, attachToolbarFocus as Ef, toolbarMeasureKey as Oi, TOOLBAR_ITEM_ATTRIBUTE as Il, focusablesIn as Nf, attachMenuKeys as ka, observeLength as Ll, observeOwnLength as Af, createToolbarLengths as If, ownLengthOf as Lf, isUnavailable as Rf, createDefaultActionsUiAdapter as Df, searchHighlightsOf as $f, createClickDetector as zf, observeWidth as Sa, isFromTextField as Ff, observeHeight as Bf, vibrationFeedback as Kf } from "@embedpdf/web";
import { createDocumentCommands as Hf } from "@embedpdf/core/commands";
import { createAnnotationCommands as Uf } from "@embedpdf/plugin-annotation/commands";
import { createHistoryCommands as jf } from "@embedpdf/plugin-history/commands";
import { createInteractionCommands as Gf } from "@embedpdf/plugin-interaction/commands";
import { createRenderCommands as Wf } from "@embedpdf/plugin-render/commands";
import { createSelectionCommands as Vf } from "@embedpdf/plugin-selection/commands";
import { createStageCommands as qf } from "@embedpdf/plugin-stage/commands";
import { ShellToken as H, shellState as Yf, shellPlugin as Xf } from "@embedpdf/plugin-shell";
import { interactionState as Zf, InteractionToken as Go, interactionPlugin as Jf, feedbackPlugin as Qf } from "@embedpdf/plugin-interaction";
import { createScrollHandler as em, createZoomDragHandler as tm, stageState as Pi, ZoomMode as mr, StageToken as dt, stagePlugin as Ci } from "@embedpdf/plugin-stage";
import { RenderToken as ln, SNAPSHOT_TOOL as hr, renderPlugin as nm } from "@embedpdf/plugin-render";
import { standInFor as om, documentsState as Ti, DocumentsToken as Ee, documentState as Ei, shallowEqual as Bn, VIEWER_DEFAULTS as rm, viewerSettingsOf as am, isLocalEngine as Rl, createKernel as im, createSyncFollower as Dl, toPageRef as xo, annotationKey as ko, createCapabilityToken as sm, mergeSettings as lm, isPluginError as Ni, isReadMember as cm, PluginError as An, isPdf as dm } from "@embedpdf/core";
import { SignatureToken as Ft, signatureState as um, SIGNATURES_LIBRARY_KIND as pm, signerRowsOf as fm, signaturePlugin as mm } from "@embedpdf/plugin-signature";
import { CommandsToken as Ne, resolvedCommandsEqual as hm, unknownCommandWarning as gm, boundCommandOf as bm, unregisteredCommand as vm, commandsPlugin as ym } from "@embedpdf/plugin-commands";
import { RedactionToken as vt, redactionPlugin as wm } from "@embedpdf/plugin-redaction";
import { measurementState as _m, NO_PAGE_SCALE as xm, MeasurementToken as Ot, measurementPlugin as km } from "@embedpdf/plugin-measurement";
import { StampToken as Te, stampState as Sm, persistStampLibraries as Mm, restoreStampLibraries as Om, stampPlugin as Pm } from "@embedpdf/plugin-stamp";
import { i18nState as Cm, I18nToken as Wo, negotiateLocale as Vo, i18nPlugin as Tm } from "@embedpdf/plugin-i18n";
import { LinkToken as So, linkPlugin as Em } from "@embedpdf/plugin-link";
import { HistoryToken as Jn, historyPlugin as Nm } from "@embedpdf/plugin-history";
import { FormToken as Ht, formState as Am, formPlugin as Im } from "@embedpdf/plugin-form";
import { annotationKey as Yt, AnnotationToken as _e, annotationPlugin as Lm } from "@embedpdf/plugin-annotation";
import { armSelectionHandle as Rm, selectionHandleViewOf as Ai, SelectionToken as Kn, selectionState as Dm, selectionHandleEndpointsOf as $m, selectionHandleGeometry as zm, HANDLE_BAR as Qn, HANDLE_PAD as At, HANDLE_HEAD as bn, selectionPlugin as Fm } from "@embedpdf/plugin-selection";
import { outlineState as Bm, OutlineToken as qo, outlinePlugin as Km } from "@embedpdf/plugin-outline";
import { attachmentState as Hm, AttachmentToken as Yo, attachmentPlugin as Um } from "@embedpdf/plugin-attachment";
import { PageEditToken as Xo, pageEditState as jm, pageEditPlugin as Gm } from "@embedpdf/plugin-page-edit";
import { LOCALES as Wm, loadDefaultLibrary as Vm } from "@embedpdf/default-stamps/library";
import { InteractionToken as zr } from "@embedpdf/plugin-interaction/contract";
import { InteractionToken as Ma } from "@embedpdf/plugin-interaction/contract/host";
import { StageToken as $l } from "@embedpdf/plugin-stage/contract";
import { CommandsToken as Oa } from "@embedpdf/plugin-commands/contract/host";
import { resolvedCommandsEqual as qm, unregisteredCommand as Ym } from "@embedpdf/plugin-commands/contract";
import { fontProgramFamily as Xm } from "@embedpdf/core-fonts";
import { DEFAULT_SIGNATURE_FONTS as Zm, loadSignatureFont as Jm } from "@embedpdf/default-signature-fonts/library";
import { RenderToken as Ue } from "@embedpdf/plugin-render/contract/host";
import { SelectionToken as Xt } from "@embedpdf/plugin-selection/contract/host";
import { hasLiveDrawing as Qm, scene as eh, MITER_LIMIT as zl } from "@embedpdf/core-annotation";
import { AnnotationToken as St, previewBucket as th } from "@embedpdf/plugin-annotation/contract/host";
import { annotationState as nh, AnnotationToken as Fl } from "@embedpdf/plugin-annotation/contract";
import { ActionsToken as Bl, actionsPlugin as oh } from "@embedpdf/plugin-actions";
import { FontsToken as rh } from "@embedpdf/plugin-fonts/contract";
import { FormToken as ye } from "@embedpdf/plugin-form/contract/host";
import { SignatureToken as Fr } from "@embedpdf/plugin-signature/contract";
import { createHoverPump as ah, ActionsToken as ih } from "@embedpdf/plugin-actions/contract";
import { LinkToken as Kl } from "@embedpdf/plugin-link/contract/host";
import { searchState as sh, SearchToken as cn, searchPlugin as lh } from "@embedpdf/plugin-search";
import { FontsToken as ch, fontsPlugin as dh } from "@embedpdf/plugin-fonts";
import { MetadataToken as uh, metadataPlugin as ph } from "@embedpdf/plugin-metadata";
var Hn, A, Hl, gt, Ii, Ul, jl, gr, fo, Sn, Gl, Pa, Br, Kr, Wl, Mo = {}, Oo = [], fh = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Un = Array.isArray;
function Ye(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Ca(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function Ae(e, t, n) {
  var o, r, a, s = {};
  for (a in t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : s[a] = t[a];
  if (arguments.length > 2 && (s.children = arguments.length > 3 ? Hn.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (a in e.defaultProps) s[a] === void 0 && (s[a] = e.defaultProps[a]);
  return Mn(e, s, o, r, null);
}
function Mn(e, t, n, o, r) {
  var a = { type: e, props: t, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: r ?? ++Hl, __i: -1, __u: 0 };
  return r == null && A.vnode != null && A.vnode(a), a;
}
function mh() {
  return { current: null };
}
function D(e) {
  return e.children;
}
function Se(e, t) {
  this.props = e, this.context = t;
}
function nn(e, t) {
  if (t == null) return e.__ ? nn(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? nn(e) : null;
}
function hh(e) {
  if (e.__P && e.__d) {
    var t = e.__v, n = t.__e, o = [], r = [], a = Ye({}, t);
    a.__v = t.__v + 1, A.vnode && A.vnode(a), Ta(e.__P, a, t, e.__n, e.__P.namespaceURI, 32 & t.__u ? [n] : null, o, n ?? nn(t), !!(32 & t.__u), r), a.__v = t.__v, a.__.__k[a.__i] = a, Zl(o, a, r), t.__e = t.__ = null, a.__e != n && Vl(a);
  }
}
function Vl(e) {
  if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
    if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
  }), Vl(e);
}
function Hr(e) {
  (!e.__d && (e.__d = !0) && gt.push(e) && !Po.__r++ || Ii != A.debounceRendering) && ((Ii = A.debounceRendering) || Ul)(Po);
}
function Po() {
  try {
    for (var e, t = 1; gt.length; ) gt.length > t && gt.sort(jl), e = gt.shift(), t = gt.length, hh(e);
  } finally {
    gt.length = Po.__r = 0;
  }
}
function ql(e, t, n, o, r, a, s, l, d, c, p) {
  var f, u, m, g, h, y, b, v = o && o.__k || Oo, _ = t.length;
  for (d = gh(n, t, v, d, _), f = 0; f < _; f++) (m = n.__k[f]) != null && (u = m.__i != -1 && v[m.__i] || Mo, m.__i = f, y = Ta(e, m, u, r, a, s, l, d, c, p), g = m.__e, m.ref && u.ref != m.ref && (u.ref && Ea(u.ref, null, m), p.push(m.ref, m.__c || g, m)), h == null && g != null && (h = g), (b = !!(4 & m.__u)) || u.__k === m.__k ? (d = Yl(m, d, e, b), b && u.__e && (u.__e = null)) : typeof m.type == "function" && y !== void 0 ? d = y : g && (d = g.nextSibling), m.__u &= -7);
  return n.__e = h, d;
}
function gh(e, t, n, o, r) {
  var a, s, l, d, c, p = n.length, f = p, u = 0;
  for (e.__k = new Array(r), a = 0; a < r; a++) (s = t[a]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? s = e.__k[a] = Mn(null, s, null, null, null) : Un(s) ? s = e.__k[a] = Mn(D, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? s = e.__k[a] = Mn(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : e.__k[a] = s, d = a + u, s.__ = e, s.__b = e.__b + 1, l = null, (c = s.__i = bh(s, n, d, f)) != -1 && (f--, (l = n[c]) && (l.__u |= 2)), l == null || l.__v == null ? (c == -1 && (r > p ? u-- : r < p && u++), typeof s.type != "function" && (s.__u |= 4)) : c != d && (c == d - 1 ? u-- : c == d + 1 ? u++ : (c > d ? u-- : u++, s.__u |= 4))) : e.__k[a] = null;
  if (f) for (a = 0; a < p; a++) (l = n[a]) != null && (2 & l.__u) == 0 && (l.__e == o && (o = nn(l)), Ql(l, l));
  return o;
}
function Yl(e, t, n, o) {
  var r, a;
  if (typeof e.type == "function") {
    for (r = e.__k, a = 0; r && a < r.length; a++) r[a] && (r[a].__ = e, t = Yl(r[a], t, n, o));
    return t;
  }
  e.__e != t && (o && (t && e.type && !t.parentNode && (t = nn(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
  do
    t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function ze(e, t) {
  return t = t || [], e == null || typeof e == "boolean" || (Un(e) ? e.some(function(n) {
    ze(n, t);
  }) : t.push(e)), t;
}
function bh(e, t, n, o) {
  var r, a, s, l = e.key, d = e.type, c = t[n], p = c != null && (2 & c.__u) == 0;
  if (c === null && l == null || p && l == c.key && d == c.type) return n;
  if (o > (p ? 1 : 0)) {
    for (r = n - 1, a = n + 1; r >= 0 || a < t.length; ) if ((c = t[s = r >= 0 ? r-- : a++]) != null && (2 & c.__u) == 0 && l == c.key && d == c.type) return s;
  }
  return -1;
}
function Li(e, t, n) {
  t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || fh.test(t) ? n : n + "px";
}
function eo(e, t, n, o, r) {
  var a, s;
  e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) n && t in n || Li(e.style, t, "");
    if (n) for (t in n) o && n[t] == o[t] || Li(e.style, t, n[t]);
  }
  else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(Gl, "$1")), s = t.toLowerCase(), t = s in e || t == "onFocusOut" || t == "onFocusIn" ? s.slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + a] = n, n ? o ? n[Sn] = o[Sn] : (n[Sn] = Pa, e.addEventListener(t, a ? Kr : Br, a)) : e.removeEventListener(t, a ? Kr : Br, a);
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
function Ri(e) {
  return function(t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t[fo] == null) t[fo] = Pa++;
      else if (t[fo] < n[Sn]) return;
      return n(A.event ? A.event(t) : t);
    }
  };
}
function Ta(e, t, n, o, r, a, s, l, d, c) {
  var p, f, u, m, g, h, y, b, v, _, k, M, x, O, P, E, z = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (d = !!(32 & n.__u), a = [l = t.__e = n.__e]), (p = A.__b) && p(t);
  e: if (typeof z == "function") {
    f = s.length;
    try {
      if (v = t.props, _ = z.prototype && z.prototype.render, k = (p = z.contextType) && o[p.__c], M = p ? k ? k.props.value : p.__ : o, n.__c ? b = (u = t.__c = n.__c).__ = u.__E : (_ ? t.__c = u = new z(v, M) : (t.__c = u = new Se(v, M), u.constructor = z, u.render = yh), k && k.sub(u), u.state || (u.state = {}), u.__n = o, m = u.__d = !0, u.__h = [], u._sb = []), _ && u.__s == null && (u.__s = u.state), _ && z.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ye({}, u.__s)), Ye(u.__s, z.getDerivedStateFromProps(v, u.__s))), g = u.props, h = u.state, u.__v = t, m) _ && z.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), _ && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (_ && z.getDerivedStateFromProps == null && v !== g && u.componentWillReceiveProps != null && u.componentWillReceiveProps(v, M), t.__v == n.__v || !u.__e && u.shouldComponentUpdate != null && u.shouldComponentUpdate(v, u.__s, M) === !1) {
          t.__v != n.__v && (u.props = v, u.state = u.__s, u.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(B) {
            B && (B.__ = t);
          }), Oo.push.apply(u.__h, u._sb), u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(v, u.__s, M), _ && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(g, h, y);
        });
      }
      if (u.context = M, u.props = v, u.__P = e, u.__e = !1, x = A.__r, O = 0, _) u.state = u.__s, u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), Oo.push.apply(u.__h, u._sb), u._sb = [];
      else do
        u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++O < 25);
      u.state = u.__s, u.getChildContext != null && (o = Ye(Ye({}, o), u.getChildContext())), _ && !m && u.getSnapshotBeforeUpdate != null && (y = u.getSnapshotBeforeUpdate(g, h)), P = p != null && p.type === D && p.key == null ? Jl(p.props.children) : p, l = ql(e, Un(P) ? P : [P], t, n, o, r, a, s, l, d, c), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), b && (u.__E = u.__ = null);
    } catch (B) {
      if (s.length = f, t.__v = null, d || a != null) {
        if (B.then) {
          for (t.__u |= d ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          a != null && (a[a.indexOf(l)] = null), t.__e = l;
        } else if (a != null) for (E = a.length; E--; ) Ca(a[E]);
      } else t.__e = n.__e;
      t.__k == null && (t.__k = n.__k || []), B.then || Xl(t), A.__e(B, t, n);
    }
  } else a == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : l = t.__e = vh(n.__e, t, n, o, r, a, s, d, c);
  return (p = A.diffed) && p(t), 128 & t.__u ? void 0 : l;
}
function Xl(e) {
  e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(Xl));
}
function Zl(e, t, n) {
  for (var o = 0; o < n.length; o++) Ea(n[o], n[++o], n[++o]);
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
function Jl(e) {
  return typeof e != "object" || e == null || e.__b > 0 ? e : Un(e) ? e.map(Jl) : e.constructor !== void 0 ? null : Ye({}, e);
}
function vh(e, t, n, o, r, a, s, l, d) {
  var c, p, f, u, m, g, h, y = n.props || Mo, b = t.props, v = t.type;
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
  if (v == null) y === b || l && e.data == b || (e.data = b);
  else {
    if (a = v == "textarea" && b.defaultValue != null ? null : a && Hn.call(e.childNodes), !l && a != null) for (y = {}, c = 0; c < e.attributes.length; c++) y[(m = e.attributes[c]).name] = m.value;
    for (c in y) m = y[c], c == "dangerouslySetInnerHTML" ? f = m : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || eo(e, c, null, m, r);
    for (c in b) m = b[c], c == "children" ? u = m : c == "dangerouslySetInnerHTML" ? p = m : c == "value" ? g = m : c == "checked" ? h = m : l && typeof m != "function" || y[c] === m || eo(e, c, m, y[c], r);
    if (p) l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = [];
    else if (f && (e.innerHTML = ""), ql(t.type == "template" ? e.content : e, Un(u) ? u : [u], t, n, o, v == "foreignObject" ? "http://www.w3.org/1999/xhtml" : r, a, s, a ? a[0] : n.__k && nn(n, 0), l, d), a != null) for (c = a.length; c--; ) Ca(a[c]);
    l && v != "textarea" || (c = "value", v == "progress" && g == null ? e.removeAttribute("value") : g != null && (g !== e[c] || v == "progress" && !g || v == "option" && g != y[c]) && eo(e, c, g, y[c], r), c = "checked", h != null && h != e[c] && eo(e, c, h, y[c], r));
  }
  return e;
}
function Ea(e, t, n) {
  try {
    if (typeof e == "function") {
      var o = typeof e.__u == "function";
      o && e.__u(), o && t == null || (e.__u = e(t));
    } else e.current = t;
  } catch (r) {
    A.__e(r, n);
  }
}
function Ql(e, t, n) {
  var o, r;
  if (A.unmount && A.unmount(e), (o = e.ref) && (o.current && o.current != e.__e || Ea(o, null, t)), (o = e.__c) != null) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (a) {
      A.__e(a, t);
    }
    o.base = o.__P = o.__n = null;
  }
  if (o = e.__k) for (r = 0; r < o.length; r++) o[r] && Ql(o[r], t, n || typeof e.type != "function");
  n || Ca(e.__e), e.__c = e.__ = e.__e = void 0;
}
function yh(e, t, n) {
  return this.constructor(e, n);
}
function Bt(e, t, n) {
  var o, r, a, s;
  t == document && (t = document.documentElement), A.__ && A.__(e, t), r = (o = typeof n == "function") ? null : n && n.__k || t.__k, a = [], s = [], Ta(t, e = (!o && n || t).__k = Ae(D, null, [e]), r || Mo, Mo, t.namespaceURI, !o && n ? [n] : r ? null : t.firstChild ? Hn.call(t.childNodes) : null, a, !o && n ? n : r ? r.__e : t.firstChild, o, s), Zl(a, e, s), e.props.children = null;
}
function ec(e, t) {
  Bt(e, t, ec);
}
function wh(e, t, n) {
  var o, r, a, s, l = Ye({}, e.props);
  for (a in e.type && e.type.defaultProps && (s = e.type.defaultProps), t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : l[a] = t[a] === void 0 && s != null ? s[a] : t[a];
  return arguments.length > 2 && (l.children = arguments.length > 3 ? Hn.call(arguments, 2) : n), Mn(e.type, l, o || e.key, r || e.ref, null);
}
function ve(e) {
  function t(n) {
    var o, r;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
      return r;
    }, this.componentWillUnmount = function() {
      o = null;
    }, this.shouldComponentUpdate = function(a) {
      this.props.value != a.value && o.forEach(function(s) {
        s.__e = !0, Hr(s);
      });
    }, this.sub = function(a) {
      o.add(a);
      var s = a.componentWillUnmount;
      a.componentWillUnmount = function() {
        o && o.delete(a), s && s.call(a);
      };
    }), n.children;
  }
  return t.__c = "__cC" + Wl++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(n, o) {
    return n.children(o);
  }).contextType = t, t;
}
Hn = Oo.slice, A = { __e: function(e, t, n, o) {
  for (var r, a, s; t = t.__; ) if ((r = t.__c) && !r.__) try {
    if ((a = r.constructor) && a.getDerivedStateFromError != null && (r.setState(a.getDerivedStateFromError(e)), s = r.__d), r.componentDidCatch != null && (r.componentDidCatch(e, o || {}), s = r.__d), s) return r.__E = r;
  } catch (l) {
    e = l;
  }
  throw e;
} }, Hl = 0, Se.prototype.setState = function(e, t) {
  var n;
  n = this.__s != null && this.__s != this.state ? this.__s : this.__s = Ye({}, this.state), typeof e == "function" && (e = e(Ye({}, n), this.props)), e && Ye(n, e), e != null && this.__v && (t && this._sb.push(t), Hr(this));
}, Se.prototype.forceUpdate = function(e) {
  this.__v && (this.__e = !0, e && this.__h.push(e), Hr(this));
}, Se.prototype.render = D, gt = [], Ul = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, jl = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Po.__r = 0, gr = Math.random().toString(8), fo = "__d" + gr, Sn = "__a" + gr, Gl = /(PointerCapture)$|Capture$/i, Pa = 0, Br = Ri(!1), Kr = Ri(!0), Wl = 0;
var Ct, ce, br, Di, on = 0, tc = [], fe = A, $i = fe.__b, zi = fe.__r, Fi = fe.diffed, Bi = fe.__c, Ki = fe.unmount, Hi = fe.__;
function dn(e, t) {
  fe.__h && fe.__h(ce, e, on || t), on = 0;
  var n = ce.__H || (ce.__H = { __: [], __h: [] });
  return e >= n.__.length && n.__.push({}), n.__[e];
}
function C(e) {
  return on = 1, Tt(oc, e);
}
function Tt(e, t, n) {
  var o = dn(Ct++, 2);
  if (o.t = e, !o.__c && (o.__ = [n ? n(t) : oc(void 0, t), function(l) {
    var d = o.__N ? o.__N[0] : o.__[0], c = o.t(d, l);
    d !== c && (o.__N = [c, o.__[1]], o.__c.setState({}));
  }], o.__c = ce, !ce.__f)) {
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
    ce.__f = !0;
    var a = ce.shouldComponentUpdate, s = ce.componentWillUpdate;
    ce.componentWillUpdate = function(l, d, c) {
      if (this.__e) {
        var p = a;
        a = void 0, r(l, d, c), a = p;
      }
      s && s.call(this, l, d, c);
    }, ce.shouldComponentUpdate = r;
  }
  return o.__N || o.__;
}
function T(e, t) {
  var n = dn(Ct++, 3);
  !fe.__s && Aa(n.__H, t) && (n.__ = e, n.u = t, ce.__H.__h.push(n));
}
function R(e, t) {
  var n = dn(Ct++, 4);
  !fe.__s && Aa(n.__H, t) && (n.__ = e, n.u = t, ce.__h.push(n));
}
function S(e) {
  return on = 5, F(function() {
    return { current: e };
  }, []);
}
function Na(e, t, n) {
  on = 6, R(function() {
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
  var n = dn(Ct++, 7);
  return Aa(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function Ze(e, t) {
  return on = 8, F(function() {
    return e;
  }, t);
}
function X(e) {
  var t = ce.context[e.__c], n = dn(Ct++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(ce)), t.props.value) : e.__;
}
function nc(e, t) {
  fe.useDebugValue && fe.useDebugValue(t ? t(e) : e);
}
function nt() {
  var e = dn(Ct++, 11);
  if (!e.__) {
    for (var t = ce.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function _h() {
  for (var e; e = tc.shift(); ) {
    var t = e.__H;
    if (e.__P && t) try {
      t.__h.some(mo), t.__h.some(Ur), t.__h = [];
    } catch (n) {
      t.__h = [], fe.__e(n, e.__v);
    }
  }
}
fe.__b = function(e) {
  ce = null, $i && $i(e);
}, fe.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Hi && Hi(e, t);
}, fe.__r = function(e) {
  zi && zi(e), Ct = 0;
  var t = (ce = e.__c).__H;
  t && (br === ce ? (t.__h = [], ce.__h = [], t.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
  })) : (t.__h.some(mo), t.__h.some(Ur), t.__h = [], Ct = 0)), br = ce;
}, fe.diffed = function(e) {
  Fi && Fi(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (tc.push(t) !== 1 && Di === fe.requestAnimationFrame || ((Di = fe.requestAnimationFrame) || xh)(_h)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u, n.u = void 0);
  })), br = ce = null;
}, fe.__c = function(e, t) {
  t.some(function(n) {
    try {
      n.__h.some(mo), n.__h = n.__h.filter(function(o) {
        return !o.__ || Ur(o);
      });
    } catch (o) {
      t.some(function(r) {
        r.__h && (r.__h = []);
      }), t = [], fe.__e(o, n.__v);
    }
  }), Bi && Bi(e, t);
}, fe.unmount = function(e) {
  Ki && Ki(e);
  var t, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      mo(o);
    } catch (r) {
      t = r;
    }
  }), n.__H = void 0, t && fe.__e(t, n.__v));
};
var Ui = typeof requestAnimationFrame == "function";
function xh(e) {
  var t, n = function() {
    clearTimeout(o), Ui && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(n, 35);
  Ui && (t = requestAnimationFrame(n));
}
function mo(e) {
  var t = ce, n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), ce = t;
}
function Ur(e) {
  var t = ce;
  e.__c = e.__(), ce = t;
}
function Aa(e, t) {
  return !e || e.length !== t.length || t.some(function(n, o) {
    return n !== e[o];
  });
}
function oc(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function rc(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function jr(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function et(e, t) {
  var n = t(), o = C({ t: { __: n, u: t } }), r = o[0].t, a = o[1];
  return R(function() {
    r.__ = n, r.u = t, vr(r) && a({ t: r });
  }, [e, n, t]), T(function() {
    return vr(r) && a({ t: r }), e(function() {
      vr(r) && a({ t: r });
    });
  }, [e]), n;
}
function vr(e) {
  try {
    return !((t = e.__) === (n = e.u()) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
  } catch {
    return !0;
  }
  var t, n;
}
function ac(e) {
  e();
}
function ic(e) {
  return e;
}
function sc() {
  return [!1, ac];
}
var Ia = R;
function Gr(e, t) {
  this.props = e, this.context = t;
}
function ot(e, t) {
  function n(r) {
    var a = this.props.ref;
    return a != r.ref && a && (typeof a == "function" ? a(null) : a.current = null), t ? !t(this.props, r) || a != r.ref : jr(this.props, r);
  }
  function o(r) {
    return this.shouldComponentUpdate = n, Ae(e, r);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.__f = o.prototype.isReactComponent = !0, o.type = e, o;
}
(Gr.prototype = new Se()).isPureReactComponent = !0, Gr.prototype.shouldComponentUpdate = function(e, t) {
  return jr(this.props, e) || jr(this.state, t);
};
var ji = A.__b;
A.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), ji && ji(e);
};
var kh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function lc(e) {
  function t(n) {
    var o = rc({}, n);
    return delete o.ref, e(o, n.ref || null);
  }
  return t.$$typeof = kh, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var Gi = function(e, t) {
  return e == null ? null : ze(ze(e).map(t));
}, Sh = { map: Gi, forEach: Gi, count: function(e) {
  return e ? ze(e).length : 0;
}, only: function(e) {
  var t = ze(e);
  if (t.length !== 1) throw "Children.only";
  return t[0];
}, toArray: ze }, Mh = A.__e;
A.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  Mh(e, t, n, o);
};
var Wi = A.unmount;
function cc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = rc({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return cc(o, t, n);
  })), e;
}
function dc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return dc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function On() {
  this.__u = 0, this.o = null, this.__b = null;
}
function uc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function pc(e) {
  var t, n, o, r = null;
  function a(s) {
    if (t || (t = e()).then(function(l) {
      l && (r = l.default || l), o = !0;
    }, function(l) {
      n = l, o = !0;
    }), n) throw n;
    if (!o) throw t;
    return r ? Ae(r, s) : null;
  }
  return a.displayName = "Lazy", a.__f = !0, a;
}
function kn() {
  this.i = null, this.l = null;
}
A.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Wi && Wi(e);
}, (On.prototype = new Se()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = uc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = dc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, On.prototype.componentWillUnmount = function() {
  this.o = [];
}, On.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = cc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ae(D, null, e.fallback);
  return r && (r.__u &= -33), [Ae(D, null, t.__a ? null : e.children), r];
};
var Vi = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
function Oh(e) {
  return this.getChildContext = function() {
    return e.context;
  }, e.children;
}
function Ph(e) {
  var t = this, n = e.h;
  if (t.componentWillUnmount = function() {
    Bt(null, t.v), t.v = null, t.h = null;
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
  Bt(Ae(Oh, { context: t.context }, e.__v), t.v);
}
function La(e, t) {
  var n = Ae(Ph, { __v: e, h: t });
  return n.containerInfo = t, n;
}
(kn.prototype = new Se()).__a = function(e) {
  var t = this, n = uc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), Vi(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, kn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = ze(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, kn.prototype.componentDidUpdate = kn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    Vi(e, n, t);
  });
};
var fc = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Ch = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Th = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Eh = /[A-Z0-9]/g, Nh = typeof document < "u", Ah = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Ih(e, t, n) {
  return t.__k == null && (t.textContent = ""), Bt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Lh(e, t, n) {
  return ec(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Se.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Se.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var qi = A.event;
A.event = function(e) {
  return qi && (e = qi(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ra, Rh = { configurable: !0, get: function() {
  return this.class;
} }, Yi = A.vnode;
A.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || Nh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Ah(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Th.test(s) && (s = d) : d = s = "oninput" : a && Ch.test(s) ? s = s.replace(Eh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = ze(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = ze(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", Rh)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = fc, Yi && Yi(e);
};
var Xi = A.__r;
A.__r = function(e) {
  Xi && Xi(e), Ra = e.__c;
};
var Zi = A.diffed;
A.diffed = function(e) {
  Zi && Zi(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Ra = null;
};
var Dh = { ReactCurrentDispatcher: { current: { readContext: function(e) {
  return Ra.__n[e.__c].props.value;
}, useCallback: Ze, useContext: X, useDebugValue: nc, useDeferredValue: ic, useEffect: T, useId: nt, useImperativeHandle: Na, useInsertionEffect: Ia, useLayoutEffect: R, useMemo: F, useReducer: Tt, useRef: S, useState: C, useSyncExternalStore: et, useTransition: sc } } }, $h = "18.3.1";
function zh(e) {
  return Ae.bind(null, e);
}
function Zo(e) {
  return !!e && e.$$typeof === fc;
}
function Fh(e) {
  return Zo(e) && e.type === D;
}
function Bh(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Kh(e) {
  return Zo(e) ? wh.apply(null, arguments) : e;
}
function Hh(e) {
  return !!e.__k && (Bt(null, e), !0);
}
function Uh(e) {
  return e && (e.base || e.nodeType === 1 && e) || null;
}
var jh = function(e, t) {
  return e(t);
}, Gh = function(e, t) {
  var n = A.debounceRendering;
  A.debounceRendering = function(r) {
    return r();
  };
  var o = e(t);
  return A.debounceRendering = n, o;
}, Wh = Zo, Vh = { useState: C, useId: nt, useReducer: Tt, useEffect: T, useLayoutEffect: R, useInsertionEffect: Ia, useTransition: sc, useDeferredValue: ic, useSyncExternalStore: et, startTransition: ac, useRef: S, useImperativeHandle: Na, useMemo: F, useCallback: Ze, useContext: X, useDebugValue: nc, version: "18.3.1", Children: Sh, render: Ih, hydrate: Lh, unmountComponentAtNode: Hh, createPortal: La, createElement: Ae, createContext: ve, createFactory: zh, cloneElement: Kh, createRef: mh, Fragment: D, isValidElement: Zo, isElement: Wh, isFragment: Fh, isMemo: Bh, findDOMNode: Uh, Component: Se, PureComponent: Gr, memo: ot, forwardRef: lc, flushSync: Gh, unstable_batchedUpdates: jh, StrictMode: D, Suspense: On, SuspenseList: kn, lazy: pc, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Dh };
function qh(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Ji(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function Qi(e, t) {
  this.props = e, this.context = t;
}
(Qi.prototype = new Se()).isPureReactComponent = !0, Qi.prototype.shouldComponentUpdate = function(e, t) {
  return Ji(this.props, e) || Ji(this.state, t);
};
var es = A.__b;
A.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), es && es(e);
};
var Yh = A.__e;
A.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  Yh(e, t, n, o);
};
var ts = A.unmount;
function mc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = qh({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return mc(o, t, n);
  })), e;
}
function hc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return hc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function yr() {
  this.__u = 0, this.o = null, this.__b = null;
}
function gc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function to() {
  this.i = null, this.l = null;
}
A.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), ts && ts(e);
}, (yr.prototype = new Se()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = gc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = hc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, yr.prototype.componentWillUnmount = function() {
  this.o = [];
}, yr.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = mc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ae(D, null, e.fallback);
  return r && (r.__u &= -33), [Ae(D, null, t.__a ? null : e.children), r];
};
var ns = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
(to.prototype = new Se()).__a = function(e) {
  var t = this, n = gc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), ns(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, to.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = ze(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, to.prototype.componentDidUpdate = to.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    ns(e, n, t);
  });
};
var Xh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Zh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Jh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Qh = /[A-Z0-9]/g, eg = typeof document < "u", tg = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function ng(e, t, n) {
  return t.__k == null && (t.textContent = ""), Bt(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Se.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Se.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var os = A.event;
A.event = function(e) {
  return os && (e = os(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var og = { configurable: !0, get: function() {
  return this.class;
} }, rs = A.vnode;
A.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || eg && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || tg(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Jh.test(s) && (s = d) : d = s = "oninput" : a && Zh.test(s) ? s = s.replace(Qh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = ze(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = ze(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", og)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = Xh, rs && rs(e);
};
var as = A.__r;
A.__r = function(e) {
  as && as(e), e.__c;
};
var is = A.diffed;
A.diffed = function(e) {
  is && is(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value);
};
function rg(e) {
  return !!e.__k && (Bt(null, e), !0);
}
function ag(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      ng(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      rg(e);
    }
  };
}
var ig = 0;
function i(e, t, n, o, r, a) {
  t || (t = {});
  var s, l, d = t;
  if ("ref" in d) for (l in d = {}, t) l == "ref" ? s = t[l] : d[l] = t[l];
  var c = { type: e, props: d, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --ig, __i: -1, __u: 0, __source: r, __self: a };
  if (typeof e == "function" && (s = e.defaultProps)) for (l in s) d[l] === void 0 && (d[l] = s[l]);
  return A.vnode && A.vnode(c), c;
}
const sg = /* @__PURE__ */ qf(), lg = /* @__PURE__ */ Gf(), cg = /* @__PURE__ */ Vf(ha), dg = /* @__PURE__ */ Uf(), ug = /* @__PURE__ */ jf(), pg = /* @__PURE__ */ Wf(ha), fg = /* @__PURE__ */ Hf(ha), mg = (...e) => e.flat(), hg = /* @__PURE__ */ mg(
  sg,
  lg,
  cg,
  dg,
  ug,
  pg,
  fg
), ss = /* @__PURE__ */ new Set();
function bc() {
  try {
    return !1;
  } catch {
    return !0;
  }
}
function jn(e, t) {
  !bc() || ss.has(e) || (ss.add(e), console.warn(`[embedpdf] ${t}`));
}
const vc = ve(null), gg = ve(null);
function ut() {
  const e = X(vc);
  if (!e) throw new Error("useKernel must be used within <Viewer>/<EmbedPDF>");
  return e;
}
const Je = (e, t) => e === t || e.length === t.length && e.every((n, o) => n === t[o]);
function de(e, t = Object.is) {
  const n = ut(), o = S(null), r = () => {
    const a = e(n);
    return o.current && t(o.current.v, a) ? o.current.v : (o.current = { v: a }, a);
  };
  return et(n.subscribe, r);
}
function bg() {
  return de((e) => e.documents.getActiveId());
}
function xe() {
  const e = tt(), t = bg();
  return e ?? t;
}
function tt() {
  return X(gg);
}
function vg({ fallback: e = null, locked: t, error: n, children: o }) {
  const r = Co();
  return r.status === "ready" ? /* @__PURE__ */ i(D, { children: o }) : r.status === "locked" && t ? /* @__PURE__ */ i(D, { children: t(r) }) : r.status === "error" && n ? /* @__PURE__ */ i(D, { children: n(r) }) : /* @__PURE__ */ i(D, { children: e });
}
function U(e) {
  const t = ut(), n = te(e);
  return n || (t.scopeOf(e) === "document" ? om(t, e) : t.capability(e));
}
function te(e) {
  const t = tt();
  return de((n) => n.tryCapability(e, t ?? void 0));
}
function G(e, t, n = Object.is) {
  const o = ut(), r = tt(), a = te(e) ?? o.capability(e, r ?? void 0), s = S(null), l = () => {
    const d = t(a);
    return s.current && n(s.current.v, d) ? s.current.v : (s.current = { v: d }, d);
  };
  return et(o.subscribe, l);
}
function se(e, t, n, o = Object.is) {
  const r = ut(), a = te(e), s = S(null), l = () => {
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
  return et(r.subscribe, l);
}
function Da(e, t, n) {
  const o = te(e), r = S(n);
  r.current = n;
  const a = S(t);
  a.current = t, T(() => {
    if (o)
      return a.current(o)((s) => r.current(s));
  }, [o]);
}
function $a() {
  return U(Ee);
}
function yc(e, t, n, o) {
  const r = tt();
  return de((a) => {
    const s = a.tryCapability(e, r ?? void 0), l = s ? t(s) : n;
    return o ? o(l) : l;
  }, Bn);
}
function Co(e) {
  return yc(Ee, Ei.read, Ei.empty, e);
}
function Jo(e) {
  return yc(Ee, Ti.read, Ti.empty, e);
}
const yg = Object.freeze([]);
function wg() {
  const e = xe();
  return de(
    (t) => e ? t.documents.listPages(e) : yg
  );
}
function Et(e) {
  return de((t) => {
    const n = t.getSettings();
    return e ? e(n) : n;
  }, Bn);
}
const _g = typeof document > "u" ? T : R, xg = lc(function({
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
  fetch: m,
  children: g
}, h) {
  const y = S({ engine: t, plugins: n, initialDocuments: o }), [b] = C(Dl), v = S(rm), _ = S(!1);
  bc() && !_.current && (y.current.engine !== t || y.current.plugins !== n) && (_.current = !0, console.warn(
    "[embedpdf] <Viewer> engine/plugins are init-only. A changed identity is ignored — pass stable references (module scope, useState, or useMemo). An inline `plugins={[...]}` array recreates its identity every render."
  ));
  const [k, M] = C({ phase: "booting", kernel: null }), x = S(s), O = S(m), P = k.phase === "error" ? null : k.kernel;
  return _g(() => {
    x.current = s, O.current = m, v.current = am({
      identity: l,
      scope: d,
      sync: b(c),
      annotationNamePrefix: p,
      accent: f,
      page: u
    }), P?.updateSettings(v.current);
  }), Na(
    h,
    () => k.phase === "ready" ? k.kernel : null,
    [k]
  ), T(() => {
    const E = y.current, z = typeof E.engine == "function", B = z ? E.engine() : E.engine;
    Rl(B) && B.warmup();
    let W;
    try {
      W = im({
        engine: B,
        plugins: E.plugins,
        settings: v.current,
        clock: Zu(),
        printer: Xu(),
        measurer: Yu(),
        fetch: (I, Z) => (O.current ?? globalThis.fetch)(I, Z)
      });
    } catch (I) {
      M({ phase: "error", error: I }), z && B.destroy();
      return;
    }
    let oe = !0;
    return M({ phase: "booting", kernel: W }), W.start().then(
      () => {
        oe && (x.current?.(W), M({ phase: "ready", kernel: W }), W.documents.openAll(E.initialDocuments ?? []));
      },
      (I) => {
        oe && M({ phase: "error", error: I });
      }
    ), () => {
      oe = !1, W.destroy().then(() => {
        z && B.destroy();
      });
    };
  }, []), k.phase === "error" ? /* @__PURE__ */ i(D, { children: a ? a(k.error) : null }) : k.kernel ? /* @__PURE__ */ i(vc.Provider, { value: k.kernel, children: k.phase === "ready" ? g : r ?? null }) : null;
}), wc = ve(null), kg = wc.Provider;
function Be() {
  const e = X(wc);
  if (!e) throw new Error("usePage must be used inside <PageView> or a <Stage> page");
  return e;
}
const za = ve(null), Sg = za.Provider, _c = ve(null), Mg = _c.Provider;
function Og() {
  return X(za);
}
function xc() {
  const e = X(za);
  if (!e)
    throw new Error(
      "No ViewProjector in scope: mount anchored UI under <Stage> (overlay slot) or <PageView>."
    );
  return e;
}
function Qo(e) {
  const t = X(_c);
  return !e.anchor?.bounds || t && !t.has(e.anchor.page.objectNumber) ? null : /* @__PURE__ */ i(Pg, { ...e });
}
function Pg({
  anchor: e,
  placement: t = "top",
  gap: n = 8,
  pinned: o = !1,
  children: r
}) {
  const { projector: a, subscribe: s } = xc(), [l, d] = C(null), [c, p] = C(null), [, f] = Tt((g) => g + 1, 0);
  if (R(() => s ? s(f) : void 0, [s]), R(() => {
    a.space === "client" && f();
  }, [a, e]), R(() => {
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
  return a.space === "client" ? typeof document > "u" ? null : La(m, document.body) : m;
}
const kc = ve(null);
function Cg({ token: e, children: t }) {
  return /* @__PURE__ */ i(kc.Provider, { value: e, children: t });
}
function Ut(e) {
  const t = X(kc);
  return e ?? t ?? $l;
}
const Tg = Object.freeze({
  scrollLeft: 0,
  scrollTop: 0,
  scrollWidth: 0,
  scrollHeight: 0,
  clientWidth: 0,
  clientHeight: 0,
  scrollableX: !1,
  scrollableY: !1
});
function Eg(e) {
  const t = Sc(Ut(e)), n = tt();
  return de(
    (o) => o.tryCapability(t, n ?? void 0)?.getScrollMetrics() ?? Tg
  );
}
const Sc = (e) => e;
function Wr({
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
  const c = Ut(t), p = U(Sc(c)), f = Eg(c), u = e === "y", m = u ? f.scrollableY : f.scrollableX, g = S(null), [h, y] = C(0), [b, v] = C(!1), [_, k] = C(!1), [M, x] = C(!0), O = ki(f, u, h, o), P = n === !1 ? 0 : n;
  T(() => {
    if (!P) return;
    x(!0);
    const I = setTimeout(() => x(!1), P);
    return () => clearTimeout(I);
  }, [f, P]);
  const E = !P || M || _ || b;
  T(() => {
    const I = g.current;
    if (!I) return;
    const Z = () => y(u ? I.clientHeight : I.clientWidth), Le = new ResizeObserver(Z);
    return Le.observe(I), Z(), () => Le.disconnect();
  }, [u, m]);
  const z = {
    stage: p,
    vertical: u,
    layout: O,
    // Fresh geometry for paging steps — read from the capability, never a stale render.
    liveLayout: () => ki(p.getScrollMetrics(), u, h, o),
    trackPress: r
  }, B = S(z);
  if (B.current = z, T(
    () => g.current ? tp(g.current, { bar: () => B.current, onDragging: v }) : void 0,
    [m]
  ), !m) return null;
  const W = u ? { position: "absolute", top: 0, right: 0, bottom: 0, width: 12 } : { position: "absolute", left: 0, right: 0, bottom: 0, height: 12 }, oe = u ? {
    position: "absolute",
    left: 2,
    right: 2,
    top: O.thumbPosition,
    height: O.thumbLength
  } : {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: O.thumbPosition,
    width: O.thumbLength
  };
  return /* @__PURE__ */ i(
    "div",
    {
      ref: g,
      role: "scrollbar",
      "aria-orientation": u ? "vertical" : "horizontal",
      "aria-valuemin": 0,
      "aria-valuemax": Math.round(O.maxOffset),
      "aria-valuenow": Math.round(O.offset),
      "data-embedpdf-scrollbar": "",
      "data-axis": e,
      "data-state": E ? "visible" : "hidden",
      "data-dragging": b ? "" : void 0,
      className: a,
      style: {
        ...W,
        touchAction: "none",
        userSelect: "none",
        opacity: E ? 1 : 0,
        transition: "opacity 200ms",
        // a hidden overlay bar must not eat the clicks under it
        pointerEvents: E ? "auto" : "none",
        ...s
      },
      onPointerEnter: () => k(!0),
      onPointerLeave: () => k(!1),
      children: /* @__PURE__ */ i(
        "div",
        {
          "data-embedpdf-scrollbar-thumb": "",
          className: l,
          style: {
            ...oe,
            borderRadius: 6,
            background: Fn("scrollbar-thumb"),
            ...d
          }
        }
      )
    }
  );
}
function Ng({
  documentId: e,
  page: t,
  frame: n,
  stage: o,
  render: r,
  chrome: a
}) {
  const s = S(null), l = t.transform, d = Et((m) => m.page), c = rp(l, n, { x: t.screenX, y: t.screenY }), p = t.ref.objectNumber, f = F(() => xo(p), [p]), u = F(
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
  return /* @__PURE__ */ i("div", { style: { position: "absolute", ...c.outer }, children: /* @__PURE__ */ i(kg, { value: u, children: [
    /* @__PURE__ */ i(
      "div",
      {
        style: {
          position: "absolute",
          ...c.shadow,
          boxShadow: Xe("page-shadow", d.shadow)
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
          background: Xe("page-background", d.background),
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
function Ag({ token: e }) {
  const n = G(e, (a) => a.getZoomBox()), o = G(e, (a) => a.getSettings().zoomBox), r = Et((a) => a.accent);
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
function Mc({
  children: e,
  pageChrome: t,
  overlay: n,
  tool: o,
  onToolChange: r,
  token: a,
  className: s,
  style: l
}) {
  const d = Ut(a), c = U(d), p = te(Ma);
  T(() => {
    o === void 0 || !p || p.getActiveToolId() !== o && p.activateTool(o);
  }, [o, p]), Da(
    zr,
    (P) => P.onToolChanged,
    (P) => r?.(P.toolId)
  );
  const f = G(d, (P) => P.getSettings().interaction), u = G(d, (P) => P.getSettings().panFallback), m = G(d, (P) => P.getSettings().zoomGestures), g = f && !!p, h = de(() => p?.getCursor() ?? "default"), y = S(null), b = xe(), v = G(d, (P) => P.listVisiblePages()), _ = G(
    d,
    (P) => P.getSettings().pageFrame,
    (P, E) => P.top === E.top && P.right === E.right && P.bottom === E.bottom && P.left === E.left
  ), k = F(() => np(() => c), [c]), M = F(
    () => ({ projector: k, revision: v }),
    [k, v]
  ), x = v.map((P) => P.ref.objectNumber).join(","), O = F(
    () => new Set(x ? x.split(",").map(Number) : []),
    [x]
  );
  return R(() => {
    const P = y.current, E = op(P, c, {
      hub: g ? p : null,
      source: c.getLensId(),
      zoomGestures: m
    }), z = g && p ? p.registerHandler(em(c, p, { panFallback: u }), {
      source: c.getLensId()
    }) : null, B = g && p ? p.registerHandler(tm(c, p), { source: c.getLensId() }) : null;
    return () => {
      B?.(), z?.(), E();
    };
  }, [c, p, g, m, u]), /* @__PURE__ */ i(
    "div",
    {
      ref: y,
      className: s,
      style: {
        position: "relative",
        overflow: "hidden",
        touchAction: "none",
        ...g ? { cursor: h } : null,
        ...l
      },
      children: /* @__PURE__ */ i(Cg, { token: d, children: [
        v.map((P) => /* @__PURE__ */ i(
          Ng,
          {
            documentId: b ?? "",
            page: P,
            frame: _,
            stage: c,
            render: e,
            chrome: t
          },
          P.ref.objectNumber
        )),
        /* @__PURE__ */ i(Ag, { token: d }),
        /* @__PURE__ */ i(Mg, { value: O, children: /* @__PURE__ */ i(Sg, { value: M, children: n }) })
      ] })
    }
  );
}
function ls(e) {
  return U(Ut(e));
}
function rn(e, t) {
  const n = Ut(t), o = tt();
  return de((r) => {
    const a = r.tryCapability(n, o ?? void 0), s = a ? Pi.read(a) : Pi.empty;
    return e ? e(s) : s;
  }, Bn);
}
function Oc(e, t) {
  Ia(() => Ko(e).paint(t), [e, t]);
}
function Ig(e) {
  const t = Ko(e);
  return et(t.subscribe, t.painted, t.painted);
}
function Ie(e) {
  const { ensure: t } = e, n = function(r) {
    const a = tt();
    return de((s) => {
      const l = s.tryCapability(e.token, a ?? void 0), d = l ? e.read(l) : e.empty;
      return r ? r(d) : d;
    }, Bn);
  };
  return t ? function(r) {
    const a = tt(), s = de(
      (l) => l.tryCapability(e.token, a ?? void 0),
      Object.is
    );
    return T(() => {
      s && t(s).catch(() => {
      });
    }, [s]), n(r);
  } : n;
}
function un(e) {
  return function(n) {
    return de((o) => {
      const r = o.settingsOf(e).getSettings();
      return n ? n(r) : r;
    }, Bn);
  };
}
const Lg = un(ln), Rg = Object.freeze({ status: "idle", slow: !1 });
function Dg() {
  const e = Be();
  return se(
    ln,
    (t) => t.getPictureState(e.ref, e.view),
    Rg
  );
}
let cs = !1;
function Pc(e = {}) {
  const t = Be(), n = G(Ue, (o) => o.getPicturePainter());
  return n?.paints(t.view) ? /* @__PURE__ */ i($g, { painter: n }) : /* @__PURE__ */ i(zg, { ...e });
}
function $g({ painter: e }) {
  const t = Be(), n = S(null), o = U(Ue), r = S(null);
  return R(() => {
    const a = o.reportPicture(t.view, t.ref);
    return r.current = { picture: e.paint(n.current, t, a), page: t }, () => {
      r.current?.picture.destroy(), r.current = null, a.close();
    };
  }, [o, e, t.ref]), R(() => {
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
function zg({
  annotations: e,
  formFields: t,
  tiles: n = !0,
  thumbnail: o = !1
}) {
  const r = Be(), a = U(Ue), s = G(Ue, (h) => h.getPaintSettings()), l = S(null), d = S(null), c = { annotations: e, formFields: t }, p = Ig(r.ref), f = G(Ue, (h) => h.getLayerRights()), u = Ol(p, c, f);
  up(p, c).length > 0 && jn(
    "render-layer-draws-what-a-layer-paints",
    "<RenderLayer annotations> or <RenderLayer formFields> draws what an <AnnotationLayer> or a <FormLayer> on the page paints too, so it shows twice. Leave the prop out: the picture leaves out what a layer paints."
  );
  const m = o ? { thumbnail: !0 } : {}, g = G(
    Ue,
    (h) => h.getSourceKey(r.ref, { scale: r.transform.renderScale, ...m, ...u })
  );
  return R(() => {
    const h = a.reportPicture(r.view, r.ref);
    d.current = h;
    const y = pp(l.current, () => h.shown());
    return () => {
      y(), h.close(), d.current === h && (d.current = null);
    };
  }, [a, r.view, r.ref]), T(() => {
    if (Ko(r.ref).painted() !== p) return;
    const h = new AbortController();
    let y;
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
        y = v.revoke, l.current && (l.current.src = v.url);
      } catch (b) {
        h.signal.aborted || d.current?.failed(b);
      }
    })(), () => {
      h.abort(), y?.();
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
    n && !o && s.tiles ? /* @__PURE__ */ i(Fg, { parts: c }) : null
  ] });
}
function Fg({ parts: e }) {
  const t = Be(), n = U(Ue), o = t.getViewDemand?.() ?? {
    desiredDeviceWidth: t.transform.deviceWidth
  }, r = F(() => n.createViewDemand(t.view), [n, t.view]);
  T(() => () => r.destroy(), [r]), R(() => {
    const d = Ko(t.ref).painted(), c = Ol(d, e, n.getLayerRights());
    r.setDemand(t.ref, o, c);
  });
  const a = G(Ue, () => r.getPlan(t.ref));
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
        Bg,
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
function Bg({
  source: e,
  view: t,
  onPainted: n,
  onUnpainted: o
}) {
  const r = S(null);
  return R(() => {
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
        if (s > 0 && !cs) {
          const l = Math.round(e.rect.width * e.scale);
          Math.abs(s - l) > 1 && (cs = !0, console.warn(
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
function Kg() {
  return se(ln, (e) => e.getSnapshot(), null);
}
function Hg({ children: e, gap: t = 8, placement: n = "bottom" }) {
  const o = Kg(), r = F(
    () => o && { page: o.page, bounds: o.rect },
    [o]
  );
  return r ? /* @__PURE__ */ i(Qo, { anchor: r, placement: n, gap: t, children: e }) : null;
}
function Ug() {
  const e = Be(), t = se(Ue, (d) => d.getSnapshotBox(e.ref), null), n = Lg((d) => d.snapshot.box), o = Et((d) => d.accent);
  if (!t) return null;
  const { left: r, top: a, width: s, height: l } = Kt(t, e.transform);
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
function jg() {
  return U(Xo);
}
const Gg = Ie(jm);
function dk() {
  return U(qo);
}
const Wg = Ie(Bm);
function uk() {
  return U(Yo);
}
const Cc = Ie(Hm), Vg = Ie(Zf);
function qg(e) {
  const t = te(Ma), n = e && JSON.stringify(e), o = S(e);
  o.current = e, T(() => {
    const r = o.current;
    if (!(!r || !t))
      return t.setToolCursor(r.toolId, mp(r.cursors)), () => t.setToolCursor(r.toolId, null);
  }, [t, n]);
}
function Yg() {
  const e = Be(), t = U(Xt), n = G(
    Xt,
    (l) => l.listSegments(e.ref),
    Je
  ), o = G(Xt, (l) => l.isHighlightVisible()), r = Ec((l) => l.color), a = Et((l) => l.accent);
  if (T(() => {
    t.ensureLoaded(e.ref);
  }, [t, e.ref]), !o) return null;
  const s = Xe("text-selection", r ?? gp("text-selection", a));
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
const Tc = Ie(Dm), Ec = un(Kn);
function Xg({ children: e, gap: t = 8, placement: n = "top" }) {
  const o = Tc((a) => a.isSelecting), r = G(Kn, (a) => a.getAnchor(), wp);
  return o || !r ? null : /* @__PURE__ */ i(Qo, { anchor: r, placement: n, gap: t, children: e });
}
function Zg({ token: e } = {}) {
  const t = Ut(e), n = U(Xt), o = te(t), r = Og();
  (!r || r.projector.space !== "overlay") && jn(
    "selection-handles-outside-stage",
    "<SelectionHandles> renders nothing here: mount it in the <Stage> overlay slot (a <PageView> has no camera to project the handles through)."
  );
  const a = Tc((v) => v.isSelecting), s = G(Xt, (v) => v.isHighlightVisible()), l = Ec((v) => v.handles), d = Et((v) => v.accent), c = G(
    Xt,
    (v) => $m(v.getSnapshot()),
    _p
  );
  de(() => o?.listVisiblePages() ?? null);
  const [p, f] = C(null), u = S(
    null
  );
  u.current = o && c ? { stage: o, endpoints: c } : null;
  const m = F(() => {
    const v = {}, _ = (k) => (M) => {
      v[k]?.(), delete v[k], M && (v[k] = yp(M, {
        arm: () => {
          const x = u.current;
          if (!x) return null;
          const O = Rm(
            n,
            Ai(x.stage),
            x.endpoints,
            k
          );
          return O ? (f(k), {
            // the point the user grabbed: the bar's midpoint
            base: O.base,
            session: {
              move: O.drag.move,
              end: () => {
                O.drag.end(), f(null);
              }
            }
          }) : null;
        }
      }));
    };
    return { start: _("start"), end: _("end") };
  }, [n]);
  if (!o || !c || !s || a && !p) return null;
  const g = Ai(o), h = Xe("text-selection-handle", l.color ?? d), y = Xe("text-selection-handle-shadow", l.shadow), b = (v) => {
    const _ = zm(g, c[v], v);
    if (!_) return null;
    const k = At + (v === "start" ? bn : 0), M = At + Qn / 2;
    return /* @__PURE__ */ i(
      "div",
      {
        ref: m[v],
        style: {
          position: "absolute",
          left: _.bar.from.x - M,
          top: _.bar.from.y - k,
          width: Qn + 2 * At,
          height: _.length + bn + 2 * At,
          // Upright text carries no transform — pixel-identical to an
          // axis-aligned box (the geometry's float-noise guard decides).
          ..._.upright ? null : {
            transform: `rotate(${_.rotation}deg)`,
            transformOrigin: `${M}px ${k}px`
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
                left: At,
                top: k,
                width: Qn,
                height: _.length,
                background: h,
                borderRadius: Qn / 2
              }
            }
          ),
          /* @__PURE__ */ i(
            "div",
            {
              style: {
                position: "absolute",
                left: M - bn / 2,
                top: v === "start" ? At : At + _.length,
                width: bn,
                height: bn,
                borderRadius: "50%",
                background: h,
                boxShadow: y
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
function Jg({ prefetch: e, onRefused: t, target: n } = {}) {
  const o = te(Kn), r = S(t);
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
function er(e) {
  const [t] = C(() => xp());
  T(() => () => t.release(), [t]), T(() => t.mount(e));
}
const Qg = Ie(nh), Nc = un(Fl), Fa = Number.parseInt($h, 10) >= 19 ? { inert: !0 } : { inert: "true" };
function Ac({ shapes: e }) {
  return er(kp(e)), /* @__PURE__ */ i(D, { children: Lc(e) });
}
const Ic = (e) => e.replace(/-([a-z])/g, (t, n) => n.toUpperCase());
function eb(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Ic(t), n])
  );
}
function tb(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Ic(t), n])
  );
}
function Lc(e) {
  return e.map(
    (t, n) => Vh.createElement(
      t.tag,
      {
        key: n,
        ...eb(t.attributes),
        ...t.style ? { style: tb(t.style) } : {}
      },
      t.children ? Lc(t.children) : t.text
    )
  );
}
function nb({ children: e, gap: t = 15, placement: n = "top" }) {
  const { projector: o } = xc(), r = se(
    St,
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
    Qo,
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
function ob({
  children: e,
  gap: t = 16,
  placement: n = "right"
}) {
  const o = se(
    Fl,
    (a) => a.selection.getRotationAnchor(),
    null,
    Mp
  ), r = Nc((a) => a.chrome.readout);
  return !o || !e && !r.enabled ? null : /* @__PURE__ */ i(
    Qo,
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
            fontFamily: Fn("font-mono"),
            fontSize: 12,
            background: Xe("readout-background", r.background),
            color: Xe("readout-color", r.color)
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
const rb = ve(1);
function ab({
  item: e,
  page: t,
  interactive: n = !1,
  inert: o = !1,
  children: r
}) {
  const a = $r(e.frame, t.transform);
  return /* @__PURE__ */ i(
    "div",
    {
      ...o ? Fa : {},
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
        zIndex: Up(e.source)
      },
      children: r
    }
  );
}
function ib({ item: e }) {
  const t = zp(e.box);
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
        ...e.source === "ghost" ? { opacity: ga(e.ghostOpacity ?? 0.5) } : {}
      },
      children: /* @__PURE__ */ i(Ac, { shapes: El(eh(e), { miterLimit: zl }) })
    }
  ) : null;
}
function sb({ url: e, box: t }) {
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
function lb({ page: e }) {
  const t = G(
    St,
    (l) => l.getImageGhost(e.ref)
  ), n = t?.preview ?? null, [o, r] = C(null), a = t ? th(t.box.width * e.transform.renderScale) : 0;
  if (T(() => {
    if (!n || !a) {
      r(null);
      return;
    }
    return Bp(() => n(a), r);
  }, [n, a]), !t || !o) return null;
  const s = Kt(t.box, e.transform);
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
        zIndex: Kp,
        opacity: ga(t.opacity),
        ...t.rot ? { transform: `rotate(${t.rot}deg)`, transformOrigin: "center" } : {}
      }
    }
  );
}
function Rc() {
  const e = Nc((o) => o.chrome), t = Et((o) => o.accent), n = F(() => jp(e, t), [e, t]);
  return { chrome: e, painted: n };
}
function cb({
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
function db({
  page: e,
  components: t
}) {
  const n = e.transform.viewScale, o = e.transform.rotation, r = e.transform.zoom, a = G(
    St,
    (u) => u.listChromeNodes(e.ref, n, o, r),
    Je
  ), { chrome: s, painted: l } = Rc(), d = t?.Handle, c = t?.RotationHandle, p = [], f = Hp(a, e.transform).map((u, m) => {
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
          cb,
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
function ub(e, t) {
  const n = U(St), [o, r] = C(null), [a] = C(() => Gp());
  return T(
    () => a.follow(o, n, e, t),
    [a, n, o, e, t]
  ), T(() => () => a.detach(), [a]), r;
}
function pb({ item: e, page: t }) {
  const { painted: n } = Rc();
  er(e.programs);
  const o = Fp(e, t.transform, n.textOutline), r = ub(e, o.scale);
  return /* @__PURE__ */ i("div", { ref: r, suppressContentEditableWarning: !0, style: o.style });
}
function fb(e, t, n) {
  const o = S(t);
  o.current = t;
  const [, r] = C(0);
  T(() => {
    if (!n) return;
    const a = $p(e, n, () => o.current());
    return r((s) => s + 1), a;
  }, [e, n]);
}
function mb({ renderers: e, components: t } = {}) {
  const n = Be(), o = U(St);
  se(zr, (b) => b.getActiveToolId(), "");
  const r = te(zr), a = n.transform.zoom, s = n.transform.rotation, l = Et((b) => b.accent), d = G(
    St,
    (b) => b.listPageItems(n.ref, { zoom: a, rotation: s }),
    Je
  ), c = G(
    St,
    (b) => b.listTextItems(n.ref, { zoom: a, rotation: s }),
    Je
  ), [p, f] = C(null), [u] = C(Nl);
  T(() => () => u.release(), [u]), fb(o, () => r?.getActiveToolId() ?? "", e), Oc(n.ref, "annotations");
  const m = S(e);
  e && m.current && e !== m.current && Je(e, m.current) && jn(
    "annotation-renderers-inline",
    "<AnnotationLayer renderers> was given a new array with the same entries — define it outside render (module scope or useMemo), because entry identity keys the behavior registration."
  ), m.current = e;
  const g = G(
    St,
    (b) => b.getAppearanceEpoch(n.ref)
  ), h = se(
    Ue,
    (b) => b.getAppearanceScale(n.transform.renderScale),
    n.transform.renderScale
  );
  T(
    () => Pl(
      u,
      (b) => o.renderAppearances(n.ref, h, b),
      Yt,
      f
    ),
    [u, o, n.ref, h, g]
  );
  const y = Cp(c, Yt);
  return /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: [
    d.map((b) => {
      const v = b.annotation?.appearanceState ?? null, _ = Cl({
        pending: b.source !== "baked",
        picture: p && Tl(p, b.id, v),
        version: b.pictureVersion ?? 0,
        loaded: p !== null,
        paint: () => Qm(b) ? b : null
      }), k = _?.kind === "painting" ? (
        // shapes, cloudy, markup: all painted via scene()
        /* @__PURE__ */ i(ib, { item: b })
      ) : _?.kind === "picture" && b.raster ? /* @__PURE__ */ i(sb, { url: _.picture.url, box: Tp(b.raster, b.frame) }) : null, M = b.source === "ghost" ? { opacity: ga(b.ghostOpacity ?? 0.5) } : null, x = b.accent || b.outline || b.placeholder ? /* @__PURE__ */ i(D, { children: [
        k,
        b.accent ? /* @__PURE__ */ i("div", { style: { ...Ep(b.accent), ...M } }) : null,
        b.outline ? /* @__PURE__ */ i(
          "div",
          {
            "data-epdf-outline": "",
            style: { ...Np(b.outline, l), ...M }
          }
        ) : null,
        b.placeholder ? /* @__PURE__ */ i(
          "span",
          {
            "aria-hidden": "true",
            "data-epdf-placeholder": "",
            style: {
              ...Ap(
                b.placeholder,
                // A ghost has no record yet: its text style is the field's to be.
                b.annotation ?? b.text ?? null,
                b.frame.box,
                $r(b.frame, n.transform)
              ),
              ...M
            },
            children: b.placeholder.text
          }
        ) : null
      ] }) : k, O = (W, oe) => /* @__PURE__ */ i(ab, { item: b, page: n, ...oe, children: W }, b.id), P = b.annotation;
      if (!P) return O(x);
      const E = (W, oe) => {
        const I = $r(b.frame, n.transform), Z = W.scale !== !1, Le = W.component, Re = /* @__PURE__ */ i(
          Le,
          {
            annotation: P,
            frame: Dp(I, Z),
            native: x,
            appearance: p && Rp(p, b.id, v),
            hovered: b.hovered ?? !1,
            selected: b.selected,
            interactive: oe
          }
        );
        return Z ? /* @__PURE__ */ i(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              width: I.design.width,
              height: I.design.height,
              transform: `scale(${I.scale})`,
              transformOrigin: "0 0"
            },
            children: /* @__PURE__ */ i(rb.Provider, { value: I.scale, children: Re })
          }
        ) : Re;
      }, z = y !== null && Yt(P.ref) === y, B = Ip(P, o, e, z);
      switch (B.kind) {
        case "owned": {
          const W = B.entry.component;
          return /* @__PURE__ */ i(
            W,
            {
              annotation: P,
              item: b,
              page: n,
              native: O(x),
              hovered: b.hovered ?? !1,
              selected: b.selected,
              interactive: !0
            },
            b.id
          );
        }
        case "look":
          return O(E(B.entry, B.interactive), {
            interactive: B.interactive,
            inert: B.inert
          });
        case "native":
          return O(x, { inert: B.inert });
      }
    }),
    Lp(c, d, e, Yt).map((b) => /* @__PURE__ */ i(pb, { item: b, page: n }, b.id)),
    /* @__PURE__ */ i(lb, { page: n }),
    /* @__PURE__ */ i(db, { page: n, components: t })
  ] });
}
const hb = Op;
function gb(e = hb) {
  const t = te(_e);
  T(() => {
    if (t)
      return Pp(
        t,
        e,
        () => jn(
          "file-picker-provider-twice",
          "useFilePickerProvider() is called from two mounted components for the same document — the later one wins. Call it once, at a document-scoped spot."
        )
      );
  }, [t, e]);
}
function bb() {
  return U(_e);
}
const vb = {};
function yb(e) {
  return se(
    _e,
    (t) => t.tools.getDefaults(e),
    vb
  );
}
const wb = { properties: [], values: {}, mixed: [] };
function pk(e) {
  return se(
    _e,
    (t) => e === void 0 ? t.selection.getProperties() : t.tools.getProperties(e),
    wb
  );
}
function fk() {
  return U(_e).comments;
}
const _b = [], xb = [];
function mk() {
  const e = xe(), t = se(
    _e,
    (o) => o.comments.listThreads(),
    xb
  ), n = de(
    (o) => e ? o.documents.listPages(e) : _b
  );
  return F(() => Wp(t, n), [t, n]);
}
function Ba() {
  return U(Te);
}
const kb = Ie(Sm);
function Sb(e) {
  const t = e?.kind === void 0 ? void 0 : [].concat(e.kind).join("\0");
  return G(
    Te,
    (n) => n.listLibraries(t === void 0 ? void 0 : { kind: t.split("\0") }),
    Je
  );
}
function Dc(e) {
  const t = e?.libraryId, n = e?.kind, o = e?.category;
  return G(
    Te,
    (r) => r.listAssets({ libraryId: t, kind: n, category: o }),
    Je
  );
}
function Mb(e) {
  const t = Ba(), [n, o] = C(null);
  return T(() => {
    const r = e ? t.getAssetPreview(e) : null;
    if (!r) {
      o(null);
      return;
    }
    const a = Vp(r);
    return o(a.url), () => {
      a.revoke(), o(null);
    };
  }, [t, e]), n;
}
function hk() {
  return U(Ot);
}
const Ob = Ie(_m);
function Pb(e) {
  const t = tt();
  return de((n) => e === null ? null : n.tryCapability(Ot, t ?? void 0)?.getPageScale(e) ?? xm);
}
function Cb({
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
  const [p] = C(() => Yp(a)), f = et(p.subscribe, p.get, p.get), u = S(null);
  return T(() => u.current ? qp(u.current) : void 0, []), T(() => p.setConfirmed(a), [p, a]), /* @__PURE__ */ i(
    "select",
    {
      ref: u,
      "aria-label": e,
      ...Ho(t),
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
function pn({ visible: e, color: t }) {
  return e ? /* @__PURE__ */ i("span", { "aria-hidden": "true", "data-embedpdf-form-focus-ring": "", style: Xp(t) }) : null;
}
function Tb() {
  const e = Et((o) => o.accent), t = ds((o) => o.focus), n = ds((o) => o.fields);
  return F(() => Jp({ focus: t, fields: n }, e), [e, t, n]);
}
function Eb(e, t = !0) {
  const n = S(null), o = S(e);
  return o.current = e, T(
    () => n.current && t ? va(n.current, () => o.current?.()) : void 0,
    [t]
  ), n;
}
const $c = ve(!1);
function Nb(e, t) {
  const n = U(ye), o = S(t);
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
function fn(e) {
  const t = U(ye), n = S(e);
  return n.current = e, Ze(() => {
    const o = n.current;
    o && t.activateWidget(o);
  }, [t]);
}
function Nt({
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
  const c = U(ye), p = X($c), { onPress: f, ...u } = Nb(e.fieldRef, e.annotationRef), m = Eb(f, !p), g = Kt(e.box, t.transform), h = e.annotationRef, y = G(ye, (_) => _.getLayerMode() === "fill"), b = !e.disabled && !p && y, v = e.control === "toggle" && e.kind === "radio";
  return T(
    () => m.current && h && b ? lf(m.current, c, h, { radio: v, custom: a, focusable: r }) : void 0,
    [m, c, h, b, v, a, r]
  ), T(
    () => m.current && !a ? cf(m.current) : void 0,
    [m, a]
  ), p ? /* @__PURE__ */ i(
    "div",
    {
      ref: m,
      ...d,
      onClick: (_) => {
        df(_.nativeEvent), s?.(_);
      },
      style: {
        ...Si(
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
      style: { ...Si(e, g, n, { edge: o }), ...d.style },
      children: l
    }
  );
}
function tr({ item: e, page: t }) {
  const n = G(ye, (r) => r.getSettings().fields.placeholder), o = Kt(e.box, t.transform);
  return /* @__PURE__ */ i(
    "span",
    {
      "aria-hidden": "true",
      "data-epdf-placeholder": "",
      style: sf(e, o, n),
      children: e.placeholder
    }
  );
}
function zc(e) {
  const [t, n] = C(!1);
  return T(() => {
    e || n(!1);
  }, [e]), [t && e, n];
}
const Ab = ot(function({ item: t, page: n, colors: o }) {
  const r = U(ye), a = fn(t.annotationRef), s = F(
    () => of(r, t.fieldRef, t.value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t.key]
  ), { focused: l, draft: d } = et(
    s.subscribe,
    s.getState,
    s.getState
  );
  T(() => s.setValue(t.value), [s, t.value]);
  const c = Kt(t.box, n.transform);
  se(rh, (u) => u.getPaintFontsEpoch(), 0);
  const p = t.annotationRef ? r.getTextEditorLayout(t.annotationRef, d) : null;
  er(p ? p.programs : Kc);
  const f = {
    value: d,
    maxLength: t.maxLength ?? void 0,
    "aria-label": t.label,
    // What the field is for: the browser may offer the person's saved value, and a screen
    // reader hears what an empty box asks for.
    autoComplete: af(t.purpose),
    "aria-placeholder": t.placeholder ?? void 0,
    "aria-description": t.hint ?? void 0,
    ...Ho(t.required),
    disabled: t.disabled,
    onFocus: s.focus,
    onChange: (u) => s.input(u.target.value),
    onBlur: s.blur,
    onKeyDown: (u) => {
      s.keyDown(u.key, t.multiline) && u.currentTarget.blur();
    },
    style: rf(t, c, o, l, p)
  };
  return (
    // A click runs the widget's action too, as in Acrobat: the editor's
    // focus click bubbles here, a read-only field's lands here directly.
    /* @__PURE__ */ i(
      Nt,
      {
        item: t,
        page: n,
        colors: o,
        onClick: a,
        title: t.hint ?? void 0,
        children: [
          t.multiline ? /* @__PURE__ */ i("textarea", { ...f }) : /* @__PURE__ */ i("input", { ...f, type: t.password ? "password" : "text" }),
          t.placeholder !== null && d === "" ? /* @__PURE__ */ i(tr, { item: t, page: n }) : null
        ]
      }
    )
  );
}), Ib = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ye), a = fn(t.annotationRef), [s, l] = C(!1), d = () => nf(r, t, a), c = t.kind === "radio" ? t.inGroup : null;
  return /* @__PURE__ */ i(
    Nt,
    {
      item: t,
      page: n,
      colors: o,
      role: t.kind === "checkbox" ? "checkbox" : "radio",
      "aria-checked": t.checked,
      "aria-label": t.label,
      "aria-posinset": c?.position,
      "aria-setsize": c?.size,
      ...Ho(tf(t)),
      tabIndex: t.disabled ? -1 : 0,
      onClick: d,
      onFocus: () => l(!0),
      onBlur: () => l(!1),
      onKeyDown: (p) => {
        (p.key === " " || p.key === "Enter") && (p.preventDefault(), d());
      },
      style: { cursor: t.disabled ? "default" : "pointer", outline: "none" },
      children: /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
    }
  );
}), Lb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ye), a = fn(t.annotationRef), [s, l] = C(!1);
  return /* @__PURE__ */ i(
    Nt,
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
            ...Ho(t.required),
            disabled: t.disabled,
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            onChange: (d) => void r.setValue(t.fieldRef, { value: d.currentTarget.value || null }),
            style: {
              ...ef,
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
        t.placeholder !== null ? /* @__PURE__ */ i(tr, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
      ]
    }
  );
}), Rb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = U(ye), a = fn(t.annotationRef), [s, l] = C(!1), d = Kt(t.box, n.transform), c = G(
    ye,
    (p) => t.annotationRef ? p.getWidgetFontCss(t.annotationRef) : null
  );
  return er(c ? c.programs : Kc), /* @__PURE__ */ i(Nt, { item: t, page: n, colors: o, edge: !1, onClick: a, children: [
    /* @__PURE__ */ i(
      Cb,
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
        style: Qp(t, d, o, c)
      }
    ),
    /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
  ] });
}), Db = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = fn(t.annotationRef), [a, s] = C(!1);
  return /* @__PURE__ */ i(
    Nt,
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
              ...ba,
              // The box is the event surface; a disabled button must not swallow the pointer.
              pointerEvents: t.disabled ? "none" : "auto"
            }
          }
        ),
        /* @__PURE__ */ i(pn, { visible: a && !t.disabled, color: o.focus })
      ]
    }
  );
}), $b = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = te(Fr), a = t.fieldRef, s = se(
    Fr,
    (p) => p.getSignature(a)?.signed ?? t.signed,
    t.signed
  ), l = r !== null && (s || !t.disabled), [d, c] = zc(l);
  return /* @__PURE__ */ i(
    Nt,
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
            style: ba
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(tr, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: d, color: o.focus })
      ]
    }
  );
}), zb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = te(Fr), a = r !== null && !t.disabled, [s, l] = zc(a);
  return /* @__PURE__ */ i(
    Nt,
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
            style: ba
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(tr, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
      ]
    }
  );
});
function Fc(e, t, n, o) {
  switch (e.control) {
    case "text":
      return /* @__PURE__ */ i(Ab, { item: e, page: t, colors: n }, o);
    case "toggle":
      return /* @__PURE__ */ i(Ib, { item: e, page: t, colors: n }, o);
    case "choice":
      return e.kind === "list" ? /* @__PURE__ */ i(Rb, { item: e, page: t, colors: n }, o) : /* @__PURE__ */ i(Lb, { item: e, page: t, colors: n }, o);
    case "button":
      return /* @__PURE__ */ i(Db, { item: e, page: t, colors: n }, o);
    case "signature":
      return /* @__PURE__ */ i($b, { item: e, page: t, colors: n }, o);
    case "image":
      return /* @__PURE__ */ i(zb, { item: e, page: t, colors: n }, o);
  }
}
const Fb = (e, t) => e === t ? !0 : !e || !t ? !1 : e.kind === "picture" ? t.kind === "picture" && e.picture === t.picture : t.kind === "painting" && e.painting === t.painting, Bb = ot(function({
  item: t,
  control: n,
  page: o,
  colors: r,
  look: a
}) {
  const s = U(ye), l = fn(t.annotationRef), d = G(ye, (g) => g.isWidgetFocused(t.ref)), c = uf(t, o.transform), p = S({ form: s, field: t.fieldRef, activate: l });
  p.current = { form: s, field: t.fieldRef, activate: l };
  const f = F(
    () => pf(
      (g) => p.current.form.setValue(p.current.field, g),
      () => p.current.activate()
    ),
    []
  ), u = n.component, m = /* @__PURE__ */ i("div", { style: c.nativeStyle, children: [
    a && Bc(a, t.rect, c.pictureStyle),
    /* @__PURE__ */ i($c.Provider, { value: !0, children: Fc(t, o, r) })
  ] });
  return /* @__PURE__ */ i(
    Nt,
    {
      item: t,
      page: o,
      colors: r,
      edge: !1,
      custom: !0,
      onClick: (g) => {
        !ff(g.nativeEvent) && mf(t) && f.click();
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
}, Kb);
function Kb(e, t) {
  return e.item === t.item && e.control === t.control && e.page === t.page && e.colors === t.colors && Fb(e.look, t.look);
}
function Hb({ controls: e }) {
  const t = Be(), n = U(ye), o = Tb(), r = G(ye, (f) => f.getLayerMode());
  Oc(t.ref, "formFields"), T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]);
  const a = G(
    ye,
    (f) => f.listWidgets(t.ref),
    Je
  ), s = Gb(t), l = r === "design" ? Ub : a, d = F(() => {
    const f = /* @__PURE__ */ new Map();
    if (e?.length)
      for (const u of l) {
        const m = Zp(u, e);
        m && f.set(ko(u.ref), m);
      }
    return f;
  }, [l, e]), c = F(
    () => d.size === 0 ? s : s.filter(({ key: f }) => !d.has(f)),
    [s, d]
  ), p = F(
    () => d.size === 0 ? jb : new Map(s.map(({ key: f, look: u }) => [f, u])),
    [s, d]
  );
  return /* @__PURE__ */ i(
    "div",
    {
      style: { position: "absolute", inset: 0, pointerEvents: "none" },
      ...r === "show" ? Fa : {},
      children: [
        /* @__PURE__ */ i(Wb, { page: t, looks: c }),
        l.map((f) => {
          const u = `${f.key}:${f.annotObjectNumber}`, m = ko(f.ref), g = d.get(m);
          return g ? /* @__PURE__ */ i(
            Bb,
            {
              item: f,
              control: g,
              page: t,
              colors: o,
              look: p.get(m) ?? null
            },
            u
          ) : Fc(f, t, o, u);
        })
      ]
    }
  );
}
const Ub = Object.freeze([]), jb = /* @__PURE__ */ new Map();
function Gb(e) {
  const t = U(ye), n = G(
    ye,
    (d) => d.listShownWidgets(e.ref),
    Je
  ), o = G(ye, (d) => d.getAppearanceEpoch(e.ref)), r = se(
    Ue,
    (d) => d.getAppearanceScale(e.transform.renderScale),
    0
  ), [a, s] = C(null), [l] = C(Nl);
  return T(() => () => l.release(), [l]), T(() => {
    if (r)
      return Pl(
        l,
        (d) => t.renderAppearances(e.ref, r, d),
        ko,
        s
      );
  }, [l, t, e.ref, r, o]), F(
    () => n.map((d) => {
      const c = ko(d.ref);
      return {
        key: c,
        widget: d,
        look: Cl({
          pending: d.pending,
          picture: a && Tl(a, c, d.appearanceState),
          version: d.pictureVersion,
          loaded: a !== null,
          paint: () => t.getWidgetPainting(d.ref)
        })
      };
    }),
    [t, n, a]
  );
}
const Wb = ot(function({
  page: t,
  looks: n
}) {
  return /* @__PURE__ */ i(D, { children: n.map(({ key: o, widget: r, look: a }) => {
    if (!a) return null;
    const s = Kt(r.rect, t.transform);
    return Bc(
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
function Bc(e, t, n, o) {
  if (e.kind === "painting") {
    const { x: r, y: a, width: s, height: l } = t;
    return /* @__PURE__ */ i(
      "svg",
      {
        viewBox: `${r} ${a} ${s} ${l}`,
        style: { ...n, overflow: "visible", pointerEvents: "none" },
        children: /* @__PURE__ */ i(Ac, { shapes: El(e.painting.scene, { miterLimit: zl }) })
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
const Kc = Object.freeze([]);
Ie(Am);
const ds = un(Ht);
function Vb() {
  return U(Ft);
}
const wr = Ie(um);
function no(e, t) {
  Da(Ft, e, t);
}
function gk() {
  const e = Sb({ kind: pm }), t = Dc();
  return F(() => fm(e, t), [e, t]);
}
function qb({
  onPress: e,
  ...t
}) {
  const n = S(null), o = S(e);
  return o.current = e, T(
    () => n.current ? va(n.current, () => o.current()) : void 0,
    []
  ), /* @__PURE__ */ i("a", { ref: n, ...t });
}
function Yb() {
  const e = te(Kl);
  T(() => e?.registerUriOpener(wf), [e]);
}
function Xb({ renderLink: e } = {}) {
  const t = Be(), n = U(So);
  Yb();
  const o = te(Ut()), r = te(ih), a = F(() => r ? ah(r.dispatch) : null, [r]), s = G(So, (p) => p.listLinks(t.ref), Je), l = G(Kl, (p) => p.isNavigationEngaged()), d = se(
    Ma,
    (p) => p.activeToolEnables("annotation-edit"),
    !1
  );
  if (T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]), !l || !s.length) return null;
  const c = hf(s, d);
  return c.length ? /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: c.map((p) => {
    const { box: f, href: u, label: m } = gf(
      p,
      t.transform,
      (b) => n.getLabel(b)
    ), g = bf(p, t.ref, o), h = /* @__PURE__ */ i(
      qb,
      {
        onPress: () => Zn(r, p, t.ref, "mouseDown"),
        href: u ?? void 0,
        target: "_blank",
        rel: "noopener noreferrer",
        role: "link",
        tabIndex: 0,
        title: m,
        "aria-label": m,
        onClick: (b) => {
          u && yf(b) || (b.preventDefault(), n.activate(p, g));
        },
        onKeyDown: (b) => {
          (b.key === "Enter" || b.key === " ") && (b.preventDefault(), n.activate(p, g));
        },
        onPointerEnter: () => vf(a, p, t.ref),
        onPointerLeave: () => a?.hover(null),
        onPointerUp: () => Zn(r, p, t.ref, "mouseUp"),
        onFocus: () => Zn(r, p, t.ref, "focus"),
        onBlur: () => Zn(r, p, t.ref, "blur"),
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
    ), y = e?.({ link: p, native: h }) ?? h;
    return /* @__PURE__ */ i(D, { children: y }, p.id);
  }) }) : null;
}
const To = Ie(Cm);
function Q() {
  return G(Wo, (e) => e.getTranslator());
}
function Me() {
  return U(Ne);
}
const Zb = un(Ne);
function Hc(e, t = {}) {
  return _l(e, { isMac: t.isMac ?? Uo() });
}
function Oe(e) {
  const t = U(Ne), n = xe() ?? void 0, o = de(
    () => t.resolveCommand(e, n),
    hm
  );
  return o === null && jn(`useCommand:${e}`, `useCommand(): ${gm(e, t.listCommandIds())}`), F(
    () => bm(
      o ?? vm(e),
      (r) => t.execute(r, { documentId: n }),
      { isMac: Uo() }
    ),
    [o, t, n, e]
  );
}
function Jb(e) {
  const t = U(Oa), n = e?.isMac, o = e?.target, r = S(e?.onRefused);
  r.current = e?.onRefused, T(() => {
    const a = (s, l) => r.current?.(s, l);
    return o ? o.current ? Mi(t, { isMac: n, target: o.current, onRefused: a }) : void 0 : Mi(t, { isMac: n, onRefused: a });
  }, [t, n, o]);
}
function Qb() {
  return U(H);
}
function ev(e, t) {
  Da(H, e, t);
}
const tv = Ie(Yf), us = Object.freeze({});
function rt(e) {
  const t = te(H), n = se(H, (r) => r.isOpen(e), !1), o = se(
    H,
    (r) => r.getSurface(e)?.props ?? us,
    us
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
function bk(e, t, n = {}) {
  const o = te(H), r = se(
    H,
    (l) => l.getSurface(e)?.focusRequest ?? 0,
    0
  ), [a] = C(_f), s = n.select ?? !1;
  T(() => a.follow(t.current, o, r, { select: s }));
}
const nv = "attachments", ov = "attachment-item", qe = (e) => e.tryGet(Yo), It = (e) => qe(e)?.getSelected()[0] ?? null;
async function ps(e, t) {
  const { bytes: n, name: o, mimeType: r } = await e.download(t);
  ya(n, o, r ?? void 0);
}
const fs = (e) => {
  const t = e.tryGet(_e)?.selection.getSelected() ?? [], [n] = t;
  if (t.length !== 1 || n?.subtype !== "file-attachment") return null;
  const o = Yt(n.ref);
  return (qe(e)?.list() ?? []).find((r) => r.home.kind === "page" && Yt(r.home.ref) === o) ?? null;
}, ms = {
  categories: ["documents.download"],
  allowed: (e) => qe(e)?.canDownload() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-download"
}, hs = {
  categories: ["attachments.adding"],
  allowed: (e) => qe(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-attachments-modify"
}, rv = [
  {
    id: "attachment:add",
    labelKey: "commands.attachment.add",
    icon: "plus",
    ...hs,
    run: async (e) => {
      const t = qe(e);
      if (!t) return;
      const n = e.args?.files ?? [await wa()].filter((o) => o !== null);
      n.length !== 0 && (e.tryGet(H)?.open(nv), await t.create(n.map((o) => ({ data: o }))));
    }
  },
  {
    id: "attachment:save",
    labelKey: "commands.attachment.save",
    icon: "download",
    ...ms,
    enabled: (e) => It(e) !== null,
    run: async (e) => {
      const t = qe(e), n = It(e);
      t && n && await ps(t, n);
    }
  },
  {
    id: "attachment:go-to",
    labelKey: "commands.attachment.goTo",
    visible: (e) => It(e)?.home.kind === "page",
    run: (e) => {
      const t = It(e);
      t && qe(e)?.reveal(t);
    }
  },
  {
    id: "attachment:delete",
    labelKey: "commands.attachment.delete",
    icon: "trash",
    ...hs,
    allowed: (e) => {
      const t = qe(e), n = It(e);
      return t ? n ? t.canDelete(n) : t.canCreate() : !0;
    },
    enabled: (e) => It(e) !== null,
    run: async (e) => {
      const t = qe(e), n = It(e);
      t && n && await t.delete(n);
    }
  },
  {
    id: "menu:attachment-item",
    labelKey: "commands.attachment.more",
    icon: "dots",
    menu: ov,
    categories: ["attachments"]
  },
  {
    id: "annotation:save-file",
    labelKey: "commands.annotate.saveFile",
    icon: "download",
    ...ms,
    visible: (e) => fs(e) !== null,
    run: async (e) => {
      const t = qe(e), n = fs(e);
      t && n && await ps(t, n);
    }
  }
], av = "comment-item", iv = [
  "accepted",
  "rejected",
  "cancelled",
  "completed",
  "none"
], sv = {
  none: "comments.statusNone",
  accepted: "comments.statusAccepted",
  rejected: "comments.statusRejected",
  cancelled: "comments.statusCancelled",
  completed: "comments.statusCompleted"
}, lv = (e) => !!e.root.contents?.trim() || e.replies.length > 0, cv = (e) => e.review.lastChange?.state ?? "none", Eo = (e) => e.tryGet(_e)?.comments ?? null, In = (e) => {
  const t = e.tryGet(_e), [n] = t?.selection.getSelected() ?? [];
  return n ? t?.comments.getThread(n.ref) ?? null : null;
}, dv = (e) => {
  const t = In(e);
  return t !== null && lv(t) && !!Eo(e)?.canSetStatus(t.root.ref);
}, uv = (e) => ({
  id: `comment:status-${e}`,
  labelKey: sv[e],
  categories: ["comments.writing"],
  visible: dv,
  active: (t) => {
    const n = In(t);
    return n !== null && cv(n) === e;
  },
  run: async (t) => {
    const n = In(t);
    n && await Eo(t)?.setStatus(n.root.ref, e);
  }
}), pv = [
  ...iv.map(uv),
  {
    id: "comment:delete-thread",
    labelKey: "comments.deleteThread",
    icon: "trash",
    categories: ["comments.writing"],
    enabled: (e) => {
      const t = In(e);
      return t !== null && !!Eo(e)?.canDeleteThread(t.root.ref);
    },
    run: async (e) => {
      const t = In(e);
      t && await Eo(e)?.deleteThread(t.root.ref);
    }
  },
  {
    id: "menu:comment-item",
    labelKey: "commands.commentThread.more",
    icon: "dots",
    menu: av,
    categories: ["comments.writing"]
  }
], fv = "mode";
function No(e) {
  return e.listOpenSurfaces().find((t) => t.exclusive === "mode")?.id ?? null;
}
function mv(e) {
  return xl(e).map((t) => {
    const n = Ou(e, t).map((o) => e.bars[o]).find((o) => o.title !== void 0 || o.titleKey !== void 0);
    return {
      mode: t,
      title: n?.title,
      titleKey: n?.titleKey
    };
  });
}
const hv = (e, t) => e.length === t.length && e.every((n, o) => n.mode === t[o].mode && n.title === t[o].title && n.titleKey === t[o].titleKey);
function gv(e, t) {
  return e.filter((n) => !t(_o(n.mode))).map((n) => {
    const o = _o(n.mode);
    return {
      id: o,
      label: n.title ?? (n.titleKey === void 0 ? n.mode : void 0),
      labelKey: n.titleKey,
      run: (r) => {
        r.tryGet(H)?.toggle(o, { exclusive: fv }), r.tryGet(Go)?.activateTool("pointer");
      },
      active: (r) => r.tryGet(H)?.isOpen(o) ?? !1
    };
  });
}
const Vr = "document:open", Ka = "application/pdf", Ha = (e) => e.type === Ka || /\.pdf$/i.test(e.name);
function Uc(e) {
  if (!e || !Array.from(e.types).includes("Files")) return !1;
  const t = Array.from(e.items ?? []).filter((n) => n.kind === "file");
  return t.length === 0 || t.some((n) => n.type === Ka || n.type === "");
}
const bv = (e) => {
  const t = e?.files;
  return Array.isArray(t) ? t : null;
}, vv = () => wa({ accept: `.pdf,${Ka}` }).then((e) => e ? [e] : []);
function yv(e, t) {
  e.openAll(t.map((n) => ({
    name: n.name.replace(/\.pdf$/i, "") || n.name,
    source: async () => ({
      kind: "bytes",
      bytes: new Uint8Array(await n.arrayBuffer())
    })
  })));
}
const wv = {
  id: Vr,
  labelKey: "commands.open",
  icon: "fileImport",
  shortcut: "Mod+O",
  categories: ["documents.open"],
  visible: (e) => e.tryGet(Ee)?.canOpenFiles() ?? !1,
  run: async (e) => {
    const t = e.tryGet(Ee);
    t && yv(t, bv(e.args) ?? await vv());
  }
}, _v = "outline", qr = "outline-rename", jc = "outline-properties", xv = "outline-item", yt = (e) => e.tryGet(qo), Pn = (e) => {
  const t = yt(e), [n] = t?.getSelected() ?? [];
  return n ? t?.get(n) ?? null : null;
}, vn = (e) => Pn(e) !== null, Lt = {
  categories: ["outline.editing"],
  allowed: (e) => yt(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-outline-modify"
};
async function gs(e, t) {
  const n = yt(e);
  if (!n) return;
  const o = e.tryGet(H), r = Pn(e);
  o?.open(_v), o?.open(qr, { props: { after: r?.ref.objectNumber ?? null } });
  try {
    await n.create(t(r), { select: !0 });
  } catch (a) {
    throw o?.close(qr), a;
  }
}
const kv = [
  {
    id: "outline:add",
    labelKey: "commands.outline.add",
    icon: "plus",
    shortcut: "Mod+B",
    ...Lt,
    run: (e) => gs(e, (t) => t ? {
      parent: t.parent,
      position: { after: t.ref }
    } : {})
  },
  {
    id: "outline:add-child",
    labelKey: "commands.outline.addChild",
    ...Lt,
    enabled: vn,
    run: (e) => gs(e, (t) => t ? { parent: t.ref } : {})
  },
  {
    id: "outline:rename",
    labelKey: "commands.outline.rename",
    ...Lt,
    enabled: vn,
    run: (e) => {
      const t = Pn(e);
      t && e.tryGet(H)?.open(qr, { props: { item: t.ref.objectNumber } });
    }
  },
  {
    id: "outline:set-destination",
    labelKey: "commands.outline.setDestination",
    ...Lt,
    enabled: (e) => vn(e) && yt(e)?.getCurrentViewTarget() != null,
    run: async (e) => {
      const t = yt(e), n = Pn(e), o = t?.getCurrentViewTarget() ?? null;
      t && n && o && await t.update(n.ref, { target: o });
    }
  },
  {
    id: "outline:properties",
    labelKey: "commands.outline.properties",
    ...Lt,
    enabled: vn,
    run: (e) => {
      const t = Pn(e);
      t && e.tryGet(H)?.open(jc, {
        exclusive: "modal",
        props: { item: t.ref.objectNumber }
      });
    }
  },
  {
    id: "outline:delete",
    labelKey: "commands.outline.delete",
    icon: "trash",
    ...Lt,
    enabled: vn,
    run: async (e) => {
      const t = yt(e), n = t?.getSelected() ?? [];
      t && n.length > 0 && await t.delete(n);
    }
  },
  {
    id: "menu:outline-item",
    labelKey: "commands.outline.more",
    icon: "dots",
    menu: xv,
    ...Lt
  },
  {
    id: "outline:expand-all",
    labelKey: "commands.outline.expandAll",
    icon: "chevronsDown",
    categories: ["outline"],
    run: (e) => yt(e)?.expandAll()
  },
  {
    id: "outline:collapse-all",
    labelKey: "commands.outline.collapseAll",
    icon: "chevronsUp",
    categories: ["outline"],
    run: (e) => yt(e)?.collapseAll()
  }
], Sv = "page", Gc = "application/pdf", We = (e) => e.tryGet(Xo), wt = (e) => We(e)?.getSelected() ?? [], Yr = (e) => wt(e).length > 0, ho = (e) => e.tryGet(Ee)?.listPages(e.documentId ?? void 0) ?? [], Wc = (e) => e.args ?? {}, Rt = {
  categories: ["pages"],
  allowed: (e) => We(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-pages-assemble"
};
function bs(e) {
  const t = Wc(e).position;
  if (t) return t;
  const n = new Set(wt(e).map((r) => r.objectNumber)), o = ho(e).filter((r) => n.has(r.ref.objectNumber)).pop();
  return o ? { after: o.ref } : "end";
}
async function Mv(e) {
  const t = Wc(e).files;
  if (t) return t.filter(Ha);
  const n = await wa({ accept: `.pdf,${Gc}` });
  return n ? [n] : [];
}
function Ov(e) {
  const t = e.documentId ?? void 0;
  return `${e.tryGet(Ee)?.get(t)?.name?.replace(/\.pdf$/i, "") || "document"}-pages.pdf`;
}
const vs = (e, t, n, o) => ({
  id: e,
  labelKey: t,
  icon: n,
  ...Rt,
  enabled: Yr,
  run: async (r) => {
    const a = wt(r);
    a.length > 0 && await We(r)?.rotateBy(a, o);
  }
}), Pv = [
  vs("page:rotate-clockwise", "commands.pages.rotateClockwise", "pageRotateClockwise", 90),
  vs("page:rotate-counterclockwise", "commands.pages.rotateCounterclockwise", "pageRotateCounterClockwise", -90),
  {
    id: "page:delete",
    labelKey: "commands.pages.delete",
    icon: "trash",
    ...Rt,
    enabled: (e) => {
      const t = wt(e).length;
      return t > 0 && t < ho(e).length;
    },
    run: async (e) => {
      const t = wt(e);
      t.length > 0 && await We(e)?.delete(t);
    }
  },
  {
    id: "page:duplicate",
    labelKey: "commands.pages.duplicate",
    icon: "copy",
    ...Rt,
    enabled: Yr,
    run: async (e) => {
      const t = We(e), n = wt(e);
      if (!t || n.length === 0) return;
      const { pages: o } = await t.duplicate(n);
      t.select(o);
    }
  },
  {
    id: "page:insert-blank",
    labelKey: "commands.pages.insertBlank",
    icon: "filePlus",
    ...Rt,
    run: async (e) => {
      const t = We(e);
      if (!t) return;
      const { pages: n } = await t.insertBlank({ position: bs(e) });
      t.select(n);
    }
  },
  {
    id: "page:insert-file",
    labelKey: "commands.pages.insertFile",
    icon: "fileImport",
    ...Rt,
    run: async (e) => {
      const t = We(e);
      if (!t) return;
      let n = bs(e);
      const o = await Mv(e), r = [];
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
    allowed: (e) => We(e)?.canExtract() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    enabled: Yr,
    run: async (e) => {
      const t = wt(e), n = We(e);
      !n || t.length === 0 || ya(await n.extract(t), Ov(e), Gc);
    }
  },
  {
    id: "page:select-all",
    labelKey: "commands.pages.selectAll",
    categories: Rt.categories,
    enabled: (e) => wt(e).length < ho(e).length,
    run: (e) => We(e)?.select(ho(e).map((t) => t.ref))
  },
  {
    id: "menu:page",
    labelKey: "commands.pages.more",
    icon: "dots",
    menu: Sv,
    ...Rt
  }
], Vc = "go-to-page", qc = "shortcuts", ys = "redact-confirm", Cv = "print", ws = "form-design", Tv = "form-edit", _s = (e) => e.tryGet(Ht)?.isDesigning() ?? !1, Ev = "embedpdf-custom", $ = (e) => e.tryGet(dt), oo = (e) => ($(e)?.getPageCount() ?? 0) > 1, be = (e) => e.tryGet(Go), ne = (e) => e.tryGet(_e), go = (e) => e.tryGet(Kn), bo = (e) => e.tryGet(ln), ro = (e) => bo(e)?.getSnapshot() ?? null, Nv = hg.find((e) => "id" in e && e.id === "document:download"), Av = (e, t) => {
  const n = e.tryGet(Ee), o = e.documentId ?? void 0;
  return `${(n?.get(o)?.name ?? "document").replace(/\.pdf$/i, "")} p${(n?.listPages(o).findIndex((r) => r.ref.objectNumber === t.objectNumber) ?? -1) + 1}.png`;
}, ie = {
  allowed: (e) => ne(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, ht = {
  allowed: (e) => e.tryGet(Ht)?.canDesign() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-forms-modify"
}, xs = {
  allowed: (e) => e.tryGet(Te)?.canPlace(e.documentId ?? void 0) ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, Iv = (e, t) => e === t || !!e && !!t && e.start.page.objectNumber === t.start.page.objectNumber && e.start.index === t.start.index && e.end.page.objectNumber === t.end.page.objectNumber && e.end.index === t.end.index, yn = (e, t) => ({
  run: (n) => n.tryGet(Ne)?.execute(Pt(e), { documentId: n.documentId ?? void 0 }),
  active: (n) => n.tryGet(H)?.isOpen(e) ?? !1,
  visible: (n) => (n.tryGet(Ne)?.hasCommand(Pt(e)) ?? !1) && (t?.(n) ?? !0)
}), _r = (e) => {
  const t = $(e)?.getCurrentPage();
  return t != null && (e.tryGet(Ot)?.canMeasure(t) ?? !1);
}, xr = (e) => (ne(e)?.selection.getSelected().length ?? 0) > 0, kr = (e) => {
  const t = ne(e);
  return (t?.selection.getSelected() ?? []).every(({ ref: n }) => t.isEditable(n));
}, ks = (e) => (ne(e)?.selection.getProperties().properties ?? []).some((t) => t.key === "orientation"), Sr = (e) => new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.subtype)), Mr = (e) => {
  const t = ne(e)?.selection.getSelected() ?? [];
  return t.every((n) => n.subtype === "redact") ? t.map((n) => n.ref) : [];
}, ao = (e) => {
  const t = ne(e)?.selection.getProperties();
  if (!(!t || !t.properties.some((n) => n.key === "link") || t.mixed.includes("link")))
    return t.values.link ?? null;
}, Zt = {};
Zt.stamp = { icon: "rubberStamp" };
const Yc = (e, t, n) => {
  if (!n) return null;
  const o = e.tryGet(_e);
  if (!o) return null;
  const r = o.tools.getDefaults(t), a = (s) => r[s] ?? void 0;
  return {
    primary: a(n.primary),
    secondary: n.secondary ? a(n.secondary) : void 0
  };
}, Xc = {}, Zc = (e, t, n, { feature: o, check: r, accent: a }) => (n && (Zt[t] = {
  icon: n,
  ...a ? { accent: a } : {}
}), Xc[t] = o, {
  id: e,
  ...n ? { icon: n } : {},
  categories: [o],
  ...r,
  run: (s) => be(s)?.activateTool(t),
  active: (s) => be(s)?.getActiveToolId() === t,
  enabled: (s) => be(s) != null,
  iconAccent: (s) => Yc(s, t, a)
}), ee = (e, t, n, o, r) => ({
  ...Zc(e, t, o, r),
  labelKey: n
}), Or = (e, t, n, o, r) => ({
  id: e,
  labelKey: n,
  icon: o,
  categories: [r],
  ...ie,
  visible: (a) => go(a)?.hasSelection() ?? !1,
  run: (a) => ne(a)?.createFromSelection(t),
  iconAccent: (a) => Yc(a, t, { primary: "color" })
}), Lv = (e) => {
  const t = e?.page;
  return typeof t == "number" && Number.isFinite(t) ? Math.round(t) : null;
}, wn = (e, t, n) => ({
  id: e,
  labelKey: n,
  run: (o) => $(o)?.zoomTo({ level: t }),
  enabled: (o) => $(o) != null
}), Pr = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => $(r)?.updateSettings({ spread: t }),
  active: (r) => $(r)?.getSettings().spread === t,
  enabled: (r) => $(r) != null,
  locked: (r) => $(r)?.getLock("spread") ?? null
}), Ss = (e, t, n, o) => ({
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
}), Ms = [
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
    active: (e) => $(e)?.getZoomMode() === mr.FitPage,
    enabled: (e) => $(e) != null
  },
  {
    id: "zoom:fit-width",
    labelKey: "commands.zoom.fitWidth",
    icon: "fitToWidth",
    shortcut: "Mod+1",
    run: (e) => $(e)?.fitWidth(),
    active: (e) => $(e)?.getZoomMode() === mr.FitWidth,
    enabled: (e) => $(e) != null
  },
  {
    id: "zoom:automatic",
    labelKey: "commands.zoom.automatic",
    run: (e) => $(e)?.fitAutomatic(),
    active: (e) => $(e)?.getZoomMode() === mr.Automatic,
    enabled: (e) => $(e) != null
  },
  wn("zoom:50", 0.5, "commands.zoom.p50"),
  wn("zoom:100", 1, "commands.zoom.p100"),
  wn("zoom:150", 1.5, "commands.zoom.p150"),
  wn("zoom:200", 2, "commands.zoom.p200"),
  wn("zoom:400", 4, "commands.zoom.p400"),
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
    visible: oo
  },
  {
    id: "page:previous",
    labelKey: "commands.page.previous",
    icon: "chevronLeft",
    shortcut: "ArrowLeft",
    run: (e) => $(e)?.previousPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: oo
  },
  {
    id: "page:first",
    labelKey: "commands.page.first",
    shortcut: "Home",
    run: (e) => $(e)?.goToFirstPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: oo
  },
  {
    id: "page:last",
    labelKey: "commands.page.last",
    shortcut: "End",
    run: (e) => $(e)?.goToLastPage(),
    enabled: (e) => $(e)?.canGoNext() ?? !1,
    visible: oo
  },
  {
    id: "page:go-to",
    labelKey: "commands.page.goTo",
    run: (e) => {
      const t = $(e);
      if (!t) return;
      const n = Lv(e.args);
      if (n === null) {
        e.tryGet(H)?.open(Vc, { exclusive: "modal" });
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
    run: (e) => be(e)?.activateTool("pan"),
    active: (e) => be(e)?.getActiveToolId() === "pan",
    enabled: (e) => be(e) != null
  },
  {
    id: "tool:pointer",
    labelKey: "commands.pointer",
    icon: "pointer",
    run: (e) => be(e)?.activateTool("pointer"),
    active: (e) => be(e)?.getActiveToolId() === "pointer",
    enabled: (e) => be(e) != null
  },
  {
    id: "tool:zoom",
    labelKey: "commands.zoom.marquee",
    icon: "zoomInArea",
    run: (e) => be(e)?.activateTool("zoom"),
    active: (e) => be(e)?.getActiveToolId() === "zoom",
    enabled: (e) => be(e) != null
  },
  {
    id: "tool:snapshot",
    labelKey: "commands.snapshot.tool",
    icon: "screenshot",
    categories: ["snapshots"],
    allowed: (e) => bo(e)?.canSnapshot() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-content-copy",
    run: (e) => be(e)?.activateTool(hr),
    active: (e) => be(e)?.getActiveToolId() === hr,
    enabled: (e) => be(e)?.hasTool(hr) ?? !1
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
  ...kv,
  ...rv,
  ...pv,
  ...Pv,
  wv,
  {
    id: "document:download",
    labelKey: "commands.download",
    icon: "download",
    shortcut: "Mod+S",
    categories: ["documents.download"],
    allowed: (e) => e.tryGet(Ee)?.canDownload() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      e.tryGet(Ee) && Promise.resolve(Nv.run?.(e)).catch((t) => console.warn("[embedpdf] download failed", t));
    },
    enabled: (e) => e.documentId != null
  },
  {
    id: "document:print",
    labelKey: "commands.print",
    icon: "print",
    shortcut: "Mod+P",
    categories: ["documents.print"],
    allowed: (e) => e.tryGet(Ee)?.canPrint() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-print",
    modal: Cv,
    enabled: (e) => e.documentId != null
  },
  Pr("view:single-page", "none", "commands.spread.none", "singlePage"),
  Pr("view:two-pages", "odd", "commands.spread.odd", "doublePage"),
  Pr("view:cover-page", "even", "commands.spread.even", "book2"),
  Ss("view:scroll-vertical", "vertical", "commands.scroll.vertical", "vertical"),
  Ss("view:scroll-horizontal", "horizontal", "commands.scroll.horizontal", "horizontal"),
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
      const t = e.tryGet(H), n = t ? No(t) : null;
      n && t?.close(n), be(e)?.activateTool("pointer");
    },
    active: (e) => {
      const t = e.tryGet(H);
      return t ? No(t) === null : !0;
    }
  },
  Gt("mode:annotate", "commands.mode.annotate", { feature: "annotations" }),
  Gt("mode:shapes", "commands.mode.shapes", { feature: "shapes" }),
  Gt("mode:insert", "commands.mode.insert"),
  Gt("mode:form", "commands.mode.form", { feature: "forms.building" }),
  Gt("mode:redact", "commands.mode.redact", { feature: "redaction" }),
  Gt("mode:measure", "commands.mode.measure", { feature: "measurement" }),
  ee("tool:highlight", "highlight", "commands.annotate.highlight", "highlight", {
    feature: "annotations.highlight",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:underline", "underline", "commands.annotate.underline", "underline", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:squiggly", "squiggly", "commands.annotate.squiggly", "squiggly", {
    feature: "annotations.markup",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:ink", "ink", "commands.annotate.ink", "pencilMarker", {
    feature: "annotations.drawing",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:ink-highlight", "ink-highlight", "commands.annotate.inkHighlight", "inkHighlighter", {
    feature: "annotations.drawing",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:free-text", "free-text", "commands.annotate.text", "freeText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "fontColor" }
  }),
  ee("tool:insert-text", "insert-text", "commands.annotate.insertText", "insertText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:replace-text", "replace-text", "commands.annotate.replaceText", "replaceText", {
    feature: "annotations.text",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:callout", "free-text-callout", "commands.annotate.callout", "callout", {
    feature: "annotations.text",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  ee("tool:note", "note", "commands.annotate.note", "message", {
    feature: "annotations.notes",
    check: ie
  }),
  ee("tool:link", "link", "commands.annotate.link", "link", {
    feature: "annotations.links",
    check: ie
  }),
  ee("tool:square", "square", "commands.shapes.rectangle", "square", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  ee("tool:circle", "circle", "commands.shapes.circle", "circle", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  ee("tool:line", "line", "commands.shapes.line", "line", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:arrow", "arrow", "commands.shapes.arrow", "lineArrow", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  ee("tool:polygon", "polygon", "commands.shapes.polygon", "polygon", {
    feature: "shapes",
    check: ie,
    accent: {
      primary: "color",
      secondary: "interiorColor"
    }
  }),
  ee("tool:polyline", "polyline", "commands.shapes.polyline", "zigzag", {
    feature: "shapes",
    check: ie,
    accent: { primary: "color" }
  }),
  {
    id: "tool:stamp",
    labelKey: "commands.insert.stamp",
    icon: "rubberStamp",
    categories: ["stamps"],
    ...xs,
    ...yn("stamps", (e) => e.tryGet(Te) != null)
  },
  ee("tool:attachment", "attachment", "commands.insert.attachment", "paperclip", {
    feature: "attachments.adding",
    check: ie
  }),
  {
    id: "tool:signature",
    labelKey: "commands.insert.signature",
    icon: "signature",
    categories: ["signatures.signing"],
    ...xs,
    ...yn("signatures", (e) => e.tryGet(Te) != null && e.tryGet(Ft) != null)
  },
  {
    id: "signature:status",
    labelKey: "panels.signatures",
    icon: "signature",
    categories: ["signatures.statusBar"],
    ...yn("signatures"),
    enabled: (e) => e.tryGet(Ne)?.canExecute(Pt("signatures"), e.documentId ?? void 0) ?? !1,
    visible: (e) => (e.tryGet(Ft)?.listSignatures().length ?? 0) > 0
  },
  ee("tool:image", "image", "commands.insert.image", "photo", {
    feature: "stamps",
    check: ie
  }),
  {
    id: "form:design",
    labelKey: "commands.form.design",
    icon: "formDesign",
    categories: ["forms.building"],
    ...ht,
    run: (e) => {
      const t = be(e), n = e.tryGet(H);
      if (t) {
        if (_s(e)) {
          t.activateTool("pointer"), n?.close(ws);
          return;
        }
        n && !n.isOpen("mode:form") && n.open("mode:form", { exclusive: "mode" }), t.activateTool(Tv), n?.open(ws);
      }
    },
    active: _s,
    enabled: (e) => be(e) != null
  },
  ee("tool:text-field", "form-text", "commands.form.textfield", "formTextfield", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:checkbox", "form-checkbox", "commands.form.checkbox", "formCheckbox", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:radio", "form-radio", "commands.form.radio", "formRadio", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:combo-box", "form-combobox", "commands.form.select", "formSelect", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:list-box", "form-listbox", "commands.form.listbox", "formListbox", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:button", "form-button", "commands.form.button", "formButton", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:signature-field", "form-signature", "commands.form.signature", "signature", {
    feature: "forms.building",
    check: ht
  }),
  ee("tool:redact", "redact", "commands.redact.mark", "redactArea", {
    feature: "redaction",
    check: {
      allowed: (e) => e.tryGet(vt)?.canMark() ?? !0,
      notAllowedKey: "commands.notAllowed.annotations-create"
    }
  }),
  {
    id: "redaction:apply",
    labelKey: "commands.redact.applyAll",
    icon: "redact",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(vt)?.canApply() ?? !0,
    modal: ys,
    enabled: (e) => {
      const t = e.tryGet(vt);
      return !!t && t.getPendingCount() > 0 && !t.isApplying();
    }
  },
  {
    id: "annotation:apply-redaction",
    labelKey: "commands.redact.apply",
    labelParams: (e) => ({ count: Mr(e).length }),
    icon: "check",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(vt)?.canApply() ?? !0,
    run: (e) => e.tryGet(H)?.open(ys, {
      exclusive: "modal",
      props: { refs: Mr(e) }
    }),
    visible: (e) => Mr(e).length > 0,
    enabled: (e) => {
      const t = e.tryGet(vt);
      return !!t && !t.isApplying();
    }
  },
  {
    ...ee("tool:distance", "distance", "measurement.distance", "distance", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: _r
  },
  {
    ...ee("tool:perimeter", "perimeter", "measurement.perimeter", "perimeter", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: _r
  },
  {
    ...ee("tool:area", "area", "measurement.area", "area", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: _r
  },
  {
    id: "measurement:calibrate",
    labelKey: "measurement.calibrate",
    icon: "calibrate",
    categories: ["measurement"],
    allowed: (e) => e.tryGet(Ot)?.canCalibrate() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-annotate-modify",
    enabled: (e) => e.tryGet(Ot) != null,
    active: (e) => be(e)?.getActiveToolId() === "calibrate",
    run: (e) => e.tryGet(Ot)?.startCalibration()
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
    visible: xr,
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
    ...yn("comments", (e) => xr(e) && !Sr(e).has("widget"))
  },
  {
    id: "annotation:style",
    labelKey: "commands.style",
    icon: "palette",
    categories: ["annotations"],
    ...yn("style", (e) => (ne(e)?.selection.getProperties().properties.length ?? 0) > 0)
  },
  {
    id: "annotation:stamp-from-selection",
    labelKey: "commands.annotate.stampFromSelection",
    icon: "rubberStampPlus",
    categories: ["stamps"],
    allowed: (e) => e.tryGet(Te)?.canCreateFromAnnotations(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      const t = ne(e), n = e.tryGet(Te), o = e.documentId;
      if (!t || !n || o == null) return;
      const r = t.selection.getSelected(), a = r[0]?.ref.page;
      if (a === void 0) return;
      const s = e.tryGet(Wo), l = s?.t("demo.stampsCustomLabel") ?? "Custom stamp", d = s?.t("demo.stampsCustomLibrary") ?? "My stamps", c = Ev;
      (n.getLibrary(c) ? Promise.resolve(c) : n.createLibrary(d, {
        id: c,
        categories: ["custom"]
      }).then(({ library: p }) => p.id)).then((p) => n.createAssetFromAnnotations(a, r.map((f) => f.ref), {
        libraryId: p,
        label: `${l} ${n.listAssets({ libraryId: p }).length + 1}`
      }, { documentId: o })).then(async () => {
        const p = e.tryGet(H);
        p && (p.isOpen("stamps") || await e.tryGet(Ne)?.execute(Pt("stamps"), { documentId: o }), p.updateSurfaceProps("stamps", { libraryId: c }));
      }).catch((p) => console.warn("[embedpdf] stamp from selection failed", p));
    },
    visible: (e) => e.tryGet(Te) != null && xr(e) && !Sr(e).has("widget") && !Sr(e).has("redact") && new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.ref.page.objectNumber)).size === 1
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
    notAllowedKey: ie.notAllowedKey,
    run: (e) => void ne(e)?.selection.duplicate().catch(() => {
    }),
    visible: (e) => {
      const t = ne(e), n = t?.selection.getSelected() ?? [];
      return n.length > 0 && kr(e) && n.every(({ ref: o }) => t.isMovable(o));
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
    visible: ks
  },
  {
    id: "annotation:rotate-clockwise",
    labelKey: "commands.annotate.rotateClockwise",
    icon: "rotateClockwise",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.rotateBy(90).catch(() => {
    }),
    visible: ks
  },
  {
    id: "annotation:group",
    labelKey: "commands.annotate.group",
    icon: "group",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.group(),
    visible: (e) => (ne(e)?.selection.canGroup() ?? !1) && kr(e)
  },
  {
    id: "annotation:ungroup",
    labelKey: "commands.annotate.ungroup",
    icon: "ungroup",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.ungroup(),
    visible: (e) => (ne(e)?.selection.canUngroup() ?? !1) && kr(e)
  },
  {
    id: "selection:copy",
    labelKey: "commands.selection.copy",
    icon: "copy",
    categories: ["text.copy"],
    allowed: (e) => go(e)?.canCopy() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-text-copy",
    visible: (e) => go(e)?.hasSelection() ?? !1,
    run: (e) => {
      const t = go(e);
      if (!t) return;
      const n = t.getRange();
      xf(t).then((o) => {
        o !== "" && Iv(t.getRange(), n) && t.clear();
      }, () => {
      });
    }
  },
  Or("selection:highlight", "highlight", "commands.annotate.highlight", "highlight", "annotations.highlight"),
  Or("selection:underline", "underline", "commands.annotate.underline", "underline", "annotations.markup"),
  Or("selection:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", "annotations.markup"),
  {
    id: "snapshot:copy",
    labelKey: "commands.snapshot.copy",
    icon: "copy",
    shortcut: "Mod+C",
    categories: ["snapshots"],
    visible: (e) => ro(e) != null,
    run: (e) => {
      const t = bo(e), n = t?.getSnapshot();
      !t || !n || kf(n.image).then(() => {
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
    visible: (e) => ro(e) != null,
    run: (e) => {
      const t = ro(e);
      if (!t) return;
      const n = Av(e, t.page);
      t.image.then((o) => o.blob()).then((o) => ya(o, n, "image/png")).catch((o) => console.warn("[snippet-react] snapshot save failed", o));
    }
  },
  {
    id: "snapshot:clear",
    labelKey: "commands.snapshot.clear",
    icon: "x",
    shortcut: "Escape",
    categories: ["snapshots"],
    visible: (e) => ro(e) != null,
    run: (e) => bo(e)?.clearSnapshot()
  },
  {
    id: "annotation:link",
    labelKey: "commands.annotate.link",
    icon: "link",
    categories: ["annotations.links"],
    run: (e) => e.tryGet(H)?.toggle("link-editor"),
    active: (e) => e.tryGet(H)?.isOpen("link-editor") ?? !1,
    visible: (e) => ao(e) === null
  },
  {
    id: "annotation:goto-link",
    labelKey: "commands.annotate.gotoLink",
    icon: "externalLink",
    run: (e) => {
      const t = ao(e);
      t && e.tryGet(So)?.activate(t);
    },
    visible: (e) => ao(e) != null
  },
  {
    id: "annotation:remove-link",
    labelKey: "commands.annotate.removeLink",
    icon: "linkOff",
    categories: ["annotations.links"],
    run: (e) => ne(e)?.selection.updateLink(null),
    visible: (e) => ao(e) != null
  },
  {
    id: "help:shortcuts",
    labelKey: "commands.shortcuts",
    shortcut: "?",
    modal: qc,
    enabled: (e) => e.tryGet(H) != null
  },
  {
    id: "history:undo",
    labelKey: "commands.undo",
    icon: "arrowBackUp",
    shortcut: "Mod+z",
    run: (e) => e.tryGet(Jn)?.undo(),
    enabled: (e) => e.tryGet(Jn)?.canUndo() ?? !1
  },
  {
    id: "history:redo",
    labelKey: "commands.redo",
    icon: "arrowForwardUp",
    shortcut: ["Shift+Mod+z", "Mod+y"],
    run: (e) => e.tryGet(Jn)?.redo(),
    enabled: (e) => e.tryGet(Jn)?.canRedo() ?? !1
  }
];
function Gt(e, t, { feature: n } = {}) {
  return {
    id: e,
    labelKey: t,
    ...n ? { categories: [n] } : {},
    run: (o) => {
      o.tryGet(H)?.toggle(e, { exclusive: "mode" }), be(o)?.activateTool("pointer");
    },
    active: (o) => o.tryGet(H)?.isOpen(e) ?? !1
  };
}
function Rv(e, t) {
  return e.flatMap((n) => {
    const o = `tool:${n.id}`;
    if (t(o)) return [];
    const r = n.extends, a = n.meta ?? {}, s = typeof a.icon == "string" ? a.icon : r && Zt[r]?.icon;
    return [{
      ...Zc(o, n.id, s || void 0, {
        feature: r && Xc[r] || "annotations",
        check: ie,
        ...r && Zt[r]?.accent ? { accent: Zt[r].accent } : {}
      }),
      label: typeof a.label == "string" ? a.label : n.id
    }];
  });
}
const Wt = {
  id: "style",
  items: ["panel:style"],
  importance: 4,
  dependent: !0
}, Vt = {
  id: "history",
  items: ["history:undo", "history:redo"],
  importance: 3,
  dependent: !0
}, Jc = {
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
        Wt,
        Vt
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
        Wt,
        Vt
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
        Wt,
        Vt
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
        Wt,
        Vt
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
        Wt,
        Vt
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
        Wt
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
      end: [Vt]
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
}, Dv = Pu(Jc), $v = [
  "iconAccent",
  "allowed",
  "enabled",
  "active",
  "visible",
  "labelParams",
  "run"
], zv = [["label", "labelKey"], [
  "run",
  "menu",
  "panel",
  "modal"
]];
function Fv(e, t) {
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
function Bv(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = (a) => {
    let s = n.get(a);
    return s || (s = Fv(a, t), n.set(a, s)), s;
  }, r = { ...e };
  for (const a of $v) {
    const s = e[a];
    s && (r[a] = (l) => s(o(l)));
  }
  return r;
}
function Kv(e, t) {
  const n = { ...e };
  for (const o of zv)
    if (o.some((r) => t[r] !== void 0))
      for (const r of o) delete n[r];
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
const Os = (e) => e.shortcut === void 0 ? [] : [].concat(e.shortcut), Hv = {
  commands: [],
  isYours: () => !1,
  over: (e) => e
};
function Uv(e, t, n, o) {
  const r = /* @__PURE__ */ new Map();
  for (const c of t) r.set(c.id, Bv(c, n));
  const a = [...r.values()].flatMap(Os), s = (c) => a.some((p) => {
    try {
      return Eu(p, c, o);
    } catch {
      return !1;
    }
  }), l = (c) => {
    const p = Os(c), f = p.filter((g) => !s(g)), u = f.length === p.length ? c : {
      ...c,
      shortcut: f
    }, m = r.get(c.id);
    return m ? Kv(u, m) : u;
  }, d = new Set(e.map((c) => c.id));
  return {
    commands: [...e.map(l), ...[...r.values()].filter((c) => !d.has(c.id))],
    isYours: (c) => r.has(c) && !d.has(c),
    over: l
  };
}
const at = ve({
  icons: {},
  viewerCommands: Hv,
  stamp: {},
  signature: {},
  fonts: [],
  warnBeforeLeaving: !0
}), jv = at.Provider;
function Gv() {
  return X(at).layout;
}
function Wv() {
  const { size: e, touch: t } = X(at);
  return {
    size: e,
    touch: t
  };
}
function Vv() {
  return X(at).warnBeforeLeaving;
}
function Qc() {
  const { onPanelResize: e } = X(at);
  return (t) => e?.(t);
}
const Ua = {
  size: "expanded",
  width: Cu,
  touch: !1,
  dir: "ltr"
};
function vo(e, t, n) {
  const o = Tu(e, t).map(n).filter((a) => a !== null);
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
function qv(e, t) {
  const n = (o) => Sl(e, o);
  return {
    data: e,
    env: t,
    bar: n,
    strip: (o) => vo(e, o, n),
    menu: (o) => kl(e, o)
  };
}
const Gn = ve(qv(Jc, Ua)), Yv = Gn.Provider;
function it() {
  return X(Gn);
}
function pt() {
  return X(Gn).env;
}
function Xv(e) {
  return X(Gn).menu(e);
}
function ja(e) {
  return X(Gn).strip(e) ?? void 0;
}
function Ga() {
  return X(at).viewerCommands;
}
function ed() {
  return X(at).icons;
}
function td() {
  return X(at).stamp;
}
function vk() {
  return X(at).signature;
}
function Zv() {
  return X(at).fonts;
}
const Jv = (e) => Array.isArray(e);
function Qv(e) {
  if (typeof e == "string") return [e];
  if (Jv(e)) return e;
  const t = typeof e.paths == "string" ? [e.paths] : e.paths;
  return e.fill ? t.map((n) => typeof n == "string" ? {
    d: n,
    fill: !0
  } : n) : t;
}
const Ps = [{
  d: "M5 4H19M20 5V19M19 20H5M4 19V5",
  stroke: "primary"
}, {
  d: "M3.1 3.1h1.8v1.8H3.1zM19.1 3.1h1.8v1.8h-1.8zM3.1 19.1h1.8v1.8H3.1zM19.1 19.1h1.8v1.8h-1.8z",
  stroke: "primary"
}], nd = {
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
  perimeter: Ps,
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
    ...Ps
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
}, od = nd, e0 = (e) => Object.prototype.hasOwnProperty.call(od, e);
function rd(e, t) {
  const n = Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
  return n !== void 0 ? Qv(n) : e0(e) ? od[e] : null;
}
const t0 = /* @__PURE__ */ new Set(["chevronLeft", "chevronRight"]), an = (e) => t0.has(e) ? "rtl:-scale-x-100" : "";
function Y({ name: e, size: t = 20, strokeWidth: n = 2, className: o, title: r, accent: a }) {
  const s = rd(e, ed());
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
const Cs = {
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
}, Ts = {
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
}, ad = () => typeof navigator < "u" ? navigator.languages ?? [] : [], Es = (e, t, n = "en") => Vo(t, e !== "auto" ? [e] : ad()) ?? n, n0 = (e) => [...e !== "auto" ? [e] : [], ...ad()];
function o0(e) {
  try {
    return new Intl.Locale(e).region;
  } catch {
    return;
  }
}
function r0(e, t, n) {
  const o = n.find((r) => o0(r) !== void 0 && Vo(t, [r]) === e);
  try {
    return Intl.getCanonicalLocales(o ?? e)[0];
  } catch {
    return;
  }
}
const a0 = (e, t) => e === void 0 ? "en" : Vo(t, [e]), Xr = (e) => typeof e == "object" && e !== null;
function Ao(e, t) {
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) {
    const a = o.split(".");
    let s = n;
    for (let c = 0; c < a.length - 1; c++) {
      const p = s[a[c]];
      s = s[a[c]] = Xr(p) ? { ...p } : {};
    }
    const l = a[a.length - 1], d = s[l];
    s[l] = typeof r == "string" ? r : Ao(Xr(d) ? d : {}, r);
  }
  return n;
}
const io = (e, t) => t ? {
  ...e,
  translations: Ao(e.translations, t)
} : e, Cr = (e) => typeof e == "function", i0 = (e) => Xr(e.default) ? e.default : e;
function s0(e) {
  const t = e.filter((o) => !Cr(o)).reduce((o, r) => Ao(o ?? {}, r), void 0);
  return e.some(Cr) ? {
    words: t,
    load: () => Promise.all(e.map((o) => Cr(o) ? o().then(i0) : Promise.resolve(o))).then((o) => o.reduce(Ao, {}))
  } : {
    words: t,
    load: void 0
  };
}
const l0 = /* @__PURE__ */ new Set([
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
function c0(e) {
  try {
    const { script: t } = new Intl.Locale(e).maximize();
    return t !== void 0 && l0.has(t) ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
}
function d0(e) {
  try {
    return new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
  } catch {
    return e;
  }
}
function u0(e = {}) {
  const t = ["en", ...Object.keys(Ts)], n = (d) => t.find((c) => c.toLowerCase() === d.toLowerCase()), o = /* @__PURE__ */ new Map();
  for (const [d, c] of Object.entries(e)) {
    const p = n(d) ?? d;
    o.set(p, [...o.get(p) ?? [], c]);
  }
  const r = new Map([...o].map(([d, c]) => [d, s0(c)])), a = r.get("en"), s = [io(Cs, a?.words)], l = {};
  if (a?.load) {
    const d = a.load;
    l.en = () => d().then((c) => io(Cs, c));
  }
  for (const [d, c] of Object.entries(Ts)) {
    const p = r.get(d), f = p?.load, u = p?.words;
    l[d] = f ? () => Promise.all([c(), f()]).then(([m, g]) => io(m, g)) : u ? () => c().then((m) => io(m, u)) : c;
  }
  for (const [d, { words: c, load: p }] of r) {
    if (n(d) !== void 0) continue;
    const f = {
      code: d,
      name: d0(d),
      direction: c0(d)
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
const id = ve(void 0);
function p0({ locale: e, children: t }) {
  const n = To((a) => a.locale), o = To((a) => a.locales), r = F(() => r0(n, o.map((a) => a.code), n0(e)), [
    n,
    o,
    e
  ]);
  return /* @__PURE__ */ i(id.Provider, {
    value: r,
    children: t
  });
}
function yk() {
  return X(id);
}
const f0 = {
  top: !1,
  right: !1,
  bottom: !1,
  left: !1
}, so = 1;
function sd(e, t) {
  const n = e.right > 0 && e.left < t.width, o = e.bottom > 0 && e.top < t.height;
  return {
    top: n && e.top <= so && e.bottom > 0,
    right: o && e.right >= t.width - so && e.left < t.width,
    bottom: n && e.bottom >= t.height - so && e.top < t.height,
    left: o && e.left <= so && e.right > 0
  };
}
const m0 = (e, t) => e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left, h0 = {
  top: "paddingTop",
  right: "paddingRight",
  bottom: "paddingBottom",
  left: "paddingLeft"
};
function ld(e, t = [
  "top",
  "right",
  "bottom",
  "left"
]) {
  const n = {};
  for (const o of t) e[o] && (n[h0[o]] = `env(safe-area-inset-${o}, 0px)`);
  return n;
}
function cd(e) {
  const { clientWidth: t, clientHeight: n } = e.ownerDocument.documentElement;
  return {
    width: t,
    height: n
  };
}
const Wa = { popover: "manual" }, dd = "text-fg m-0 overflow-clip border-0 bg-transparent", g0 = "data-epdf-focus-root", Zr = (e) => e.getRootNode().fullscreenElement === e;
function b0(e) {
  for (let t = e; t; ) {
    if (Zr(t)) return !0;
    t = t.parentElement ?? t.getRootNode().host ?? null;
  }
  return !1;
}
function v0(e, t) {
  e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
  const n = e.getBoundingClientRect();
  (Math.abs(n.left - t.left) > 0.5 || Math.abs(n.top - t.top) > 0.5) && (e.style.left = `${2 * t.left - n.left}px`, e.style.top = `${2 * t.top - n.top}px`);
}
function ud(e, t) {
  const n = e.parentElement?.closest("[data-embedpdf-root]") ?? null;
  typeof e.showPopover == "function" && e.showPopover();
  let o = "";
  const r = () => {
    const f = cd(e), u = n?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
      right: f.width,
      bottom: f.height
    }, m = Math.max(0, u.left), g = Math.max(0, u.top), h = {
      left: m,
      top: g,
      width: Math.max(0, Math.min(f.width, u.right) - m),
      height: Math.max(0, Math.min(f.height, u.bottom) - g)
    }, y = `${h.left},${h.top},${h.width},${h.height},${f.width},${f.height}`;
    y !== o && (o = y, v0(e, h), t?.(sd(u, f)));
  };
  r();
  const a = new ResizeObserver(r);
  n && a.observe(n);
  const s = jo(r), l = e.ownerDocument, d = () => {
    if (typeof e.showPopover != "function" || !e.matches(":popover-open")) return;
    const f = Nn(l);
    e.hidePopover(), e.showPopover(), f && f !== Nn(l) && f.focus({ preventScroll: !0 });
  }, c = () => {
    n && b0(n) && d();
  }, p = (f) => {
    f.newState === "open" && d();
  };
  return l.addEventListener("fullscreenchange", c), n?.addEventListener("toggle", p), () => {
    l.removeEventListener("fullscreenchange", c), n?.removeEventListener("toggle", p), s(), a.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function nr(e, t) {
  const n = e.ownerDocument, o = Nn(n), r = (l) => {
    l.key !== "Escape" || l.defaultPrevented || (l.preventDefault(), l.stopPropagation(), t.onEscape());
  };
  e.addEventListener("keydown", r);
  let a = null;
  t.trap === !1 ? Sf(e, t.initialFocus) : a = Mf(e, {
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
      const l = Nn(n), d = l === null || e.contains(l) || l.hasAttribute("data-epdf-focus-root");
      o?.isConnected && d && o.focus();
    }
  };
}
const pd = ve("top"), Wn = pd.Provider;
function Va() {
  return X(pd);
}
function fd(e, t, n = "start", o = "above") {
  return e === "start" || e === "end" ? `${e === "start" == (t === "ltr") ? "right" : "left"}-${n}` : `${e === "bottom" || e === "float-bottom" || e === "selection" && o === "above" ? "top" : "bottom"}-${n === "start" == (t === "ltr") ? "start" : "end"}`;
}
function md(e) {
  return e === "ltr" ? "right-start" : "left-start";
}
function y0(e, t, n = !1, o = "above") {
  return (n ? md(t) : fd(e, t, "start", o)).split("-")[0];
}
function hd(e) {
  return e === "ltr" ? {
    open: "ArrowRight",
    close: "ArrowLeft"
  } : {
    open: "ArrowLeft",
    close: "ArrowRight"
  };
}
const Io = (e) => {
  const t = e.getBoundingClientRect();
  return {
    x: t.left,
    y: t.top,
    width: t.width,
    height: t.height
  };
}, gd = (e) => e.closest("[data-placement]")?.getAttribute("data-placement")?.startsWith("bottom") ? "below" : "above";
function bd(e, t, n, o) {
  const r = Al(e, "client");
  if (!r) return;
  const { left: a, top: s } = Of(t, n, o, {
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
let qt = null, Ns = Number.NEGATIVE_INFINITY;
const As = (e) => e.pointerType === "touch";
function w0(e, t, n) {
  let o = null, r = !1, a = !1, s = !1, l = !1, d, c;
  const p = { hide: () => h() }, f = () => {
    clearTimeout(d), clearTimeout(c);
  }, u = () => e.getAttribute("aria-expanded") === "true", m = () => qt !== null || Date.now() - Ns < 300, g = (O) => {
    if (f(), !(o === O || o === "pointer")) {
      if (o === null) {
        if (t.canShow && !t.canShow()) return;
        qt !== p && qt?.hide(), qt = p, n.addEventListener("keydown", x, !0);
      }
      o = O, t.show(O);
    }
  }, h = () => {
    f(), o !== null && (o = null, qt === p && (qt = null), Ns = Date.now(), n.removeEventListener("keydown", x, !0), t.hide());
  }, y = () => {
    clearTimeout(c), c = setTimeout(h, 100);
  }, b = (O) => {
    As(O) || (r = !0, clearTimeout(c), !(l || u()) && (o !== null || m() ? g("pointer") : d = setTimeout(() => g("pointer"), 500)));
  }, v = (O) => {
    As(O) || (r = !1, clearTimeout(d), !s && (l = !1, o !== null && !a && y()));
  }, _ = () => {
    e.matches(":focus-visible") && (s = !0, !l && !u() && g("focus"));
  }, k = () => {
    s = !1, !(r || a) && (l = !1, h());
  }, M = () => {
    l = !0, h();
  }, x = (O) => {
    O.key === "Escape" && (l = !0, h());
  };
  return e.addEventListener("pointerenter", b), e.addEventListener("pointerleave", v), e.addEventListener("focus", _), e.addEventListener("blur", k), e.addEventListener("pointerdown", M), {
    enterTooltip() {
      a = !0, clearTimeout(c);
    },
    leaveTooltip() {
      a = !1, !r && !s && y();
    },
    detach() {
      e.removeEventListener("pointerenter", b), e.removeEventListener("pointerleave", v), e.removeEventListener("focus", _), e.removeEventListener("blur", k), e.removeEventListener("pointerdown", M), h();
    }
  };
}
const _0 = 6, x0 = '[inert], [aria-hidden="true"]', k0 = "bg-tooltip text-tooltip-fg m-0 max-w-64 overflow-visible rounded-sm border border-transparent px-2 py-1 text-start text-xs font-normal leading-4 tracking-normal normal-case whitespace-normal shadow-md transition-opacity duration-100 starting:opacity-0 motion-reduce:transition-none", Is = (e) => e.label !== "" && (!e.labelShown || !!e.shortcut || !!e.reason), S0 = (e) => e !== null && (e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight);
function we(e, t = {}) {
  const [n, o] = C(null), [r, a] = C(null), s = S(null), l = Va(), d = nt(), c = t.clipped !== void 0 && e !== null && !Is(e), p = e !== null && (Is(e) || c && e.label !== ""), f = S(t.clipped);
  f.current = t.clipped, R(() => {
    if (!n || !p || n.closest(x0)) return;
    const g = n.ownerDocument.defaultView ?? n.ownerDocument, h = w0(n, {
      show: a,
      hide: () => a(null),
      canShow: c ? () => S0(f.current?.(n) ?? null) : void 0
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
    element: u ? /* @__PURE__ */ i(M0, {
      id: d,
      button: n,
      content: e,
      named: m,
      interactive: r === "pointer",
      placement: () => y0(l, _a(n), t.inMenu === !0, l === "selection" ? gd(n) : void 0),
      timing: s
    }) : null
  };
}
function Vn({ content: e, options: t, children: n }) {
  const o = we(e, t);
  return /* @__PURE__ */ i(D, { children: [n(o.trigger), o.element] });
}
function vd({ label: e, reason: t, inMenu: n, ...o }) {
  const r = we({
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
function M0({ id: e, button: t, content: n, named: o, interactive: r, placement: a, timing: s }) {
  const l = S(null), d = S(a);
  return d.current = a, R(() => {
    const c = l.current;
    if (!c) return;
    typeof c.showPopover == "function" && c.showPopover();
    const p = () => bd(c, Io(t), d.current(), _0);
    p();
    const f = new ResizeObserver(p);
    f.observe(c), f.observe(t);
    const u = jo(p);
    return () => {
      u(), f.disconnect(), typeof c.hidePopover == "function" && c.matches(":popover-open") && c.hidePopover();
    };
  }, [t]), /* @__PURE__ */ i("div", {
    ref: l,
    ...Wa,
    id: e,
    role: "tooltip",
    part: "tooltip",
    className: `${k0} ${r ? "pointer-events-auto" : "pointer-events-none"}`,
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
async function yd(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`${e}: HTTP ${t.status}`);
  return new Uint8Array(await t.arrayBuffer());
}
async function qa(e, t) {
  if (e.data) return new Uint8Array(e.data);
  if (!e.url) throw new Error(`[embedpdf] ${t} has no url or data`);
  return yd(e.url);
}
const Jt = "embedpdf-standard", O0 = "standard";
function P0(e) {
  const t = `${O0}:`;
  return e.startsWith(t) ? `${Jt}:${e.slice(t.length)}` : e;
}
function C0(e) {
  return Vo(Wm, [e, ...typeof navigator < "u" ? navigator.languages ?? [] : []]) ?? "en";
}
const T0 = (e, t) => t ? yd(t.replace("{locale}", e)) : Vm(e), Ls = /* @__PURE__ */ new WeakMap();
function E0(e, t, n) {
  if (n === !1) return Promise.resolve();
  const o = typeof n == "string" ? n : void 0, r = Ls.get(e);
  if (r?.locale === t) return r.promise;
  const s = (async () => {
    await r?.promise.catch(() => {
    });
    const l = e.getLibrary(Jt);
    l?.locale !== t && (r && !l || (l && await e.deleteLibrary(Jt), await e.importLibrary(await T0(t, o), { id: Jt })));
  })();
  return Ls.set(e, {
    locale: t,
    promise: s
  }), s;
}
const Rs = /* @__PURE__ */ new WeakMap();
function N0(e, t) {
  let n = Rs.get(e);
  n || Rs.set(e, n = /* @__PURE__ */ new Map());
  const o = n, r = (a) => {
    const s = o.get(a.id);
    if (s) return s;
    const l = (async () => {
      if (e.getLibrary(a.id)) return;
      const d = await qa(a, `stamp library "${a.id}"`);
      await e.importLibrary(d, { id: a.id });
    })().catch((d) => {
      throw o.delete(a.id), d;
    });
    return o.set(a.id, l), l;
  };
  return Promise.all(t.map(r)).then(() => {
  });
}
const Lo = typeof indexedDB > "u" ? null : Pf("embedpdf-stamps", { storeName: "libraries" }), Ds = /* @__PURE__ */ new WeakMap(), wd = (e) => {
  let t = Ds.get(e);
  return t || (t = Lo ? Om(e, Lo) : Promise.resolve(), Ds.set(e, t)), t;
};
function A0() {
  const e = Ba(), { libraries: t } = td();
  return T(() => {
    wd(e).then(() => N0(e, t ?? [])).catch((o) => console.error("[embedpdf] stamp libraries failed:", o));
    const n = [Jt, ...(t ?? []).map((o) => o.id)];
    return Lo ? Mm(e, Lo, { except: n }) : void 0;
  }, [e]), null;
}
function I0(e) {
  const { shownSummary: t } = e, n = t === "valid" || t === "valid-untrusted";
  return e.invalidationPredicted && n ? "invalid-once-saved" : t === "valid-untrusted" && e.trust === "unknown" ? "valid-unchecked" : t;
}
const L0 = (e) => I0({
  shownSummary: e.shownSummary,
  invalidationPredicted: e.invalidationPredicted,
  trust: e.decidedBy.trust
}), wk = {
  valid: "demo.verdictValid",
  "valid-untrusted": "demo.verdictValidUntrusted",
  "valid-unchecked": "demo.verdictValidUnchecked",
  invalid: "demo.verdictInvalid",
  "invalid-once-saved": "demo.verdictWillInvalidate",
  indeterminate: "demo.verdictIndeterminate"
}, R0 = {
  valid: "demo.documentVerdictValid",
  "valid-untrusted": "demo.documentVerdictValidUntrusted",
  "valid-unchecked": "demo.documentVerdictValidUnchecked",
  invalid: "demo.documentVerdictInvalid",
  "invalid-once-saved": "demo.documentVerdictWillInvalidate",
  indeterminate: "demo.documentVerdictIndeterminate"
}, D0 = {
  valid: "text-green-600",
  "valid-untrusted": "text-amber-600",
  "valid-unchecked": "text-amber-600",
  invalid: "text-red-600",
  "invalid-once-saved": "text-amber-600",
  indeterminate: "text-fg-muted"
}, _d = (e, ...t) => [e, ...t].every((n) => n === "valid"), $s = (e) => e.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
function $0(e, t) {
  const n = t?.signerName ?? null, o = e.kind === "timestamp", r = [];
  if (t && n) {
    const l = o ? "timestamp-authority" : "signed-by", d = _d(t.summary, t.persistedSummary) ? l : "certificate-holder";
    r.push({
      kind: d,
      name: n
    });
  }
  if (o) return r;
  const a = e.signer.name?.trim() ?? "", s = !n || $s(a) !== $s(n);
  return a && s && r.push({
    kind: "stated-in-pdf",
    name: a
  }), r;
}
function _k(e, t) {
  return e.kind === "timestamp" || !t ? null : _d(t.summary) ? t.authorityName : null;
}
const z0 = 0.5;
function F0(e, t, n) {
  if (e.length === 0) return null;
  if (n >= 500) {
    const o = e.filter((r) => r < t - 1);
    return o.length > 0 ? o[o.length - 1] : null;
  }
  return n <= -500 ? e.find((o) => o > t + 1) ?? e[e.length - 1] : t < e[0] / 2 ? null : e.reduce((o, r) => Math.abs(r - t) < Math.abs(o - t) ? r : o);
}
function zs(e) {
  const t = Math.max(0, Math.round(e - 40)), n = Math.min(t, Math.round(e * z0));
  return n < t ? [n, t] : [t];
}
const B0 = 'button, a[href], input, select, textarea, [role="tab"], [contenteditable]:not([contenteditable="false"])', Ya = "bg-black/30 transition-opacity duration-200 starting:opacity-0", xd = () => {
}, kd = ve(xd), Sd = kd.Provider;
function K0() {
  return X(kd);
}
const H0 = (e, t) => e.composedPath().some((n) => n instanceof Element && n !== t && n.matches('[aria-modal="true"]')), U0 = (e) => Object.fromEntries(Object.entries(e ?? {}).map(([t, n]) => [`data-${t}`, n])), j0 = 8;
function Md({ label: e, onClose: t, size: n = "content", list: o = !1, trapFocus: r = !0, header: a, width: s, part: l, data: d, children: c }) {
  const p = S(null), f = S(null), u = S(null), m = S(t);
  m.current = t;
  const g = S(0), h = S(null), y = () => n === "panel" ? zs(p.current?.offsetHeight ?? 0) : [u.current?.offsetHeight ?? 0], b = (M, x) => {
    const O = u.current;
    if (!O || x.length === 0) return;
    const P = x[0], E = x[x.length - 1];
    n === "panel" && (O.style.height = `${Math.min(E, Math.max(P, M))}px`);
    const z = Math.max(0, P - M);
    O.style.translate = z > 0 ? `0 ${z}px` : "", f.current && (f.current.style.opacity = z > 0 ? `${Math.max(0, 1 - z / P)}` : "");
  };
  R(() => {
    const M = p.current, x = u.current;
    if (!M || !x) return;
    const O = ud(M, (z) => {
      const B = ld(z, [
        "right",
        "bottom",
        "left"
      ]);
      if (x.style.paddingLeft = B.paddingLeft ?? "", x.style.paddingRight = B.paddingRight ?? "", x.style.paddingBottom = B.paddingBottom ?? "", x.style.maxHeight = `${Math.max(0, M.offsetHeight - 40)}px`, n === "panel" && !h.current) {
        const W = zs(M.offsetHeight);
        b(W[Math.min(g.current, W.length - 1)], W);
      }
    }), P = r ? nr(x, { onEscape: () => m.current() }) : null, E = xa(M, (z) => {
      H0(z, x) || m.current();
    });
    return () => {
      E(), P?.release(), O();
    };
  }, []);
  const v = (M) => {
    if (M.pointerType === "mouse" && M.button !== 0 || M.target.closest(B0)) return;
    const x = u.current;
    if (!x) return;
    M.currentTarget.setPointerCapture(M.pointerId);
    const O = x.offsetHeight;
    h.current = {
      pointerId: M.pointerId,
      startY: M.clientY,
      startHeight: O,
      heights: y(),
      samples: [{
        t: M.timeStamp,
        x: M.clientX,
        y: M.clientY
      }],
      height: O
    }, p.current?.setAttribute("data-dragging", "");
  }, _ = (M) => {
    const x = h.current;
    !x || x.pointerId !== M.pointerId || (x.height = x.startHeight - (M.clientY - x.startY), x.samples.push({
      t: M.timeStamp,
      x: M.clientX,
      y: M.clientY
    }), x.samples.length > j0 && x.samples.shift(), b(x.height, x.heights));
  }, k = (M) => {
    const x = h.current;
    if (!x || x.pointerId !== M.pointerId) return;
    h.current = null, p.current?.removeAttribute("data-dragging");
    const O = M.type === "pointercancel", P = O ? 0 : Cf(x.samples, M.timeStamp)?.vy ?? 0, E = O ? x.heights[g.current] : F0(x.heights, x.height, P);
    if (E === null) {
      m.current();
      return;
    }
    g.current = Math.max(0, x.heights.indexOf(E)), b(E, x.heights);
  };
  return /* @__PURE__ */ i("div", {
    ref: p,
    ...Wa,
    "data-epdf-layer": "",
    className: `${dd} p-0 open:flex open:flex-col open:justify-end`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      ref: f,
      "aria-hidden": "true",
      className: `absolute inset-0 ${Ya} in-data-dragging:transition-none`,
      onClick: () => m.current()
    }), /* @__PURE__ */ i("div", {
      ref: u,
      role: r ? "dialog" : void 0,
      "aria-modal": r ? !0 : void 0,
      "aria-label": r ? e : void 0,
      part: l,
      ...U0(d),
      "data-epdf-sheet": "",
      className: `border-border-subtle bg-elevated starting:translate-y-full in-data-dragging:transition-none relative flex shrink-0 flex-col rounded-t-2xl border-t shadow-2xl transition-[translate,height] duration-200 ease-out motion-reduce:transition-none ${s === void 0 ? "w-full" : "max-w-full self-center border-x"}`,
      style: s === void 0 ? void 0 : { width: s },
      children: [/* @__PURE__ */ i("div", {
        className: "shrink-0 touch-pan-x select-none",
        onPointerDown: v,
        onPointerMove: _,
        onPointerUp: k,
        onPointerCancel: k,
        children: [/* @__PURE__ */ i("div", {
          "data-epdf-sheet-handle": "",
          className: "flex h-6 cursor-grab items-center justify-center active:cursor-grabbing",
          children: /* @__PURE__ */ i("span", { className: "bg-border-strong h-1 w-10 rounded-full" })
        }), a]
      }), /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-contain",
        children: /* @__PURE__ */ i(Sd, {
          value: o ? () => m.current() : xd,
          children: c
        })
      })]
    })]
  });
}
const G0 = (e, t) => Au(e, t, qm), W0 = [];
function Xa(e) {
  const t = U(Oa), n = xe(), o = F(() => e ? ma(e) : null, [e]), r = de(
    () => o ? Nu(o, (a) => t.resolveCommand(a, n ?? void 0)) : W0,
    G0
  );
  return F(
    () => r.length === 0 ? null : {
      groups: r,
      execute: (a) => void t.execute(a, { documentId: n ?? void 0 })
    },
    [r, t, n]
  );
}
function Fs({
  k: e,
  orientation: t,
  onLength: n,
  children: o
}) {
  const r = S(null);
  return R(
    () => r.current ? Ll(r.current, t, (a) => n(e, a)) : void 0,
    [e, t, n]
  ), /* @__PURE__ */ i("span", { ref: r, style: { display: "inline-flex", flexShrink: 0 }, children: o });
}
function V0({
  name: e,
  k: t,
  orientation: n,
  grow: o,
  onLength: r,
  children: a
}) {
  const s = S(null);
  return R(() => {
    const l = s.current;
    if (!l) return;
    const d = (c) => r(t, c);
    return o ? Af(l, n, d) : Ll(l, n, d);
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
const q0 = (e) => ({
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
}), Bs = { [Il]: "" }, Y0 = { display: "contents" }, X0 = (e) => ({
  display: "flex",
  flexDirection: e === "vertical" ? "column" : "row",
  alignItems: "center",
  flex: "1 0 auto"
}), Od = Fn("toolbar-surface"), sn = Fn("toolbar-border"), Za = Fn("toolbar-active"), Z0 = (e, t, n) => /* @__PURE__ */ i(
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
      background: e.active ? Za : "transparent",
      border: `1px solid ${sn}`,
      borderRadius: 4,
      cursor: e.enabled ? "pointer" : "default",
      opacity: e.enabled ? 1 : 0.4
    },
    children: e.label
  }
);
function J0({ orientation: e }) {
  return /* @__PURE__ */ i(
    "span",
    {
      style: { ...e === "vertical" ? { height: 1 } : { width: 1 }, alignSelf: "stretch", background: "currentColor", opacity: 0.2 }
    }
  );
}
const Pd = (e, t) => /* @__PURE__ */ i(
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
      border: `1px solid ${sn}`,
      borderRadius: 4,
      background: e ? Za : "transparent",
      cursor: "pointer"
    },
    children: "⋯"
  }
), Q0 = (e) => e === "vertical" ? { top: 0, insetInlineStart: "100%" } : { top: "100%", insetInlineEnd: 0 };
function Ja({
  view: e,
  orientation: t
}) {
  const n = S(null), o = S(e.close);
  return o.current = e.close, R(() => {
    const r = n.current;
    if (!e.isOpen || !r) return;
    const a = r.parentElement ?? r, s = Nf(a).find((c) => !r.contains(c)) ?? null, l = xa(a, () => o.current()), d = ka(r, { trigger: s, close: () => o.current() });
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
        ...Q0(t),
        zIndex: 41,
        minWidth: 200,
        padding: 4,
        background: Od,
        border: `1px solid ${sn}`,
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)"
      },
      children: e.sections.map((r, a) => /* @__PURE__ */ i(D, { children: [
        a > 0 && /* @__PURE__ */ i("div", { style: { height: 1, background: sn, margin: "4px 0" } }),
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
function e1({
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
          border: `1px solid ${sn}`,
          background: Od
        },
        children: e.commands.map((o) => /* @__PURE__ */ i("option", { value: o.id, disabled: !o.enabled, children: o.label }, o.id))
      }
    );
  }
  return /* @__PURE__ */ i(t1, { view: e, orientation: t });
}
function t1({
  view: e,
  orientation: t
}) {
  const [n, o] = C(!1);
  return /* @__PURE__ */ i("span", { style: { position: "relative", display: "inline-flex" }, children: [
    Pd(n, () => o((r) => !r)),
    /* @__PURE__ */ i(
      Ja,
      {
        view: zn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function n1({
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
          border: `1px solid ${sn}`,
          borderRadius: 4,
          // A hint that the active item is in here.
          background: n || r ? Za : "transparent",
          cursor: "pointer"
        },
        children: "▾"
      }
    ),
    /* @__PURE__ */ i(
      Ja,
      {
        view: zn(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function o1({
  bar: e,
  orientation: t = "horizontal",
  gap: n = 8,
  separatorWidth: o = 1,
  "aria-label": r,
  className: a,
  style: s,
  renderCommand: l = Z0,
  renderCustom: d,
  renderCollapsed: c,
  renderGroupTrigger: p,
  renderSeparator: f,
  renderOverflowTrigger: u = Pd,
  renderOverflowMenu: m
}) {
  const g = ut(), h = U(Oa), y = xe(), b = t === "vertical", [, v] = Tt((N) => N + 1, 0);
  T(() => g.subscribe(v), [g]);
  const _ = S(null), [k, M] = C(0);
  R(
    () => _.current ? Tf(_.current, t, M) : void 0,
    [t]
  );
  const [x] = C(If), [, O] = Tt((N) => N + 1, 0), P = F(
    () => (N, re) => {
      x.report(t, N, re) && O();
    },
    [x, t]
  ), E = S(null);
  R(() => {
    const N = _.current;
    if (!N) return;
    const re = Ef(N, t);
    return E.current = re, () => {
      re.detach(), E.current = null;
    };
  }, [t]), R(() => E.current?.refresh());
  const z = (N) => h.resolveCommand(N, y ?? void 0), B = (N) => void h.execute(N, { documentId: y ?? void 0 }), W = F(() => ma(e), [e]), oe = Iu({
    bar: W,
    resolve: z,
    unregistered: Ym,
    execute: B,
    menuTarget: (N) => h.getMenuTarget(N),
    metrics: x.metrics(t, n, o),
    measureKey: Oi,
    containerLength: k,
    orientation: t
  }), [I, Z] = C(!1);
  T(() => {
    oe.hasOverflow || Z(!1);
  }, [oe.hasOverflow]);
  const Le = (N) => N.kind === "custom" && !d?.[N.name], Re = (N, re) => {
    switch (N.kind) {
      case "command":
        return l(N.command, N.variant, N.run);
      case "custom": {
        const ke = () => N.terminal ? l(N.terminal, "icon", N.runTerminal) : null, Ce = d?.[N.name];
        if (Ce) {
          const je = Ce(N.variant, {
            layer: re,
            measure: (mt) => P(N.measureKey, mt)
          });
          return je === void 0 ? ke() : je;
        }
        return re === "measure" ? null : /* @__PURE__ */ i(
          V0,
          {
            name: N.name,
            k: N.measureKey,
            orientation: t,
            grow: N.grow,
            onLength: P,
            children: ke()
          }
        );
      }
      case "collapsed": {
        const ke = c?.(N.view);
        return ke === void 0 ? /* @__PURE__ */ i(e1, { view: N.view, orientation: t }) : ke;
      }
      case "disclosure": {
        const ke = p?.(N.view);
        return ke === void 0 ? /* @__PURE__ */ i(n1, { view: N.view, orientation: t }) : ke;
      }
    }
  }, me = (N) => N.groups.map((re, ke) => /* @__PURE__ */ i(D, { children: [
    ke > 0 && (f ? f() : /* @__PURE__ */ i(J0, { orientation: t })),
    re.parts.map((Ce) => /* @__PURE__ */ i(
      "span",
      {
        ...Bs,
        style: Ce.kind === "custom" && Ce.grow ? X0(t) : Y0,
        children: Re(Ce, "live")
      },
      Ce.key
    ))
  ] }, re.id)), mn = (N) => ({
    display: "flex",
    flexDirection: b ? "column" : "row",
    alignItems: "center",
    gap: n,
    flex: N.grows ? "1 0 auto" : "0 0 auto",
    ...N.spacing === "balance" ? b ? { marginTop: "auto", marginBottom: "auto" } : { marginLeft: "auto", marginRight: "auto" } : N.spacing === "gap" ? b ? { marginTop: n } : { marginInlineStart: n } : null
  }), ft = {
    sections: oe.overflow,
    isOpen: I,
    close: () => Z(!1),
    resolve: z,
    execute: B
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
        oe.sections.map((N) => /* @__PURE__ */ i("div", { style: mn(N), children: [
          me(N),
          N.name === "end" && oe.hasOverflow && /* @__PURE__ */ i("span", { ...Bs, style: { position: "relative", display: "inline-flex" }, children: [
            u(I, () => Z((re) => !re)),
            m ? m(ft) : /* @__PURE__ */ i(Ja, { view: ft, orientation: t })
          ] })
        ] }, N.name)),
        /* @__PURE__ */ i("div", { "aria-hidden": !0, ...Fa, style: q0(t), children: [
          oe.measured.filter((N) => !Le(N)).map((N) => {
            const re = Re(N, "measure");
            return N.kind === "custom" && re === null ? null : /* @__PURE__ */ i(
              Fs,
              {
                k: N.measureKey,
                orientation: t,
                onLength: P,
                children: re
              },
              N.measureKey
            );
          }),
          /* @__PURE__ */ i(
            Fs,
            {
              k: Oi.overflowTrigger,
              orientation: t,
              onLength: P,
              children: u(!1, () => {
              })
            }
          )
        ] })
      ]
    }
  );
}
const Cd = {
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
}, r1 = [
  "forms.building",
  "signatures.statusBar",
  "redaction",
  "measurement",
  "snapshots"
], Td = [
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
], Jr = (e, t) => e === t || e.startsWith(`${t}.`), a1 = (e) => Td.every(e), i1 = {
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
}, s1 = {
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
function Ks(e, t) {
  const n = Object.keys(e), o = n.filter((r) => !t.some((a) => Jr(r, a)));
  return o.length === n.length ? !0 : o.length === 0 ? !1 : o.flatMap((r) => e[r]);
}
const l1 = (e) => Cd[e] ?? [];
function c1(e) {
  if (!e) return [];
  const t = e === !0 ? [] : e.except, n = [], o = (r) => {
    if (t.some((s) => Jr(r, s))) return;
    const a = l1(r);
    if (a.length === 0 || !t.some((s) => Jr(s, r))) {
      n.push(r);
      return;
    }
    for (const s of a) o(`${r}.${s}`);
  };
  for (const r of Td) o(r);
  return n;
}
const Qa = (e) => {
  const t = e.indexOf(".");
  return t < 0 ? [e, void 0] : [e.slice(0, t), e.slice(t + 1)];
};
function Ed(e) {
  const t = new Map(Object.entries(Cd).map(([n, o]) => [n, [...o]]));
  for (const n of e) {
    const [o, r] = Qa(n), a = t.get(o) ?? [];
    r !== void 0 && !a.includes(r) && a.push(r), t.set(o, a);
  }
  return t;
}
function Nd({ features: e, disable: t, readOnly: n }, o) {
  const r = Ed(o), a = /* @__PURE__ */ new Map(), s = (c) => {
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
      const [m, g] = Qa(f), h = s(m);
      if (g !== void 0) {
        h.parts.set(g, u);
        continue;
      }
      h.on = u;
      for (const y of h.parts.keys()) h.parts.set(y, u);
    }
  }, d = (c) => c.map((p) => [p, !1]);
  return l(d(r1)), l(d((t ?? []).filter((c) => !c.includes(":")))), l(Object.entries(e ?? {}).filter((c) => typeof c[1] == "boolean")), e?.["signatures.statusBar"] !== !0 && l([["signatures.statusBar", !1]]), l(d(c1(n))), [...r.keys(), ...a.keys()].filter((c, p, f) => f.indexOf(c) === p && a.has(c)).flatMap((c) => {
    const { on: p, parts: f } = a.get(c), u = [...f].filter(([, m]) => !m);
    return !p && u.length === f.size ? [c] : u.map(([m]) => `${c}.${m}`);
  });
}
function d1(e, t) {
  const n = Ed(t);
  return Object.keys(e ?? {}).filter((o) => {
    const [r, a] = Qa(o), s = n.get(r);
    return !s || a !== void 0 && !s.includes(a);
  });
}
function u1(e, t = []) {
  const n = new Set((e.disable ?? []).filter((o) => o.includes(":")));
  return {
    disabledCategories: Nd(e, t),
    disabledCommands: [...n]
  };
}
function p1(e, t = []) {
  const n = Nd(e, t);
  return {
    editable: Ks(i1, n),
    fillable: Ks(s1, n)
  };
}
function Hs(e, t) {
  return e === !0 ? t : t === !0 ? e : e === !1 || t === !1 ? !1 : e.filter((n) => t.includes(n));
}
const Us = (e, t) => typeof e == "boolean" || typeof t == "boolean" ? e === t : e.length === t.length && e.every((n, o) => n === t[o]);
function f1() {
  const e = Q(), t = Pb(G(dt, (r) => r.getCurrentPage())), n = rt("measurement"), o = we({ label: e("measurement.title") });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    part: Pe(n.isOpen),
    className: Fe(n.isOpen),
    "aria-pressed": n.isOpen,
    onClick: () => n.toggle(),
    children: /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [/* @__PURE__ */ i(Y, {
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
function m1() {
  const e = Q(), { files: t } = Cc();
  return /* @__PURE__ */ i("span", {
    className: "text-fg-muted whitespace-nowrap text-xs",
    children: e("attachments.count", { params: { count: t.length } })
  });
}
const ei = ve(null);
function h1({ children: e }) {
  const t = xe() ?? "", [n, o] = C(() => /* @__PURE__ */ new Map()), r = Ze((l) => o((d) => new Map(d).set(t, l)), [t]), a = n.get(t) ?? "", s = F(() => [a, r], [a, r]);
  return /* @__PURE__ */ i(ei.Provider, {
    value: s,
    children: e
  });
}
const g1 = ["", () => {
}];
function xk() {
  return X(ei) ?? g1;
}
function b1({ variant: e }) {
  const t = Q(), n = X(ei);
  if (!n) return null;
  const [o, r] = n;
  return /* @__PURE__ */ i("div", {
    className: `relative ${e === "narrow" ? "w-24" : "w-36"}`,
    children: [/* @__PURE__ */ i("div", {
      className: "text-fg-muted pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2",
      children: /* @__PURE__ */ i(Y, {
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
function v1(e) {
  const t = e.listCurrentPages().map((n) => n.index + 1);
  return t.length ? {
    first: Math.min(...t),
    last: Math.max(...t)
  } : null;
}
const y1 = (e, t) => e?.first === t?.first && e?.last === t?.last;
function w1() {
  const e = Q(), t = te(dt), n = rn((k) => k.currentPageIndex + 1), o = rn((k) => k.pageCount), r = se(dt, v1, null, y1), a = r !== null && r.last > r.first, s = a ? r.first : n, [l, d] = C(null), c = S(null), p = S(null), f = S(!1), u = l !== null, m = we({ label: e("pageNumber.goToPage") }), g = m.trigger.ref, h = Ze((k) => {
    p.current = k, g(k);
  }, [g]);
  if (R(() => {
    u ? (c.current?.focus(), c.current?.select()) : f.current && (f.current = !1, p.current?.focus());
  }, [u]), o <= 1) return null;
  const y = () => {
    f.current = !0, d(null);
  }, b = () => {
    const k = Number.parseInt(l ?? "", 10);
    Number.isFinite(k) && t?.goToPage(Math.min(Math.max(k, 1), o) - 1), y();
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
          onChange: (k) => d(k.target.value.replace(/[^0-9]/g, "")),
          onKeyDown: (k) => {
            k.key === "Enter" ? (k.preventDefault(), b()) : k.key === "Escape" && (k.preventDefault(), y());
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
function _1() {
  const e = Q(), t = Ba(), { standard: n, quick: o } = td(), { locale: r } = To(), a = Dc(), s = xe(), l = se(Go, (u) => u.getActiveToolId(), null), d = kb((u) => u.armedAsset?.id ?? null), c = (o ?? []).map(P0), p = c.some((u) => u.startsWith(`${Jt}:`));
  T(() => {
    p && wd(t).then(() => E0(t, C0(r), n)).catch((u) => console.error("[embedpdf] quick stamps failed:", u));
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
    children: f.map((u) => /* @__PURE__ */ i(x1, {
      asset: u,
      active: l === "stamp" && d === u.id,
      onArm: () => void t.armAsset(u.id).catch((m) => console.error("[embedpdf] arm failed", m))
    }, u.id))
  });
}
function x1({ asset: e, active: t, onArm: n }) {
  const o = Mb(e.id), r = we({
    label: e.label,
    labelShown: !o
  });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...r.trigger,
    type: "button",
    onClick: n,
    "aria-label": e.label,
    "aria-pressed": t,
    part: Pe(t),
    className: Fe(t, !0),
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
const k1 = "signature:status";
function S1(e) {
  const [t] = $0(e.signature, e);
  return t?.kind === "signed-by" ? t.name : null;
}
const M1 = /* @__PURE__ */ new Set([
  "valid",
  "valid-untrusted",
  "valid-unchecked"
]), O1 = (e, t) => M1.has(t) && !e.coverage.complete && e.coverage.last.modifications.verdict === "permitted";
function P1({ compact: e = !1 }) {
  const t = Q(), n = Vb(), o = Oe(k1), r = wr((v) => v.documentVerdict), a = wr((v) => v.verdictsPending), s = wr((v) => v.validationFailed), [l, d] = C(!1);
  if (!o.visible) return null;
  const c = s && !l, p = a || l || c ? null : r, f = p ? L0(p) : null, u = p?.certification ? S1(p.certification) : null, m = [
    u ? t("demo.documentCertifiedBy", { params: { name: u } }) : null,
    t(f ? R0[f] : c ? "demo.signaturesValidationFailed" : "demo.signaturesValidating"),
    p && f && O1(p, f) ? t("demo.documentChangedAsAllowed") : null
  ].filter((v) => v !== null), g = f ? D0[f] : "text-fg-muted", h = f === "valid" ? "circleCheck" : f ? "alertTriangle" : "signature", y = () => {
    d(!0), n.validate().catch((v) => console.error("[embedpdf] signature validation failed:", v)).finally(() => d(!1));
  }, b = () => void o.run().catch(() => {
  });
  return /* @__PURE__ */ i(Vn, {
    content: { label: m.join(". ") },
    children: (v) => /* @__PURE__ */ i("div", {
      ...v,
      "data-epdf-document-verdict": f ?? (c ? "failed" : "checking"),
      className: `flex min-h-7 w-full min-w-0 select-none items-center gap-2 text-sm ${e ? "" : "[contain:inline-size]"}`,
      children: [
        /* @__PURE__ */ i(Y, {
          name: h,
          size: 18,
          className: `shrink-0 ${g}`
        }),
        /* @__PURE__ */ i("span", {
          className: e ? "sr-only" : "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 whitespace-normal [overflow-wrap:anywhere]",
          children: m.map((_, k) => /* @__PURE__ */ i("span", {
            className: k === (u ? 1 : 0) ? `font-medium ${g}` : "text-fg-secondary truncate",
            children: _
          }, _))
        }),
        e ? null : /* @__PURE__ */ i("span", {
          className: "ms-auto flex max-w-[45%] flex-wrap items-center justify-end gap-x-3 gap-y-1 whitespace-normal [overflow-wrap:anywhere]",
          children: [c ? /* @__PURE__ */ i("button", {
            type: "button",
            onClick: y,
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
function C1(e) {
  return e.canCreate() ? !0 : e.list().some(({ ref: t }) => e.canUpdate(t) || e.canDelete(t));
}
function T1(e, t) {
  return e.canDesign() ? !0 : e.list().some((n) => n.kind === "signature" ? t?.canSign(n.ref) ?? !1 : e.canFill(n.ref));
}
function E1() {
  const e = te(_e) !== null, t = te(Ft), n = se(_e, C1, !1), o = se(Ht, (s) => T1(s, t), !1), r = se(Xo, (s) => s.canEdit(), !1), a = se(vt, (s) => s.canApply(), !1);
  return e && !n && !o && !r && !a;
}
function N1({ compact: e = !1 }) {
  const t = Q(), n = Me();
  Zb((a) => a.disabledCategories);
  const o = a1((a) => n.isCategoryDisabled(a)), r = E1();
  return !o && !r ? null : /* @__PURE__ */ i(Vn, {
    content: { label: t(o ? "viewOnly.turnedOff" : "viewOnly.notAllowed") },
    children: (a) => /* @__PURE__ */ i("span", {
      ...a,
      className: "bg-hover text-fg-secondary flex h-7 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
      children: [/* @__PURE__ */ i(Y, {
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
const A1 = {
  orientation: "data-orientation",
  edge: "data-edge",
  variant: "data-variant",
  size: "data-size"
}, I1 = (e) => e === "float-top" || e === "float-bottom" ? "float" : e;
function L1(e, t) {
  for (const [n, o] of Object.entries(A1)) {
    const r = t[n];
    r === null ? e.removeAttribute(o) : e.getAttribute(o) !== r && e.setAttribute(o, r);
  }
}
const R1 = (e) => e.parentElement ?? e.getRootNode().host ?? null;
function Ad() {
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
      for (let r = o; r; r = R1(r)) {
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
const Id = ve(Ad()), D1 = Id.Provider;
function Ld() {
  return X(Id);
}
const Rd = {
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0
}, $1 = {
  ...Rd,
  flexGrow: 1
};
function z1({ id: e, variant: t, orientation: n, grow: o = !1, measure: r, children: a }) {
  const s = S(null), l = Va(), { size: d } = pt(), c = Ld(), p = S(r);
  p.current = r;
  const f = S(null), u = t !== null;
  return R(() => {
    const m = s.current;
    if (!m) return;
    const g = n === "vertical" ? "height" : "width", h = () => p.current(o ? Lf(m, n) : m.getBoundingClientRect()[g]);
    u || h();
    const y = new ResizeObserver(h);
    return y.observe(m), f.current = y, () => {
      y.disconnect(), f.current = null;
    };
  }, [
    n,
    u,
    o
  ]), R(() => {
    const m = s.current, g = f.current;
    !m || !g || (g.unobserve(m), g.observe(m));
  }, [t]), R(() => {
    const m = s.current;
    if (!m) return;
    const g = {
      orientation: n,
      edge: I1(l),
      variant: t,
      size: d
    }, h = () => {
      for (const y of m.assignedElements())
        L1(y, g), c.set(y, l);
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
    style: o ? $1 : Rd,
    children: a
  });
}
const Dd = 4, F1 = { popover: "manual" }, B1 = '[role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]', $d = '[inert], [aria-hidden="true"]', Qr = ve(!1), Cn = (e) => [...e.querySelectorAll(B1)].filter((t) => t.closest('[role="menu"]') === e), zd = (e) => e?.getAttribute("aria-label") || e?.textContent?.trim() || void 0, Fd = (e, t) => [...e.querySelectorAll("[aria-haspopup]")].find((n) => !t.contains(n)) ?? null;
function K1(e, t) {
  const n = Io(e), o = e.closest('[role="menu"]'), r = o ? Io(o) : n, a = t.clientTop + parseFloat(getComputedStyle(t).paddingTop || "0");
  return {
    x: r.x,
    y: n.y - a,
    width: r.width,
    height: n.height
  };
}
function H1(e, t, n, o) {
  const r = Al(e, "client");
  r && (e.style.maxHeight = `${Math.max(0, r.height - 2 * Dd)}px`, bd(e, t, n, o));
}
function U1(e, t, n) {
  const { nested: o, close: r } = n, a = Fd(t, e), s = _a(t), l = n.placement(s), d = zd(a);
  d && e.setAttribute("aria-label", d), typeof e.showPopover == "function" && e.showPopover();
  const c = () => H1(e, o ? K1(t, e) : Io(t), l, o ? 0 : Dd);
  c();
  const p = new ResizeObserver(c);
  p.observe(e), p.observe(t);
  const f = jo(c), u = xa(e, (y) => {
    (!a || !y.composedPath().includes(a)) && r();
  }), m = ka(e, {
    trigger: a,
    close: r,
    items: () => Cn(e)
  }), g = hd(s), h = (y) => {
    const b = y.target, v = !y.defaultPrevented, _ = b.getAttribute("aria-haspopup") === "menu";
    if (v && y.key === g.open && _ && Cn(e).includes(b))
      if (y.preventDefault(), b.getAttribute("aria-expanded") !== "true") b.click();
      else {
        const k = b.parentElement?.querySelector('[role="menu"]');
        k && Cn(k)[0]?.focus();
      }
    else v && y.key === g.close && o && (y.preventDefault(), r(), a?.focus());
    o && y.key !== "Tab" && y.stopPropagation();
  };
  return e.addEventListener("keydown", h), () => {
    e.removeEventListener("keydown", h), m(), u(), f(), p.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function qn(e) {
  const t = S(null), [n, o] = C(!1), r = pt().size === "compact";
  return R(() => {
    const a = t.current?.parentElement;
    a && !a.closest($d) && o(!0);
  }, []), n ? r ? /* @__PURE__ */ i(W1, { ...e }) : /* @__PURE__ */ i(j1, { ...e }) : /* @__PURE__ */ i("span", {
    ref: t,
    hidden: !0
  });
}
function j1({ children: e, onClose: t, align: n = "start" }) {
  const o = S(null), r = Va(), a = X(Qr), s = S(t);
  return s.current = t, R(() => {
    const l = o.current, d = l?.parentElement;
    if (!(!l || !d))
      return U1(l, d, {
        placement: (c) => a ? md(c) : fd(r, c, n, r === "selection" ? gd(d) : void 0),
        nested: a,
        close: () => s.current()
      });
  }, []), /* @__PURE__ */ i("div", {
    ref: o,
    ...F1,
    role: "menu",
    part: "menu",
    className: "border-border-subtle bg-elevated text-fg z-50 overflow-y-auto rounded-lg border shadow-xl",
    style: {
      position: "fixed",
      right: "auto",
      bottom: "auto",
      margin: 0
    },
    children: /* @__PURE__ */ i(Qr.Provider, {
      value: !0,
      children: e
    })
  });
}
const Bd = ve(null);
function G1(e) {
  const t = e.closest("[data-epdf-layer]"), n = t?.parentElement;
  return t && n ? Fd(n, t) : null;
}
function W1({ children: e, onClose: t }) {
  const [n, o] = C([]), r = S(n);
  r.current = n;
  const a = S(null), s = S(t);
  s.current = t;
  const l = (c) => o([...r.current, c]), d = () => {
    const c = r.current;
    c.length !== 0 && (a.current = c[c.length - 1].opener, o(c.slice(0, -1)));
  };
  return R(() => {
    a.current?.focus(), a.current = null;
  }, [n]), /* @__PURE__ */ i(Md, {
    label: "",
    onClose: t,
    trapFocus: !1,
    children: /* @__PURE__ */ i(Bd.Provider, {
      value: l,
      children: /* @__PURE__ */ i("div", {
        className: "grid",
        children: [/* @__PURE__ */ i(js, {
          covered: n.length > 0,
          close: () => s.current(),
          children: e
        }), n.map((c, p) => /* @__PURE__ */ i(js, {
          covered: p < n.length - 1,
          close: d,
          opener: c.opener,
          label: c.label,
          onBack: d,
          children: /* @__PURE__ */ i(ni, {
            menuId: c.menuId,
            onRun: c.onRun
          })
        }, p))]
      })
    })
  });
}
function js({ covered: e, close: t, opener: n, label: o, onBack: r, children: a }) {
  const s = Q(), l = S(null), d = S({
    close: t,
    onBack: r
  });
  return d.current = {
    close: t,
    onBack: r
  }, R(() => {
    const c = l.current;
    if (!c) return;
    const p = n ?? G1(c), f = o ?? zd(p);
    f && c.setAttribute("aria-label", f);
    const u = ka(c, {
      trigger: p,
      close: () => d.current.close(),
      items: () => Cn(c),
      initialFocus: "none"
    });
    queueMicrotask(() => {
      c.isConnected && !c.inert && Cn(c).find((h) => !Rf(h))?.focus();
    });
    const m = hd(_a(c)), g = (h) => {
      if (h.defaultPrevented) return;
      const y = h.target;
      h.key === m.open && y.getAttribute("aria-haspopup") === "menu" ? (h.preventDefault(), y.click()) : h.key === m.close && d.current.onBack && (h.preventDefault(), d.current.onBack());
    };
    return c.addEventListener("keydown", g), () => {
      c.removeEventListener("keydown", g), u();
    };
  }, []), R(() => {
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
        className: ti,
        children: [/* @__PURE__ */ i(Y, {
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
    }), /* @__PURE__ */ i(Qr.Provider, {
      value: !0,
      children: a
    })]
  });
}
const Gs = /* @__PURE__ */ new WeakMap();
function Tr(e) {
  let t = Gs.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Gs.set(e, t)), t;
}
function or({ menuId: e, className: t = "relative inline-flex", children: n }) {
  const o = te(H), r = tv((c) => c.openMenus.includes(e)), a = S(null), [, s] = Tt((c) => c + 1, 0), l = o ? Tr(o).get(e) : void 0, d = r && l !== void 0 && l === a.current;
  return R(() => {
    const c = a.current;
    if (!o || !c) return;
    const p = Tr(o), f = p.get(e);
    if (!r) {
      f === c && p.delete(e);
      return;
    }
    !f?.isConnected && !c.closest($d) && (p.set(e, c), s());
  }), /* @__PURE__ */ i("span", {
    ref: a,
    className: t,
    onClickCapture: (c) => {
      const p = c.target, f = p.closest("[aria-haspopup]") && !p.closest('[role="menu"]');
      o && a.current && f && Tr(o).set(e, a.current);
    },
    children: [n(d), d && /* @__PURE__ */ i(qn, {
      onClose: () => o?.closeMenu(e),
      children: /* @__PURE__ */ i(ni, {
        menuId: e,
        onRun: () => o?.closeMenu(e)
      })
    })]
  });
}
const Kd = (e) => {
  const t = e.filter((o) => !o.menu), n = t.filter((o) => o.active).length;
  return n === 0 ? "none" : n === 1 && t.length > 1 ? "radio" : "checkbox";
}, V1 = {
  none: "menuitem",
  radio: "menuitemradio",
  checkbox: "menuitemcheckbox"
}, Hd = "flex w-full items-center gap-3 rounded-md px-2.5 py-1.5 text-start text-sm outline-none transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-40", ti = `${Hd} text-fg-secondary hover:bg-hover focus-visible:bg-hover aria-disabled:hover:bg-transparent`, q1 = `${Hd} bg-selected text-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2`, Ud = (e) => we(e.enabled ? null : {
  label: e.label,
  reason: e.disabledReason,
  labelShown: !0
}, { inMenu: !0 });
function Yn({ command: e, choice: t, onSelect: n }) {
  const o = t !== "none" && e.active, [r] = e.shortcuts, a = Ud(e);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    tabIndex: -1,
    role: V1[t],
    "aria-checked": t === "none" ? void 0 : e.active,
    "aria-disabled": e.enabled ? void 0 : !0,
    part: o ? "menu-item menu-item-active" : "menu-item",
    onClick: () => {
      e.enabled && n();
    },
    className: o ? q1 : ti,
    children: [
      e.icon && /* @__PURE__ */ i(Y, {
        name: e.icon,
        size: 16,
        accent: e.iconAccent,
        className: `${o ? "text-accent" : "text-fg-muted"} ${an(e.icon)}`
      }),
      /* @__PURE__ */ i("span", {
        className: "flex-1 truncate",
        children: e.label
      }),
      r && /* @__PURE__ */ i("span", {
        className: "text-fg-muted ms-4 text-xs [font-variant-emoji:text]",
        children: Hc(r)
      })
    ]
  }), a.element] });
}
function jd({ command: e, menuId: t, onRun: n }) {
  const [o, r] = C(!1), a = X(Bd), s = Ud(e);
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
        className: `${ti} ${o ? "bg-hover" : ""}`,
        children: [
          e.icon && /* @__PURE__ */ i(Y, {
            name: e.icon,
            size: 16,
            accent: e.iconAccent,
            className: `text-fg-muted ${an(e.icon)}`
          }),
          /* @__PURE__ */ i("span", {
            className: "flex-1 truncate",
            children: e.label
          }),
          /* @__PURE__ */ i(Y, {
            name: "chevronRight",
            size: 16,
            className: "text-fg-muted rtl:-scale-x-100"
          })
        ]
      }),
      s.element,
      o && /* @__PURE__ */ i(qn, {
        onClose: () => r(!1),
        children: /* @__PURE__ */ i(ni, {
          menuId: t,
          onRun: n
        })
      })
    ]
  });
}
function Y1({ commandId: e, choice: t, onRun: n }) {
  const o = Oe(e);
  return o.visible ? o.menu ? /* @__PURE__ */ i(jd, {
    command: o,
    menuId: o.menu,
    onRun: n
  }) : /* @__PURE__ */ i(Yn, {
    command: o,
    choice: t,
    onSelect: () => {
      o.run(), n?.();
    }
  }) : null;
}
function Gd({ title: e, first: t, children: n }) {
  const o = nt();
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
const X1 = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function ni({ menuId: e, onRun: t }) {
  const n = Q(), o = Xv(e), r = Me(), a = xe() ?? void 0, s = de(() => (o ?? []).map((d) => {
    const c = d.items.map((p) => r.resolveCommand(p, a)).filter((p) => p?.visible === !0);
    return c.length === 0 ? null : Kd(c);
  }), X1);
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
    children: l.map(({ section: d, choice: c }, p) => /* @__PURE__ */ i(Gd, {
      first: p === 0,
      title: d.title ?? (d.titleKey ? n(d.titleKey) : void 0),
      children: d.items.map((f) => /* @__PURE__ */ i(Y1, {
        commandId: f,
        choice: c,
        onRun: t
      }, f))
    }, p))
  });
}
function rr({ view: e, align: t }) {
  const n = Q();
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
      choice: r.role === "radio" ? "radio" : Kd(a.map(({ command: s }) => s))
    };
  });
  return /* @__PURE__ */ i(qn, {
    onClose: e.close,
    align: t,
    children: /* @__PURE__ */ i("div", {
      className: "min-w-56 p-1",
      children: o.map(({ section: r, rows: a, choice: s }, l) => /* @__PURE__ */ i(Gd, {
        first: l === 0,
        title: r.labelKey ? n(r.labelKey) : void 0,
        children: a.map(({ row: d, command: c }) => d.kind === "submenu" ? /* @__PURE__ */ i(jd, {
          command: c,
          menuId: d.menu,
          onRun: e.close
        }, d.command) : /* @__PURE__ */ i(Yn, {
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
const Ws = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-md p-[5px] transition-colors", Z1 = "hover:bg-hover hover:ring hover:ring-accent", J1 = "border-none bg-selected text-accent shadow ring ring-accent", Q1 = "cursor-not-allowed opacity-50 hover:bg-transparent hover:ring-0", ey = "bg-accent text-on-accent hover:bg-accent-hover", ty = "border-none bg-accent-active text-on-accent shadow", ny = "cursor-not-allowed opacity-50 hover:bg-accent";
function Fe(e, t = !0, n) {
  return n === "primary" ? `${Ws} ${e ? ty : ey} ${t ? "" : ny}` : `${Ws} ${e ? J1 : Z1} ${t ? "" : Q1}`;
}
const Pe = (e, t) => [
  "toolbar-button",
  t === "primary" ? "toolbar-button-primary" : null,
  e ? "toolbar-button-active" : null
].filter(Boolean).join(" "), ar = (e) => `toolbar toolbar-${e}`, Wd = (e) => e ? "mode-tab mode-tab-active" : "mode-tab", oy = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-none border-b-2 px-2 py-1 text-sm transition-colors hover:bg-transparent hover:border-b-fg-muted", ry = "border-b-accent text-accent hover:border-b-accent", ay = "border-b-transparent", Vd = (e, t = !0) => `${oy} ${e ? ry : ay} ${t ? "" : "cursor-not-allowed opacity-50"}`;
function Qt(e, t = !1) {
  const [n] = e.shortcuts;
  return {
    label: e.label,
    shortcut: n === void 0 ? null : Hc(n),
    reason: e.enabled ? null : e.disabledReason ?? null,
    labelShown: t
  };
}
function ir({ cmd: e, variant: t, run: n, emphasis: o }) {
  const r = t === "label", a = we(Qt(e, r || t === "icon+label" || !e.icon)), s = (l) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    onClick: n,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? l : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? l : void 0,
    "aria-label": e.label,
    part: r ? Wd(l) : Pe(l, o),
    className: r ? Vd(l, e.enabled) : `${Fe(l, e.enabled, o)} ${o === "primary" && t === "icon+label" ? "px-2.5" : ""}`,
    children: r ? /* @__PURE__ */ i("span", {
      className: "whitespace-nowrap px-1",
      children: e.label
    }) : t === "icon+label" ? /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [e.icon && /* @__PURE__ */ i(Y, {
        name: e.icon,
        size: 20,
        accent: e.iconAccent,
        className: `me-1.5 shrink-0 ${an(e.icon)}`
      }), /* @__PURE__ */ i("span", { children: e.label })]
    }) : e.icon ? /* @__PURE__ */ i(Y, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: an(e.icon)
    }) : /* @__PURE__ */ i("span", {
      className: "text-sm",
      children: e.label
    })
  }), a.element] });
  return e.menu ? /* @__PURE__ */ i(or, {
    menuId: e.menu,
    children: s
  }) : s(e.active);
}
const Er = {
  [Il]: "",
  className: "contents"
};
function iy() {
  const e = Q(), t = Me(), n = Oe("zoom:in"), o = Oe("zoom:out"), r = Oe("menu:zoom"), a = we(Qt(n)), s = we(Qt(o)), l = we(Qt(r)), d = te(H), c = te(dt), p = se(dt, (h) => h.getZoomLevel(), 1), f = Math.round((p ?? 1) * 100), [u, m] = C(String(f));
  T(() => m(String(f)), [f]);
  const g = (h) => {
    h.preventDefault();
    const y = parseFloat(u);
    !isNaN(y) && y > 0 && c?.zoomTo({ level: y / 100 });
  };
  return /* @__PURE__ */ i(or, {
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
            onChange: (y) => m(y.target.value.replace(/[^0-9]/g, "")),
            onBlur: () => {
              (!u || parseFloat(u) <= 0) && m(String(f));
            }
          }), /* @__PURE__ */ i("span", {
            className: "shrink-0 text-sm",
            children: "%"
          })]
        }),
        /* @__PURE__ */ i("span", {
          ...Er,
          children: [/* @__PURE__ */ i("button", {
            ...l.trigger,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": h,
            "aria-label": r.label,
            part: Pe(!1),
            className: Fe(!1),
            onClick: () => d?.toggleMenu("zoom"),
            children: /* @__PURE__ */ i(Y, {
              name: "chevronDown",
              size: 20
            })
          }), l.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Er,
          children: [/* @__PURE__ */ i("button", {
            ...s.trigger,
            type: "button",
            "aria-label": o.label,
            disabled: !o.enabled,
            part: Pe(!1),
            className: Fe(!1, o.enabled),
            onClick: () => t.execute("zoom:out"),
            children: /* @__PURE__ */ i(Y, {
              name: "zoomOut",
              size: 20
            })
          }), s.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Er,
          children: [/* @__PURE__ */ i("button", {
            ...a.trigger,
            type: "button",
            "aria-label": n.label,
            disabled: !n.enabled,
            part: Pe(!1),
            className: Fe(!1, n.enabled),
            onClick: () => t.execute("zoom:in"),
            children: /* @__PURE__ */ i(Y, {
              name: "zoomIn",
              size: 20
            })
          }), a.element]
        })
      ]
    })
  });
}
function sy() {
  const e = te(H), t = Oe("menu:zoom"), n = we(Qt(t));
  return /* @__PURE__ */ i(or, {
    menuId: "zoom",
    children: (o) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
      ...n.trigger,
      type: "button",
      "aria-label": t.label,
      "aria-haspopup": "menu",
      "aria-expanded": o,
      part: Pe(o),
      className: Fe(o),
      onClick: () => e?.toggleMenu("zoom"),
      children: /* @__PURE__ */ i(Y, {
        name: "zoomIn",
        size: 20
      })
    }), n.element] })
  });
}
function ly({ view: e }) {
  const [t, n] = C(!1), o = e.commands.some((r) => r.active);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((r) => !r),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: e.id === "modes" ? Wd(o) : Pe(t),
      className: Vd(o),
      children: /* @__PURE__ */ i(Y, {
        name: "chevronDown",
        size: 18
      })
    }), /* @__PURE__ */ i(rr, { view: zn(e, t, () => n(!1)) })]
  });
}
function cy({ view: e }) {
  const [t, n] = C(!1), o = e.commands.find((a) => a.active) ?? e.commands[0], r = !!(o?.active && o.id !== Ml);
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
      }), /* @__PURE__ */ i(Y, {
        name: "chevronDown",
        size: 16,
        className: r ? "text-accent" : "text-fg-secondary"
      })]
    }), /* @__PURE__ */ i(rr, { view: zn(e, t, () => n(!1)) })]
  });
}
function dy({ view: e }) {
  const t = Q(), [n, o] = C(!1), r = e.commands.find((l) => l.active) ?? e.commands[0], a = e.labelKey ? t(e.labelKey) : r?.label, s = we(a ? {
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
        className: Fe(n),
        children: [r?.icon ? /* @__PURE__ */ i(Y, {
          name: r.icon,
          size: 20,
          accent: r.iconAccent,
          className: an(r.icon)
        }) : /* @__PURE__ */ i("span", {
          className: "whitespace-nowrap px-1 text-sm",
          children: a
        }), /* @__PURE__ */ i(Y, {
          name: "chevronDown",
          size: 14,
          className: "text-fg-secondary"
        })]
      }),
      s.element,
      /* @__PURE__ */ i(rr, { view: zn(e, n, () => o(!1)) })
    ]
  });
}
function uy({ view: e }) {
  return /* @__PURE__ */ i(rr, {
    view: e,
    align: "end"
  });
}
function py({ isOpen: e, toggle: t }) {
  const n = Q()("demo.more"), o = we({ label: n });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    "aria-haspopup": "menu",
    "aria-expanded": e,
    "aria-label": n,
    part: Pe(e),
    className: Fe(e),
    children: /* @__PURE__ */ i(Y, {
      name: "dots",
      size: 20
    })
  }), o.element] });
}
const qd = (e) => [
  ...e.sections.start ?? [],
  ...e.sections.center ?? [],
  ...e.sections.end ?? []
].flatMap((t) => t.items);
function fy(e) {
  return qd(e).filter((t) => typeof t == "object" && "slot" in t);
}
function Yd(e) {
  return new Set(qd(e).flatMap((t) => typeof t == "object" && "command" in t && t.emphasis === "primary" ? [t.command] : []));
}
function my({ commandId: e }) {
  const t = Oe(e);
  return t.visible ? /* @__PURE__ */ i(ir, {
    cmd: t,
    variant: "icon",
    run: () => void t.run()
  }) : null;
}
function oi({ bar: e, orientation: t = "horizontal", gap: n = 8, className: o }) {
  const r = t === "vertical", a = F(() => Yd(e), [e]), s = {
    "measurement-scale": () => /* @__PURE__ */ i(f1, {}),
    zoom: (l) => l === "button" || r ? /* @__PURE__ */ i(sy, {}) : /* @__PURE__ */ i(iy, {}),
    "quick-stamps": () => /* @__PURE__ */ i(_1, {}),
    "page-number": () => /* @__PURE__ */ i(w1, {}),
    "view-only": (l) => /* @__PURE__ */ i(N1, { compact: l === "icon" || r }),
    "outline-filter": (l) => /* @__PURE__ */ i(b1, { variant: l }),
    "attachments-count": () => /* @__PURE__ */ i(m1, {}),
    "signature-status": () => /* @__PURE__ */ i(P1, { compact: r })
  };
  return /* @__PURE__ */ i(o1, {
    bar: e,
    orientation: t,
    gap: n,
    separatorWidth: 1,
    className: o,
    renderCommand: (l, d, c) => /* @__PURE__ */ i(ir, {
      cmd: l,
      variant: d,
      run: c,
      emphasis: a.has(l.id) ? "primary" : void 0
    }),
    renderCustom: {
      ...Object.fromEntries(fy(e).filter((l) => !Object.prototype.hasOwnProperty.call(s, l.slot)).map((l) => [l.slot, (d, c) => c.layer === "measure" ? null : /* @__PURE__ */ i(z1, {
        id: l.slot,
        variant: l.variants ? d : null,
        orientation: t,
        grow: l.grow === !0,
        measure: c.measure,
        children: l.terminal ? /* @__PURE__ */ i(my, { commandId: l.terminal }) : null
      })])),
      ...s
    },
    renderCollapsed: (l) => l.id === "modes" ? /* @__PURE__ */ i(cy, { view: l }) : l.collapse === "menu" ? /* @__PURE__ */ i(dy, { view: l }) : void 0,
    renderGroupTrigger: (l) => /* @__PURE__ */ i(ly, { view: l }),
    renderSeparator: () => /* @__PURE__ */ i("span", { className: `bg-border self-center ${r ? "h-px w-6" : "h-6 w-px"}` }),
    renderOverflowTrigger: (l, d) => /* @__PURE__ */ i(py, {
      isOpen: l,
      toggle: d
    }),
    renderOverflowMenu: (l) => /* @__PURE__ */ i(uy, { view: l })
  });
}
const hy = [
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
], Xd = (e) => typeof e == "string" ? { preference: e } : e ?? {}, gy = (e) => hy.includes(e);
function by(e) {
  return Object.entries(e).filter(([t, n]) => n === void 0 ? !1 : gy(t) ? typeof n != "string" || /[{};]/.test(n) ? (console.warn(`[embedpdf] theme: ignoring the invalid value of "${t}"`), !1) : !0 : (console.warn(`[embedpdf] theme: "${t}" isn't a token, ignored`), !1)).map(([t, n]) => `--epdf-${t}:var(--embedpdf-host-${t},${n});`).join("");
}
function Nr(e, t) {
  const n = t ? by(t) : "";
  return n ? `${e}{${n}}` : "";
}
function vy(e, t) {
  const { accent: n, tokens: o, light: r, dark: a } = Xd(e);
  return Nr(t, {
    ...n === void 0 ? null : { accent: n },
    ...o
  }) + Nr(`${t}:not(.dark)`, r) + Nr(`${t}.dark`, a);
}
const Zd = ve(null), Jd = "(prefers-color-scheme: dark)", yy = () => typeof window < "u" && window.matchMedia?.(Jd).matches ? "dark" : "light";
function wy({ children: e, preference: t = "system", target: n }) {
  const [o, r] = C(yy);
  T(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const l = window.matchMedia(Jd), d = () => r(l.matches ? "dark" : "light");
    return d(), l.addEventListener("change", d), () => l.removeEventListener("change", d);
  }, [t]);
  const a = t === "system" ? o : t;
  R(() => {
    (n ?? document.documentElement).classList.toggle("dark", a === "dark");
  }, [a, n]);
  const s = F(() => ({ mode: a }), [a]);
  return /* @__PURE__ */ i(Zd.Provider, {
    value: s,
    children: e
  });
}
function kk() {
  const e = X(Zd);
  if (!e) throw new Error("useTheme must be used within <ThemeProvider>");
  return e;
}
function ri({ labelledBy: e, onClose: t, className: n, children: o }) {
  const r = S(null), a = S(null), s = S(t);
  return s.current = t, R(() => {
    const l = r.current, d = a.current;
    if (!l || !d) return;
    const c = ud(l), p = nr(d, { onEscape: () => s.current() });
    return () => {
      p.release(), c();
    };
  }, []), /* @__PURE__ */ i("div", {
    ref: r,
    ...Wa,
    "data-epdf-layer": "",
    className: `${dd} place-items-center p-4 open:grid`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      "aria-hidden": "true",
      className: `absolute inset-0 ${Ya}`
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
function Qd(e) {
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
const _y = Zm.map((e) => ({
  key: e.key,
  label: e.label,
  bytes: Qd(() => Jm(e.key))
})), xy = (e) => () => qa(e, `signature font "${e.key}"`), Vs = /* @__PURE__ */ new WeakMap();
function ky(e) {
  if (!e) return _y;
  let t = Vs.get(e);
  return t || (t = e.map((n) => ({
    key: n.key,
    label: n.label,
    bytes: Qd(xy(n))
  })), Vs.set(e, t)), t;
}
const Sy = (e) => ky(e).map((t) => ({
  key: t.key,
  load: t.bytes
})), Ar = /* @__PURE__ */ new WeakMap();
function Sk(e) {
  let t = Ar.get(e);
  return t || (t = (async () => {
    if (!globalThis.crypto?.subtle) return null;
    const n = await e.bytes(), o = new Uint8Array(await crypto.subtle.digest("SHA-256", n)), r = Array.from(o, (a) => a.toString(16).padStart(2, "0")).join("");
    return {
      hash: r,
      family: Xm(r),
      weight: 400,
      style: "normal",
      load: async () => n
    };
  })(), Ar.set(e, t), t.catch(() => Ar.delete(e))), t;
}
function My(e) {
  const t = te(Bl), n = te($l), o = S(e);
  o.current = e, T(() => {
    if (!t) return;
    const r = Df({
      overrides: () => o.current,
      goToPage: (a) => n?.goToPage(a)
    });
    return t.setUiAdapter(r);
  }, [t, n]);
}
function Oy({ onHitClick: e }) {
  const t = Be(), n = Ey(t.ref), o = Py((u) => u.activeHit), r = Cy((u) => u.highlight), [a] = C(zf);
  if (n.length === 0) return null;
  const s = Xe("search-highlight", r.color), l = Xe("search-highlight-active", r.activeColor), d = Xe(
    "search-blend-mode",
    r.blendMode
  ), c = e ? { pointerEvents: "auto", cursor: "pointer" } : null, p = (u) => e && {
    onPointerDown: (m) => a.press(m),
    onClick: (m) => {
      a.isClick(m) && e(u);
    }
  }, f = $f(n, {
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
function Mk() {
  return U(cn);
}
const Py = Ie(sh), Cy = un(cn), Ty = Object.freeze([]);
function Ey(e) {
  const t = tt();
  return de(
    (n) => n.tryCapability(cn, t ?? void 0)?.listHits(e === void 0 ? void 0 : { page: e }) ?? Ty
  );
}
const Tn = sm("stage-thumbs"), ai = {
  stage: dt,
  thumbnails: Tn,
  render: ln,
  link: So,
  selection: Kn,
  search: cn,
  annotation: _e,
  stamp: Te,
  measurement: Ot,
  redaction: vt,
  form: Ht,
  signature: Ft,
  pageEdit: Xo,
  metadata: uh,
  fonts: ch,
  outline: qo,
  attachment: Yo,
  actions: Bl,
  documents: Ee,
  interaction: Go,
  commands: Ne,
  shell: H,
  i18n: Wo
}, Ny = Symbol.for("@embedpdf/viewer/kernel"), Ay = "this viewer is gone: it was unmounted, or mounted again with a new config. Use the viewer the new onReady gives you.", Iy = /^(?:on|register)(?:[A-Z]|$)/, Ly = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function Ry(e, t) {
  let n = !1;
  const o = /* @__PURE__ */ new Set(), r = (h) => new An("instance-closed", h, Ay), a = (h) => {
    const y = () => {
      o.delete(y), h();
    };
    return o.add(y), y;
  }, s = /* @__PURE__ */ new WeakMap(), l = (h, y) => {
    const b = s.get(h);
    if (b) return b;
    const v = /* @__PURE__ */ new Map(), _ = (x, O) => Iy.test(x) ? (...P) => {
      if (n) return () => {
      };
      const E = O.apply(h, P);
      return typeof E == "function" ? a(E) : E;
    } : cm(x) ? (...P) => {
      if (n) throw r(y);
      return O.apply(h, P);
    } : (...P) => n ? Promise.reject(r(y)) : O.apply(h, P), k = (x) => {
      const O = Reflect.get(h, x, h);
      if (typeof x == "symbol") return O;
      if (Ly(O)) return l(O, y);
      if (typeof O != "function") return O;
      const P = v.get(x);
      if (P?.value === O) return P.member;
      const E = _(x, O);
      return v.set(x, {
        value: O,
        member: E
      }), E;
    }, M = new Proxy({}, {
      get: (x, O) => k(O),
      has: (x, O) => Reflect.has(h, O),
      ownKeys: () => Reflect.ownKeys(h),
      getOwnPropertyDescriptor: (x, O) => {
        const P = Reflect.getOwnPropertyDescriptor(h, O);
        return P && {
          configurable: !0,
          enumerable: P.enumerable,
          value: k(O)
        };
      }
    });
    return s.set(h, M), M;
  }, d = (h) => Object.prototype.hasOwnProperty.call(t, h) ? t[h] ?? null : null, c = (h) => {
    if (typeof h != "string") return h;
    const y = d(h);
    if (!y) throw new Error(`[embedpdf] the viewer has no plugin named "${h}". Its plugins: ${Object.keys(t).join(", ")}.`);
    return y;
  }, p = (h, y) => {
    try {
      return e.capability(h, y);
    } catch (b) {
      if (Ni(b) || e.scopeOf(h) !== "document") throw b;
      const v = b instanceof Error ? b.message : String(b);
      throw new An("not-ready", h.name, v, { cause: b });
    }
  }, f = (h) => {
    function y(v) {
      const _ = c(v);
      if (n) throw r(_.name);
      return l(p(_, h), _.name);
    }
    function b(v) {
      const _ = typeof v == "string" ? d(v) : v, k = _ && !n ? e.tryCapability(_, h) : null;
      return k === null ? null : l(k, _.name);
    }
    return {
      get: y,
      tryGet: b
    };
  }, u = (h, y, b = {}) => {
    if (n) return () => {
    };
    const { immediate: v = !1, isEqual: _ = Object.is } = b, k = y;
    let M = null;
    const x = () => {
      let O;
      try {
        O = h();
      } catch (E) {
        if (Ni(E, "not-ready")) return;
        throw E;
      }
      if (M === null) {
        M = { value: O }, v && k(O, void 0);
        return;
      }
      if (_(M.value, O)) return;
      const P = M.value;
      M = { value: O }, k(O, P);
    };
    return x(), a(e.subscribe(x));
  }, m = {
    ...f(void 0),
    documents: l(e.documents, Ee.name),
    commands: l(e.capability(Ne), Ne.name),
    forDocument: f,
    watch: u
  };
  return Object.defineProperty(m, Ny, { value: e }), {
    viewer: m,
    destroy: () => {
      if (!n) {
        n = !0;
        for (const h of [...o]) h();
      }
    }
  };
}
function Dy(e) {
  let t = null;
  return {
    attach: (n) => (t?.kernel !== n && (t?.lifetime.destroy(), t = {
      kernel: n,
      lifetime: Ry(n, e)
    }), t.lifetime.viewer),
    current: () => t?.lifetime.viewer ?? null,
    release: (n) => {
      t?.kernel === n && (t.lifetime.destroy(), t = null);
    }
  };
}
const $y = [
  "standard",
  "libraries",
  "quick",
  "sidebar"
], zy = [
  "kinds",
  "fonts",
  "libraries"
], Fy = /* @__PURE__ */ new Set([
  "link",
  "pageEdit",
  "metadata",
  "fonts",
  "outline",
  "attachment",
  "documents",
  "shell"
]), By = (e) => Object.prototype.hasOwnProperty.call(ai, e), eu = (e) => typeof e == "object" && e !== null;
function qs(e) {
  if (!eu(e)) return !1;
  const { id: t, create: n } = e;
  return typeof t == "string" && typeof n == "function";
}
function Ky(e) {
  const t = {}, n = [], o = [];
  for (const [r, a] of Object.entries(e ?? {}))
    a !== void 0 && (By(r) ? qs(a) ? o.push(`"${r}" is the viewer's own ${r} plugin: give it settings, or give your plugin a name of its own`) : Fy.has(r) ? o.push(`the ${r} plugin takes no settings`) : !eu(a) || Array.isArray(a) ? o.push(`the ${r} plugin's settings are an object`) : t[r] = a : qs(a) ? n.push({
      name: r,
      plugin: a
    }) : o.push(`"${r}" is not one of the viewer's plugins, and not a plugin definition` + qu(r, Object.keys(ai))));
  return t.i18n && (t.i18n = Hy(t.i18n, o)), {
    settings: t,
    viewer: {
      stamp: Ys(t, "stamp", $y),
      signature: Ys(t, "signature", zy)
    },
    own: n,
    problems: o
  };
}
function Hy(e, t) {
  const { fallbackLocale: n, ...o } = e;
  for (const r of Object.keys(o)) t.push(r === "locale" ? "the i18n plugin's locale is the viewer's `locale`" : `the i18n plugin's ${r} are the viewer's \`strings\`: give your words there`);
  return n === void 0 ? {} : { fallbackLocale: n };
}
function Ys(e, t, n) {
  const o = e[t];
  if (!o) return {};
  const r = {}, a = { ...o };
  for (const s of n)
    a[s] !== void 0 && (r[s] = a[s]), delete a[s];
  return e[t] = a, r;
}
function Xs(e, t) {
  return lm(e, t);
}
function Uy(e) {
  return e.screen ? "screen" : e.topLevel && e.popover ? "window" : null;
}
function tu(e) {
  const t = e.ownerDocument, n = t.defaultView;
  return {
    screen: t.fullscreenEnabled === !0 && typeof e.requestFullscreen == "function",
    topLevel: n !== null && n.top === n,
    popover: typeof e.showPopover == "function"
  };
}
const nu = (e) => e.closest("[data-embedpdf-root]") ?? e, ii = "data-epdf-fills-window";
function en(e) {
  if (e.hasAttribute(ii)) return "window";
  const t = e.getRootNode().host ?? null;
  return Zr(e) || t !== null && Zr(t) ? "screen" : null;
}
async function jy(e) {
  if (en(e) !== null) return;
  const t = tu(e);
  if (t.screen) try {
    await e.requestFullscreen({ navigationUI: "hide" });
    return;
  } catch {
  }
  t.topLevel && t.popover && Wy(e);
}
async function Gy(e) {
  const t = en(e);
  t === "window" ? ea(e) : t === "screen" && await e.ownerDocument.exitFullscreen();
}
function Wy(e) {
  e.setAttribute(ii, ""), e.setAttribute("popover", "manual"), e.showPopover();
}
function ea(e) {
  e.matches(":popover-open") && e.hidePopover(), e.removeAttribute("popover"), e.removeAttribute(ii);
}
const Vy = {
  way: null,
  current: null
};
function qy(e) {
  const [t, n] = C(Vy);
  return R(() => {
    const o = e.current;
    if (!o) return;
    const r = nu(o), a = Uy(tu(r)), s = () => {
      const c = en(r);
      n((p) => p.way === a && p.current === c ? p : {
        way: a,
        current: c
      });
    }, l = (c) => {
      c.key !== "Escape" || c.defaultPrevented || Ff(c) || en(r) === "window" && (c.preventDefault(), ea(r));
    }, d = r.ownerDocument;
    return s(), d.addEventListener("fullscreenchange", s), r.addEventListener("toggle", s), r.addEventListener("keydown", l), () => {
      d.removeEventListener("fullscreenchange", s), r.removeEventListener("toggle", s), r.removeEventListener("keydown", l), en(r) === "window" && ea(r);
    };
  }, [e]), t;
}
const Yy = "view:fullscreen";
function Xy(e, t, n) {
  const o = t.current !== null, r = o || t.way === "screen" || t.way === "window" && !n;
  return {
    id: Yy,
    labelKey: "commands.fullscreen",
    icon: o ? "fullscreenExit" : "fullscreen",
    visible: () => r,
    active: () => o,
    run: () => en(e) === null ? jy(e) : Gy(e)
  };
}
const si = (e) => typeof e == "object" && e !== null, Zy = (e) => e.side === "start" ? "start" : "end";
function Jy(e, t) {
  return Object.entries(e.panels ?? {}).filter(([, n]) => si(n) && Zy(n) === t).map(([n]) => n);
}
function Qy(e, t, n) {
  const o = t.ids.filter((a) => t.shown.includes(a) && si(e[a])), r = o.filter((a) => e[a].open === !0 && !n.has(a));
  return t.current !== null ? {
    open: null,
    started: r
  } : {
    open: o.find((a) => t.docks(a) && (e[a].closable === !1 || r.includes(a))) ?? null,
    started: r
  };
}
const Zs = (e, t, n, o) => t > 0 || n && !(e.tryGet(Ne)?.isCategoryDisabled(o) ?? !1), li = "search", ou = {
  categories: ["search"],
  allowed: (e) => e.tryGet(cn)?.canSearch() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-text-search"
}, Js = {
  id: "search:find",
  labelKey: "commands.find",
  icon: "search",
  shortcut: "Mod+F",
  shortcutInTextFields: !0,
  ...ou,
  run: (e) => e.tryGet(H)?.open(li, { focus: !0 })
}, ew = /* @__PURE__ */ new Map([
  ["thumbnails", {
    titleKey: "panels.thumbnails",
    icon: "sidebar",
    categories: ["thumbnails"],
    allowed: (e) => e.tryGet(ln)?.canRenderThumbnail() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-render-thumbnail"
  }],
  ["outline", {
    titleKey: "panels.outline",
    icon: "listTree",
    categories: ["outline"],
    visible: (e) => {
      const t = e.tryGet(qo);
      return t != null && Zs(e, t.list().length, t.canEdit(), "outline.editing");
    }
  }],
  ["attachments", {
    titleKey: "panels.attachments",
    icon: "paperclip",
    categories: ["attachments"],
    visible: (e) => {
      const t = e.tryGet(Yo);
      return t != null && Zs(e, t.list().length, t.canCreate(), "attachments.adding");
    }
  }],
  [li, {
    titleKey: "panels.search",
    icon: "search",
    ...ou,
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
    allowed: (e) => e.tryGet(Te)?.canPlace(e.documentId ?? void 0) ?? !0,
    notAllowedKey: "commands.notAllowed.annotations-create",
    visible: (e) => e.tryGet(Te) != null
  }],
  ["signatures", {
    titleKey: "panels.signatures",
    icon: "signature",
    categories: ["signatures"],
    visible: (e) => e.tryGet(Te) != null && e.tryGet(Ft) != null
  }],
  ["redaction", {
    titleKey: "panels.redaction",
    icon: "redactionSidebar",
    categories: ["redaction"],
    allowed: (e) => {
      const t = e.tryGet(vt);
      return t ? t.canMark() || t.canApply() : !0;
    }
  }],
  ["measurement", {
    titleKey: "panels.measurement",
    icon: "updateScale",
    categories: ["measurement"],
    allowed: (e) => {
      const t = e.tryGet(Ot), n = e.tryGet(_e);
      return t ? t.canCalibrate() || (n?.canCreate() ?? !0) : !0;
    }
  }],
  ["form-design", {
    titleKey: "panels.formDesign",
    icon: "formDesign",
    categories: ["forms.building"],
    allowed: (e) => e.tryGet(Ht)?.canDesign() ?? !0,
    visible: (e) => e.tryGet(H)?.isOpen("mode:form") ?? !1
  }]
]), tw = (e, t, n) => n ? { panel: t ? {
  id: e,
  focus: t
} : e } : {
  run: (o) => o.tryGet(H)?.open(e, t ? { focus: t } : void 0),
  active: (o) => o.tryGet(H)?.isOpen(e) ?? !1
};
function nw(e, t) {
  return Object.entries(e ?? {}).flatMap(([n, o]) => {
    const r = Pt(n);
    if (!si(o)) return [];
    const a = n === li && !t(Js.id) ? [Js] : [];
    if (t(r)) return a;
    const s = ew.get(n), { focus: l, titleKey: d, icon: c, ...p } = s ?? {}, f = o.titleKey ?? (o.title === void 0 ? s?.titleKey : void 0);
    return [{
      id: r,
      label: o.title ?? (f === void 0 ? n : void 0),
      labelKey: f,
      icon: o.icon ?? s?.icon,
      ...tw(n, l, o.closable !== !1),
      ...p
    }, ...a];
  });
}
const ow = (e, t) => e === t || JSON.stringify(e ?? {}) === JSON.stringify(t ?? {}), rw = 2e3;
function aw(e, t) {
  const { start: n = [], center: o = [], end: r = [] } = e.sections;
  return [
    ...n,
    ...o,
    ...r
  ].some((a) => a.items.some((s) => typeof s == "object" && "slot" in s && s.slot === t));
}
function iw(e, t) {
  return t === null ? !1 : e ?? aw(t, "page-number");
}
function sw(e, t) {
  const n = te(dt), [o, r] = C(!1);
  return T(() => {
    const a = t.current;
    if (!e || !a) return;
    let s = !1, l;
    const d = () => {
      const y = Nn(a.ownerDocument);
      return s || y !== null && a.contains(y) && y.matches(":focus-visible") || a.querySelector('[aria-expanded="true"]') !== null;
    }, c = () => {
      r(!1), clearTimeout(l), l = setTimeout(p, rw);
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
function lw(e) {
  const [t, n] = C(f0);
  return R(() => {
    const o = e.current;
    if (!o) return;
    const r = () => {
      const l = sd(o.getBoundingClientRect(), cd(o));
      n((d) => m0(d, l) ? d : l);
    };
    r();
    const a = new ResizeObserver(r);
    a.observe(o);
    const s = jo(r);
    return () => {
      s(), a.disconnect();
    };
  }, [e]), t;
}
const ru = "(pointer: coarse)", cw = () => typeof matchMedia == "function" && matchMedia(ru).matches, Qs = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function el(e, t) {
  const n = S(e);
  return n.current !== e && !t(n.current, e) && (n.current = e), n.current;
}
const tl = [
  "compact",
  "medium",
  "expanded"
];
function dw(e, t) {
  const n = [], o = (r) => r === void 0 || r === "auto";
  return !o(e) && !tl.includes(e) && n.push(`size: ${JSON.stringify(e)} is not auto, compact, medium or expanded; the viewer measures its width`), !o(t) && typeof t != "boolean" && n.push(`touch: ${JSON.stringify(t)} is not auto, true or false; the viewer asks the browser`), {
    size: tl.includes(e) ? e : null,
    touch: typeof t == "boolean" ? t : null,
    problems: n
  };
}
function uw(e, t) {
  const n = To((p) => p.direction), [o, r] = C(null), [a, s] = C(cw);
  R(() => {
    const p = e.current;
    return p ? Sa(p, (f) => r(Math.round(f))) : void 0;
  }, [e]);
  const l = t.touch === null;
  T(() => {
    if (!l || typeof matchMedia != "function") return;
    const p = matchMedia(ru), f = () => s(p.matches);
    return p.addEventListener("change", f), () => p.removeEventListener("change", f);
  }, [l]);
  const d = t.size, c = t.touch ?? a;
  return F(() => o === null ? null : {
    size: d ?? zu(o),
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
function pw({ className: e, rootRef: t, children: n }) {
  const o = S(null), r = t ?? o, a = Wv(), [s] = C(() => dw(a.size, a.touch));
  T(() => {
    for (const _ of s.problems) console.warn(`[embedpdf] ${_}`);
  }, [s]);
  const l = uw(r, s), d = l ?? Ua, c = Gv(), p = F(() => Lu(c, Dv, d), [c, d]), f = p.toJSON(), u = Me(), m = xe() ?? void 0, g = de(() => Fu(f, (_) => u.resolveCommand(_, m), (_) => u.getCommand(_)), Qs), h = S(/* @__PURE__ */ new Map()), y = F(() => {
    const _ = (E, z) => {
      const B = JSON.stringify(z), W = h.current.get(E);
      return W?.key === B ? W.value : (h.current.set(E, {
        key: B,
        value: z
      }), z);
    }, k = new Set(g), M = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.bars ?? {})) M.set(E, _(`bar:${E}`, Sl(f, E, { omit: k })));
    const x = (E) => M.get(E) ?? null, O = {
      selection: _("strip:selection", vo(f, "selection", x)),
      annotation: _("strip:annotation", vo(f, "annotation", x)),
      snapshot: _("strip:snapshot", vo(f, "snapshot", x))
    }, P = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.menus ?? {})) P.set(E, _(`menu:${E}`, kl(f, E)));
    return {
      data: f,
      env: d,
      bar: x,
      strip: (E) => O[E],
      menu: (E) => P.get(E) ?? null
    };
  }, [
    f,
    d,
    g
  ]), b = de(() => xl(f).map(_o).filter((_) => !g.includes(_) && u.resolveCommand(_, m)?.visible === !0), Qs);
  fw(el(mv(f), hv)), mw(el(f.panels, ow)), gw(b), bw(l === null ? null : p);
  const v = lw(r);
  return hw(r, v.top && v.right && v.bottom && v.left), /* @__PURE__ */ i("div", {
    ref: r,
    tabIndex: -1,
    [g0]: "",
    dir: d.dir,
    "data-touch": d.touch ? "" : void 0,
    className: e,
    style: ld(v),
    children: /* @__PURE__ */ i(Yv, {
      value: y,
      children: n
    })
  });
}
function fw(e) {
  const t = Me(), n = Ga();
  R(() => {
    const o = gv(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function mw(e) {
  const t = Me(), n = Ga();
  R(() => {
    const o = nw(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function hw(e, t) {
  const n = Me(), o = Ga(), r = qy(e);
  R(() => {
    const a = e.current;
    if (!a) return;
    const s = Xy(nu(a), r, t);
    return n.registerCommands([o.over(s)], { replace: !0 });
  }, [
    n,
    o,
    e,
    r,
    t
  ]);
}
function gw(e) {
  const t = Me(), n = te(H), o = se(H, No, null);
  T(() => {
    o === null || e.includes(o) || (n?.close(o), t.execute(Ml).catch(() => {
    }));
  }, [
    t,
    n,
    o,
    e
  ]);
}
function bw(e) {
  const t = Me(), n = S(/* @__PURE__ */ new Set());
  T(() => {
    if (e === null) return;
    const o = Bu(e, {
      commands: t.listCommandIds(),
      hasCommand: (r) => t.hasCommand(r)
    });
    for (const r of o)
      n.current.has(r) || (n.current.add(r), console.warn(`[embedpdf] layout: ${r}`));
  }, [t, e]);
}
const vw = {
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
}, st = {
  insetStart: 0,
  insetEnd: 0,
  offset: 0
}, bt = (e) => e !== null && e.width > 0;
function yw(e, t, n, o) {
  const r = n + t / 2, a = e - o - t / 2;
  if (r > a) return null;
  const s = Math.min(Math.max(e / 2, r), a), l = Math.min(s - n, e - o - s);
  return {
    insetStart: s - l,
    insetEnd: e - s - l,
    offset: 0
  };
}
function ww({ length: e, gap: t, start: n, middle: o, end: r }) {
  const a = bt(n) ? n.width + t : 0, s = bt(r) ? r.width + t : 0, l = bt(o) ? yw(e, o.width, a, s) : null, d = bt(o) && l === null ? o.height + t : 0, c = bt(n) && bt(r) && n.width + t + r.width > e;
  return {
    start: {
      ...st,
      offset: d
    },
    middle: l ?? st,
    end: {
      ...st,
      offset: d + (c ? n.height + t : 0)
    }
  };
}
function _w({ length: e, gap: t, start: n, end: o }) {
  return bt(n) && bt(o) && n.width + t + o.width > e ? {
    start: {
      ...st,
      offset: o.height + t
    },
    middle: st,
    end: {
      ...st,
      offset: n.height + t
    }
  } : {
    start: st,
    middle: st,
    end: st
  };
}
function ci(e) {
  const t = Me(), n = xe() ?? void 0, o = F(() => e ? ma(e) : null, [e]);
  return de(() => o !== null && Wu(o, (r) => {
    const a = Vu(r);
    return a !== null && t.resolveCommand(a, n)?.visible === !0;
  }));
}
function di(e) {
  const { data: t } = it(), n = se(H, No, null);
  return e.filter((o) => {
    const r = t.bars?.[o]?.mode;
    return r === void 0 || n === _o(r);
  });
}
const xw = {
  top: "border-b",
  bottom: "border-t",
  start: "border-e",
  end: "border-s"
};
function kw({ id: e, edge: t, rides: n }) {
  const o = it().bar(e), r = ci(o);
  if (!o || !r) return null;
  const a = t === "start" || t === "end";
  return /* @__PURE__ */ i(Wn, {
    value: t,
    children: /* @__PURE__ */ i("div", {
      part: ar(e),
      "data-bar": e,
      className: `border-border flex shrink-0 ${a ? "flex-col px-2 py-4" : "items-center px-4 py-2"} ${n ? "bg-surface-alt" : "bg-surface"} ${xw[t]}`,
      children: /* @__PURE__ */ i(oi, {
        bar: o,
        orientation: a ? "vertical" : "horizontal",
        className: a ? "min-h-0 flex-1" : "w-full"
      })
    })
  });
}
function lo({ edge: e }) {
  const { data: t } = it(), n = di(F(() => Du(t, e), [t, e]));
  return /* @__PURE__ */ i(D, { children: (e === "top" || e === "start" ? n : [...n].reverse()).map((o) => /* @__PURE__ */ i(kw, {
    id: o,
    edge: e,
    rides: $u(t.bars?.[o]?.place) !== null
  }, o)) });
}
const nl = {
  "top-start": "start",
  top: "center",
  "top-end": "end",
  start: "start",
  end: "end",
  "bottom-start": "start",
  bottom: "center",
  "bottom-end": "end"
}, Sw = [
  "start",
  "center",
  "end"
], Mw = (e) => e.startsWith("bottom") ? "float-bottom" : "float-top";
function Ow(e, t) {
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
const au = ve(() => {
});
function Pw({ id: e, position: t }) {
  const { data: n, bar: o } = it(), r = o(e), a = ci(r), s = F(() => r ? Ow(r, nl[t]) : null, [r, t]), l = S(null), d = s !== null && a;
  T(() => d && l.current ? va(l.current) : void 0, [d]);
  const c = sw(d && iw(ju(n, e), r), l), p = X(au);
  return R(() => {
    let f = null;
    if (l.current?.querySelectorAll(':scope > [role="toolbar"] > div')?.forEach((m, g) => {
      Sw[g] === nl[t] ? (m.setAttribute("part", ar(e)), f = m) : m.removeAttribute("part");
    }), f === null) return;
    const u = Sa(f, (m) => p(e, m));
    return () => {
      u(), p(e, null);
    };
  }, [
    d,
    t,
    e,
    p
  ]), d ? /* @__PURE__ */ i(Wn, {
    value: Mw(t),
    children: /* @__PURE__ */ i("div", {
      ref: l,
      "data-bar": e,
      "data-idle-hidden": c ? "" : void 0,
      className: "flex w-full",
      children: /* @__PURE__ */ i(oi, {
        bar: s,
        className: "float-pill:pointer-events-auto float-pill:rounded-lg float-pill:border float-pill:border-border-subtle float-pill:bg-elevated/95 float-pill:p-0.5 float-pill:shadow-lg pointer-events-none w-full"
      })
    })
  }) : null;
}
const Cw = 8, Mt = 20, Tw = [
  "top",
  "sides",
  "bottom"
], Ew = [
  "start",
  "middle",
  "end"
], Nw = {
  top: { top: Mt },
  sides: {
    top: Mt,
    bottom: Mt,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  bottom: { bottom: Mt }
}, Aw = (e, t) => e === "top" || e === "sides" && t === "end" ? "paddingTop" : "paddingBottom";
function Iw() {
  const e = S(null), [t, n] = C(0);
  return R(() => e.current ? Sa(e.current, n) : void 0, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    ref: e,
    "aria-hidden": !0,
    className: "pointer-events-none absolute top-0 h-0",
    style: {
      insetInlineStart: Mt,
      insetInlineEnd: Mt
    }
  }), Tw.map((o) => /* @__PURE__ */ i(Dw, {
    row: o,
    length: t
  }, o))] });
}
const Lw = {
  start: null,
  middle: null,
  end: null
}, Rw = (e, t) => e === t || e !== null && t !== null && Math.abs(e.width - t.width) <= 0.5 && Math.abs(e.height - t.height) <= 0.5;
function Dw({ row: e, length: t }) {
  const { data: n } = it(), o = vw[e], [r, a] = C(Lw), s = Ze((d, c) => a((p) => Rw(p[d], c) ? p : {
    ...p,
    [d]: c
  }), []), l = (e === "sides" ? _w : ww)({
    length: t,
    gap: Cw,
    ...r
  });
  return /* @__PURE__ */ i(D, { children: Ew.map((d) => {
    const c = o[d];
    return c === null ? null : /* @__PURE__ */ i($w, {
      row: e,
      slot: d,
      position: c,
      stack: Ku(n, c),
      spot: l[d],
      onColumn: s
    }, c);
  }) });
}
function $w({ row: e, slot: t, position: n, stack: o, spot: r, onColumn: a }) {
  const s = di(o), l = S(null), [d, c] = C(0), [p, f] = C(() => /* @__PURE__ */ new Map()), u = Ze((h, y) => f((b) => {
    const v = b.get(h);
    if (y === null ? v === void 0 : v !== void 0 && Math.abs(v - y) <= 0.5) return b;
    const _ = new Map(b);
    return y === null ? _.delete(h) : _.set(h, y), _;
  }), []), m = o.length > 0;
  R(() => m && l.current ? Bf(l.current, c) : void 0, [m]);
  const g = Math.max(0, ...p.values());
  return R(() => {
    a(t, g > 0 ? {
      width: g,
      height: d
    } : null);
  }, [
    a,
    t,
    g,
    d
  ]), R(() => () => a(t, null), [a, t]), m ? /* @__PURE__ */ i("div", {
    "data-float": n,
    className: "pointer-events-none absolute",
    style: {
      ...Nw[e],
      insetInlineStart: Mt + r.insetStart,
      insetInlineEnd: Mt + r.insetEnd,
      [Aw(e, t)]: r.offset
    },
    children: /* @__PURE__ */ i("div", {
      ref: l,
      className: `flex gap-2 ${e === "bottom" ? "flex-col-reverse" : "flex-col"}`,
      children: /* @__PURE__ */ i(au.Provider, {
        value: u,
        children: s.map((h) => /* @__PURE__ */ i(Pw, {
          id: h,
          position: n
        }, h))
      })
    })
  }) : null;
}
function zw({ id: e }) {
  const t = it().bar(e), n = ci(t);
  return !t || !n ? null : /* @__PURE__ */ i(Wn, {
    value: "top",
    children: /* @__PURE__ */ i("div", {
      part: ar(e),
      "data-bar": e,
      className: "border-border-subtle flex shrink-0 items-center border-b p-2",
      children: /* @__PURE__ */ i(oi, {
        bar: t,
        gap: 4,
        className: "w-full"
      })
    })
  });
}
function Fw({ panel: e }) {
  const { data: t } = it();
  return /* @__PURE__ */ i(D, { children: di(F(() => Hu(t, e), [t, e])).map((n) => /* @__PURE__ */ i(zw, { id: n }, n)) });
}
const Bw = (e) => qa(e, `font "${e.key}"`);
function Kw() {
  const e = ut(), t = Zv();
  return T(() => {
    if (!t.length) return;
    if (!Rl(e.engine)) {
      console.warn("[embedpdf] the `fonts` setting is ignored: only a local engine takes an app’s fonts. A cloud engine’s fonts are its server’s.");
      return;
    }
    const n = e.engine.fonts;
    let o = !1;
    const r = t.map((a) => Bw(a));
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
const iu = [];
function ge(e, { shownWhile: t, prefetch: n = !0 } = {}) {
  let o = null;
  const r = () => o ?? (o = e().catch((l) => {
    throw o = null, l;
  }));
  n && iu.push(r);
  const a = pc(async () => ({ default: await r() })), s = (l) => /* @__PURE__ */ i(On, {
    fallback: null,
    children: /* @__PURE__ */ i(a, { ...l })
  });
  return t ? function(d) {
    return t() ? /* @__PURE__ */ i(s, { ...d }) : null;
  } : s;
}
const Hw = 1e4, Uw = 1e3;
function jw(e) {
  if (typeof requestIdleCallback == "function") {
    const n = requestIdleCallback(e, { timeout: Hw });
    return () => cancelIdleCallback(n);
  }
  const t = setTimeout(e, Uw);
  return () => clearTimeout(t);
}
let _n = "not-yet";
function Gw() {
  if (_n !== "not-yet") return () => {
  };
  _n = "running";
  const e = [...iu];
  let t = () => {
  }, n = !1;
  const o = () => {
    const r = e.shift();
    if (!n) {
      if (!r) {
        _n = "done";
        return;
      }
      t = jw(() => {
        r().catch(() => {
        }).finally(o);
      });
    }
  };
  return o(), () => {
    n = !0, t(), _n === "running" && (_n = "not-yet");
  };
}
function Ww() {
  return T(() => Gw(), []), null;
}
function Vw({ cmd: e, run: t, emphasis: n }) {
  const o = we(Qt(e)), r = (a) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? a : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? a : void 0,
    "aria-label": e.label,
    part: Pe(a, n),
    className: Fe(a, e.enabled, n),
    children: e.icon && /* @__PURE__ */ i(Y, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: an(e.icon)
    })
  }), o.element] });
  return e.menu ? /* @__PURE__ */ i(or, {
    menuId: e.menu,
    children: r
  }) : r(e.active);
}
function ui({ bar: e, view: t, label: n }) {
  const o = F(() => Yd(e), [e]);
  return /* @__PURE__ */ i(Wn, {
    value: "selection",
    children: /* @__PURE__ */ i("div", {
      role: "toolbar",
      "aria-label": n,
      part: ar(e.id),
      className: "border-border-subtle bg-elevated flex items-center gap-1 rounded-lg border p-1 shadow-xl",
      children: t.groups.map((r, a) => /* @__PURE__ */ i(D, { children: [a > 0 && /* @__PURE__ */ i("span", {
        "aria-hidden": !0,
        className: "bg-border h-5 w-px"
      }), r.commands.map((s) => /* @__PURE__ */ i(Vw, {
        cmd: s,
        run: () => t.execute(s.id),
        emphasis: o.has(s.id) ? "primary" : void 0
      }, s.id))] }, r.id))
    })
  });
}
const qw = ge(() => import("./link-editor-BQl5WwML-B1dAIjmN.js").then((e) => e.LinkEditorCard));
function Yw() {
  const e = Q(), t = ja("annotation"), n = Xa(t), o = rt("link-editor"), r = Qg((a) => a.selected);
  return T(() => {
    !r.length && o.isOpen && o.close();
  }, [r.length, o.isOpen]), !t || !n ? null : /* @__PURE__ */ i(nb, {
    placement: "bottom",
    gap: 15,
    children: o.isOpen ? /* @__PURE__ */ i(qw, { onClose: o.close }) : /* @__PURE__ */ i(ui, {
      bar: t,
      view: n,
      label: e("commands.annotate.strip")
    })
  });
}
function Xw() {
  const e = xe(), { unlock: t, close: n } = $a(), o = Jo((g) => g.documents), r = Q(), [a, s] = C(""), [l, d] = C(!1), [c, p] = C(!1), f = o.find((g) => g.id === e);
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
              children: /* @__PURE__ */ i(Y, {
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
          children: [/* @__PURE__ */ i(Y, {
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
function ta(e) {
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
function Zw() {
  const e = xe(), { close: t, retry: n } = $a(), o = Jo((s) => s.documents), r = Q(), a = o.find((s) => s.id === e);
  return !e || !a ? null : /* @__PURE__ */ i("div", {
    className: "bg-app flex h-full w-full items-center justify-center p-8",
    children: /* @__PURE__ */ i("div", {
      role: "alert",
      className: "bg-surface border-border flex max-w-sm flex-col items-center rounded-xl border p-6 text-center shadow-lg",
      children: [
        /* @__PURE__ */ i("div", {
          className: "mb-4 rounded-full bg-red-500/10 p-4",
          children: /* @__PURE__ */ i(Y, {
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
          children: r(ta(a.error))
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
function Jw({ className: e, children: t }) {
  const n = Q(), o = Me(), r = Oe(Vr), a = r.visible && r.enabled, s = S(0), [l, d] = C(!1), c = (f) => a && Uc(f.dataTransfer), p = () => {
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
      const u = Array.from(f.dataTransfer.files).filter(Ha);
      if (u.length === 0) return;
      const m = { files: u };
      o.execute(Vr, { args: m }).catch(() => {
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
function Qw() {
  const e = rt(Vc);
  return e.isOpen ? /* @__PURE__ */ i(e2, { onClose: e.close }) : null;
}
function e2({ onClose: e }) {
  const t = Q(), n = nt(), o = te(dt), r = rn((f) => f.currentPageIndex + 1), a = rn((f) => f.pageCount), [s, l] = C(() => String(r)), d = () => {
    const f = Number.parseInt(s, 10);
    Number.isFinite(f) && a > 0 && o?.goToPage(Math.min(Math.max(f, 1), a) - 1), e();
  }, [c, p = ""] = t("pageNumber.page", { params: {
    current: "",
    total: a
  } }).split("");
  return /* @__PURE__ */ i(ri, {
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
function su({ small: e = !1 }) {
  const t = Q(), n = Be(), { status: o, slow: r } = Dg(), a = o === "loading" && r;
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
const Ir = {
  initial: 288,
  min: 200,
  max: 640
}, t2 = {
  compact: "sheet",
  medium: "overlay",
  expanded: "dock"
};
function lu(e, t) {
  return (t === void 0 ? void 0 : Uu(t)[e]) ?? t2[e];
}
function pi(e) {
  const t = e === void 0 ? {} : Gu(e), n = t.max ?? Ir.max, o = Math.min(t.min ?? Ir.min, n);
  return {
    initial: t.initial ?? Ir.initial,
    min: o,
    max: n
  };
}
function fi(e, t) {
  return Math.max(t.min, Math.min(t.max, Math.floor(e / 2)));
}
function sr(e, t, n) {
  const o = fi(t, n);
  return Math.round(Math.min(o, Math.max(n.min, e)));
}
function n2(e, t) {
  return Math.round(Math.max(0, Math.min(e, t - 48)));
}
function o2(e, t, n) {
  const o = Math.min(n.max, Math.max(n.min, e));
  return Math.round(Math.max(0, Math.min(o, t)));
}
const r2 = (e, t) => lu(e, t) === "dock";
function a2(e, t) {
  return e === "start" == (t === "ltr") ? 1 : -1;
}
function na(e, t, n) {
  return sr(e + t * a2(n.side, n.dir), n.viewerWidth, n.widths);
}
function i2(e, t, n, o) {
  const r = 16 * (n ? 4 : 1);
  return t === "ArrowRight" ? na(e, r, o) : t === "ArrowLeft" ? na(e, -r, o) : t === "Home" ? sr(o.widths.min, o.viewerWidth, o.widths) : t === "End" ? fi(o.viewerWidth, o.widths) : null;
}
function s2(e) {
  const { size: t } = pt(), n = lu(t, e.present);
  return n === "sheet" ? /* @__PURE__ */ i(p2, { ...e }) : n === "overlay" ? /* @__PURE__ */ i(u2, { ...e }) : /* @__PURE__ */ i(c2, { ...e });
}
function mi({ title: e, header: t, onClose: n }) {
  const o = Q();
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
    }), n && /* @__PURE__ */ i(Vn, {
      content: { label: o("panel.close") },
      children: (r) => /* @__PURE__ */ i("button", {
        ...r,
        type: "button",
        onClick: n,
        "aria-label": o("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-7 w-7 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(Y, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
const ol = /* @__PURE__ */ new WeakMap();
function l2(e) {
  let t = ol.get(e);
  return t || (t = /* @__PURE__ */ new Map(), ol.set(e, t)), t;
}
function hi(e, t) {
  const n = l2(ut()), [, o] = Tt((s) => s + 1, 0);
  return [n.get(e) ?? t.initial, (s) => {
    n.get(e) !== s && (n.set(e, s), o());
  }];
}
function c2({ id: e, side: t, width: n, resizable: o = !0, closable: r = !0, title: a, onClose: s, header: l, bars: d, children: c }) {
  const p = pt(), f = nt(), u = pi(n), [m, g] = hi(e, u), h = sr(m, p.width, u), y = Qc(), b = {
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
      /* @__PURE__ */ i(mi, {
        title: a,
        header: l,
        onClose: r ? s : void 0
      }),
      d,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: c
      }),
      o && /* @__PURE__ */ i(cu, {
        regionId: f,
        edge: b,
        title: a,
        width: h,
        onWidth: g,
        onResized: (v) => y({
          id: e,
          width: v
        })
      })
    ]
  });
}
function cu({ regionId: e, edge: t, title: n, width: o, onWidth: r, onResized: a }) {
  const s = Q(), l = S(null), d = (f) => {
    f.pointerType === "mouse" && f.button !== 0 || (f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId), l.current = {
      pointerId: f.pointerId,
      startX: f.clientX,
      startWidth: o,
      width: o
    });
  }, c = (f) => {
    const u = l.current;
    !u || u.pointerId !== f.pointerId || (u.width = na(u.startWidth, f.clientX - u.startX, t), r(u.width));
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
    "aria-valuemax": fi(t.viewerWidth, t.widths),
    tabIndex: 0,
    "data-epdf-panel-edge": "",
    className: `focus-visible:bg-accent/40 hover:bg-accent/20 absolute inset-y-0 z-10 w-2 cursor-col-resize touch-none outline-none transition-colors ${t.side === "start" ? "-end-1" : "-start-1"}`,
    onPointerDown: d,
    onPointerMove: c,
    onPointerUp: p,
    onPointerCancel: p,
    onKeyDown: (f) => {
      const u = i2(o, f.key, f.shiftKey, t);
      u !== null && (f.preventDefault(), u !== o && (r(u), a(u)));
    }
  });
}
const d2 = {
  start: "start-0 border-e starting:-translate-x-full rtl:starting:translate-x-full",
  end: "end-0 border-s starting:translate-x-full rtl:starting:-translate-x-full"
};
function u2({ id: e, side: t, width: n, resizable: o = !0, title: r, onClose: a, header: s, bars: l, list: d, children: c }) {
  const p = pt(), f = nt(), u = pi(n), [m, g] = hi(e, u), h = sr(m, p.width, u), y = Qc(), b = {
    side: t,
    dir: p.dir,
    viewerWidth: p.width,
    widths: u
  }, v = S(null), _ = S(a);
  return _.current = a, R(() => {
    const k = v.current;
    if (!k) return;
    const M = nr(k, {
      onEscape: () => _.current(),
      trap: !1
    });
    return () => M.release();
  }, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    "aria-hidden": "true",
    "data-epdf-scrim": "",
    className: `absolute inset-0 z-30 ${Ya}`,
    onClick: () => _.current()
  }), /* @__PURE__ */ i("section", {
    ref: v,
    id: f,
    role: "dialog",
    "aria-label": r,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "overlay",
    className: `bg-surface border-border-subtle absolute inset-y-0 z-40 flex flex-col shadow-xl transition-[translate] duration-200 ease-out motion-reduce:transition-none ${d2[t]}`,
    style: { width: n2(h, p.width) },
    children: [
      /* @__PURE__ */ i(mi, {
        title: r,
        header: s,
        onClose: a
      }),
      l,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: /* @__PURE__ */ i(Sd, {
          value: d ? () => _.current() : () => {
          },
          children: c
        })
      }),
      o && /* @__PURE__ */ i(cu, {
        regionId: f,
        edge: b,
        title: r,
        width: h,
        onWidth: g,
        onResized: (k) => y({
          id: e,
          width: k
        })
      })
    ]
  })] });
}
function p2({ id: e, width: t, title: n, onClose: o, header: r, bars: a, list: s, children: l }) {
  const d = pt(), c = pi(t), [p] = hi(e, c);
  return /* @__PURE__ */ i(Md, {
    label: n,
    onClose: o,
    size: "panel",
    width: d.size === "compact" ? void 0 : o2(p, d.width, c),
    list: s,
    part: "panel",
    data: {
      "epdf-panel": e,
      present: "sheet"
    },
    header: /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(mi, {
      title: n,
      header: r,
      onClose: o
    }), a] }),
    children: l
  });
}
function f2({ id: e, side: t, title: n, onClose: o, children: r }) {
  const a = Q(), { size: s } = pt(), l = S(null), d = S(o);
  return d.current = o, R(() => {
    const c = l.current;
    if (!c) return;
    const p = nr(c, {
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
    }), /* @__PURE__ */ i(Vn, {
      content: { label: a("panel.close") },
      children: (c) => /* @__PURE__ */ i("button", {
        ...c,
        type: "button",
        onClick: o,
        "aria-label": a("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-8 w-8 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(Y, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
function m2({ id: e, title: t, panels: n }) {
  const o = Q(), [r, a] = C(!1), s = we({ label: o("panels.switch") });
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
        }), /* @__PURE__ */ i(Y, {
          name: "chevronDown",
          size: 16,
          className: "text-fg-muted shrink-0"
        })]
      }),
      s.element,
      r && /* @__PURE__ */ i(qn, {
        onClose: () => a(!1),
        children: /* @__PURE__ */ i("div", {
          className: "min-w-48 p-1",
          children: n.map((l) => /* @__PURE__ */ i(h2, {
            panel: l,
            current: l === e,
            onPicked: () => a(!1)
          }, l))
        })
      })
    ]
  });
}
function h2({ panel: e, current: t, onPicked: n }) {
  const o = Oe(Pt(e));
  return o.visible ? /* @__PURE__ */ i(Yn, {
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
const co = 2;
function du(e) {
  const t = e[0];
  return t ? Math.max(1, e.filter((n) => Math.abs(n.y - t.y) < 1).length) : 1;
}
function rl(e, t, n) {
  const o = Math.max(e.x - t, 0, t - (e.x + e.width)), r = Math.max(e.y - n, 0, n - (e.y + e.height));
  return Math.hypot(o, r);
}
function g2(e, t, n) {
  const o = e.filter((l) => !t.has(l)), r = "before" in n ? n.before : n.after, a = o.indexOf(r) + ("after" in n ? 1 : 0), s = e.filter((l) => t.has(l));
  return [
    ...o.slice(0, a),
    ...s,
    ...o.slice(a)
  ];
}
function b2(e, t, n, o, r) {
  let a = null;
  for (const p of e) (!a || rl(p, t.x, t.y) < rl(a, t.x, t.y)) && (a = p);
  if (!a || r.has(a.page)) return null;
  const s = du(e) > 1, l = s ? t.x < a.x + a.width / 2 : t.y < a.y + a.height / 2, d = l ? { before: a.page } : { after: a.page };
  if (r.size > 0 && g2(o, r, d).every((p, f) => p === o[f]))
    return null;
  const c = n.gap / 2;
  return {
    position: d,
    line: s ? {
      x: (l ? a.x - c : a.x + a.width + c) - co / 2,
      y: a.y,
      width: co,
      height: a.height
    } : {
      x: a.x,
      y: (l ? a.y - c : a.y + a.height + n.band + c) - co / 2,
      width: a.width,
      height: co
    }
  };
}
function v2(e, t, n) {
  const o = e.flatMap((r, a) => t.has(r) ? [a] : []);
  if (o.length === 0) return null;
  if (n < 0) {
    for (let r = o[0] - 1; r >= 0; r -= 1) if (!t.has(e[r])) return { before: e[r] };
    return null;
  }
  for (let r = o[o.length - 1] + 1; r < e.length; r += 1) if (!t.has(e[r])) return { after: e[r] };
  return null;
}
const y2 = 4, w2 = 450, al = 28, _2 = 16;
function il(e) {
  return e.listVisiblePages().map((t) => ({
    page: t.ref.objectNumber,
    x: t.screenX,
    y: t.screenY,
    width: t.transform.viewWidth,
    height: t.transform.viewHeight
  }));
}
const Lr = (e) => "before" in e ? { before: xo(e.before) } : { after: xo(e.after) };
function x2() {
  const e = Q(), t = nt(), n = ls(), o = ls(Tn), r = rn((w) => w.currentPageIndex), a = wg(), s = jg(), l = Gg((w) => w.selected), d = Me(), c = Oe("page:insert-file"), p = Oe("page:insert-blank"), f = p.visible && p.enabled, u = K0(), m = S(null), [g, h] = C(null), [y, b] = C(null), [v, _] = C(!1), [k, M] = C(null), x = S(null);
  x.current = k;
  const [O, P] = C(null), E = S(null), z = S(!1), B = a.map((w) => w.ref.objectNumber), W = (w) => w === null ? -1 : B.indexOf(w), oe = new Set(l.map((w) => w.objectNumber)), I = W(g) >= 0 ? W(g) : r;
  T(() => o.reveal(r), [r, o]);
  const Z = rn((w) => w.pageCount, Tn), Le = l[l.length - 1]?.objectNumber ?? null, Re = Le === null ? -1 : B.indexOf(Le);
  T(() => {
    Re >= 0 && Re < Z && o.reveal(Re);
  }, [
    Re,
    Z,
    o
  ]);
  const me = () => {
    const { gap: w, pageFrame: K } = o.getSettings();
    return {
      gap: typeof w == "object" && w !== null && "px" in w ? w.px : _2,
      band: K.bottom
    };
  }, mn = (w, K) => {
    const V = m.current?.getBoundingClientRect();
    return V ? {
      x: w - V.left,
      y: K - V.top
    } : null;
  }, ft = (w, K, V) => {
    const ae = mn(w, K);
    return ae ? b2(il(o), ae, me(), B, V) : null;
  }, N = (w) => {
    n.goToPage(w), u();
  }, re = (w) => s.select(w), ke = (w, K, V) => {
    if (z.current) {
      z.current = !1;
      return;
    }
    const ae = w.objectNumber;
    if (h(ae), f && (V.metaKey || V.ctrlKey)) {
      re(oe.has(ae) ? l.filter((j) => j.objectNumber !== ae) : [...l, w]), b(ae);
      return;
    }
    if (f && V.shiftKey && W(y) >= 0) {
      const j = W(y), [ue, J] = j < K ? [j, K] : [K, j];
      re(a.slice(ue, J + 1).map((ur) => ur.ref));
      return;
    }
    b(ae), f && re([w]), N(K);
  }, Ce = (w) => {
    h(w.objectNumber), oe.has(w.objectNumber) || re([w]);
  }, je = (w) => m.current?.querySelector(`[data-epdf-page-menu="${w}"] button`)?.click(), mt = () => {
    E.current !== null && clearTimeout(E.current), E.current = null;
  }, cr = (w, K) => {
    if (!f || K.button !== 0 || K.target.closest("[data-epdf-page-menu]")) return;
    const V = w.objectNumber, ae = oe.has(V) ? oe : /* @__PURE__ */ new Set([V]);
    M({
      pointerId: K.pointerId,
      startX: K.clientX,
      startY: K.clientY,
      page: V,
      moving: ae,
      held: !1,
      active: !1,
      drop: null
    }), K.pointerType !== "mouse" && (E.current = setTimeout(() => {
      const j = x.current;
      j && !j.active && M({
        ...j,
        held: !0
      });
    }, w2));
  }, jt = k?.active === !0, Xn = k !== null;
  T(() => {
    if (!Xn) return;
    const w = (j) => {
      const ue = x.current;
      if (!ue || j.pointerId !== ue.pointerId) return;
      if (!ue.active) {
        if (Math.hypot(j.clientX - ue.startX, j.clientY - ue.startY) <= y2) return;
        if (j.pointerType !== "mouse" && !ue.held) {
          mt(), M(null);
          return;
        }
      }
      const J = m.current?.getBoundingClientRect();
      J && j.clientY < J.top + al ? o.scrollBy({ top: -8 }) : J && j.clientY > J.bottom - al && o.scrollBy({ top: 8 }), M({
        ...ue,
        active: !0,
        drop: ft(j.clientX, j.clientY, ue.moving)
      });
    }, K = (j, ue) => {
      mt();
      const J = x.current;
      if (!J || j.pointerId !== J.pointerId) return;
      if (M(null), !J.active) {
        J.held && ue && (z.current = !0, Ce(xo(J.page)), je(J.page));
        return;
      }
      if (z.current = !0, setTimeout(() => {
        z.current = !1;
      }, 0), !ue || !J.drop) return;
      const ur = a.filter((pr) => J.moving.has(pr.ref.objectNumber));
      s.reorder(ur.map((pr) => pr.ref), Lr(J.drop.position)).catch(() => {
      });
    }, V = (j) => K(j, !0), ae = (j) => K(j, !1);
    return window.addEventListener("pointermove", w), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", ae), () => {
      window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", ae);
    };
  }), T(() => {
    if (!jt) return;
    const w = (K) => K.preventDefault();
    return document.addEventListener("touchmove", w, { passive: !1 }), () => document.removeEventListener("touchmove", w);
  }, [jt]), T(() => mt, []);
  const Ke = (w) => f && c.visible && c.enabled && Uc(w.dataTransfer), hn = (w) => {
    Ke(w) && (w.preventDefault(), w.stopPropagation(), w.dataTransfer.dropEffect = "copy", P(ft(w.clientX, w.clientY, /* @__PURE__ */ new Set())));
  }, ku = (w) => {
    if (!Ke(w)) return;
    w.stopPropagation();
    const K = w.relatedTarget;
    (!K || !m.current?.contains(K)) && P(null);
  }, Su = (w) => {
    if (!Ke(w)) return;
    w.preventDefault(), w.stopPropagation();
    const K = ft(w.clientX, w.clientY, /* @__PURE__ */ new Set());
    P(null);
    const V = Array.from(w.dataTransfer.files).filter(Ha);
    if (V.length === 0) return;
    const ae = {
      files: V,
      ...K ? { position: Lr(K.position) } : {}
    };
    d.execute("page:insert-file", { args: ae }).catch(() => {
    });
  }, _i = (w, K) => {
    const V = a[w];
    if (V) {
      if (h(V.ref.objectNumber), o.reveal(w), !f) {
        n.goToPage(w);
        return;
      }
      if (K && W(y) >= 0) {
        const ae = W(y), [j, ue] = ae < w ? [ae, w] : [w, ae];
        re(a.slice(j, ue + 1).map((J) => J.ref));
        return;
      }
      b(V.ref.objectNumber), re([V.ref]), n.goToPage(w);
    }
  }, Mu = (w) => {
    if (w.target !== w.currentTarget || a.length === 0) return;
    _(!0);
    const K = du(il(o)), V = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -K,
      ArrowDown: K
    }[w.key], ae = w.metaKey || w.ctrlKey;
    if (V !== void 0 && w.altKey && f) {
      w.preventDefault();
      const j = v2(B, oe, V < 0 ? -1 : 1), ue = a.filter((J) => oe.has(J.ref.objectNumber));
      j && ue.length > 0 && s.reorder(ue.map((J) => J.ref), Lr(j)).catch(() => {
      });
      return;
    }
    if (V !== void 0) {
      w.preventDefault(), _i(Math.max(0, Math.min(a.length - 1, I + V)), w.shiftKey);
      return;
    }
    switch (w.key) {
      case "Home":
      case "End":
        w.preventDefault(), _i(w.key === "Home" ? 0 : a.length - 1, w.shiftKey);
        return;
      case "Enter":
        w.preventDefault(), N(I);
        return;
      case " ": {
        if (!f) return;
        w.preventDefault();
        const j = a[I];
        if (!j) return;
        const ue = j.ref.objectNumber;
        b(ue), re(oe.has(ue) ? l.filter((J) => J.objectNumber !== ue) : [...l, j.ref]);
        return;
      }
      case "Delete":
      case "Backspace":
        if (!f) return;
        w.preventDefault(), d.execute("page:delete").catch(() => {
        });
        return;
      case "a":
      case "A":
        if (!ae || !f) return;
        w.preventDefault(), d.execute("page:select-all").catch(() => {
        });
        return;
    }
  }, dr = a[I]?.ref ?? null, gn = jt ? k.drop : O;
  return /* @__PURE__ */ i("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: /* @__PURE__ */ i("div", {
      ref: m,
      role: "listbox",
      "aria-label": e("panels.thumbnails"),
      "aria-multiselectable": f || void 0,
      tabIndex: 0,
      "aria-activedescendant": v && dr ? `${t}-${dr.objectNumber}` : void 0,
      onKeyDown: Mu,
      onFocus: (w) => w.target === w.currentTarget && _(w.currentTarget.matches(":focus-visible")),
      onBlur: (w) => w.target === w.currentTarget && _(!1),
      onDragEnter: hn,
      onDragOver: hn,
      onDragLeave: ku,
      onDrop: Su,
      className: "focus-visible:ring-accent relative flex min-h-0 flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset",
      children: /* @__PURE__ */ i(Mc, {
        token: Tn,
        className: "flex-1",
        style: { position: "relative" },
        overlay: /* @__PURE__ */ i(D, { children: [gn && /* @__PURE__ */ i("div", {
          "aria-hidden": !0,
          className: "bg-accent pointer-events-none absolute rounded-full",
          style: {
            left: gn.line.x,
            top: gn.line.y,
            width: gn.line.width,
            height: gn.line.height
          }
        }), /* @__PURE__ */ i(Wr, { axis: "y" })] }),
        pageChrome: (w) => {
          const K = w.ref.objectNumber, V = f && oe.has(K), ae = w.pageIndex === r, j = v && dr?.objectNumber === K, ue = jt && k.moving.has(K);
          return /* @__PURE__ */ i("div", {
            className: "group",
            style: {
              position: "absolute",
              inset: 0
            },
            children: [
              /* @__PURE__ */ i(vd, {
                label: e("thumbnails.page", { params: { page: w.pageIndex + 1 } }),
                id: `${t}-${K}`,
                role: "option",
                "aria-selected": f ? V : ae,
                "aria-current": ae ? "page" : void 0,
                tabIndex: -1,
                onClick: (J) => ke(w.ref, w.pageIndex, J),
                onPointerDown: (J) => cr(w.ref, J),
                onContextMenu: (J) => {
                  f && (J.preventDefault(), Ce(w.ref), je(K));
                },
                className: `box-border cursor-pointer touch-manipulation rounded ${V || ae ? "border-accent border-2" : "border-border-subtle border"} ${ae ? "ring-accent-light ring-2" : ""} ${V ? "bg-accent/10" : ""} ${j ? "outline-accent outline outline-2 outline-offset-2" : ""} ${ue ? "bg-surface/60" : ""}`,
                style: {
                  position: "absolute",
                  top: w.frame.top,
                  left: w.frame.left,
                  right: w.frame.right,
                  bottom: w.frame.bottom
                }
              }),
              f && /* @__PURE__ */ i("span", {
                "data-epdf-page-menu": K,
                onClick: (J) => J.stopPropagation(),
                onPointerDownCapture: () => Ce(w.ref),
                className: `bg-elevated absolute rounded shadow-sm ${V || j ? "" : "opacity-0 focus-within:opacity-100 group-hover:opacity-100"}`,
                style: {
                  top: w.frame.top + 4,
                  right: w.frame.right + 4
                },
                children: /* @__PURE__ */ i(k2, {})
              }),
              /* @__PURE__ */ i("div", {
                style: {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: w.frame.bottom,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "var(--epdf-text-muted)",
                  pointerEvents: "none"
                },
                children: w.pageIndex + 1
              })
            ]
          });
        },
        children: () => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(Pc, { thumbnail: !0 }), /* @__PURE__ */ i(su, { small: !0 })] })
      })
    })
  });
}
function k2() {
  const e = Oe("menu:page");
  return e.visible ? /* @__PURE__ */ i(ir, {
    cmd: e,
    variant: "icon",
    run: () => void e.run()
  }) : null;
}
const S2 = ge(() => import("./search-panel-kMZ3F2Zq-DHlT7mHF.js").then((e) => e.SearchPanel)), M2 = ge(() => import("./search-panel-kMZ3F2Zq-DHlT7mHF.js").then((e) => e.FindBar)), O2 = ge(() => import("./comments-panel-BsRfEpST-3qhM7KH9.js").then((e) => e.CommentsPanel)), P2 = ge(() => import("./measurement-6M_KEsFK-D6bHYcZh.js").then((e) => e.MeasurementSection)), C2 = ge(() => import("./annotation-style-BZv7nj7j-BZKa5SfW.js").then((e) => e.AnnotationStylePanel)), T2 = ge(() => import("./stamps-panel-BfRJ9uBl-DRt3sxZ1.js").then((e) => e.StampsPanel)), E2 = ge(() => import("./signatures-panel-PJS7N2zn-BaTFscBU.js").then((e) => e.SignaturesPanel)), N2 = ge(() => import("./redaction-panel-Djm12Ydh-C4YYoSAK.js").then((e) => e.RedactionPanel)), A2 = ge(() => import("./outline-panel-MiFGFZSI-DCEnLElw.js").then((e) => e.OutlinePanel)), I2 = ge(() => import("./attachments-panel-QqREJp2o-Cb83Y7o-.js").then((e) => e.AttachmentsPanel)), L2 = ge(() => import("./form-design-panel-oe-ot2Se-DH1NSG-k.js").then((e) => e.FormDesignPanel)), uu = /* @__PURE__ */ new Map([
  ["thumbnails", {
    draw: () => /* @__PURE__ */ i(x2, {}),
    list: !0
  }],
  ["outline", {
    draw: (e) => /* @__PURE__ */ i(A2, {}, e ?? "none"),
    list: !0,
    scope: h1
  }],
  ["attachments", {
    draw: (e) => /* @__PURE__ */ i(I2, {}, e ?? "none"),
    list: !0
  }],
  ["search", {
    draw: (e) => /* @__PURE__ */ i(S2, {}, e ?? "none"),
    list: !0,
    bar: {
      when: (e, t) => e.tryCapability(cn, t ?? void 0)?.canSearch({ snippets: !0 }) === !1,
      draw: (e) => /* @__PURE__ */ i(M2, {}, e ?? "none")
    }
  }],
  ["comments", { draw: (e) => /* @__PURE__ */ i(O2, {}, e ?? "none") }],
  ["measurement", { draw: (e) => /* @__PURE__ */ i(P2, {}, e ?? "none") }],
  ["style", { draw: () => /* @__PURE__ */ i(C2, {}) }],
  ["stamps", { draw: () => /* @__PURE__ */ i(T2, {}) }],
  ["signatures", { draw: () => /* @__PURE__ */ i(E2, {}) }],
  ["redaction", { draw: () => /* @__PURE__ */ i(N2, {}) }],
  ["form-design", { draw: (e) => /* @__PURE__ */ i(L2, {}, e ?? "none") }]
]), R2 = [], uo = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]), D2 = (e, t) => uo(e.shown, t.shown) && uo(e.off, t.off) && uo(e.open, t.open) && uo(e.bars, t.bars), sl = /* @__PURE__ */ new WeakMap();
function $2(e, t) {
  let n = sl.get(e);
  return n || (n = {
    start: /* @__PURE__ */ new Set(),
    end: /* @__PURE__ */ new Set()
  }, sl.set(e, n)), n[t];
}
function ll({ side: e }) {
  const { data: t, env: n } = it(), o = Me(), r = te(H), a = xe(), s = F(() => Jy(t, e), [t, e]), { shown: l, off: d, open: c, bars: p } = de((u) => {
    const m = (g) => o.resolveCommand(Pt(g), a ?? void 0)?.visible;
    return {
      shown: s.filter((g) => m(g) === !0),
      off: s.filter((g) => m(g) === !1),
      open: r ? s.filter((g) => r.isOpen(g)) : R2,
      bars: s.filter((g) => uu.get(g)?.bar?.when(u, a) === !0)
    };
  }, D2);
  ev((u) => u.onSurfaceOpened, (u) => {
    if (!(!r || !s.includes(u.id)))
      for (const m of s) m !== u.id && r.isOpen(m) && r.close(m);
  });
  const f = c.find((u) => l.includes(u)) ?? null;
  return R(() => {
    if (!r) return;
    for (const h of c) h !== f && (f !== null || d.includes(h)) && r.close(h);
    if (n === Ua) return;
    const u = t.panels ?? {}, m = $2(r, e), g = Qy(u, {
      ids: s,
      shown: l,
      current: f,
      docks: (h) => r2(n.size, u[h]?.present) && !p.includes(h)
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
  ]), f === null ? null : /* @__PURE__ */ i(z2, {
    id: f,
    side: e,
    siblings: l
  }, f);
}
function z2({ id: e, side: t, siblings: n }) {
  const o = it().data.panels?.[e], r = Me(), a = te(H), s = xe(), l = uu.get(e), d = de((f) => l?.bar?.when(f, s) === !0), c = de(() => r.resolveCommand(Pt(e), s ?? void 0)?.label ?? null);
  if (!o) return null;
  const p = c ?? o.title ?? e;
  return d ? /* @__PURE__ */ i(f2, {
    id: e,
    side: t,
    title: p,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.bar?.draw(s)
    })
  }) : /* @__PURE__ */ i(l?.scope ?? D, { children: /* @__PURE__ */ i(s2, {
    id: e,
    side: t,
    present: o.present,
    width: o.width,
    resizable: o.resizable,
    closable: o.closable !== !1,
    title: p,
    header: n.length > 1 ? /* @__PURE__ */ i(m2, {
      id: e,
      title: p,
      panels: n
    }) : void 0,
    bars: /* @__PURE__ */ i(Fw, { panel: e }),
    list: l?.list,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.draw(s)
    })
  }) });
}
function F2() {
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
const Rr = /* @__PURE__ */ new WeakSet();
function B2(e, t) {
  const { visible: n, enabled: o } = t;
  R(() => {
    !n && !e.hidden ? (e.hidden = !0, Rr.add(e)) : n && Rr.has(e) && (e.hidden = !1, Rr.delete(e)), o ? e.removeAttribute("aria-disabled") : e.setAttribute("aria-disabled", "true");
  }, [
    e,
    n,
    o
  ]);
}
function pu({ icon: e, label: t }) {
  return e ? /* @__PURE__ */ i(Y, {
    name: e,
    size: 20
  }) : /* @__PURE__ */ i("span", {
    className: "whitespace-nowrap px-1 text-sm",
    children: t
  });
}
function K2({ host: e, commandId: t, active: n }) {
  const o = Oe(t);
  return B2(e, o), o.visible ? /* @__PURE__ */ i(ir, {
    cmd: n ? {
      ...o,
      active: n
    } : o,
    variant: "icon",
    run: () => void o.run()
  }) : null;
}
function H2({ icon: e, label: t, active: n }) {
  const o = we(t ? {
    label: t,
    labelShown: !e
  } : null);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    "aria-label": t ?? void 0,
    "aria-pressed": n || void 0,
    part: Pe(n),
    className: Fe(n),
    children: /* @__PURE__ */ i(pu, {
      icon: e,
      label: t
    })
  }), o.element] });
}
function U2({ button: e }) {
  return e.command ? /* @__PURE__ */ i(K2, {
    host: e.host,
    commandId: e.command,
    active: e.active
  }) : /* @__PURE__ */ i(H2, {
    icon: e.icon,
    label: e.label,
    active: e.active
  });
}
const j2 = (e) => ({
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
function G2({ item: e, commandId: t, onPicked: n }) {
  const o = Oe(t);
  if (!o.visible) return null;
  const r = {
    ...o,
    label: e.label || o.label,
    icon: e.icon ?? o.icon,
    active: e.active || o.active
  };
  return /* @__PURE__ */ i(Yn, {
    command: r,
    choice: r.active ? "checkbox" : "none",
    onSelect: () => {
      o.run(), e.select(), n();
    }
  });
}
function W2({ menu: e }) {
  const [t, n] = C(!1), o = () => n(!1), r = we(e.label ? {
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
        className: Fe(t),
        onClick: () => n((a) => !a),
        children: /* @__PURE__ */ i(pu, {
          icon: e.icon,
          label: e.label
        })
      }),
      r.element,
      t && /* @__PURE__ */ i(qn, {
        onClose: o,
        children: /* @__PURE__ */ i("div", {
          className: "min-w-52 p-1",
          children: e.items.map((a, s) => a.command ? /* @__PURE__ */ i(G2, {
            item: a,
            commandId: a.command,
            onPicked: o
          }, s) : /* @__PURE__ */ i(Yn, {
            command: j2(a),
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
function V2({ icon: e }) {
  return e.icon ? /* @__PURE__ */ i(Y, {
    name: e.icon,
    size: e.size ?? 20,
    title: e.label ?? void 0,
    className: "block"
  }) : null;
}
const cl = /* @__PURE__ */ new WeakMap();
let q2 = 0;
const Y2 = (e) => {
  let t = cl.get(e);
  return t === void 0 && (t = q2++, cl.set(e, t)), t;
};
function X2({ components: e }) {
  const t = et(e.subscribe, e.list, e.list), n = Ld();
  return et(n.subscribe, n.version, n.version), /* @__PURE__ */ i(D, { children: t.map((o) => /* @__PURE__ */ i(D, { children: La(/* @__PURE__ */ i(Wn, {
    value: n.edgeOf(o.host),
    children: o.kind === "button" ? /* @__PURE__ */ i(U2, { button: o }) : o.kind === "menu" ? /* @__PURE__ */ i(W2, { menu: o }) : /* @__PURE__ */ i(V2, { icon: o })
  }), o.root) }, Y2(o.host))) });
}
const Z2 = 2500;
function J2() {
  const e = Q(), [t, n] = C(null), o = Ze((r) => n((a) => ({
    message: r,
    count: (a?.count ?? 0) + 1
  })), []);
  return T(() => {
    if (!t) return;
    const r = setTimeout(() => n(null), Z2);
    return () => clearTimeout(r);
  }, [t]), {
    onShortcutRefused: Ze((r, a) => o(a.message), [o]),
    onCopyRefused: Ze(() => o(e("commands.notAllowed.doc-text-copy", { fallback: "Copying isn't allowed" })), [o, e]),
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
function Q2() {
  return /* @__PURE__ */ i(ob, { children: ({ angle: e }) => /* @__PURE__ */ i("div", {
    className: "pointer-events-none whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs text-white",
    children: [e, "°"]
  }) });
}
const e_ = 12, t_ = 38;
function n_() {
  const e = Q(), { touch: t } = pt(), n = ja("selection"), o = Xa(n);
  return !n || !o ? null : /* @__PURE__ */ i(Xg, {
    placement: "bottom",
    gap: t ? t_ : e_,
    children: /* @__PURE__ */ i(ui, {
      bar: n,
      view: o,
      label: e("commands.selection.strip")
    })
  });
}
const o_ = 12;
function r_() {
  const e = Q(), t = ja("snapshot"), n = Xa(t);
  return !t || !n ? null : /* @__PURE__ */ i(Hg, {
    placement: "bottom",
    gap: o_,
    children: /* @__PURE__ */ i(ui, {
      bar: t,
      view: n,
      label: e("commands.snapshot.strip")
    })
  });
}
const dl = [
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
], ul = "shortcuts.other", a_ = /* @__PURE__ */ new Set([
  "selection",
  "annotation",
  "snapshot"
]), pl = (e) => e.split(":")[0] ?? e;
function i_(e, t) {
  const n = [...new Set(e.listShortcuts().map((r) => r.commandId))].flatMap((r) => {
    if (e.getRefusal(r, t)) return [];
    const a = e.resolveCommand(r, t);
    return !a || a.shortcuts.length === 0 ? [] : !a.visible && !a_.has(pl(r)) ? [] : [{
      commandId: r,
      label: a.label,
      shortcuts: a.shortcuts
    }];
  }), o = (r) => dl.find((a) => a.areas.includes(pl(r.commandId)))?.titleKey ?? ul;
  return [...dl.map((r) => r.titleKey), ul].map((r) => ({
    titleKey: r,
    rows: n.filter((a) => o(a) === r)
  })).filter((r) => r.rows.length > 0);
}
const s_ = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function l_() {
  const e = rt(qc);
  return e.isOpen ? /* @__PURE__ */ i(c_, { onClose: e.close }) : null;
}
function c_({ onClose: e }) {
  const t = Q(), n = nt(), o = Me(), r = xe() ?? void 0, a = de(() => i_(o, r), s_), s = Uo();
  return /* @__PURE__ */ i(ri, {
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
        }), /* @__PURE__ */ i(vd, {
          label: t("panel.close"),
          onClick: e,
          className: "text-fg-muted hover:bg-hover hover:text-fg grid h-7 w-7 place-items-center rounded-md",
          children: /* @__PURE__ */ i(Y, {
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
                children: _l(c, { isMac: s })
              }, c))
            })]
          }, d.commandId))
        })]
      }, l.titleKey))]
    })
  });
}
function d_() {
  return Wg((e) => e.status), Cc((e) => e.status), null;
}
function u_() {
  const e = Qb();
  return no((t) => t.onTargetChanged, (t) => {
    t.field && e.open("signatures");
  }), no((t) => t.onSignRequested, (t) => e.open("signature-sign", {
    exclusive: "modal",
    props: {
      field: t.field,
      mark: t.mark
    }
  })), no((t) => t.onInspectionRequested, (t) => e.open("signature-inspector", { props: { field: t.field } })), no((t) => t.onInvalidationPredicted, () => e.open("signatures")), null;
}
function p_() {
  const e = Vv(), t = Jo((n) => n.documents.some((o) => o.hasUnsavedChanges));
  return T(() => {
    if (!e || !t) return;
    const n = (o) => {
      o.preventDefault(), o.returnValue = "";
    };
    return window.addEventListener("beforeunload", n), () => window.removeEventListener("beforeunload", n);
  }, [e, t]), null;
}
function f_({ name: e, onCancel: t, onClose: n }) {
  const o = Q(), r = nt();
  return /* @__PURE__ */ i(ri, {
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
function m_({ visibility: e }) {
  const { setActive: t, close: n } = $a(), { documents: o, activeId: r } = Jo(), a = Q(), [s, l] = C(null);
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
            c.status === "locked" && /* @__PURE__ */ i(Y, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && c.openRequest && /* @__PURE__ */ i(Y, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && !c.openRequest && /* @__PURE__ */ i(Vn, {
              content: { label: a(ta(c.error)) },
              children: (u) => /* @__PURE__ */ i("span", {
                ...u,
                className: "flex flex-shrink-0",
                role: "img",
                "aria-label": a(ta(c.error)),
                children: /* @__PURE__ */ i(Y, {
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
              children: /* @__PURE__ */ i(Y, {
                name: "x",
                size: 14
              })
            })
          ]
        }, c.id);
      })
    }), s && /* @__PURE__ */ i(f_, {
      name: s.name,
      onCancel: () => l(null),
      onClose: () => {
        l(null), n(s.id);
      }
    })]
  });
}
const po = 40, fu = {
  x: 8,
  y: 28
}, yo = "#1a1a1a", En = "#ffffff", h_ = "#34a853";
function g_(e, t, n) {
  const o = rd(e, n);
  if (!o) return null;
  const r = [], a = [];
  for (const s of o) {
    const l = typeof s == "string" ? {
      d: s,
      fill: void 0,
      stroke: void 0
    } : s, d = l.fill === !0 ? yo : l.fill ? t?.[l.fill] : void 0, c = l.stroke ? t?.[l.stroke] ?? yo : l.fill ? "none" : yo;
    r.push(`<path d="${l.d}" fill="none" stroke="${En}" stroke-width="3.5"/>`);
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
const xn = (e, t, n, o) => `<line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${En}" stroke-width="3"/><line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${yo}" stroke-width="1.25"/>`;
function b_(e) {
  const { x: t, y: n } = fu;
  return e === "crosshair" ? xn(t, n - 6, t, n + 6) + xn(t - 6, n, t + 6, n) : e === "ibeam" ? xn(t, n - 6.5, t, n + 6.5) + xn(t - 2.5, n - 6.5, t + 2.5, n - 6.5) + xn(t - 2.5, n + 6.5, t + 2.5, n + 6.5) : `<circle cx="${t}" cy="${n}" r="7.5" fill="${h_}" stroke="${En}" stroke-width="1.5"/><line x1="${t}" y1="${n - 3.5}" x2="${t}" y2="${n + 3.5}" stroke="${En}" stroke-width="2"/><line x1="${t - 3.5}" y1="${n}" x2="${t + 3.5}" y2="${n}" stroke="${En}" stroke-width="2"/>`;
}
function v_(e, t, n, o) {
  const r = g_(t, n, o);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${po}" height="${po}" viewBox="0 0 ${po} ${po}" fill="none" stroke-linecap="round" stroke-linejoin="round">` + b_(e) + (r ? `<g transform="translate(17 3) scale(${(20 / 24).toFixed(4)})" stroke-width="2">${r}</g>` : "") + "</svg>";
}
const y_ = {
  crosshair: "crosshair",
  text: "ibeam",
  copy: "plus"
};
function w_() {
  const e = Vg((s) => s.activeToolId) ?? "pointer", t = yb(e), n = ed(), o = bb().tools.get(e)?.ghost ? void 0 : Zt[e], r = (s) => t[s] ?? void 0, a = o?.accent ? {
    primary: r(o.accent.primary),
    secondary: o.accent.secondary ? r(o.accent.secondary) : void 0
  } : void 0;
  return qg(o ? {
    toolId: e,
    cursors: Object.fromEntries(Object.entries(y_).map(([s, l]) => [s, {
      svg: v_(l, o.icon, a, n),
      hotspot: fu
    }]))
  } : null), null;
}
const __ = () => rt("redact-confirm").isOpen, x_ = () => Ob((e) => e.calibrationRequest !== null), k_ = () => rt("signature-sign").isOpen, S_ = () => rt("signature-maker").isOpen, M_ = () => rt("signature-inspector").isOpen, O_ = () => rt("print").isOpen, P_ = ge(() => import("./redact-confirm-C0AI8Tbt-DT3i-Pnr.js").then((e) => e.RedactConfirmModal), { shownWhile: __ }), C_ = ge(() => import("./measurement-6M_KEsFK-D6bHYcZh.js").then((e) => e.CalibrationDialog), { shownWhile: x_ }), T_ = ge(() => import("./sign-dialog-BZ-u3DaO-DFRpxK8Z.js").then((e) => e.SignDialog), { shownWhile: k_ }), E_ = ge(() => import("./signature-maker-Lp7uuutB-B23U6DTL.js").then((e) => e.SignatureMakerModal), { shownWhile: S_ }), N_ = ge(() => import("./signature-inspector-yw4iI31Z-CxtfaP6P.js").then((e) => e.SignatureInspector), { shownWhile: M_ }), A_ = ge(() => import("./print-dialog-Dcy7vbFZ-DiryU-C-.js").then((e) => e.PrintDialog), { shownWhile: O_ }), I_ = () => rt(jc).isOpen, fl = ge(() => import("./grant-prompt-Co4bzHaR-Cx4VMBhH.js").then((e) => e.GrantPrompt), { prefetch: !1 }), L_ = () => Co((e) => e.identityRequest !== void 0), R_ = ge(() => import("./grant-prompt-Co4bzHaR-Cx4VMBhH.js").then((e) => e.VisitorIdentityDialog), {
  shownWhile: L_,
  prefetch: !1
}), D_ = ge(() => import("./outline-properties-Cfd6ZXIS-0HH7F3fk.js").then((e) => e.OutlinePropertiesDialog), { shownWhile: I_ });
function $_() {
  const e = Ru(it().data);
  return e === "never" ? null : /* @__PURE__ */ i("slot", {
    name: "tabs",
    children: /* @__PURE__ */ i(m_, { visibility: e })
  });
}
function z_() {
  const e = Q();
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
function F_({ children: e }) {
  const t = xe(), n = Co((r) => r.status), o = Co((r) => r.openRequest !== void 0);
  return t === null ? /* @__PURE__ */ i("div", {
    className: "min-w-0 flex-1 overflow-auto",
    children: /* @__PURE__ */ i("slot", { name: "empty" })
  }) : n === "locked" ? /* @__PURE__ */ i(Xw, {}, t) : n === "error" ? o ? /* @__PURE__ */ i(fl, {}, t) : /* @__PURE__ */ i(Zw, {}, t) : /* @__PURE__ */ i(vg, {
    fallback: /* @__PURE__ */ i(z_, {}),
    children: [e, o && /* @__PURE__ */ i("div", {
      className: "absolute inset-0 z-40",
      children: /* @__PURE__ */ i(fl, {}, t)
    })]
  });
}
function B_({ children: e }) {
  const { dir: t } = pt();
  return /* @__PURE__ */ i("div", {
    dir: t,
    className: "contents",
    children: e
  });
}
function K_({ components: e }) {
  const t = J2(), n = S(null);
  return Jb({
    target: n,
    onRefused: t.onShortcutRefused
  }), gb(), My(), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(Kw, {}), /* @__PURE__ */ i(pw, {
    rootRef: n,
    className: "bg-app text-fg flex h-full flex-col outline-none",
    children: [
      e && /* @__PURE__ */ i(X2, { components: e }),
      /* @__PURE__ */ i(A0, {}),
      /* @__PURE__ */ i(p_, {}),
      /* @__PURE__ */ i("slot", { name: "header" }),
      /* @__PURE__ */ i($_, {}),
      /* @__PURE__ */ i(lo, { edge: "top" }),
      /* @__PURE__ */ i("div", {
        className: "relative flex min-h-0 flex-1",
        children: [
          t.element,
          /* @__PURE__ */ i(lo, { edge: "start" }),
          /* @__PURE__ */ i(Jw, {
            className: "relative flex min-w-0 flex-1",
            children: /* @__PURE__ */ i(F_, { children: [
              /* @__PURE__ */ i(ll, { side: "start" }),
              /* @__PURE__ */ i("div", {
                className: "relative min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ i(w_, {}),
                  /* @__PURE__ */ i(Jg, {
                    target: n,
                    onRefused: t.onCopyRefused
                  }),
                  /* @__PURE__ */ i(Mc, {
                    overlay: /* @__PURE__ */ i(B_, { children: [
                      /* @__PURE__ */ i(Iw, {}),
                      /* @__PURE__ */ i(Yw, {}),
                      /* @__PURE__ */ i(Q2, {}),
                      /* @__PURE__ */ i(n_, {}),
                      /* @__PURE__ */ i(r_, {}),
                      /* @__PURE__ */ i(N_, {}),
                      /* @__PURE__ */ i(Zg, {}),
                      /* @__PURE__ */ i(Wr, { axis: "y" }),
                      /* @__PURE__ */ i(Wr, { axis: "x" })
                    ] }),
                    className: "h-full w-full",
                    style: {
                      background: "var(--epdf-canvas)",
                      direction: "ltr"
                    },
                    children: () => /* @__PURE__ */ i(D, { children: [
                      /* @__PURE__ */ i(Pc, {}),
                      /* @__PURE__ */ i(su, {}),
                      /* @__PURE__ */ i(Yg, {}),
                      /* @__PURE__ */ i(Oy, {}),
                      /* @__PURE__ */ i(Xb, {}),
                      /* @__PURE__ */ i(mb, {}),
                      /* @__PURE__ */ i(Hb, {}),
                      /* @__PURE__ */ i(Ug, {})
                    ] })
                  })
                ]
              }),
              /* @__PURE__ */ i(ll, { side: "end" }),
              /* @__PURE__ */ i(P_, {}),
              /* @__PURE__ */ i(C_, {}),
              /* @__PURE__ */ i(Qw, {}),
              /* @__PURE__ */ i(A_, {}),
              /* @__PURE__ */ i(D_, {}),
              /* @__PURE__ */ i(l_, {}),
              /* @__PURE__ */ i(u_, {}),
              /* @__PURE__ */ i(d_, {}),
              /* @__PURE__ */ i(Ww, {}),
              /* @__PURE__ */ i(T_, {}),
              /* @__PURE__ */ i(E_, {}),
              /* @__PURE__ */ i(R_, {})
            ] })
          }),
          /* @__PURE__ */ i(lo, { edge: "end" })
        ]
      }),
      /* @__PURE__ */ i(lo, { edge: "bottom" }),
      /* @__PURE__ */ i("slot", { name: "footer" })
    ]
  })] });
}
function H_({ slot: e, onReady: t, onDocumentChange: n }) {
  const o = ut();
  return R(() => {
    const r = e.attach(o);
    if (t?.(r), n) {
      r.watch(() => r.documents.getActiveId(), (s) => n(s));
      const a = r.documents.getActiveId();
      a !== null && n(a);
    }
    return () => e.release(o);
  }, [o]), null;
}
const ml = /* @__PURE__ */ new Set(), hl = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function mu(e, t, n) {
  const o = u1(e, t), r = p1(e, t), a = (s, l) => l?.length ? [.../* @__PURE__ */ new Set([...s, ...l])] : s;
  return {
    disabled: {
      disabledCategories: a(o.disabledCategories, n.commands?.disabledCategories),
      disabledCommands: a(o.disabledCommands, n.commands?.disabledCommands)
    },
    byHand: {
      editable: Hs(n.annotation?.editable ?? !0, r.editable),
      fillable: Hs(n.form?.fillable ?? !0, r.fillable)
    }
  };
}
function U_({ registered: e, settings: t, yours: n, locale: o, features: r, disable: a, readOnly: s, appState: l }) {
  const d = ut(), c = S(e);
  return R(() => {
    const { disabled: p, byHand: f } = mu({
      features: r,
      disable: a,
      readOnly: s
    }, n, t), u = c.current;
    c.current = {
      locale: o,
      disabled: p,
      byHand: f,
      appState: l
    }, Object.is(u.appState, l) || d.capability(Ne).updateSettings({ appState: l }), Us(u.byHand.editable, f.editable) || d.settingsOf(_e).updateSettings({ editable: f.editable }), Us(u.byHand.fillable, f.fillable) || d.settingsOf(Ht).updateSettings({ fillable: f.fillable }), (!hl(u.disabled.disabledCategories, p.disabledCategories) || !hl(u.disabled.disabledCommands, p.disabledCommands)) && d.capability(Ne).updateSettings(p), u.locale !== o && d.capability(Wo).setLocale(o).catch(() => {
    });
  }), null;
}
function j_() {
  return /* @__PURE__ */ i("div", {
    className: "bg-app text-fg-muted grid h-full place-items-center",
    children: /* @__PURE__ */ i("div", {
      className: "animate-pulse text-sm",
      children: Q()("demo.starting")
    })
  });
}
function gl({ engine: e, initialDocuments: t, fetch: n, fallback: o, commands: r, appState: a, icons: s, strings: l, locale: d = "auto", features: c, disable: p, readOnly: f, scope: u, identity: m, sync: g, annotationNamePrefix: h, notAllowed: y, layout: b, size: v, touch: _, plugins: k, fonts: M, warnBeforeLeaving: x, theme: O, themeTarget: P, components: E, onReady: z, onDocumentChange: B, onPanelResize: W }) {
  const [oe] = C(Ad), [I] = C(() => {
    const me = Ky(k), { locales: mn, loaders: ft, codes: N } = u0(l), re = me.settings.i18n?.fallbackLocale, ke = a0(re, N), Ce = ke === null ? [`the viewer has no language "${re}" to fall back to, so it falls back to English: give its words in \`strings\``] : [], je = { ...ai };
    for (const { name: Ke, plugin: hn } of me.own) hn.token && (je[Ke] = hn.token);
    const mt = Dy(je), cr = new Set(Ms.map((Ke) => Ke.id)), jt = Uv([...Ms, ...Rv(me.settings.annotation?.tools ?? [], (Ke) => cr.has(Ke))], r ?? [], {
      plugins: je,
      viewer: mt.current
    }, { isMac: Uo() }), Xn = (r ?? []).flatMap((Ke) => Ke.categories ?? []);
    return {
      slot: mt,
      viewerCommands: jt,
      layout: b,
      size: v,
      touch: _,
      icons: s ?? {},
      stamp: me.viewer.stamp,
      signature: me.viewer.signature,
      fonts: M ?? [],
      warnBeforeLeaving: x !== !1,
      onPanelResize: W,
      i18n: {
        locales: mn,
        loaders: ft,
        codes: N,
        fallback: ke ?? "en",
        initial: Es(d, N, ke ?? "en")
      },
      plugins: {
        ...me,
        problems: [...me.problems, ...Ce]
      },
      tokens: je,
      yourCategories: Xn,
      ...mu({
        features: c,
        disable: p,
        readOnly: f
      }, Xn, me.settings),
      appState: a
    };
  });
  T(() => {
  }, [I]), T(() => {
    for (const me of I.plugins.problems) console.warn(`[embedpdf] plugins: ${me}`);
  }, [I]), T(() => {
    for (const me of d1(c, I.yourCategories))
      ml.has(me) || (ml.add(me), console.warn(`[embedpdf] features: no feature or part is called "${me}"`));
  }, [c, I]);
  const { settings: Z } = I.plugins, [Le] = C(() => [
    Ci(Xs({ layout: "vertical" }, Z.stage)),
    Ci({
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
      ...Z.thumbnails,
      id: "stage-thumbs",
      token: Tn
    }),
    nm(Z.render),
    Gm(),
    ph(),
    dh(),
    Km(),
    Um(),
    Jf(Z.interaction),
    Qf({ provider: Kf }),
    Fm(Z.selection),
    Lm({
      ...Z.annotation,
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
        ...Z.annotation?.tools ?? []
      ],
      editable: I.byHand.editable
    }),
    Nm(),
    Pm({
      fonts: Sy(I.signature.fonts),
      ...Z.stamp
    }),
    oh(Xs({ javascript: { enabled: !0 } }, Z.actions)),
    Im({
      ...Z.form,
      fillable: I.byHand.fillable
    }),
    mm(Z.signature),
    Em(),
    wm(Z.redaction),
    km(Z.measurement),
    lh(Z.search),
    Tm({
      locale: I.i18n.initial,
      fallbackLocale: I.i18n.fallback,
      locales: I.i18n.locales,
      loaders: I.i18n.loaders
    }),
    ym({
      ...Z.commands,
      commands: [...I.viewerCommands.commands, ...Z.commands?.commands ?? []],
      ...I.appState === void 0 ? {} : { appState: I.appState },
      ...I.disabled,
      ...y ? { notAllowed: y } : {}
    }),
    Xf(),
    ...I.plugins.own.map(({ plugin: me }) => me)
  ]), Re = I;
  return /* @__PURE__ */ i(wy, {
    preference: Xd(O).preference,
    target: P,
    children: /* @__PURE__ */ i(xg, {
      engine: e,
      plugins: Le,
      initialDocuments: t,
      fetch: n,
      scope: u,
      identity: m,
      sync: g,
      annotationNamePrefix: h,
      fallback: o ?? /* @__PURE__ */ i(j_, {}),
      onReady: (me) => void I.slot.attach(me),
      children: /* @__PURE__ */ i(jv, {
        value: Re,
        children: [
          /* @__PURE__ */ i(U_, {
            registered: {
              locale: I.i18n.initial,
              disabled: I.disabled,
              byHand: I.byHand,
              appState: I.appState
            },
            settings: Z,
            yours: I.yourCategories,
            locale: Es(d, I.i18n.codes, I.i18n.fallback),
            features: c,
            disable: p,
            readOnly: f,
            appState: a
          }),
          /* @__PURE__ */ i(H_, {
            slot: I.slot,
            onReady: z,
            onDocumentChange: B
          }),
          /* @__PURE__ */ i(D1, {
            value: oe,
            children: /* @__PURE__ */ i(p0, {
              locale: d,
              children: /* @__PURE__ */ i(K_, { components: E })
            })
          })
        ]
      })
    })
  });
}
const G_ = /* @__PURE__ */ new Set([
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "fetch",
  "sync",
  "appState"
]), W_ = (e) => G_.has(e), bl = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function oa(e, t) {
  return Object.is(e, t) ? !0 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((n, o) => oa(n, t[o])) : bl(e) && bl(t) ? [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].every((o) => oa(e[o], t[o])) : !1;
}
function V_(e, t) {
  const n = e, o = t;
  return [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(o)])].filter((a) => !oa(n[a], o[a]));
}
function q_(e, t) {
  if (!e) return t;
  const n = { ...e };
  for (const [o, r] of Object.entries(t ?? {})) {
    const a = e[o];
    n[o] = a && r && Object.getPrototypeOf(r) === Object.prototype ? { ...a, ...r } : r;
  }
  return n;
}
const Ln = (e) => typeof e == "object" && "kind" in e, Y_ = (e) => typeof e == "string" || e instanceof ArrayBuffer || e instanceof Uint8Array || typeof Blob < "u" && e instanceof Blob;
function X_(e) {
  return (typeof e == "string" ? decodeURIComponent(e.split("?")[0].split("/").pop() ?? "") : typeof File < "u" && e instanceof File ? e.name : "").replace(/\.pdf$/i, "") || "Document";
}
const hu = (e) => typeof e == "string" ? e : Ln(e) ? "id" in e && typeof e.id == "string" ? e.id : "document" : typeof File < "u" && e instanceof File ? e.name : "document";
function ra(e, t, n = Promise.resolve()) {
  if (Ln(e))
    return {
      source: async () => (await n, e)
    };
  if (!Y_(e))
    return {
      source: async () => {
        throw new An("invalid-input", "documents", "this viewer can't open that document");
      }
    };
  const o = X_(e);
  return typeof e == "string" ? { name: o, source: async () => ({ kind: "url", url: e, id: t }) } : {
    name: o,
    source: async () => {
      const r = e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : new Uint8Array(e);
      if (!dm(r)) throw new An("invalid-input", "documents", `${o} isn't a PDF`);
      return { kind: "bytes", id: t, bytes: r };
    }
  };
}
const Z_ = (e) => Object.fromEntries(
  Object.entries(e).filter(([, t]) => t !== void 0)
);
function J_(e, t = (o) => o, n = () => {
}) {
  const o = e.map(({ src: c }) => t(c)), r = e.map(({ id: c }, p) => {
    if (c === void 0 || !Ln(o[p])) return c;
    n(`documents[${p}]: "id" is not used, because its src names the document itself`);
  }), a = new Set(r.filter((c) => c !== void 0)), s = /* @__PURE__ */ new Set(), l = (c) => {
    let p = c;
    for (let f = 2; a.has(p); f++) p = `${c}#${f}`;
    return a.add(p), p;
  }, d = (c) => {
    const p = o[c];
    if (Ln(p)) return { source: p };
    const f = r[c];
    if (f === void 0) return ra(p, l(hu(p)));
    const u = ra(p, f);
    return s.has(f) ? (n(`documents[${c}]: another document has the id "${f}", so this one does not open`), {
      ...u,
      source: async () => {
        throw new An(
          "conflict",
          "documents",
          `two documents have the id "${f}": each needs its own`
        );
      }
    }) : (s.add(f), u);
  };
  return e.map(({ src: c, id: p, active: f, ...u }, m) => ({
    ...d(m),
    ...Z_(u),
    ...f ? { active: f } : {}
  }));
}
function Q_(e, t) {
  if (!t) return e;
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
function ex(e) {
  const t = {}, n = e.getAttribute("src"), o = e.getAttribute("locale"), r = e.getAttribute("theme");
  return n && (t.src = n), o && (t.locale = o), (r === "light" || r === "dark" || r === "system") && (t.theme = r), t;
}
const tx = '/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-green-600:oklch(62.7% .194 149.214);--color-black:#000;--color-white:#fff;--spacing:4px;--container-sm:384px;--text-xs:12px;--text-xs--line-height:calc(1/.75);--text-sm:14px;--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg:18px;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-normal:0em;--tracking-wide:.025em;--ease-out:cubic-bezier(0,0,.2,1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-1{inset:calc(var(--spacing)*1)}.inset-2{inset:calc(var(--spacing)*2)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-2{inset-inline:calc(var(--spacing)*2)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.inset-y-1{inset-block:calc(var(--spacing)*1)}.-start-1{inset-inline-start:calc(var(--spacing)*-1)}.start-0{inset-inline-start:calc(var(--spacing)*0)}.start-2{inset-inline-start:calc(var(--spacing)*2)}.-end-1{inset-inline-end:calc(var(--spacing)*-1)}.end-0{inset-inline-end:calc(var(--spacing)*0)}.end-1{inset-inline-end:calc(var(--spacing)*1)}.end-2{inset-inline-end:calc(var(--spacing)*2)}.end-4{inset-inline-end:calc(var(--spacing)*4)}.top-0{top:calc(var(--spacing)*0)}.top-1{top:calc(var(--spacing)*1)}.top-2{top:calc(var(--spacing)*2)}.top-4{top:calc(var(--spacing)*4)}.bottom-16{bottom:calc(var(--spacing)*16)}.isolate{isolation:isolate}.z-10{z-index:10}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[35\\]{z-index:35}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.m-0{margin:calc(var(--spacing)*0)}.my-1{margin-block:calc(var(--spacing)*1)}.-ms-1\\.5{margin-inline-start:calc(var(--spacing)*-1.5)}.ms-1{margin-inline-start:calc(var(--spacing)*1)}.ms-1\\.5{margin-inline-start:calc(var(--spacing)*1.5)}.ms-4{margin-inline-start:calc(var(--spacing)*4)}.ms-auto{margin-inline-start:auto}.me-1\\.5{margin-inline-end:calc(var(--spacing)*1.5)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-2\\.5{margin-top:calc(var(--spacing)*2.5)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-5{margin-top:calc(var(--spacing)*5)}.mt-6{margin-top:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-5{margin-bottom:calc(var(--spacing)*5)}.box-border{box-sizing:border-box}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.h-0{height:calc(var(--spacing)*0)}.h-0\\.5{height:calc(var(--spacing)*.5)}.h-1{height:calc(var(--spacing)*1)}.h-1\\.5{height:calc(var(--spacing)*1.5)}.h-3{height:calc(var(--spacing)*3)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-6{height:calc(var(--spacing)*6)}.h-7{height:calc(var(--spacing)*7)}.h-8{height:calc(var(--spacing)*8)}.h-9{height:calc(var(--spacing)*9)}.h-16{height:calc(var(--spacing)*16)}.h-24{height:calc(var(--spacing)*24)}.h-\\[22px\\]{height:22px}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:calc(var(--spacing)*48)}.max-h-60{max-height:calc(var(--spacing)*60)}.max-h-full{max-height:100%}.min-h-0{min-height:calc(var(--spacing)*0)}.min-h-5{min-height:calc(var(--spacing)*5)}.min-h-7{min-height:calc(var(--spacing)*7)}.min-h-11{min-height:calc(var(--spacing)*11)}.w-0\\.5{width:calc(var(--spacing)*.5)}.w-2{width:calc(var(--spacing)*2)}.w-3{width:calc(var(--spacing)*3)}.w-4{width:calc(var(--spacing)*4)}.w-5{width:calc(var(--spacing)*5)}.w-6{width:calc(var(--spacing)*6)}.w-7{width:calc(var(--spacing)*7)}.w-8{width:calc(var(--spacing)*8)}.w-9{width:calc(var(--spacing)*9)}.w-10{width:calc(var(--spacing)*10)}.w-24{width:calc(var(--spacing)*24)}.w-36{width:calc(var(--spacing)*36)}.w-64{width:calc(var(--spacing)*64)}.w-72{width:calc(var(--spacing)*72)}.w-80{width:calc(var(--spacing)*80)}.w-96{width:calc(var(--spacing)*96)}.w-\\[24rem\\]{width:384px}.w-\\[26rem\\]{width:416px}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.max-w-24{max-width:calc(var(--spacing)*24)}.max-w-64{max-width:calc(var(--spacing)*64)}.max-w-\\[16rem\\]{max-width:256px}.max-w-\\[45\\%\\]{max-width:45%}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[calc\\(100\\%-1rem\\)\\]{max-width:calc(100% - 16px)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 32px)}.max-w-full{max-width:100%}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-8{min-width:calc(var(--spacing)*8)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-52{min-width:calc(var(--spacing)*52)}.min-w-56{min-width:calc(var(--spacing)*56)}.min-w-\\[120px\\]{min-width:120px}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.rotate-90{rotate:90deg}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-col-resize{cursor:col-resize}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-pan-x{--tw-pan-x:pan-x;touch-action:var(--tw-pan-x,)var(--tw-pan-y,)var(--tw-pinch-zoom,)}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.resize{resize:both}.resize-none{resize:none}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-\\[2fr_1fr\\]{grid-template-columns:2fr 1fr}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-nowrap{flex-wrap:nowrap}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-2\\.5{gap:calc(var(--spacing)*2.5)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-x-1{column-gap:calc(var(--spacing)*1)}.gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}.gap-x-2{column-gap:calc(var(--spacing)*2)}.gap-x-3{column-gap:calc(var(--spacing)*3)}.gap-x-4{column-gap:calc(var(--spacing)*4)}.gap-y-0\\.5{row-gap:calc(var(--spacing)*.5)}.gap-y-1{row-gap:calc(var(--spacing)*1)}.gap-y-2{row-gap:calc(var(--spacing)*2)}.gap-y-3{row-gap:calc(var(--spacing)*3)}.self-center{align-self:center}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-clip{overflow:clip}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:calc(var(--epdf-radius)*4/3)}.rounded-md{border-radius:var(--epdf-radius)}.rounded-none{border-radius:0}.rounded-sm{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-xl{border-radius:calc(var(--epdf-radius)*2)}.rounded-xs{border-radius:calc(var(--epdf-radius)/2)}.rounded-t-2xl{border-top-left-radius:calc(var(--epdf-radius)*8/3);border-top-right-radius:calc(var(--epdf-radius)*8/3)}.rounded-t-lg{border-top-left-radius:calc(var(--epdf-radius)*4/3);border-top-right-radius:calc(var(--epdf-radius)*4/3)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-s-2{border-inline-start-style:var(--tw-border-style);border-inline-start-width:2px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-none{--tw-border-style:none;border-style:none}.border-accent{border-color:var(--epdf-accent)}.border-border,.border-border-strong{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-strong{border-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.border-border-subtle{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-subtle{border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.border-red-400{border-color:var(--color-red-400)}.border-red-500\\/40{border-color:#fb2c3666}@supports (color:color-mix(in lab,red,red)){.border-red-500\\/40{border-color:color-mix(in oklab,var(--color-red-500)40%,transparent)}}.border-transparent{border-color:#0000}.border-t-accent{border-top-color:var(--epdf-accent)}.border-b-accent{border-bottom-color:var(--epdf-accent)}.border-b-transparent{border-bottom-color:#0000}.bg-accent,.bg-accent-active{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent-active{background-color:color-mix(in srgb,var(--epdf-accent)65%,black)}}.bg-accent-light,.bg-accent-light\\/60{background-color:var(--embedpdf-accent-tint)}@supports (color:color-mix(in lab,red,red)){.bg-accent-light\\/60{background-color:color-mix(in oklab,var(--embedpdf-accent-tint)60%,transparent)}}.bg-accent\\/10{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent\\/10{background-color:color-mix(in oklab,var(--epdf-accent)10%,transparent)}}.bg-app{background-color:var(--epdf-background)}.bg-black\\/30{background-color:#0000004d}@supports (color:color-mix(in lab,red,red)){.bg-black\\/30{background-color:color-mix(in oklab,var(--color-black)30%,transparent)}}.bg-black\\/80{background-color:#000c}@supports (color:color-mix(in lab,red,red)){.bg-black\\/80{background-color:color-mix(in oklab,var(--color-black)80%,transparent)}}.bg-border,.bg-border-strong{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-strong{background-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.bg-border-subtle{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-subtle{background-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.bg-elevated,.bg-elevated\\/95{background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.bg-elevated\\/95{background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.bg-hover{background-color:var(--epdf-hover)}.bg-red-500\\/10{background-color:#fb2c361a}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}}.bg-red-600{background-color:var(--color-red-600)}.bg-selected{background-color:var(--embedpdf-accent-tint)}.bg-surface,.bg-surface-alt{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface-alt{background-color:color-mix(in srgb,var(--epdf-surface),var(--epdf-text)6%)}}.bg-surface\\/60{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/60{background-color:color-mix(in oklab,var(--epdf-surface)60%,transparent)}}.bg-surface\\/80{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/80{background-color:color-mix(in oklab,var(--epdf-surface)80%,transparent)}}.bg-tooltip{background-color:var(--epdf-tooltip)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:calc(var(--spacing)*0)}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-5{padding:calc(var(--spacing)*5)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.p-\\[5px\\]{padding:5px}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.py-4{padding-block:calc(var(--spacing)*4)}.py-8{padding-block:calc(var(--spacing)*8)}.py-10{padding-block:calc(var(--spacing)*10)}.ps-2{padding-inline-start:calc(var(--spacing)*2)}.ps-2\\.5{padding-inline-start:calc(var(--spacing)*2.5)}.ps-3{padding-inline-start:calc(var(--spacing)*3)}.ps-7{padding-inline-start:calc(var(--spacing)*7)}.ps-8{padding-inline-start:calc(var(--spacing)*8)}.pe-1{padding-inline-end:calc(var(--spacing)*1)}.pe-2{padding-inline-end:calc(var(--spacing)*2)}.pe-2\\.5{padding-inline-end:calc(var(--spacing)*2.5)}.pe-7{padding-inline-end:calc(var(--spacing)*7)}.pe-9{padding-inline-end:calc(var(--spacing)*9)}.pt-1\\.5{padding-top:calc(var(--spacing)*1.5)}.pt-2{padding-top:calc(var(--spacing)*2)}.pt-3{padding-top:calc(var(--spacing)*3)}.pt-4{padding-top:calc(var(--spacing)*4)}.pr-2{padding-right:calc(var(--spacing)*2)}.pb-0{padding-bottom:calc(var(--spacing)*0)}.pb-1{padding-bottom:calc(var(--spacing)*1)}.pb-1\\.5{padding-bottom:calc(var(--spacing)*1.5)}.pb-3{padding-bottom:calc(var(--spacing)*3)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-end{text-align:end}.text-left{text-align:left}.text-start{text-align:start}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-8{--tw-leading:calc(var(--spacing)*8);line-height:calc(var(--spacing)*8)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-normal{--tw-tracking:var(--tracking-normal);letter-spacing:var(--tracking-normal)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.\\[overflow-wrap\\:anywhere\\],.wrap-anywhere{overflow-wrap:anywhere}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent{color:var(--epdf-accent)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-fg{color:var(--epdf-text)}.text-fg-disabled{color:var(--epdf-text-muted)}@supports (color:color-mix(in lab,red,red)){.text-fg-disabled{color:color-mix(in srgb,var(--epdf-text-muted)60%,var(--epdf-surface))}}.text-fg-muted{color:var(--epdf-text-muted)}.text-fg-secondary{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.text-fg-secondary{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.text-green-600{color:var(--color-green-600)}.text-on-accent{color:var(--epdf-surface)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-tooltip-fg{color:var(--epdf-tooltip-text)}.text-white{color:var(--color-white)}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.accent-accent{accent-color:var(--epdf-accent)}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-accent{--tw-ring-color:var(--epdf-accent)}.ring-accent-light{--tw-ring-color:var(--embedpdf-accent-tint)}.ring-accent\\/40{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/40{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.ring-accent\\/60{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/60{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)60%,transparent)}}.ring-offset-1{--tw-ring-offset-width:1px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.\\!outline{outline-style:var(--tw-outline-style)!important;outline-width:1px!important}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-2{outline-offset:2px}.outline-accent{outline-color:var(--epdf-accent)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,)}.transition-\\[translate\\,height\\]{transition-property:translate,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\]{transition-property:translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[contain\\:inline-size\\]{contain:inline-size}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[font-variant-emoji\\:text\\]{font-variant-emoji:text}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){.group-hover\\:opacity-100:is(:where(.group):hover *),.group-hover\\/body\\:opacity-100:is(:where(.group\\/body):hover *){opacity:1}}.peer-checked\\:opacity-100:is(:where(.peer):checked~*){opacity:1}.selection\\:underline ::selection{text-decoration-line:underline}.selection\\:underline::selection{text-decoration-line:underline}.placeholder\\:text-fg-muted::placeholder{color:var(--epdf-text-muted)}.first\\:mt-0:first-child{margin-top:calc(var(--spacing)*0)}.open\\:flex:is([open],:popover-open,:open){display:flex}.open\\:grid:is([open],:popover-open,:open){display:grid}.open\\:flex-col:is([open],:popover-open,:open){flex-direction:column}.open\\:justify-end:is([open],:popover-open,:open){justify-content:flex-end}.checked\\:border-accent:checked{border-color:var(--epdf-accent)}.checked\\:bg-accent:checked{background-color:var(--epdf-accent)}.focus-within\\:opacity-100:focus-within{opacity:1}@media(hover:hover){.hover\\:border-border:hover{border-color:var(--epdf-border)}.hover\\:border-b-accent:hover{border-bottom-color:var(--epdf-accent)}.hover\\:border-b-fg-muted:hover{border-bottom-color:var(--epdf-text-muted)}.hover\\:bg-accent:hover,.hover\\:bg-accent-hover:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent-hover:hover{background-color:color-mix(in srgb,var(--epdf-accent)80%,black)}}.hover\\:bg-accent\\/20:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent\\/20:hover{background-color:color-mix(in oklab,var(--epdf-accent)20%,transparent)}}.hover\\:bg-hover:hover{background-color:var(--epdf-hover)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-transparent:hover{background-color:#0000}.hover\\:text-fg:hover,.hover\\:text-fg-secondary:hover{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-fg-secondary:hover{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-0:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-accent:hover{--tw-ring-color:var(--epdf-accent)}}.focus\\:border-accent:focus{border-color:var(--epdf-accent)}.focus\\:border-red-400:focus{border-color:var(--color-red-400)}.focus\\:opacity-100:focus{opacity:1}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-accent:focus{--tw-ring-color:var(--epdf-accent)}.focus\\:ring-red-400:focus{--tw-ring-color:var(--color-red-400)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-accent\\/40:focus-visible{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-accent\\/40:focus-visible{background-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.focus-visible\\:bg-hover:focus-visible{background-color:var(--epdf-hover)}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-accent:focus-visible{--tw-ring-color:var(--epdf-accent)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset:inset}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}:where([data-dragging]) .in-data-dragging\\:transition-none{transition-property:none}.aria-disabled\\:cursor-not-allowed[aria-disabled=true]{cursor:not-allowed}.aria-disabled\\:opacity-40[aria-disabled=true]{opacity:.4}@media(hover:hover){.aria-disabled\\:hover\\:bg-transparent[aria-disabled=true]:hover{background-color:#0000}}.aria-\\[invalid\\=true\\]\\:border-red-600[aria-invalid=true]{border-color:var(--color-red-600)}@media(prefers-reduced-motion:no-preference){.motion-safe\\:animate-spin{animation:var(--animate-spin)}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}.rtl\\:origin-top-right:where(:dir(rtl),[dir=rtl],[dir=rtl] *){transform-origin:100% 0}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x: -100% ;scale:var(--tw-scale-x)var(--tw-scale-y)}.rtl\\:-rotate-90:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:-90deg}@starting-style{.starting\\:-translate-x-full{--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-x-full{--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-y-full{--tw-translate-y:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:opacity-0{opacity:0}}@starting-style{.rtl\\:starting\\:-translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.rtl\\:starting\\:translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@media(forced-colors:active){.forced-colors\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.forced-colors\\:-outline-offset-2{outline-offset:-2px}.forced-colors\\:outline-solid{--tw-outline-style:solid;outline-style:solid}}.float-pill\\:pointer-events-auto>div:has(>[data-epdf-toolbar-item]:not(:empty)){pointer-events:auto}.float-pill\\:rounded-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-radius:calc(var(--epdf-radius)*4/3)}.float-pill\\:border>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-style:var(--tw-border-style);border-width:1px}.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.float-pill\\:p-0\\.5>div:has(>[data-epdf-toolbar-item]:not(:empty)){padding:calc(var(--spacing)*.5)}.float-pill\\:shadow-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{--embedpdf-host-accent:var(--epdf-accent);--embedpdf-host-background:var(--epdf-background);--embedpdf-host-surface:var(--epdf-surface);--embedpdf-host-surface-raised:var(--epdf-surface-raised);--embedpdf-host-text:var(--epdf-text);--embedpdf-host-text-muted:var(--epdf-text-muted);--embedpdf-host-border:var(--epdf-border);--embedpdf-host-hover:var(--epdf-hover);--embedpdf-host-canvas:var(--epdf-canvas);--embedpdf-host-page-background:var(--epdf-page-background);--embedpdf-host-page-shadow:var(--epdf-page-shadow);--embedpdf-host-tooltip:var(--epdf-tooltip);--embedpdf-host-tooltip-text:var(--epdf-tooltip-text);--embedpdf-host-radius:var(--epdf-radius);--embedpdf-host-font:var(--epdf-font);--embedpdf-host-scrollbar-thumb:var(--epdf-scrollbar-thumb);--embedpdf-host-toolbar-surface:var(--epdf-toolbar-surface);--embedpdf-host-toolbar-border:var(--epdf-toolbar-border);--embedpdf-host-toolbar-active:var(--epdf-toolbar-active)}:root,[data-embedpdf-root]{--epdf-accent:var(--embedpdf-host-accent,#3b82f6);--epdf-background:var(--embedpdf-host-background,#f3f4f6);--epdf-surface:var(--embedpdf-host-surface,#fff);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#fff);--epdf-text:var(--embedpdf-host-text,#111827);--epdf-text-muted:var(--embedpdf-host-text-muted,#6b7280);--epdf-border:var(--embedpdf-host-border,#d1d5db);--epdf-hover:var(--embedpdf-host-hover,#f3f4f6);--epdf-canvas:var(--embedpdf-host-canvas,#f3f4f6);--epdf-page-background:var(--embedpdf-host-page-background,#fff);--epdf-page-shadow:var(--embedpdf-host-page-shadow,0 6px 18px #0000002e);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-radius:var(--embedpdf-host-radius,6px);--epdf-font:var(--embedpdf-host-font,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)35%,transparent))}}:root,[data-embedpdf-root]{--epdf-toolbar-surface:var(--embedpdf-host-toolbar-surface,var(--epdf-surface-raised));--epdf-toolbar-border:var(--embedpdf-host-toolbar-border,var(--epdf-border));--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,var(--epdf-hover))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,color-mix(in srgb,var(--epdf-hover)90%,var(--epdf-text)))}}:root,[data-embedpdf-root]{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)8%,var(--epdf-surface))}}.dark{--epdf-accent:var(--embedpdf-host-accent,#60a5fa);--epdf-background:var(--embedpdf-host-background,#111827);--epdf-surface:var(--embedpdf-host-surface,#1f2937);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#1f2937);--epdf-text:var(--embedpdf-host-text,#f9fafb);--epdf-text-muted:var(--embedpdf-host-text-muted,#9ca3af);--epdf-border:var(--embedpdf-host-border,#4b5563);--epdf-hover:var(--embedpdf-host-hover,#374151);--epdf-canvas:var(--embedpdf-host-canvas,#0d1117);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){.dark{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)28%,transparent))}}.dark{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.dark{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)25%,var(--epdf-surface))}}html,body,#root{height:100%;margin:0}body{font-family:var(--epdf-font);color:var(--epdf-text);background:var(--epdf-background)}[data-measure-layer]{pointer-events:none}[data-embedpdf-scrollbar-thumb]{transition:background .15s}[data-embedpdf-scrollbar-thumb]:hover,[data-embedpdf-scrollbar][data-dragging] [data-embedpdf-scrollbar-thumb]{background:var(--epdf-text-muted)}[data-epdf-fills-window]:popover-open{border:0;width:auto;max-width:none;height:auto;max-height:none;margin:0;padding:0;position:fixed;inset:0}[data-touch] [role=toolbar] button,[data-touch] [role=tab],[data-touch] [data-epdf-panel-header] button,[data-touch] [role=menu] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox]){min-height:44px}[data-touch] [role=toolbar] button,[data-touch] [data-epdf-panel-header] button{min-width:44px}[data-touch] :is(input,textarea,select){font-size:16px}[data-float] [data-bar]{transition:opacity .15s}[data-float] [data-idle-hidden]{opacity:0;transition:opacity .5s}[data-idle-hidden] *{pointer-events:none}@media(prefers-reduced-motion:reduce){[data-float] [data-bar]{transition:none}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}';
function lr(e) {
  const t = new CSSStyleSheet();
  return t.replaceSync(e), t;
}
let vl = null;
function gu() {
  return vl ?? (vl = lr(tx)), vl;
}
const Dr = Symbol.for("@embedpdf/viewer/placed-components");
function aa(e) {
  const t = e;
  return t[Dr] || Object.defineProperty(t, Dr, { value: F2() }), t[Dr];
}
function nx(e) {
  for (let t = e.parentNode; t; )
    if (t instanceof ShadowRoot) t = t.host;
    else {
      if (t instanceof Element && t.localName === "embedpdf-viewer") return t;
      t = t.parentNode;
    }
  return null;
}
const ox = ":host{display:inline-flex;vertical-align:middle}:host([hidden]){display:none}";
let yl = null;
const rx = () => (yl ?? (yl = [gu(), lr(ox)]), yl), bu = typeof HTMLElement > "u" ? class {
} : HTMLElement, $e = (e, t) => e.getAttribute(t);
function Qe(e, t, n) {
  n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
const gi = (e) => e.hasAttribute("active"), vu = (e, t) => {
  e.toggleAttribute("active", !!t);
};
var lt, _t;
class bi extends bu {
  constructor() {
    super(...arguments);
    he(this, lt, null);
    he(this, _t, null);
  }
  /** Whether what it draws takes focus: a button does, an icon doesn't. */
  get focusable() {
    return !0;
  }
  connectedCallback() {
    L(this, _t) || (le(this, _t, this.attachShadow({ mode: "open", delegatesFocus: this.focusable })), L(this, _t).adoptedStyleSheets = rx()), this.focusable && !this.hasAttribute("tabindex") && (this.tabIndex = 0), le(this, lt, nx(this)), this.changed();
  }
  disconnectedCallback() {
    L(this, lt) && aa(L(this, lt)).remove(this), le(this, lt, null);
  }
  attributeChangedCallback() {
    this.changed();
  }
  /** Tells the viewer what this element says now. */
  changed() {
    L(this, lt) && L(this, _t) && aa(L(this, lt)).place(this.describe(L(this, _t)));
  }
}
lt = new WeakMap(), _t = new WeakMap();
const vi = class vi extends bi {
  /** The command it is, by id. */
  get command() {
    return $e(this, "command");
  }
  set command(t) {
    Qe(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return $e(this, "icon");
  }
  set icon(t) {
    Qe(this, "icon", t);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return $e(this, "label");
  }
  set label(t) {
    Qe(this, "label", t);
  }
  /** Shown pressed: the `active` attribute, there or not. */
  get active() {
    return gi(this);
  }
  set active(t) {
    vu(this, t);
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
vi.observedAttributes = ["command", "icon", "label", "active"];
let ia = vi;
class ax extends bu {
  /** The command it is, by id. */
  get command() {
    return $e(this, "command");
  }
  set command(t) {
    Qe(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return $e(this, "icon");
  }
  set icon(t) {
    Qe(this, "icon", t);
  }
  /** Shown checked: the `active` attribute, there or not. */
  get active() {
    return gi(this);
  }
  set active(t) {
    vu(this, t);
  }
}
var tn;
const yi = class yi extends bi {
  constructor() {
    super(...arguments);
    he(this, tn, null);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return $e(this, "icon");
  }
  set icon(n) {
    Qe(this, "icon", n);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return $e(this, "label");
  }
  set label(n) {
    Qe(this, "label", n);
  }
  connectedCallback() {
    L(this, tn) ?? le(this, tn, new MutationObserver(() => this.changed())), L(this, tn).observe(this, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["command", "icon", "active"]
    }), super.connectedCallback();
  }
  disconnectedCallback() {
    L(this, tn)?.disconnect(), super.disconnectedCallback();
  }
  describe(n) {
    const o = [...this.children].filter((r) => r.localName === "epdf-menu-item").map(
      (r) => ({
        command: $e(r, "command"),
        icon: $e(r, "icon"),
        label: r.textContent?.trim() ?? "",
        active: gi(r),
        select: () => r.dispatchEvent(new CustomEvent("select", { bubbles: !0 }))
      })
    );
    return { kind: "menu", host: this, root: n, icon: this.icon, label: this.label, items: o };
  }
};
tn = new WeakMap(), yi.observedAttributes = ["icon", "label"];
let sa = yi;
const wi = class wi extends bi {
  get focusable() {
    return !1;
  }
  /** The icon, by name: the viewer's or one of yours. */
  get name() {
    return $e(this, "name");
  }
  set name(t) {
    Qe(this, "name", t);
  }
  /** Its width and height in px; null for a toolbar button's. */
  get size() {
    const t = Number.parseFloat($e(this, "size") ?? "");
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  set size(t) {
    Qe(this, "size", t == null ? null : String(t));
  }
  /** What it shows, for screen readers; without one, they skip it. */
  get label() {
    return $e(this, "label");
  }
  set label(t) {
    Qe(this, "label", t);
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
wi.observedAttributes = ["name", "size", "label"];
let la = wi;
if (typeof customElements < "u") {
  const e = [
    ["epdf-button", ia],
    ["epdf-menu", sa],
    ["epdf-menu-item", ax],
    ["epdf-icon", la]
  ];
  for (const [t, n] of e)
    customElements.get(t) || customElements.define(t, n);
}
const yu = "data-embedpdf-root", ca = `[${yu}]`, ix = `:host{display:block;height:100%}${ca}{all:initial;visibility:inherit;pointer-events:inherit;display:block;position:relative;isolation:isolate;contain:layout;box-sizing:border-box;height:100%;font-family:var(--epdf-font);font-size:16px;line-height:1.5;color:var(--epdf-text);color-scheme:light;tab-size:4;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent}${ca}.dark{color-scheme:dark}`;
let wl = null;
const sx = () => (wl ?? (wl = [lr(ix), gu()]), wl);
function lx(e) {
  const t = e.engine;
  if (typeof t == "function") return { engine: t };
  if (t && typeof t.open == "function") return { engine: t };
  const n = Ro.defaultEngineProvider;
  if (!n)
    throw new Error(
      "[embedpdf] no engine: this build has no default engine. Pass one in the config (`engine: () => yourEngine()`), or import '@embedpdf/viewer' (which bundles the bundled local engine) instead of '@embedpdf/viewer/core'."
    );
  return n(t);
}
function cx(e) {
  try {
    for (const t of e.commands ?? [])
      t.icon && !(t.icon in nd) && !(e.icons && t.icon in e.icons) && console.warn(`[embedpdf] command "${t.id}": unknown icon "${t.icon}"`);
  } catch (t) {
    console.warn("[embedpdf] invalid config:", t);
  }
}
const dx = typeof HTMLElement > "u" ? class {
} : HTMLElement, ux = [
  "config",
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "fetch",
  "sync",
  "appState"
], px = "data-epdf-wrapped";
var Dt, xt, He, De, Ve, Rn, Dn, ct, $t, kt, zt, Do, $n, q, Ge, da, wu, ua, $o, zo, Fo, pa, _u, xu, fa, wo;
const Bo = class Bo extends dx {
  constructor() {
    super(...arguments);
    he(this, q);
    he(this, Dt, null);
    he(this, xt, null);
    he(this, He, null);
    /** The config the running viewer shows, and the props it renders with. */
    he(this, De, null);
    he(this, Ve, null);
    /** What the running viewer's door makes of a `src` (`DoorEngine.sourceOf`). */
    he(this, Rn, (n) => n);
    /** Whether the running viewer's door keeps a document open under a new `src` (`DoorEngine.follows`). */
    he(this, Dn);
    he(this, ct, null);
    he(this, $t, null);
    /** A changed `src` waits for the end of the task that changed it. */
    he(this, kt, !1);
    /** The ids of `src` documents still closing, which a new one must not take. */
    he(this, zt, /* @__PURE__ */ new Set());
    /**
     * How the viewer downloads a URL: the shown config's `fetch`, read at each download, so a new
     * one needs no new viewer.
     */
    he(this, Do, (n, o) => (L(this, De)?.fetch ?? globalThis.fetch)(n, o));
    /**
     * The `sync` the viewer gets for the config's: one connection per order, whose `connect` is
     * the latest one given, so a connection written again at every render is no change to the
     * viewer.
     */
    he(this, $n, Dl());
    /** The viewer is live: `src` opens, then `epdf:ready` and the config's `onReady` say so. */
    he(this, $o, (n) => {
      le(this, ct, n), pe(this, q, pa).call(this), this.dispatchEvent(new CustomEvent("epdf:ready", { detail: { viewer: n } })), L(this, De)?.onReady?.(n);
    });
    /** The active document changed: `epdf:documentchange` and the config's `onDocumentChange`. */
    he(this, zo, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:documentchange", { detail: { documentId: n } })), L(this, De)?.onDocumentChange?.(n);
    });
    /** The user resized a panel: `epdf:panelresize` and the config's `onPanelResize`. */
    he(this, Fo, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:panelresize", { detail: n })), L(this, De)?.onPanelResize?.(n);
    });
  }
  /**
   * The config, over the declarative attributes. Set on a running viewer, the
   * live keys change in place and any other change builds a new viewer.
   */
  set config(n) {
    le(this, Dt, n), pe(this, q, da).call(this);
  }
  get config() {
    return Q_(ex(this), L(this, Dt));
  }
  /**
   * The document: a URL, a `File`, or bytes (or what the door's engine opens). Another one opens
   * in its place, `null` closes it, and `undefined` goes back to the `src` attribute.
   */
  set src(n) {
    pe(this, q, Ge).call(this, { src: n });
  }
  get src() {
    return this.config.src ?? null;
  }
  /** `'light'`, `'dark'`, `'system'`, or the theme config. */
  set theme(n) {
    pe(this, q, Ge).call(this, { theme: n });
  }
  get theme() {
    return this.config.theme;
  }
  /** `'auto'` or a language code. */
  set locale(n) {
    pe(this, q, Ge).call(this, { locale: n });
  }
  get locale() {
    return this.config.locale;
  }
  /** What people can do in this viewer: features and their parts, on or off. */
  set features(n) {
    pe(this, q, Ge).call(this, { features: n });
  }
  get features() {
    return this.config.features;
  }
  /**
   * The features and commands this viewer doesn't have.
   * @deprecated Use `features`; goes in 4.0.
   */
  set disable(n) {
    pe(this, q, Ge).call(this, { disable: n });
  }
  get disable() {
    return this.config.disable;
  }
  /** Every feature that changes the document off, or all but `except`. */
  set readOnly(n) {
    pe(this, q, Ge).call(this, { readOnly: n });
  }
  get readOnly() {
    return this.config.readOnly;
  }
  /** How a document at a URL downloads: your own `fetch`. The next download uses a new one. */
  set fetch(n) {
    pe(this, q, Ge).call(this, { fetch: n });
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
    pe(this, q, Ge).call(this, { sync: n });
  }
  get sync() {
    return this.config.sync;
  }
  /** Your app's state, which your commands read: a new value, and every button asks again. */
  set appState(n) {
    pe(this, q, Ge).call(this, { appState: n });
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
    return L(this, ct);
  }
  connectedCallback() {
    for (const n of ux) {
      if (!Object.prototype.hasOwnProperty.call(this, n)) continue;
      const o = Reflect.get(this, n);
      Reflect.deleteProperty(this, n), Reflect.set(this, n, o);
    }
    this.hasAttribute(px) && L(this, Dt) === null || queueMicrotask(() => {
      this.isConnected && !L(this, He) && pe(this, q, wo).call(this);
    });
  }
  disconnectedCallback() {
    pe(this, q, ua).call(this);
  }
  attributeChangedCallback() {
    L(this, He) && pe(this, q, da).call(this);
  }
};
Dt = new WeakMap(), xt = new WeakMap(), He = new WeakMap(), De = new WeakMap(), Ve = new WeakMap(), Rn = new WeakMap(), Dn = new WeakMap(), ct = new WeakMap(), $t = new WeakMap(), kt = new WeakMap(), zt = new WeakMap(), Do = new WeakMap(), $n = new WeakMap(), q = new WeakSet(), Ge = function(n) {
  this.config = { ...L(this, Dt), ...n };
}, /** Show the current config: in place when only live keys changed, else on a new viewer. */
da = function() {
  if (!this.isConnected) return;
  const n = L(this, De);
  if (!L(this, He) || !n) {
    pe(this, q, wo).call(this);
    return;
  }
  const o = this.config, r = V_(n, o);
  if (r.length === 0) return;
  if (!r.every(W_)) {
    pe(this, q, wo).call(this);
    return;
  }
  le(this, De, o), r.includes("theme") && pe(this, q, fa).call(this, o.theme);
  const a = L(this, $n).call(this, o.sync), s = (l) => l === "src" || l === "fetch" || l === "sync" && a === L(this, Ve).sync;
  if (!r.every(s)) {
    const { theme: l, locale: d, features: c, disable: p, readOnly: f, appState: u } = o;
    le(this, Ve, { ...L(this, Ve), theme: l, locale: d, features: c, disable: p, readOnly: f, sync: a, appState: u }), L(this, He).render(Ae(gl, L(this, Ve)));
  }
  r.includes("src") && pe(this, q, wu).call(this);
}, /**
 * Show `src` once the changes made in this task are in. A wrapper sets the element's keys one
 * by one, `src` among them, and its document opens with what was set with it.
 */
wu = function() {
  L(this, kt) || (le(this, kt, !0), queueMicrotask(() => {
    L(this, kt) && pe(this, q, pa).call(this);
  }));
}, ua = function() {
  le(this, ct, null), le(this, kt, !1), le(this, $t, null), L(this, zt).clear(), le(this, De, null), le(this, Ve, null), L(this, He)?.unmount(), le(this, He, null);
}, $o = new WeakMap(), zo = new WeakMap(), Fo = new WeakMap(), /**
 * Open the document `src` names in the place of the one the previous `src` opened, which
 * closes. `documents` takes over from `src` when the config has them.
 */
pa = function() {
  var p;
  le(this, kt, !1);
  const n = L(this, ct), o = L(this, De);
  if (!n || !o || o.documents) return;
  const { documents: r } = n, a = L(this, $t);
  if (a && o.src != null && ((p = L(this, Dn)) != null && p.call(this, a.input, o.src))) return;
  le(this, $t, null);
  const s = a && r.has(a.id) ? a.id : a?.reserved, l = s ? r.getOrder().indexOf(s) : -1;
  let d = () => {
  };
  const c = new Promise((f) => d = f);
  if (o.src != null && pe(this, q, _u).call(this, o.src, l, a ? c : void 0), a) {
    const f = a.id;
    L(this, zt).add(f);
    const u = /* @__PURE__ */ new Set([a.reserved, f]), m = () => {
      L(this, zt).delete(f), d();
    };
    Promise.all([...u].map((g) => r.close(g))).then(() => a.opened).then((g) => g !== null && !u.has(g) ? r.close(g) : void 0).then(m, m);
  }
}, /** Open `src` as the `src` document, at `position` in the tabs, once `after` settles. */
_u = function(n, o, r) {
  const { documents: a } = L(this, ct), s = L(this, Rn).call(this, n), l = pe(this, q, xu).call(this, s), { source: d, name: c } = ra(s, l, r), p = new Set(a.getOrder()), f = a.open(d, c !== void 0 ? { name: c } : {}), u = a.getOrder().find((h) => !p.has(h)), m = f.then(
    ({ document: h }) => h.id,
    () => null
  );
  if (!u) return;
  const g = {
    reserved: u,
    id: Ln(s) ? u : l,
    opened: m,
    input: s
  };
  le(this, $t, g), m.then((h) => {
    h !== null && (g.id = h);
  }), o >= 0 && a.move(u, o);
}, /** The id `src` asks for, or with a number after it while a document still has it. */
xu = function(n) {
  const o = hu(n), r = (s) => L(this, zt).has(s) || !!L(this, ct)?.documents.has(s);
  let a = o;
  for (let s = 2; r(a); s++) a = `${o}#${s}`;
  return a;
}, /** The chrome's sheets, and the theme's tokens after them, so they win over its defaults. */
fa = function(n) {
  const o = vy(n, ca);
  this.shadowRoot.adoptedStyleSheets = [...sx(), ...o ? [lr(o)] : []];
}, wo = function() {
  if (!this.shadowRoot) {
    const g = this.attachShadow({ mode: "open" });
    le(this, xt, document.createElement("div")), L(this, xt).setAttribute(yu, ""), g.appendChild(L(this, xt));
  }
  pe(this, q, ua).call(this);
  const n = this.config;
  cx(n);
  const {
    src: o,
    documents: r,
    engine: a,
    theme: s,
    fetch: l,
    sync: d,
    ...c
  } = n;
  pe(this, q, fa).call(this, s), le(this, De, n);
  const { engine: p, sourceOf: f = (g) => g, follows: u, plugins: m } = lx(n);
  le(this, Rn, f), le(this, Dn, u), le(this, Ve, {
    engine: p,
    initialDocuments: r && J_(r, f, (g) => console.warn(`[embedpdf] ${g}`)),
    fetch: L(this, Do),
    sync: L(this, $n).call(this, d),
    theme: s,
    themeTarget: L(this, xt),
    // The viewer's own components among the children (`<epdf-button>`, `<epdf-menu>`).
    components: aa(this),
    ...c,
    plugins: q_(m, c.plugins),
    // The element's own, which call the config's after its events.
    onReady: L(this, $o),
    onDocumentChange: L(this, zo),
    onPanelResize: L(this, Fo)
  }), le(this, He, ag(L(this, xt))), L(this, He).render(Ae(gl, L(this, Ve)));
}, Bo.observedAttributes = ["src", "locale", "theme"], Bo.defaultEngineProvider = null;
let Ro = Bo;
typeof customElements < "u" && !customElements.get("embedpdf-viewer") && customElements.define("embedpdf-viewer", Ro);
function Ok(e) {
  const { target: t, ...n } = e, o = typeof t == "string" ? document.querySelector(t) : t;
  if (!o) throw new Error(`[embedpdf] init: target not found: ${String(t)}`);
  const r = document.createElement("embedpdf-viewer");
  return r.config = n, o.appendChild(r), r;
}
export {
  Zv as $,
  S as A,
  U as B,
  Me as C,
  Zb as D,
  Ro as E,
  pt as F,
  lv as G,
  cv as H,
  nd as I,
  Pe as J,
  yk as K,
  Oe as L,
  ir as M,
  hk as N,
  Ob as O,
  G as P,
  ri as Q,
  sv as R,
  D as S,
  vd as T,
  Pb as U,
  xe as V,
  Vn as W,
  Vg as X,
  yb as Y,
  de as Z,
  te as _,
  ia as a,
  se as a0,
  Ba as a1,
  td as a2,
  Sb as a3,
  Dc as a4,
  To as a5,
  rt as a6,
  wd as a7,
  E0 as a8,
  C0 as a9,
  ky as aA,
  _k as aB,
  $0 as aC,
  Qo as aD,
  Cv as aE,
  $a as aF,
  rn as aG,
  Jo as aH,
  Co as aI,
  jc as aJ,
  N0 as aa,
  Mb as ab,
  Vb as ac,
  vk as ad,
  gk as ae,
  wr as af,
  no as ag,
  I0 as ah,
  wk as ai,
  D0 as aj,
  dk as ak,
  Wg as al,
  kk as am,
  xk as an,
  qr as ao,
  nt as ap,
  R as aq,
  uk as ar,
  Cc as as,
  wg as at,
  ls as au,
  Tv as av,
  Ie as aw,
  tt as ax,
  Sk as ay,
  er as az,
  la as b,
  sa as c,
  ax as d,
  Ms as e,
  Dv as f,
  ut as g,
  bb as h,
  Ok as i,
  pk as j,
  C as k,
  i as l,
  Y as m,
  we as n,
  Ey as o,
  K0 as p,
  F as q,
  Fe as r,
  Mk as s,
  Py as t,
  Q as u,
  T as v,
  bk as w,
  Qg as x,
  fk as y,
  mk as z
};
//# sourceMappingURL=init-Db3s0oLR.js.map

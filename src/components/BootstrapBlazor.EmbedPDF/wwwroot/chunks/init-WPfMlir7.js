var _i = (e) => {
  throw TypeError(e);
};
var fr = (e, t, n) => t.has(e) || _i("Cannot " + n);
var I = (e, t, n) => (fr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), he = (e, t, n) => t.has(e) ? _i("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), le = (e, t, n, o) => (fr(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n), pe = (e, t, n) => (fr(e, t, "access private method"), n);
import { formatShortcut as wl, modesOf as yl, barsInMode as ku, modeCommandOf as yo, panelCommandOf as zt, createLayout as Su, EXPANDED_MIN_WIDTH_PX as Mu, barsAt as Ou, menuOf as _l, compileBar as xl, sameShortcut as Pu, normalizeBar as fa, stripGroupsOf as Cu, sameStripGroups as Tu, layoutToolbar as Eu, groupMenuView as $n, VIEW_MODE_COMMAND as kl, resolveLayout as Au, tabsOf as Nu, edgeStackOf as Lu, hostOf as Iu, sizeOf as Ru, omittedCommandsOf as Du, validateLayout as $u, floatStackOf as zu, barsInPanel as Fu, panelPresentationsOf as Bu, hideWhenIdleOf as Ku, panelWidthFieldsOf as ju, hasVisibleUnits as Hu, commandOfUnit as Uu, didYouMean as Gu } from "@embedpdf/core-ui";
import { standardCommandsBrowser as ma, browserTextMeasurer as Wu, browserPrinter as Vu, browserClock as qu, observeAnchoredFit as Yu, sameAnchoredFit as Xu, projectAnchoredTarget as Zu, scrollbarLayout as xi, attachScrollbar as Ju, paintDefault as zn, stageViewProjector as Qu, createStageSurface as ep, pageSurfaceLayout as tp, makePageContext as np, stagePageDemand as op, paint as Xe, ZOOM_BOX_DASH as rp, zoomBoxPaint as ap, pageLayersOf as Bo, rectInPixels as Bt, SNAPSHOT_BOX_DASH as ip, snapshotBoxPaint as sp, pictureLayerOptionsOf as Sl, partsDrawnTwice as lp, whenPresented as cp, bindPaintedImage as dp, toolCursorsOf as up, wireSelectionClipboard as pp, mixAccent as fp, svgPoints as mp, quadInPixels as hp, attachSelectionHandle as gp, samePageBounds as bp, sameSelectionEndpoints as vp, createFontMounts as wp, fontProgramsOf as yp, sameSelectionAnchor as _p, sameRotationAnchor as xp, pickRequestedFile as kp, installFilePickerProvider as Sp, loadAppearanceUrls as Ml, editingTextKeyOf as Mp, pictureOrPainting as Ol, shownAppearance as Pl, rasterInFrame as Op, ghostOpacity as ha, recordAccentStyleOf as Pp, recordOutlineStyleOf as Cp, recordPlaceholderStyleOf as Tp, frameInPixels as Dr, annotationDrawingOf as Ep, layerTextBoxesOf as Ap, bakedAppearanceOf as Np, lookFrameOf as Lp, registerRendererBehaviors as Ip, sceneViewBox as Rp, svgShapesOf as Cl, freeTextBoxOf as Dp, loadObjectUrl as $p, PREVIEW_Z_INDEX as zp, chromeInPixels as Fp, previewZIndexOf as Bp, annotationChromePaint as Kp, createTextBoxEditorFollower as jp, createShownUrls as Tl, enrichCommentThreads as Hp, objectUrlOf as Up, isolateWheel as Gp, ariaRequiredOf as Ko, createOptimisticSelection as Wp, formFocusRingStyleOf as Vp, fieldControlFor as qp, formColorsOf as Yp, FORM_BUTTON_FILL as ga, listBoxControlStyleOf as Xp, FORM_CONTROL_FILL as Zp, toggleSaysRequired as Jp, pressToggle as Qp, createTextFieldEditor as ef, textFieldEditorStyleOf as tf, autocompleteOf as nf, fieldPlaceholderStyleOf as of, bindFieldFocus as rf, bindPressFocus as af, widgetBoxStyleOf as ki, claimClick as sf, isolatePointerDown as ba, fieldControlPlaceOf as lf, createFieldControlPress as cf, isClickClaimed as df, runsActionOnClick as uf, navigableLinksOf as pf, linkAnchorOf as ff, linkActivateContextOf as mf, sendLinkEvent as Yn, hoverLink as hf, isModifiedClick as gf, openExternalUri as bf, bindCommandShortcuts as Si, isMacPlatform as jo, createSurfaceFocusFollower as vf, copySelection as wf, copyImage as yf, saveFile as va, pickFile as wa, deepActiveElementOf as En, moveFocusInto as _f, attachFocusTrap as xf, observeClientGeometry as Ho, directionOf as ya, anchoredViewOf as El, fitAnchoredRect as kf, indexedDbByteStore as Sf, observeOutsidePress as _a, computeReleaseVelocity as Mf, observeContentLength as Of, attachToolbarFocus as Pf, toolbarMeasureKey as Mi, TOOLBAR_ITEM_ATTRIBUTE as Al, focusablesIn as Cf, attachMenuKeys as xa, observeLength as Nl, observeOwnLength as Tf, createToolbarLengths as Ef, ownLengthOf as Af, isUnavailable as Nf, createDefaultActionsUiAdapter as Lf, searchHighlightsOf as If, createClickDetector as Rf, observeWidth as ka, isFromTextField as Df, observeHeight as $f, vibrationFeedback as zf } from "@embedpdf/web";
import { createDocumentCommands as Ff } from "@embedpdf/core/commands";
import { createAnnotationCommands as Bf } from "@embedpdf/plugin-annotation/commands";
import { createHistoryCommands as Kf } from "@embedpdf/plugin-history/commands";
import { createInteractionCommands as jf } from "@embedpdf/plugin-interaction/commands";
import { createRenderCommands as Hf } from "@embedpdf/plugin-render/commands";
import { createSelectionCommands as Uf } from "@embedpdf/plugin-selection/commands";
import { createStageCommands as Gf } from "@embedpdf/plugin-stage/commands";
import { ShellToken as j, shellState as Wf, shellPlugin as Vf } from "@embedpdf/plugin-shell";
import { interactionState as qf, InteractionToken as Uo, interactionPlugin as Yf, feedbackPlugin as Xf } from "@embedpdf/plugin-interaction";
import { createScrollHandler as Zf, createZoomDragHandler as Jf, stageState as Oi, ZoomMode as mr, StageToken as dt, stagePlugin as Pi } from "@embedpdf/plugin-stage";
import { RenderToken as sn, SNAPSHOT_TOOL as hr, renderPlugin as Qf } from "@embedpdf/plugin-render";
import { standInFor as em, documentsState as Ci, DocumentsToken as Te, documentState as Ti, shallowEqual as Fn, VIEWER_DEFAULTS as tm, viewerSettingsOf as nm, isLocalEngine as Ll, createKernel as om, createSyncFollower as Il, toPageRef as _o, annotationKey as xo, createCapabilityToken as rm, mergeSettings as am, isPluginError as Ei, isReadMember as im, PluginError as An, isPdf as sm } from "@embedpdf/core";
import { RedactionToken as vt, redactionPlugin as lm } from "@embedpdf/plugin-redaction";
import { measurementState as cm, NO_PAGE_SCALE as dm, MeasurementToken as Ot, measurementPlugin as um } from "@embedpdf/plugin-measurement";
import { StampToken as Ce, stampState as pm, persistStampLibraries as fm, restoreStampLibraries as mm, stampPlugin as hm } from "@embedpdf/plugin-stamp";
import { i18nState as gm, I18nToken as Go, negotiateLocale as Wo, i18nPlugin as bm } from "@embedpdf/plugin-i18n";
import { CommandsToken as Fe, resolvedCommandsEqual as vm, unknownCommandWarning as wm, boundCommandOf as ym, unregisteredCommand as _m, commandsPlugin as xm } from "@embedpdf/plugin-commands";
import { LinkToken as ko, linkPlugin as km } from "@embedpdf/plugin-link";
import { HistoryToken as Xn, historyPlugin as Sm } from "@embedpdf/plugin-history";
import { FormToken as Kt, formState as Mm, formPlugin as Om } from "@embedpdf/plugin-form";
import { annotationKey as qt, AnnotationToken as _e, annotationPlugin as Pm } from "@embedpdf/plugin-annotation";
import { armSelectionHandle as Cm, selectionHandleViewOf as Ai, SelectionToken as Bn, selectionState as Tm, selectionHandleEndpointsOf as Em, selectionHandleGeometry as Am, HANDLE_BAR as Zn, HANDLE_PAD as At, HANDLE_HEAD as bn, selectionPlugin as Nm } from "@embedpdf/plugin-selection";
import { outlineState as Lm, OutlineToken as Vo, outlinePlugin as Im } from "@embedpdf/plugin-outline";
import { attachmentState as Rm, AttachmentToken as qo, attachmentPlugin as Dm } from "@embedpdf/plugin-attachment";
import { PageEditToken as Yo, pageEditState as $m, pageEditPlugin as zm } from "@embedpdf/plugin-page-edit";
import { SignatureToken as ln, signatureState as Fm, SIGNATURES_LIBRARY_KIND as Bm, signerRowsOf as Km, signaturePlugin as jm } from "@embedpdf/plugin-signature";
import { LOCALES as Hm, loadDefaultLibrary as Um } from "@embedpdf/default-stamps/library";
import { InteractionToken as $r } from "@embedpdf/plugin-interaction/contract";
import { InteractionToken as Sa } from "@embedpdf/plugin-interaction/contract/host";
import { StageToken as Rl } from "@embedpdf/plugin-stage/contract";
import { CommandsToken as Ma } from "@embedpdf/plugin-commands/contract/host";
import { resolvedCommandsEqual as Gm, unregisteredCommand as Wm } from "@embedpdf/plugin-commands/contract";
import { fontProgramFamily as Vm } from "@embedpdf/core-fonts";
import { DEFAULT_SIGNATURE_FONTS as qm, loadSignatureFont as Ym } from "@embedpdf/default-signature-fonts/library";
import { RenderToken as He } from "@embedpdf/plugin-render/contract/host";
import { SelectionToken as Yt } from "@embedpdf/plugin-selection/contract/host";
import { hasLiveDrawing as Xm, scene as Zm, MITER_LIMIT as Dl } from "@embedpdf/core-annotation";
import { AnnotationToken as St, previewBucket as Jm } from "@embedpdf/plugin-annotation/contract/host";
import { annotationState as Qm, AnnotationToken as $l } from "@embedpdf/plugin-annotation/contract";
import { ActionsToken as zl, actionsPlugin as eh } from "@embedpdf/plugin-actions";
import { FontsToken as th } from "@embedpdf/plugin-fonts/contract";
import { FormToken as we } from "@embedpdf/plugin-form/contract/host";
import { SignatureToken as zr } from "@embedpdf/plugin-signature/contract";
import { createHoverPump as nh, ActionsToken as oh } from "@embedpdf/plugin-actions/contract";
import { LinkToken as Fl } from "@embedpdf/plugin-link/contract/host";
import { searchState as rh, SearchToken as cn, searchPlugin as ah } from "@embedpdf/plugin-search";
import { FontsToken as ih, fontsPlugin as sh } from "@embedpdf/plugin-fonts";
import { MetadataToken as lh, metadataPlugin as ch } from "@embedpdf/plugin-metadata";
var Kn, N, Bl, gt, Ni, Kl, jl, gr, po, kn, Hl, Oa, Fr, Br, Ul, So = {}, Mo = [], dh = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, jn = Array.isArray;
function Ye(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Pa(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function Ae(e, t, n) {
  var o, r, a, s = {};
  for (a in t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : s[a] = t[a];
  if (arguments.length > 2 && (s.children = arguments.length > 3 ? Kn.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (a in e.defaultProps) s[a] === void 0 && (s[a] = e.defaultProps[a]);
  return Sn(e, s, o, r, null);
}
function Sn(e, t, n, o, r) {
  var a = { type: e, props: t, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: r ?? ++Bl, __i: -1, __u: 0 };
  return r == null && N.vnode != null && N.vnode(a), a;
}
function uh() {
  return { current: null };
}
function D(e) {
  return e.children;
}
function Se(e, t) {
  this.props = e, this.context = t;
}
function tn(e, t) {
  if (t == null) return e.__ ? tn(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? tn(e) : null;
}
function ph(e) {
  if (e.__P && e.__d) {
    var t = e.__v, n = t.__e, o = [], r = [], a = Ye({}, t);
    a.__v = t.__v + 1, N.vnode && N.vnode(a), Ca(e.__P, a, t, e.__n, e.__P.namespaceURI, 32 & t.__u ? [n] : null, o, n ?? tn(t), !!(32 & t.__u), r), a.__v = t.__v, a.__.__k[a.__i] = a, Yl(o, a, r), t.__e = t.__ = null, a.__e != n && Gl(a);
  }
}
function Gl(e) {
  if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
    if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
  }), Gl(e);
}
function Kr(e) {
  (!e.__d && (e.__d = !0) && gt.push(e) && !Oo.__r++ || Ni != N.debounceRendering) && ((Ni = N.debounceRendering) || Kl)(Oo);
}
function Oo() {
  try {
    for (var e, t = 1; gt.length; ) gt.length > t && gt.sort(jl), e = gt.shift(), t = gt.length, ph(e);
  } finally {
    gt.length = Oo.__r = 0;
  }
}
function Wl(e, t, n, o, r, a, s, l, d, c, p) {
  var f, u, m, g, h, v, b, w = o && o.__k || Mo, _ = t.length;
  for (d = fh(n, t, w, d, _), f = 0; f < _; f++) (m = n.__k[f]) != null && (u = m.__i != -1 && w[m.__i] || So, m.__i = f, v = Ca(e, m, u, r, a, s, l, d, c, p), g = m.__e, m.ref && u.ref != m.ref && (u.ref && Ta(u.ref, null, m), p.push(m.ref, m.__c || g, m)), h == null && g != null && (h = g), (b = !!(4 & m.__u)) || u.__k === m.__k ? (d = Vl(m, d, e, b), b && u.__e && (u.__e = null)) : typeof m.type == "function" && v !== void 0 ? d = v : g && (d = g.nextSibling), m.__u &= -7);
  return n.__e = h, d;
}
function fh(e, t, n, o, r) {
  var a, s, l, d, c, p = n.length, f = p, u = 0;
  for (e.__k = new Array(r), a = 0; a < r; a++) (s = t[a]) != null && typeof s != "boolean" && typeof s != "function" ? (typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? s = e.__k[a] = Sn(null, s, null, null, null) : jn(s) ? s = e.__k[a] = Sn(D, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? s = e.__k[a] = Sn(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : e.__k[a] = s, d = a + u, s.__ = e, s.__b = e.__b + 1, l = null, (c = s.__i = mh(s, n, d, f)) != -1 && (f--, (l = n[c]) && (l.__u |= 2)), l == null || l.__v == null ? (c == -1 && (r > p ? u-- : r < p && u++), typeof s.type != "function" && (s.__u |= 4)) : c != d && (c == d - 1 ? u-- : c == d + 1 ? u++ : (c > d ? u-- : u++, s.__u |= 4))) : e.__k[a] = null;
  if (f) for (a = 0; a < p; a++) (l = n[a]) != null && (2 & l.__u) == 0 && (l.__e == o && (o = tn(l)), Zl(l, l));
  return o;
}
function Vl(e, t, n, o) {
  var r, a;
  if (typeof e.type == "function") {
    for (r = e.__k, a = 0; r && a < r.length; a++) r[a] && (r[a].__ = e, t = Vl(r[a], t, n, o));
    return t;
  }
  e.__e != t && (o && (t && e.type && !t.parentNode && (t = tn(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
  do
    t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function $e(e, t) {
  return t = t || [], e == null || typeof e == "boolean" || (jn(e) ? e.some(function(n) {
    $e(n, t);
  }) : t.push(e)), t;
}
function mh(e, t, n, o) {
  var r, a, s, l = e.key, d = e.type, c = t[n], p = c != null && (2 & c.__u) == 0;
  if (c === null && l == null || p && l == c.key && d == c.type) return n;
  if (o > (p ? 1 : 0)) {
    for (r = n - 1, a = n + 1; r >= 0 || a < t.length; ) if ((c = t[s = r >= 0 ? r-- : a++]) != null && (2 & c.__u) == 0 && l == c.key && d == c.type) return s;
  }
  return -1;
}
function Li(e, t, n) {
  t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || dh.test(t) ? n : n + "px";
}
function Jn(e, t, n, o, r) {
  var a, s;
  e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
  else {
    if (typeof o == "string" && (e.style.cssText = o = ""), o) for (t in o) n && t in n || Li(e.style, t, "");
    if (n) for (t in n) o && n[t] == o[t] || Li(e.style, t, n[t]);
  }
  else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(Hl, "$1")), s = t.toLowerCase(), t = s in e || t == "onFocusOut" || t == "onFocusIn" ? s.slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + a] = n, n ? o ? n[kn] = o[kn] : (n[kn] = Oa, e.addEventListener(t, a ? Br : Fr, a)) : e.removeEventListener(t, a ? Br : Fr, a);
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
function Ii(e) {
  return function(t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t[po] == null) t[po] = Oa++;
      else if (t[po] < n[kn]) return;
      return n(N.event ? N.event(t) : t);
    }
  };
}
function Ca(e, t, n, o, r, a, s, l, d, c) {
  var p, f, u, m, g, h, v, b, w, _, S, M, x, O, P, E, z = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (d = !!(32 & n.__u), a = [l = t.__e = n.__e]), (p = N.__b) && p(t);
  e: if (typeof z == "function") {
    f = s.length;
    try {
      if (w = t.props, _ = z.prototype && z.prototype.render, S = (p = z.contextType) && o[p.__c], M = p ? S ? S.props.value : p.__ : o, n.__c ? b = (u = t.__c = n.__c).__ = u.__E : (_ ? t.__c = u = new z(w, M) : (t.__c = u = new Se(w, M), u.constructor = z, u.render = gh), S && S.sub(u), u.state || (u.state = {}), u.__n = o, m = u.__d = !0, u.__h = [], u._sb = []), _ && u.__s == null && (u.__s = u.state), _ && z.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ye({}, u.__s)), Ye(u.__s, z.getDerivedStateFromProps(w, u.__s))), g = u.props, h = u.state, u.__v = t, m) _ && z.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), _ && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (_ && z.getDerivedStateFromProps == null && w !== g && u.componentWillReceiveProps != null && u.componentWillReceiveProps(w, M), t.__v == n.__v || !u.__e && u.shouldComponentUpdate != null && u.shouldComponentUpdate(w, u.__s, M) === !1) {
          t.__v != n.__v && (u.props = w, u.state = u.__s, u.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(B) {
            B && (B.__ = t);
          }), Mo.push.apply(u.__h, u._sb), u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(w, u.__s, M), _ && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(g, h, v);
        });
      }
      if (u.context = M, u.props = w, u.__P = e, u.__e = !1, x = N.__r, O = 0, _) u.state = u.__s, u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), Mo.push.apply(u.__h, u._sb), u._sb = [];
      else do
        u.__d = !1, x && x(t), p = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++O < 25);
      u.state = u.__s, u.getChildContext != null && (o = Ye(Ye({}, o), u.getChildContext())), _ && !m && u.getSnapshotBeforeUpdate != null && (v = u.getSnapshotBeforeUpdate(g, h)), P = p != null && p.type === D && p.key == null ? Xl(p.props.children) : p, l = Wl(e, jn(P) ? P : [P], t, n, o, r, a, s, l, d, c), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), b && (u.__E = u.__ = null);
    } catch (B) {
      if (s.length = f, t.__v = null, d || a != null) {
        if (B.then) {
          for (t.__u |= d ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          a != null && (a[a.indexOf(l)] = null), t.__e = l;
        } else if (a != null) for (E = a.length; E--; ) Pa(a[E]);
      } else t.__e = n.__e;
      t.__k == null && (t.__k = n.__k || []), B.then || ql(t), N.__e(B, t, n);
    }
  } else a == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : l = t.__e = hh(n.__e, t, n, o, r, a, s, d, c);
  return (p = N.diffed) && p(t), 128 & t.__u ? void 0 : l;
}
function ql(e) {
  e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(ql));
}
function Yl(e, t, n) {
  for (var o = 0; o < n.length; o++) Ta(n[o], n[++o], n[++o]);
  N.__c && N.__c(t, e), e.some(function(r) {
    try {
      e = r.__h, r.__h = [], e.some(function(a) {
        a.call(r);
      });
    } catch (a) {
      N.__e(a, r.__v);
    }
  });
}
function Xl(e) {
  return typeof e != "object" || e == null || e.__b > 0 ? e : jn(e) ? e.map(Xl) : e.constructor !== void 0 ? null : Ye({}, e);
}
function hh(e, t, n, o, r, a, s, l, d) {
  var c, p, f, u, m, g, h, v = n.props || So, b = t.props, w = t.type;
  if (w == "svg" ? r = "http://www.w3.org/2000/svg" : w == "math" ? r = "http://www.w3.org/1998/Math/MathML" : r || (r = "http://www.w3.org/1999/xhtml"), a != null) {
    for (c = 0; c < a.length; c++) if ((m = a[c]) && "setAttribute" in m == !!w && (w ? m.localName == w : m.nodeType == 3)) {
      e = m, a[c] = null;
      break;
    }
  }
  if (e == null) {
    if (w == null) return document.createTextNode(b);
    e = document.createElementNS(r, w, b.is && b), l && (N.__m && N.__m(t, a), l = !1), a = null;
  }
  if (w == null) v === b || l && e.data == b || (e.data = b);
  else {
    if (a = w == "textarea" && b.defaultValue != null ? null : a && Kn.call(e.childNodes), !l && a != null) for (v = {}, c = 0; c < e.attributes.length; c++) v[(m = e.attributes[c]).name] = m.value;
    for (c in v) m = v[c], c == "dangerouslySetInnerHTML" ? f = m : c == "children" || c in b || c == "value" && "defaultValue" in b || c == "checked" && "defaultChecked" in b || Jn(e, c, null, m, r);
    for (c in b) m = b[c], c == "children" ? u = m : c == "dangerouslySetInnerHTML" ? p = m : c == "value" ? g = m : c == "checked" ? h = m : l && typeof m != "function" || v[c] === m || Jn(e, c, m, v[c], r);
    if (p) l || f && (p.__html == f.__html || p.__html == e.innerHTML) || (e.innerHTML = p.__html), t.__k = [];
    else if (f && (e.innerHTML = ""), Wl(t.type == "template" ? e.content : e, jn(u) ? u : [u], t, n, o, w == "foreignObject" ? "http://www.w3.org/1999/xhtml" : r, a, s, a ? a[0] : n.__k && tn(n, 0), l, d), a != null) for (c = a.length; c--; ) Pa(a[c]);
    l && w != "textarea" || (c = "value", w == "progress" && g == null ? e.removeAttribute("value") : g != null && (g !== e[c] || w == "progress" && !g || w == "option" && g != v[c]) && Jn(e, c, g, v[c], r), c = "checked", h != null && h != e[c] && Jn(e, c, h, v[c], r));
  }
  return e;
}
function Ta(e, t, n) {
  try {
    if (typeof e == "function") {
      var o = typeof e.__u == "function";
      o && e.__u(), o && t == null || (e.__u = e(t));
    } else e.current = t;
  } catch (r) {
    N.__e(r, n);
  }
}
function Zl(e, t, n) {
  var o, r;
  if (N.unmount && N.unmount(e), (o = e.ref) && (o.current && o.current != e.__e || Ta(o, null, t)), (o = e.__c) != null) {
    if (o.componentWillUnmount) try {
      o.componentWillUnmount();
    } catch (a) {
      N.__e(a, t);
    }
    o.base = o.__P = o.__n = null;
  }
  if (o = e.__k) for (r = 0; r < o.length; r++) o[r] && Zl(o[r], t, n || typeof e.type != "function");
  n || Pa(e.__e), e.__c = e.__ = e.__e = void 0;
}
function gh(e, t, n) {
  return this.constructor(e, n);
}
function Ft(e, t, n) {
  var o, r, a, s;
  t == document && (t = document.documentElement), N.__ && N.__(e, t), r = (o = typeof n == "function") ? null : n && n.__k || t.__k, a = [], s = [], Ca(t, e = (!o && n || t).__k = Ae(D, null, [e]), r || So, So, t.namespaceURI, !o && n ? [n] : r ? null : t.firstChild ? Kn.call(t.childNodes) : null, a, !o && n ? n : r ? r.__e : t.firstChild, o, s), Yl(a, e, s), e.props.children = null;
}
function Jl(e, t) {
  Ft(e, t, Jl);
}
function bh(e, t, n) {
  var o, r, a, s, l = Ye({}, e.props);
  for (a in e.type && e.type.defaultProps && (s = e.type.defaultProps), t) a == "key" ? o = t[a] : a == "ref" ? r = t[a] : l[a] = t[a] === void 0 && s != null ? s[a] : t[a];
  return arguments.length > 2 && (l.children = arguments.length > 3 ? Kn.call(arguments, 2) : n), Sn(e.type, l, o || e.key, r || e.ref, null);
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
        s.__e = !0, Kr(s);
      });
    }, this.sub = function(a) {
      o.add(a);
      var s = a.componentWillUnmount;
      a.componentWillUnmount = function() {
        o && o.delete(a), s && s.call(a);
      };
    }), n.children;
  }
  return t.__c = "__cC" + Ul++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(n, o) {
    return n.children(o);
  }).contextType = t, t;
}
Kn = Mo.slice, N = { __e: function(e, t, n, o) {
  for (var r, a, s; t = t.__; ) if ((r = t.__c) && !r.__) try {
    if ((a = r.constructor) && a.getDerivedStateFromError != null && (r.setState(a.getDerivedStateFromError(e)), s = r.__d), r.componentDidCatch != null && (r.componentDidCatch(e, o || {}), s = r.__d), s) return r.__E = r;
  } catch (l) {
    e = l;
  }
  throw e;
} }, Bl = 0, Se.prototype.setState = function(e, t) {
  var n;
  n = this.__s != null && this.__s != this.state ? this.__s : this.__s = Ye({}, this.state), typeof e == "function" && (e = e(Ye({}, n), this.props)), e && Ye(n, e), e != null && this.__v && (t && this._sb.push(t), Kr(this));
}, Se.prototype.forceUpdate = function(e) {
  this.__v && (this.__e = !0, e && this.__h.push(e), Kr(this));
}, Se.prototype.render = D, gt = [], Kl = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, jl = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, Oo.__r = 0, gr = Math.random().toString(8), po = "__d" + gr, kn = "__a" + gr, Hl = /(PointerCapture)$|Capture$/i, Oa = 0, Fr = Ii(!1), Br = Ii(!0), Ul = 0;
var Pt, ce, br, Ri, nn = 0, Ql = [], fe = N, Di = fe.__b, $i = fe.__r, zi = fe.diffed, Fi = fe.__c, Bi = fe.unmount, Ki = fe.__;
function dn(e, t) {
  fe.__h && fe.__h(ce, e, nn || t), nn = 0;
  var n = ce.__H || (ce.__H = { __: [], __h: [] });
  return e >= n.__.length && n.__.push({}), n.__[e];
}
function C(e) {
  return nn = 1, Ct(tc, e);
}
function Ct(e, t, n) {
  var o = dn(Pt++, 2);
  if (o.t = e, !o.__c && (o.__ = [n ? n(t) : tc(void 0, t), function(l) {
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
  var n = dn(Pt++, 3);
  !fe.__s && Aa(n.__H, t) && (n.__ = e, n.u = t, ce.__H.__h.push(n));
}
function R(e, t) {
  var n = dn(Pt++, 4);
  !fe.__s && Aa(n.__H, t) && (n.__ = e, n.u = t, ce.__h.push(n));
}
function k(e) {
  return nn = 5, F(function() {
    return { current: e };
  }, []);
}
function Ea(e, t, n) {
  nn = 6, R(function() {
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
  var n = dn(Pt++, 7);
  return Aa(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function Ze(e, t) {
  return nn = 8, F(function() {
    return e;
  }, t);
}
function Y(e) {
  var t = ce.context[e.__c], n = dn(Pt++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(ce)), t.props.value) : e.__;
}
function ec(e, t) {
  fe.useDebugValue && fe.useDebugValue(t ? t(e) : e);
}
function nt() {
  var e = dn(Pt++, 11);
  if (!e.__) {
    for (var t = ce.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function vh() {
  for (var e; e = Ql.shift(); ) {
    var t = e.__H;
    if (e.__P && t) try {
      t.__h.some(fo), t.__h.some(jr), t.__h = [];
    } catch (n) {
      t.__h = [], fe.__e(n, e.__v);
    }
  }
}
fe.__b = function(e) {
  ce = null, Di && Di(e);
}, fe.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ki && Ki(e, t);
}, fe.__r = function(e) {
  $i && $i(e), Pt = 0;
  var t = (ce = e.__c).__H;
  t && (br === ce ? (t.__h = [], ce.__h = [], t.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
  })) : (t.__h.some(fo), t.__h.some(jr), t.__h = [], Pt = 0)), br = ce;
}, fe.diffed = function(e) {
  zi && zi(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (Ql.push(t) !== 1 && Ri === fe.requestAnimationFrame || ((Ri = fe.requestAnimationFrame) || wh)(vh)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u, n.u = void 0);
  })), br = ce = null;
}, fe.__c = function(e, t) {
  t.some(function(n) {
    try {
      n.__h.some(fo), n.__h = n.__h.filter(function(o) {
        return !o.__ || jr(o);
      });
    } catch (o) {
      t.some(function(r) {
        r.__h && (r.__h = []);
      }), t = [], fe.__e(o, n.__v);
    }
  }), Fi && Fi(e, t);
}, fe.unmount = function(e) {
  Bi && Bi(e);
  var t, n = e.__c;
  n && n.__H && (n.__H.__.some(function(o) {
    try {
      fo(o);
    } catch (r) {
      t = r;
    }
  }), n.__H = void 0, t && fe.__e(t, n.__v));
};
var ji = typeof requestAnimationFrame == "function";
function wh(e) {
  var t, n = function() {
    clearTimeout(o), ji && cancelAnimationFrame(t), setTimeout(e);
  }, o = setTimeout(n, 35);
  ji && (t = requestAnimationFrame(n));
}
function fo(e) {
  var t = ce, n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), ce = t;
}
function jr(e) {
  var t = ce;
  e.__c = e.__(), ce = t;
}
function Aa(e, t) {
  return !e || e.length !== t.length || t.some(function(n, o) {
    return n !== e[o];
  });
}
function tc(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function nc(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Hr(e, t) {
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
function oc(e) {
  e();
}
function rc(e) {
  return e;
}
function ac() {
  return [!1, oc];
}
var Na = R;
function Ur(e, t) {
  this.props = e, this.context = t;
}
function ot(e, t) {
  function n(r) {
    var a = this.props.ref;
    return a != r.ref && a && (typeof a == "function" ? a(null) : a.current = null), t ? !t(this.props, r) || a != r.ref : Hr(this.props, r);
  }
  function o(r) {
    return this.shouldComponentUpdate = n, Ae(e, r);
  }
  return o.displayName = "Memo(" + (e.displayName || e.name) + ")", o.__f = o.prototype.isReactComponent = !0, o.type = e, o;
}
(Ur.prototype = new Se()).isPureReactComponent = !0, Ur.prototype.shouldComponentUpdate = function(e, t) {
  return Hr(this.props, e) || Hr(this.state, t);
};
var Hi = N.__b;
N.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Hi && Hi(e);
};
var yh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function ic(e) {
  function t(n) {
    var o = nc({}, n);
    return delete o.ref, e(o, n.ref || null);
  }
  return t.$$typeof = yh, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var Ui = function(e, t) {
  return e == null ? null : $e($e(e).map(t));
}, _h = { map: Ui, forEach: Ui, count: function(e) {
  return e ? $e(e).length : 0;
}, only: function(e) {
  var t = $e(e);
  if (t.length !== 1) throw "Children.only";
  return t[0];
}, toArray: $e }, xh = N.__e;
N.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  xh(e, t, n, o);
};
var Gi = N.unmount;
function sc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = nc({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return sc(o, t, n);
  })), e;
}
function lc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return lc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function Mn() {
  this.__u = 0, this.o = null, this.__b = null;
}
function cc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function dc(e) {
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
function xn() {
  this.i = null, this.l = null;
}
N.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Gi && Gi(e);
}, (Mn.prototype = new Se()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = cc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = lc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, Mn.prototype.componentWillUnmount = function() {
  this.o = [];
}, Mn.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = sc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ae(D, null, e.fallback);
  return r && (r.__u &= -33), [Ae(D, null, t.__a ? null : e.children), r];
};
var Wi = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
function kh(e) {
  return this.getChildContext = function() {
    return e.context;
  }, e.children;
}
function Sh(e) {
  var t = this, n = e.h;
  if (t.componentWillUnmount = function() {
    Ft(null, t.v), t.v = null, t.h = null;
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
  Ft(Ae(kh, { context: t.context }, e.__v), t.v);
}
function La(e, t) {
  var n = Ae(Sh, { __v: e, h: t });
  return n.containerInfo = t, n;
}
(xn.prototype = new Se()).__a = function(e) {
  var t = this, n = cc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), Wi(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, xn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = $e(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, xn.prototype.componentDidUpdate = xn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    Wi(e, n, t);
  });
};
var uc = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Mh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Oh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ph = /[A-Z0-9]/g, Ch = typeof document < "u", Th = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Eh(e, t, n) {
  return t.__k == null && (t.textContent = ""), Ft(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Ah(e, t, n) {
  return Jl(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Se.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Se.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Vi = N.event;
N.event = function(e) {
  return Vi && (e = Vi(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var Ia, Nh = { configurable: !0, get: function() {
  return this.class;
} }, qi = N.vnode;
N.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || Ch && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Th(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Oh.test(s) && (s = d) : d = s = "oninput" : a && Mh.test(s) ? s = s.replace(Ph, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", Nh)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = uc, qi && qi(e);
};
var Yi = N.__r;
N.__r = function(e) {
  Yi && Yi(e), Ia = e.__c;
};
var Xi = N.diffed;
N.diffed = function(e) {
  Xi && Xi(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Ia = null;
};
var Lh = { ReactCurrentDispatcher: { current: { readContext: function(e) {
  return Ia.__n[e.__c].props.value;
}, useCallback: Ze, useContext: Y, useDebugValue: ec, useDeferredValue: rc, useEffect: T, useId: nt, useImperativeHandle: Ea, useInsertionEffect: Na, useLayoutEffect: R, useMemo: F, useReducer: Ct, useRef: k, useState: C, useSyncExternalStore: et, useTransition: ac } } }, Ih = "18.3.1";
function Rh(e) {
  return Ae.bind(null, e);
}
function Xo(e) {
  return !!e && e.$$typeof === uc;
}
function Dh(e) {
  return Xo(e) && e.type === D;
}
function $h(e) {
  return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function zh(e) {
  return Xo(e) ? bh.apply(null, arguments) : e;
}
function Fh(e) {
  return !!e.__k && (Ft(null, e), !0);
}
function Bh(e) {
  return e && (e.base || e.nodeType === 1 && e) || null;
}
var Kh = function(e, t) {
  return e(t);
}, jh = function(e, t) {
  var n = N.debounceRendering;
  N.debounceRendering = function(r) {
    return r();
  };
  var o = e(t);
  return N.debounceRendering = n, o;
}, Hh = Xo, Uh = { useState: C, useId: nt, useReducer: Ct, useEffect: T, useLayoutEffect: R, useInsertionEffect: Na, useTransition: ac, useDeferredValue: rc, useSyncExternalStore: et, startTransition: oc, useRef: k, useImperativeHandle: Ea, useMemo: F, useCallback: Ze, useContext: Y, useDebugValue: ec, version: "18.3.1", Children: _h, render: Eh, hydrate: Ah, unmountComponentAtNode: Fh, createPortal: La, createElement: Ae, createContext: ve, createFactory: Rh, cloneElement: zh, createRef: uh, Fragment: D, isValidElement: Xo, isElement: Hh, isFragment: Dh, isMemo: $h, findDOMNode: Bh, Component: Se, PureComponent: Ur, memo: ot, forwardRef: ic, flushSync: jh, unstable_batchedUpdates: Kh, StrictMode: D, Suspense: Mn, SuspenseList: xn, lazy: dc, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Lh };
function Gh(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Zi(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var o in t) if (o !== "__source" && e[o] !== t[o]) return !0;
  return !1;
}
function Ji(e, t) {
  this.props = e, this.context = t;
}
(Ji.prototype = new Se()).isPureReactComponent = !0, Ji.prototype.shouldComponentUpdate = function(e, t) {
  return Zi(this.props, e) || Zi(this.state, t);
};
var Qi = N.__b;
N.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Qi && Qi(e);
};
var Wh = N.__e;
N.__e = function(e, t, n, o) {
  if (e.then) {
    for (var r, a = t; a = a.__; ) if ((r = a.__c) && r.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k || []), r.__c(e, t);
  }
  Wh(e, t, n, o);
};
var es = N.unmount;
function pc(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(o) {
    typeof o.__c == "function" && o.__c();
  }), e.__c.__H = null), (e = Gh({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(o) {
    return pc(o, t, n);
  })), e;
}
function fc(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(o) {
    return fc(o, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function wr() {
  this.__u = 0, this.o = null, this.__b = null;
}
function mc(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function Qn() {
  this.i = null, this.l = null;
}
N.unmount = function(e) {
  var t = e.__c;
  t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), es && es(e);
}, (wr.prototype = new Se()).__c = function(e, t) {
  var n = t.__c, o = this;
  o.o == null && (o.o = []), o.o.push(n);
  var r = mc(o.__v), a = !1, s = function() {
    a || o.__z || (a = !0, n.__R = null, r ? r(d) : d());
  };
  n.__R = s;
  var l = n.__P;
  n.__P = null;
  var d = function() {
    if (!--o.__u) {
      if (o.state.__a) {
        var c = o.state.__a;
        o.__v.__k[0] = fc(c, c.__c.__P, c.__c.__O);
      }
      var p;
      for (o.setState({ __a: o.__b = null }); p = o.o.pop(); ) p.__P = l, p.forceUpdate();
    }
  };
  o.__u++ || 32 & t.__u || o.setState({ __a: o.__b = o.__v.__k[0] }), e.then(s, s);
}, wr.prototype.componentWillUnmount = function() {
  this.o = [];
}, wr.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), o = this.__v.__k[0].__c;
      this.__v.__k[0] = pc(this.__b, n, o.__O = o.__P);
    }
    this.__b = null;
  }
  var r = t.__a && Ae(D, null, e.fallback);
  return r && (r.__u &= -33), [Ae(D, null, t.__a ? null : e.children), r];
};
var ts = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
(Qn.prototype = new Se()).__a = function(e) {
  var t = this, n = mc(t.__v), o = t.l.get(e);
  return o[0]++, function(r) {
    var a = function() {
      t.props.revealOrder ? (o.push(r), ts(t, e, o)) : r();
    };
    n ? n(a) : a();
  };
}, Qn.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = $e(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, Qn.prototype.componentDidUpdate = Qn.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    ts(e, n, t);
  });
};
var Vh = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, qh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Yh = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Xh = /[A-Z0-9]/g, Zh = typeof document < "u", Jh = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Qh(e, t, n) {
  return t.__k == null && (t.textContent = ""), Ft(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
Se.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(Se.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var ns = N.event;
N.event = function(e) {
  return ns && (e = ns(e)), e.persist = function() {
  }, e.isPropagationStopped = function() {
    return this.cancelBubble;
  }, e.isDefaultPrevented = function() {
    return this.defaultPrevented;
  }, e.nativeEvent = e;
};
var eg = { configurable: !0, get: function() {
  return this.class;
} }, os = N.vnode;
N.vnode = function(e) {
  typeof e.type == "string" && (function(t) {
    var n = t.props, o = t.type, r = {}, a = o.indexOf("-") == -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || Zh && s === "children" && o === "noscript" || s === "class" || s === "className")) {
        var d = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : d === "translate" && l === "no" ? l = !1 : d[0] === "o" && d[1] === "n" ? d === "ondoubleclick" ? s = "ondblclick" : d !== "onchange" || o !== "input" && o !== "textarea" || Jh(n.type) ? d === "onfocus" ? s = "onfocusin" : d === "onblur" ? s = "onfocusout" : Yh.test(s) && (s = d) : d = s = "oninput" : a && qh.test(s) ? s = s.replace(Xh, "-$&").toLowerCase() : l === null && (l = void 0), d === "oninput" && r[s = d] && (s = "oninputCapture"), r[s] = l;
      }
    }
    o == "select" && (r.multiple && Array.isArray(r.value) && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.value.indexOf(c.props.value) != -1;
    })), r.defaultValue != null && (r.value = $e(n.children).forEach(function(c) {
      c.props.selected = r.multiple ? r.defaultValue.indexOf(c.props.value) != -1 : r.defaultValue == c.props.value;
    }))), n.class && !n.className ? (r.class = n.class, Object.defineProperty(r, "className", eg)) : n.className && (r.class = r.className = n.className), t.props = r;
  })(e), e.$$typeof = Vh, os && os(e);
};
var rs = N.__r;
N.__r = function(e) {
  rs && rs(e), e.__c;
};
var as = N.diffed;
N.diffed = function(e) {
  as && as(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value);
};
function tg(e) {
  return !!e.__k && (Ft(null, e), !0);
}
function ng(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Qh(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      tg(e);
    }
  };
}
var og = 0;
function i(e, t, n, o, r, a) {
  t || (t = {});
  var s, l, d = t;
  if ("ref" in d) for (l in d = {}, t) l == "ref" ? s = t[l] : d[l] = t[l];
  var c = { type: e, props: d, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --og, __i: -1, __u: 0, __source: r, __self: a };
  if (typeof e == "function" && (s = e.defaultProps)) for (l in s) d[l] === void 0 && (d[l] = s[l]);
  return N.vnode && N.vnode(c), c;
}
const rg = /* @__PURE__ */ Gf(), ag = /* @__PURE__ */ jf(), ig = /* @__PURE__ */ Uf(ma), sg = /* @__PURE__ */ Bf(), lg = /* @__PURE__ */ Kf(), cg = /* @__PURE__ */ Hf(ma), dg = /* @__PURE__ */ Ff(ma), ug = (...e) => e.flat(), pg = /* @__PURE__ */ ug(
  rg,
  ag,
  ig,
  sg,
  lg,
  cg,
  dg
), is = /* @__PURE__ */ new Set();
function hc() {
  try {
    return !1;
  } catch {
    return !0;
  }
}
function Hn(e, t) {
  !hc() || is.has(e) || (is.add(e), console.warn(`[embedpdf] ${t}`));
}
const gc = ve(null), fg = ve(null);
function ut() {
  const e = Y(gc);
  if (!e) throw new Error("useKernel must be used within <Viewer>/<EmbedPDF>");
  return e;
}
const Je = (e, t) => e === t || e.length === t.length && e.every((n, o) => n === t[o]);
function de(e, t = Object.is) {
  const n = ut(), o = k(null), r = () => {
    const a = e(n);
    return o.current && t(o.current.v, a) ? o.current.v : (o.current = { v: a }, a);
  };
  return et(n.subscribe, r);
}
function mg() {
  return de((e) => e.documents.getActiveId());
}
function xe() {
  const e = tt(), t = mg();
  return e ?? t;
}
function tt() {
  return Y(fg);
}
function hg({ fallback: e = null, locked: t, error: n, children: o }) {
  const r = Po();
  return r.status === "ready" ? /* @__PURE__ */ i(D, { children: o }) : r.status === "locked" && t ? /* @__PURE__ */ i(D, { children: t(r) }) : r.status === "error" && n ? /* @__PURE__ */ i(D, { children: n(r) }) : /* @__PURE__ */ i(D, { children: e });
}
function H(e) {
  const t = ut(), n = ee(e);
  return n || (t.scopeOf(e) === "document" ? em(t, e) : t.capability(e));
}
function ee(e) {
  const t = tt();
  return de((n) => n.tryCapability(e, t ?? void 0));
}
function G(e, t, n = Object.is) {
  const o = ut(), r = tt(), a = ee(e) ?? o.capability(e, r ?? void 0), s = k(null), l = () => {
    const d = t(a);
    return s.current && n(s.current.v, d) ? s.current.v : (s.current = { v: d }, d);
  };
  return et(o.subscribe, l);
}
function se(e, t, n, o = Object.is) {
  const r = ut(), a = ee(e), s = k(null), l = () => {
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
function Ra(e, t, n) {
  const o = ee(e), r = k(n);
  r.current = n;
  const a = k(t);
  a.current = t, T(() => {
    if (o)
      return a.current(o)((s) => r.current(s));
  }, [o]);
}
function Da() {
  return H(Te);
}
function bc(e, t, n, o) {
  const r = tt();
  return de((a) => {
    const s = a.tryCapability(e, r ?? void 0), l = s ? t(s) : n;
    return o ? o(l) : l;
  }, Fn);
}
function Po(e) {
  return bc(Te, Ti.read, Ti.empty, e);
}
function Zo(e) {
  return bc(Te, Ci.read, Ci.empty, e);
}
const gg = Object.freeze([]);
function bg() {
  const e = xe();
  return de(
    (t) => e ? t.documents.listPages(e) : gg
  );
}
function Tt(e) {
  return de((t) => {
    const n = t.getSettings();
    return e ? e(n) : n;
  }, Fn);
}
const vg = typeof document > "u" ? T : R, wg = ic(function({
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
  const v = k({ engine: t, plugins: n, initialDocuments: o }), [b] = C(Il), w = k(tm), _ = k(!1);
  hc() && !_.current && (v.current.engine !== t || v.current.plugins !== n) && (_.current = !0, console.warn(
    "[embedpdf] <Viewer> engine/plugins are init-only. A changed identity is ignored — pass stable references (module scope, useState, or useMemo). An inline `plugins={[...]}` array recreates its identity every render."
  ));
  const [S, M] = C({ phase: "booting", kernel: null }), x = k(s), O = k(m), P = S.phase === "error" ? null : S.kernel;
  return vg(() => {
    x.current = s, O.current = m, w.current = nm({
      identity: l,
      scope: d,
      sync: b(c),
      annotationNamePrefix: p,
      accent: f,
      page: u
    }), P?.updateSettings(w.current);
  }), Ea(
    h,
    () => S.phase === "ready" ? S.kernel : null,
    [S]
  ), T(() => {
    const E = v.current, z = typeof E.engine == "function", B = z ? E.engine() : E.engine;
    Ll(B) && B.warmup();
    let W;
    try {
      W = om({
        engine: B,
        plugins: E.plugins,
        settings: w.current,
        clock: qu(),
        printer: Vu(),
        measurer: Wu(),
        fetch: (L, X) => (O.current ?? globalThis.fetch)(L, X)
      });
    } catch (L) {
      M({ phase: "error", error: L }), z && B.destroy();
      return;
    }
    let oe = !0;
    return M({ phase: "booting", kernel: W }), W.start().then(
      () => {
        oe && (x.current?.(W), M({ phase: "ready", kernel: W }), W.documents.openAll(E.initialDocuments ?? []));
      },
      (L) => {
        oe && M({ phase: "error", error: L });
      }
    ), () => {
      oe = !1, W.destroy().then(() => {
        z && B.destroy();
      });
    };
  }, []), S.phase === "error" ? /* @__PURE__ */ i(D, { children: a ? a(S.error) : null }) : S.kernel ? /* @__PURE__ */ i(gc.Provider, { value: S.kernel, children: S.phase === "ready" ? g : r ?? null }) : null;
}), vc = ve(null), yg = vc.Provider;
function Be() {
  const e = Y(vc);
  if (!e) throw new Error("usePage must be used inside <PageView> or a <Stage> page");
  return e;
}
const $a = ve(null), _g = $a.Provider, wc = ve(null), xg = wc.Provider;
function kg() {
  return Y($a);
}
function yc() {
  const e = Y($a);
  if (!e)
    throw new Error(
      "No ViewProjector in scope: mount anchored UI under <Stage> (overlay slot) or <PageView>."
    );
  return e;
}
function Jo(e) {
  const t = Y(wc);
  return !e.anchor?.bounds || t && !t.has(e.anchor.page.objectNumber) ? null : /* @__PURE__ */ i(Sg, { ...e });
}
function Sg({
  anchor: e,
  placement: t = "top",
  gap: n = 8,
  pinned: o = !1,
  children: r
}) {
  const { projector: a, subscribe: s } = yc(), [l, d] = C(null), [c, p] = C(null), [, f] = Ct((g) => g + 1, 0);
  if (R(() => s ? s(f) : void 0, [s]), R(() => {
    a.space === "client" && f();
  }, [a, e]), R(() => {
    if (l)
      return Yu(
        l,
        a.space,
        (g) => p((h) => Xu(h, g) ? h : g)
      );
  }, [l, a.space]), T(() => {
    if (!l) return;
    const g = (h) => h.stopPropagation();
    return l.addEventListener("pointerdown", g), () => l.removeEventListener("pointerdown", g);
  }, [l]), !e?.bounds) return null;
  const u = Zu(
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
const _c = ve(null);
function Mg({ token: e, children: t }) {
  return /* @__PURE__ */ i(_c.Provider, { value: e, children: t });
}
function jt(e) {
  const t = Y(_c);
  return e ?? t ?? Rl;
}
const Og = Object.freeze({
  scrollLeft: 0,
  scrollTop: 0,
  scrollWidth: 0,
  scrollHeight: 0,
  clientWidth: 0,
  clientHeight: 0,
  scrollableX: !1,
  scrollableY: !1
});
function Pg(e) {
  const t = xc(jt(e)), n = tt();
  return de(
    (o) => o.tryCapability(t, n ?? void 0)?.getScrollMetrics() ?? Og
  );
}
const xc = (e) => e;
function Gr({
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
  const c = jt(t), p = H(xc(c)), f = Pg(c), u = e === "y", m = u ? f.scrollableY : f.scrollableX, g = k(null), [h, v] = C(0), [b, w] = C(!1), [_, S] = C(!1), [M, x] = C(!0), O = xi(f, u, h, o), P = n === !1 ? 0 : n;
  T(() => {
    if (!P) return;
    x(!0);
    const L = setTimeout(() => x(!1), P);
    return () => clearTimeout(L);
  }, [f, P]);
  const E = !P || M || _ || b;
  T(() => {
    const L = g.current;
    if (!L) return;
    const X = () => v(u ? L.clientHeight : L.clientWidth), Le = new ResizeObserver(X);
    return Le.observe(L), X(), () => Le.disconnect();
  }, [u, m]);
  const z = {
    stage: p,
    vertical: u,
    layout: O,
    // Fresh geometry for paging steps — read from the capability, never a stale render.
    liveLayout: () => xi(p.getScrollMetrics(), u, h, o),
    trackPress: r
  }, B = k(z);
  if (B.current = z, T(
    () => g.current ? Ju(g.current, { bar: () => B.current, onDragging: w }) : void 0,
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
      onPointerEnter: () => S(!0),
      onPointerLeave: () => S(!1),
      children: /* @__PURE__ */ i(
        "div",
        {
          "data-embedpdf-scrollbar-thumb": "",
          className: l,
          style: {
            ...oe,
            borderRadius: 6,
            background: zn("scrollbar-thumb"),
            ...d
          }
        }
      )
    }
  );
}
function Cg({
  documentId: e,
  page: t,
  frame: n,
  stage: o,
  render: r,
  chrome: a
}) {
  const s = k(null), l = t.transform, d = Tt((m) => m.page), c = tp(l, n, { x: t.screenX, y: t.screenY }), p = t.ref.objectNumber, f = F(() => _o(p), [p]), u = F(
    () => np(
      e,
      // the hosting lens — per-view raster planning keys tile state by it,
      // so a thumbnail rail and the main view never fight over one plan
      o.getLensId(),
      f,
      t.pageIndex,
      n,
      l,
      () => s.current.getBoundingClientRect(),
      () => op(o, p, l.deviceWidth)
    ),
    [e, f, p, t.pageIndex, n, l, o]
  );
  return /* @__PURE__ */ i("div", { style: { position: "absolute", ...c.outer }, children: /* @__PURE__ */ i(yg, { value: u, children: [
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
function Tg({ token: e }) {
  const n = G(e, (a) => a.getZoomBox()), o = G(e, (a) => a.getSettings().zoomBox), r = Tt((a) => a.accent);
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
          strokeDasharray: rp,
          style: ap(o, r)
        }
      )
    }
  ) : null;
}
function kc({
  children: e,
  pageChrome: t,
  overlay: n,
  tool: o,
  onToolChange: r,
  token: a,
  className: s,
  style: l
}) {
  const d = jt(a), c = H(d), p = ee(Sa);
  T(() => {
    o === void 0 || !p || p.getActiveToolId() !== o && p.activateTool(o);
  }, [o, p]), Ra(
    $r,
    (P) => P.onToolChanged,
    (P) => r?.(P.toolId)
  );
  const f = G(d, (P) => P.getSettings().interaction), u = G(d, (P) => P.getSettings().panFallback), m = G(d, (P) => P.getSettings().zoomGestures), g = f && !!p, h = de(() => p?.getCursor() ?? "default"), v = k(null), b = xe(), w = G(d, (P) => P.listVisiblePages()), _ = G(
    d,
    (P) => P.getSettings().pageFrame,
    (P, E) => P.top === E.top && P.right === E.right && P.bottom === E.bottom && P.left === E.left
  ), S = F(() => Qu(() => c), [c]), M = F(
    () => ({ projector: S, revision: w }),
    [S, w]
  ), x = w.map((P) => P.ref.objectNumber).join(","), O = F(
    () => new Set(x ? x.split(",").map(Number) : []),
    [x]
  );
  return R(() => {
    const P = v.current, E = ep(P, c, {
      hub: g ? p : null,
      source: c.getLensId(),
      zoomGestures: m
    }), z = g && p ? p.registerHandler(Zf(c, p, { panFallback: u }), {
      source: c.getLensId()
    }) : null, B = g && p ? p.registerHandler(Jf(c, p), { source: c.getLensId() }) : null;
    return () => {
      B?.(), z?.(), E();
    };
  }, [c, p, g, m, u]), /* @__PURE__ */ i(
    "div",
    {
      ref: v,
      className: s,
      style: {
        position: "relative",
        overflow: "hidden",
        touchAction: "none",
        ...g ? { cursor: h } : null,
        ...l
      },
      children: /* @__PURE__ */ i(Mg, { token: d, children: [
        w.map((P) => /* @__PURE__ */ i(
          Cg,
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
        /* @__PURE__ */ i(Tg, { token: d }),
        /* @__PURE__ */ i(xg, { value: O, children: /* @__PURE__ */ i(_g, { value: M, children: n }) })
      ] })
    }
  );
}
function ss(e) {
  return H(jt(e));
}
function on(e, t) {
  const n = jt(t), o = tt();
  return de((r) => {
    const a = r.tryCapability(n, o ?? void 0), s = a ? Oi.read(a) : Oi.empty;
    return e ? e(s) : s;
  }, Fn);
}
function Sc(e, t) {
  Na(() => Bo(e).paint(t), [e, t]);
}
function Eg(e) {
  const t = Bo(e);
  return et(t.subscribe, t.painted, t.painted);
}
function Ne(e) {
  const { ensure: t } = e, n = function(r) {
    const a = tt();
    return de((s) => {
      const l = s.tryCapability(e.token, a ?? void 0), d = l ? e.read(l) : e.empty;
      return r ? r(d) : d;
    }, Fn);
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
    }, Fn);
  };
}
const Ag = un(sn), Ng = Object.freeze({ status: "idle", slow: !1 });
function Lg() {
  const e = Be();
  return se(
    sn,
    (t) => t.getPictureState(e.ref, e.view),
    Ng
  );
}
let ls = !1;
function Mc(e = {}) {
  const t = Be(), n = G(He, (o) => o.getPicturePainter());
  return n?.paints(t.view) ? /* @__PURE__ */ i(Ig, { painter: n }) : /* @__PURE__ */ i(Rg, { ...e });
}
function Ig({ painter: e }) {
  const t = Be(), n = k(null), o = H(He), r = k(null);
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
function Rg({
  annotations: e,
  formFields: t,
  tiles: n = !0,
  thumbnail: o = !1
}) {
  const r = Be(), a = H(He), s = G(He, (h) => h.getPaintSettings()), l = k(null), d = k(null), c = { annotations: e, formFields: t }, p = Eg(r.ref), f = G(He, (h) => h.getLayerRights()), u = Sl(p, c, f);
  lp(p, c).length > 0 && Hn(
    "render-layer-draws-what-a-layer-paints",
    "<RenderLayer annotations> or <RenderLayer formFields> draws what an <AnnotationLayer> or a <FormLayer> on the page paints too, so it shows twice. Leave the prop out: the picture leaves out what a layer paints."
  );
  const m = o ? { thumbnail: !0 } : {}, g = G(
    He,
    (h) => h.getSourceKey(r.ref, { scale: r.transform.renderScale, ...m, ...u })
  );
  return R(() => {
    const h = a.reportPicture(r.view, r.ref);
    d.current = h;
    const v = cp(l.current, () => h.shown());
    return () => {
      v(), h.close(), d.current === h && (d.current = null);
    };
  }, [a, r.view, r.ref]), T(() => {
    if (Bo(r.ref).painted() !== p) return;
    const h = new AbortController();
    let v;
    return (async () => {
      try {
        const w = await (await a.renderSource(r.ref, {
          scale: r.transform.renderScale,
          ...m,
          ...u,
          view: r.view,
          signal: h.signal
        })).objectUrl().abortWith(h.signal);
        if (h.signal.aborted) {
          w.revoke();
          return;
        }
        v = w.revoke, l.current && (l.current.src = w.url);
      } catch (b) {
        h.signal.aborted || d.current?.failed(b);
      }
    })(), () => {
      h.abort(), v?.();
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
    n && !o && s.tiles ? /* @__PURE__ */ i(Dg, { parts: c }) : null
  ] });
}
function Dg({ parts: e }) {
  const t = Be(), n = H(He), o = t.getViewDemand?.() ?? {
    desiredDeviceWidth: t.transform.deviceWidth
  }, r = F(() => n.createViewDemand(t.view), [n, t.view]);
  T(() => () => r.destroy(), [r]), R(() => {
    const d = Bo(t.ref).painted(), c = Sl(d, e, n.getLayerRights());
    r.setDemand(t.ref, o, c);
  });
  const a = G(He, () => r.getPlan(t.ref));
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
        $g,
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
function $g({
  source: e,
  view: t,
  onPainted: n,
  onUnpainted: o
}) {
  const r = k(null);
  return R(() => {
    if (r.current)
      return dp(r.current, e.handle, { onPainted: n, onUnpainted: o });
  }, [e.handle]), /* @__PURE__ */ i(
    "img",
    {
      ref: r,
      alt: "",
      draggable: !1,
      onLoad: (a) => {
        const s = a.currentTarget.naturalWidth;
        if (s > 0 && !ls) {
          const l = Math.round(e.rect.width * e.scale);
          Math.abs(s - l) > 1 && (ls = !0, console.warn(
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
function zg() {
  return se(sn, (e) => e.getSnapshot(), null);
}
function Fg({ children: e, gap: t = 8, placement: n = "bottom" }) {
  const o = zg(), r = F(
    () => o && { page: o.page, bounds: o.rect },
    [o]
  );
  return r ? /* @__PURE__ */ i(Jo, { anchor: r, placement: n, gap: t, children: e }) : null;
}
function Bg() {
  const e = Be(), t = se(He, (d) => d.getSnapshotBox(e.ref), null), n = Ag((d) => d.snapshot.box), o = Tt((d) => d.accent);
  if (!t) return null;
  const { left: r, top: a, width: s, height: l } = Bt(t, e.transform);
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
          strokeDasharray: ip,
          style: sp(n, o)
        }
      )
    }
  );
}
function Kg() {
  return H(Yo);
}
const jg = Ne($m);
function Xx() {
  return H(Vo);
}
const Hg = Ne(Lm);
function Zx() {
  return H(qo);
}
const Oc = Ne(Rm), Ug = Ne(qf);
function Gg(e) {
  const t = ee(Sa), n = e && JSON.stringify(e), o = k(e);
  o.current = e, T(() => {
    const r = o.current;
    if (!(!r || !t))
      return t.setToolCursor(r.toolId, up(r.cursors)), () => t.setToolCursor(r.toolId, null);
  }, [t, n]);
}
function Wg() {
  const e = Be(), t = H(Yt), n = G(
    Yt,
    (l) => l.listSegments(e.ref),
    Je
  ), o = G(Yt, (l) => l.isHighlightVisible()), r = Cc((l) => l.color), a = Tt((l) => l.accent);
  if (T(() => {
    t.ensureLoaded(e.ref);
  }, [t, e.ref]), !o) return null;
  const s = Xe("text-selection", r ?? fp("text-selection", a));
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
            points: mp(hp(l.quad, e.transform)),
            style: { fill: s }
          },
          d
        )
      ))
    }
  );
}
const Pc = Ne(Tm), Cc = un(Bn);
function Vg({ children: e, gap: t = 8, placement: n = "top" }) {
  const o = Pc((a) => a.isSelecting), r = G(Bn, (a) => a.getAnchor(), bp);
  return o || !r ? null : /* @__PURE__ */ i(Jo, { anchor: r, placement: n, gap: t, children: e });
}
function qg({ token: e } = {}) {
  const t = jt(e), n = H(Yt), o = ee(t), r = kg();
  (!r || r.projector.space !== "overlay") && Hn(
    "selection-handles-outside-stage",
    "<SelectionHandles> renders nothing here: mount it in the <Stage> overlay slot (a <PageView> has no camera to project the handles through)."
  );
  const a = Pc((w) => w.isSelecting), s = G(Yt, (w) => w.isHighlightVisible()), l = Cc((w) => w.handles), d = Tt((w) => w.accent), c = G(
    Yt,
    (w) => Em(w.getSnapshot()),
    vp
  );
  de(() => o?.listVisiblePages() ?? null);
  const [p, f] = C(null), u = k(
    null
  );
  u.current = o && c ? { stage: o, endpoints: c } : null;
  const m = F(() => {
    const w = {}, _ = (S) => (M) => {
      w[S]?.(), delete w[S], M && (w[S] = gp(M, {
        arm: () => {
          const x = u.current;
          if (!x) return null;
          const O = Cm(
            n,
            Ai(x.stage),
            x.endpoints,
            S
          );
          return O ? (f(S), {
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
  const g = Ai(o), h = Xe("text-selection-handle", l.color ?? d), v = Xe("text-selection-handle-shadow", l.shadow), b = (w) => {
    const _ = Am(g, c[w], w);
    if (!_) return null;
    const S = At + (w === "start" ? bn : 0), M = At + Zn / 2;
    return /* @__PURE__ */ i(
      "div",
      {
        ref: m[w],
        style: {
          position: "absolute",
          left: _.bar.from.x - M,
          top: _.bar.from.y - S,
          width: Zn + 2 * At,
          height: _.length + bn + 2 * At,
          // Upright text carries no transform — pixel-identical to an
          // axis-aligned box (the geometry's float-noise guard decides).
          ..._.upright ? null : {
            transform: `rotate(${_.rotation}deg)`,
            transformOrigin: `${M}px ${S}px`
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
                top: S,
                width: Zn,
                height: _.length,
                background: h,
                borderRadius: Zn / 2
              }
            }
          ),
          /* @__PURE__ */ i(
            "div",
            {
              style: {
                position: "absolute",
                left: M - bn / 2,
                top: w === "start" ? At : At + _.length,
                width: bn,
                height: bn,
                borderRadius: "50%",
                background: h,
                boxShadow: v
              }
            }
          )
        ]
      },
      w
    );
  };
  return /* @__PURE__ */ i(D, { children: [
    b("start"),
    b("end")
  ] });
}
function Yg({ prefetch: e, onRefused: t, target: n } = {}) {
  const o = ee(Bn), r = k(t);
  return r.current = t, T(() => {
    const a = n ? n.current : void 0;
    if (!(!o || a === null))
      return pp(o, {
        ...e === void 0 ? {} : { prefetch: e },
        ...a ? { target: a } : {},
        onRefused: () => r.current?.()
      });
  }, [o, e, n]), null;
}
function Qo(e) {
  const [t] = C(() => wp());
  T(() => () => t.release(), [t]), T(() => t.mount(e));
}
const Xg = Ne(Qm), Tc = un($l), za = Number.parseInt(Ih, 10) >= 19 ? { inert: !0 } : { inert: "true" };
function Ec({ shapes: e }) {
  return Qo(yp(e)), /* @__PURE__ */ i(D, { children: Nc(e) });
}
const Ac = (e) => e.replace(/-([a-z])/g, (t, n) => n.toUpperCase());
function Zg(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Ac(t), n])
  );
}
function Jg(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [Ac(t), n])
  );
}
function Nc(e) {
  return e.map(
    (t, n) => Uh.createElement(
      t.tag,
      {
        key: n,
        ...Zg(t.attributes),
        ...t.style ? { style: Jg(t.style) } : {}
      },
      t.children ? Nc(t.children) : t.text
    )
  );
}
function Qg({ children: e, gap: t = 15, placement: n = "top" }) {
  const { projector: o } = yc(), r = se(
    St,
    (a) => {
      const s = a.selection.getAnchor();
      if (!s) return null;
      const l = o.viewEnv(s.page);
      return l ? a.getSelectionAnchorIn(l) : s;
    },
    null,
    _p
  );
  return r ? /* @__PURE__ */ i(
    Jo,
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
function eb({
  children: e,
  gap: t = 16,
  placement: n = "right"
}) {
  const o = se(
    $l,
    (a) => a.selection.getRotationAnchor(),
    null,
    xp
  ), r = Tc((a) => a.chrome.readout);
  return !o || !e && !r.enabled ? null : /* @__PURE__ */ i(
    Jo,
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
            fontFamily: zn("font-mono"),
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
const tb = ve(1);
function nb({
  item: e,
  page: t,
  interactive: n = !1,
  inert: o = !1,
  children: r
}) {
  const a = Dr(e.frame, t.transform);
  return /* @__PURE__ */ i(
    "div",
    {
      ...o ? za : {},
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
        zIndex: Bp(e.source)
      },
      children: r
    }
  );
}
function ob({ item: e }) {
  const t = Rp(e.box);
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
        ...e.source === "ghost" ? { opacity: ha(e.ghostOpacity ?? 0.5) } : {}
      },
      children: /* @__PURE__ */ i(Ec, { shapes: Cl(Zm(e), { miterLimit: Dl }) })
    }
  ) : null;
}
function rb({ url: e, box: t }) {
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
function ab({ page: e }) {
  const t = G(
    St,
    (l) => l.getImageGhost(e.ref)
  ), n = t?.preview ?? null, [o, r] = C(null), a = t ? Jm(t.box.width * e.transform.renderScale) : 0;
  if (T(() => {
    if (!n || !a) {
      r(null);
      return;
    }
    return $p(() => n(a), r);
  }, [n, a]), !t || !o) return null;
  const s = Bt(t.box, e.transform);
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
        zIndex: zp,
        opacity: ha(t.opacity),
        ...t.rot ? { transform: `rotate(${t.rot}deg)`, transformOrigin: "center" } : {}
      }
    }
  );
}
function Lc() {
  const e = Tc((o) => o.chrome), t = Tt((o) => o.accent), n = F(() => Kp(e, t), [e, t]);
  return { chrome: e, painted: n };
}
function ib({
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
function sb({
  page: e,
  components: t
}) {
  const n = e.transform.viewScale, o = e.transform.rotation, r = e.transform.zoom, a = G(
    St,
    (u) => u.listChromeNodes(e.ref, n, o, r),
    Je
  ), { chrome: s, painted: l } = Lc(), d = t?.Handle, c = t?.RotationHandle, p = [], f = Fp(a, e.transform).map((u, m) => {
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
          ib,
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
function lb(e, t) {
  const n = H(St), [o, r] = C(null), [a] = C(() => jp());
  return T(
    () => a.follow(o, n, e, t),
    [a, n, o, e, t]
  ), T(() => () => a.detach(), [a]), r;
}
function cb({ item: e, page: t }) {
  const { painted: n } = Lc();
  Qo(e.programs);
  const o = Dp(e, t.transform, n.textOutline), r = lb(e, o.scale);
  return /* @__PURE__ */ i("div", { ref: r, suppressContentEditableWarning: !0, style: o.style });
}
function db(e, t, n) {
  const o = k(t);
  o.current = t;
  const [, r] = C(0);
  T(() => {
    if (!n) return;
    const a = Ip(e, n, () => o.current());
    return r((s) => s + 1), a;
  }, [e, n]);
}
function ub({ renderers: e, components: t } = {}) {
  const n = Be(), o = H(St);
  se($r, (b) => b.getActiveToolId(), "");
  const r = ee($r), a = n.transform.zoom, s = n.transform.rotation, l = Tt((b) => b.accent), d = G(
    St,
    (b) => b.listPageItems(n.ref, { zoom: a, rotation: s }),
    Je
  ), c = G(
    St,
    (b) => b.listTextItems(n.ref, { zoom: a, rotation: s }),
    Je
  ), [p, f] = C(null), [u] = C(Tl);
  T(() => () => u.release(), [u]), db(o, () => r?.getActiveToolId() ?? "", e), Sc(n.ref, "annotations");
  const m = k(e);
  e && m.current && e !== m.current && Je(e, m.current) && Hn(
    "annotation-renderers-inline",
    "<AnnotationLayer renderers> was given a new array with the same entries — define it outside render (module scope or useMemo), because entry identity keys the behavior registration."
  ), m.current = e;
  const g = G(
    St,
    (b) => b.getAppearanceEpoch(n.ref)
  ), h = se(
    He,
    (b) => b.getAppearanceScale(n.transform.renderScale),
    n.transform.renderScale
  );
  T(
    () => Ml(
      u,
      (b) => o.renderAppearances(n.ref, h, b),
      qt,
      f
    ),
    [u, o, n.ref, h, g]
  );
  const v = Mp(c, qt);
  return /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: [
    d.map((b) => {
      const w = b.annotation?.appearanceState ?? null, _ = Ol({
        pending: b.source !== "baked",
        picture: p && Pl(p, b.id, w),
        version: b.pictureVersion ?? 0,
        loaded: p !== null,
        paint: () => Xm(b) ? b : null
      }), S = _?.kind === "painting" ? (
        // shapes, cloudy, markup: all painted via scene()
        /* @__PURE__ */ i(ob, { item: b })
      ) : _?.kind === "picture" && b.raster ? /* @__PURE__ */ i(rb, { url: _.picture.url, box: Op(b.raster, b.frame) }) : null, M = b.source === "ghost" ? { opacity: ha(b.ghostOpacity ?? 0.5) } : null, x = b.accent || b.outline || b.placeholder ? /* @__PURE__ */ i(D, { children: [
        S,
        b.accent ? /* @__PURE__ */ i("div", { style: { ...Pp(b.accent), ...M } }) : null,
        b.outline ? /* @__PURE__ */ i(
          "div",
          {
            "data-epdf-outline": "",
            style: { ...Cp(b.outline, l), ...M }
          }
        ) : null,
        b.placeholder ? /* @__PURE__ */ i(
          "span",
          {
            "aria-hidden": "true",
            "data-epdf-placeholder": "",
            style: {
              ...Tp(
                b.placeholder,
                // A ghost has no record yet: its text style is the field's to be.
                b.annotation ?? b.text ?? null,
                b.frame.box,
                Dr(b.frame, n.transform)
              ),
              ...M
            },
            children: b.placeholder.text
          }
        ) : null
      ] }) : S, O = (W, oe) => /* @__PURE__ */ i(nb, { item: b, page: n, ...oe, children: W }, b.id), P = b.annotation;
      if (!P) return O(x);
      const E = (W, oe) => {
        const L = Dr(b.frame, n.transform), X = W.scale !== !1, Le = W.component, Ie = /* @__PURE__ */ i(
          Le,
          {
            annotation: P,
            frame: Lp(L, X),
            native: x,
            appearance: p && Np(p, b.id, w),
            hovered: b.hovered ?? !1,
            selected: b.selected,
            interactive: oe
          }
        );
        return X ? /* @__PURE__ */ i(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              width: L.design.width,
              height: L.design.height,
              transform: `scale(${L.scale})`,
              transformOrigin: "0 0"
            },
            children: /* @__PURE__ */ i(tb.Provider, { value: L.scale, children: Ie })
          }
        ) : Ie;
      }, z = v !== null && qt(P.ref) === v, B = Ep(P, o, e, z);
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
    Ap(c, d, e, qt).map((b) => /* @__PURE__ */ i(cb, { item: b, page: n }, b.id)),
    /* @__PURE__ */ i(ab, { page: n }),
    /* @__PURE__ */ i(sb, { page: n, components: t })
  ] });
}
const pb = kp;
function fb(e = pb) {
  const t = ee(_e);
  T(() => {
    if (t)
      return Sp(
        t,
        e,
        () => Hn(
          "file-picker-provider-twice",
          "useFilePickerProvider() is called from two mounted components for the same document — the later one wins. Call it once, at a document-scoped spot."
        )
      );
  }, [t, e]);
}
function mb() {
  return H(_e);
}
const hb = {};
function gb(e) {
  return se(
    _e,
    (t) => t.tools.getDefaults(e),
    hb
  );
}
const bb = { properties: [], values: {}, mixed: [] };
function Jx(e) {
  return se(
    _e,
    (t) => e === void 0 ? t.selection.getProperties() : t.tools.getProperties(e),
    bb
  );
}
function Qx() {
  return H(_e).comments;
}
const vb = [], wb = [];
function ek() {
  const e = xe(), t = se(
    _e,
    (o) => o.comments.listThreads(),
    wb
  ), n = de(
    (o) => e ? o.documents.listPages(e) : vb
  );
  return F(() => Hp(t, n), [t, n]);
}
function Fa() {
  return H(Ce);
}
const yb = Ne(pm);
function _b(e) {
  const t = e?.kind === void 0 ? void 0 : [].concat(e.kind).join("\0");
  return G(
    Ce,
    (n) => n.listLibraries(t === void 0 ? void 0 : { kind: t.split("\0") }),
    Je
  );
}
function Ic(e) {
  const t = e?.libraryId, n = e?.kind, o = e?.category;
  return G(
    Ce,
    (r) => r.listAssets({ libraryId: t, kind: n, category: o }),
    Je
  );
}
function xb(e) {
  const t = Fa(), [n, o] = C(null);
  return T(() => {
    const r = e ? t.getAssetPreview(e) : null;
    if (!r) {
      o(null);
      return;
    }
    const a = Up(r);
    return o(a.url), () => {
      a.revoke(), o(null);
    };
  }, [t, e]), n;
}
function tk() {
  return H(Ot);
}
const kb = Ne(cm);
function Sb(e) {
  const t = tt();
  return de((n) => e === null ? null : n.tryCapability(Ot, t ?? void 0)?.getPageScale(e) ?? dm);
}
function Mb({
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
  const [p] = C(() => Wp(a)), f = et(p.subscribe, p.get, p.get), u = k(null);
  return T(() => u.current ? Gp(u.current) : void 0, []), T(() => p.setConfirmed(a), [p, a]), /* @__PURE__ */ i(
    "select",
    {
      ref: u,
      "aria-label": e,
      ...Ko(t),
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
  return e ? /* @__PURE__ */ i("span", { "aria-hidden": "true", "data-embedpdf-form-focus-ring": "", style: Vp(t) }) : null;
}
function Ob() {
  const e = Tt((o) => o.accent), t = cs((o) => o.focus), n = cs((o) => o.fields);
  return F(() => Yp({ focus: t, fields: n }, e), [e, t, n]);
}
function Pb(e, t = !0) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current && t ? ba(n.current, () => o.current?.()) : void 0,
    [t]
  ), n;
}
const Rc = ve(!1);
function Cb(e, t) {
  const n = H(we), o = k(t);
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
  const t = H(we), n = k(e);
  return n.current = e, Ze(() => {
    const o = n.current;
    o && t.activateWidget(o);
  }, [t]);
}
function Et({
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
  const c = H(we), p = Y(Rc), { onPress: f, ...u } = Cb(e.fieldRef, e.annotationRef), m = Pb(f, !p), g = Bt(e.box, t.transform), h = e.annotationRef, v = G(we, (_) => _.getLayerMode() === "fill"), b = !e.disabled && !p && v, w = e.control === "toggle" && e.kind === "radio";
  return T(
    () => m.current && h && b ? rf(m.current, c, h, { radio: w, custom: a, focusable: r }) : void 0,
    [m, c, h, b, w, a, r]
  ), T(
    () => m.current && !a ? af(m.current) : void 0,
    [m, a]
  ), p ? /* @__PURE__ */ i(
    "div",
    {
      ref: m,
      ...d,
      onClick: (_) => {
        sf(_.nativeEvent), s?.(_);
      },
      style: {
        ...ki(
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
      style: { ...ki(e, g, n, { edge: o }), ...d.style },
      children: l
    }
  );
}
function er({ item: e, page: t }) {
  const n = G(we, (r) => r.getSettings().fields.placeholder), o = Bt(e.box, t.transform);
  return /* @__PURE__ */ i(
    "span",
    {
      "aria-hidden": "true",
      "data-epdf-placeholder": "",
      style: of(e, o, n),
      children: e.placeholder
    }
  );
}
function Dc(e) {
  const [t, n] = C(!1);
  return T(() => {
    e || n(!1);
  }, [e]), [t && e, n];
}
const Tb = ot(function({ item: t, page: n, colors: o }) {
  const r = H(we), a = fn(t.annotationRef), s = F(
    () => ef(r, t.fieldRef, t.value),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t.key]
  ), { focused: l, draft: d } = et(
    s.subscribe,
    s.getState,
    s.getState
  );
  T(() => s.setValue(t.value), [s, t.value]);
  const c = Bt(t.box, n.transform);
  se(th, (u) => u.getPaintFontsEpoch(), 0);
  const p = t.annotationRef ? r.getTextEditorLayout(t.annotationRef, d) : null;
  Qo(p ? p.programs : Fc);
  const f = {
    value: d,
    maxLength: t.maxLength ?? void 0,
    "aria-label": t.label,
    // What the field is for: the browser may offer the person's saved value, and a screen
    // reader hears what an empty box asks for.
    autoComplete: nf(t.purpose),
    "aria-placeholder": t.placeholder ?? void 0,
    "aria-description": t.hint ?? void 0,
    ...Ko(t.required),
    disabled: t.disabled,
    onFocus: s.focus,
    onChange: (u) => s.input(u.target.value),
    onBlur: s.blur,
    onKeyDown: (u) => {
      s.keyDown(u.key, t.multiline) && u.currentTarget.blur();
    },
    style: tf(t, c, o, l, p)
  };
  return (
    // A click runs the widget's action too, as in Acrobat: the editor's
    // focus click bubbles here, a read-only field's lands here directly.
    /* @__PURE__ */ i(
      Et,
      {
        item: t,
        page: n,
        colors: o,
        onClick: a,
        title: t.hint ?? void 0,
        children: [
          t.multiline ? /* @__PURE__ */ i("textarea", { ...f }) : /* @__PURE__ */ i("input", { ...f, type: t.password ? "password" : "text" }),
          t.placeholder !== null && d === "" ? /* @__PURE__ */ i(er, { item: t, page: n }) : null
        ]
      }
    )
  );
}), Eb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(we), a = fn(t.annotationRef), [s, l] = C(!1), d = () => Qp(r, t, a), c = t.kind === "radio" ? t.inGroup : null;
  return /* @__PURE__ */ i(
    Et,
    {
      item: t,
      page: n,
      colors: o,
      role: t.kind === "checkbox" ? "checkbox" : "radio",
      "aria-checked": t.checked,
      "aria-label": t.label,
      "aria-posinset": c?.position,
      "aria-setsize": c?.size,
      ...Ko(Jp(t)),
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
}), Ab = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(we), a = fn(t.annotationRef), [s, l] = C(!1);
  return /* @__PURE__ */ i(
    Et,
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
            ...Ko(t.required),
            disabled: t.disabled,
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            onChange: (d) => void r.setValue(t.fieldRef, { value: d.currentTarget.value || null }),
            style: {
              ...Zp,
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
        t.placeholder !== null ? /* @__PURE__ */ i(er, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
      ]
    }
  );
}), Nb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = H(we), a = fn(t.annotationRef), [s, l] = C(!1), d = Bt(t.box, n.transform), c = G(
    we,
    (p) => t.annotationRef ? p.getWidgetFontCss(t.annotationRef) : null
  );
  return Qo(c ? c.programs : Fc), /* @__PURE__ */ i(Et, { item: t, page: n, colors: o, edge: !1, onClick: a, children: [
    /* @__PURE__ */ i(
      Mb,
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
        style: Xp(t, d, o, c)
      }
    ),
    /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
  ] });
}), Lb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = fn(t.annotationRef), [a, s] = C(!1);
  return /* @__PURE__ */ i(
    Et,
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
              ...ga,
              // The box is the event surface; a disabled button must not swallow the pointer.
              pointerEvents: t.disabled ? "none" : "auto"
            }
          }
        ),
        /* @__PURE__ */ i(pn, { visible: a && !t.disabled, color: o.focus })
      ]
    }
  );
}), Ib = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = ee(zr), a = t.fieldRef, s = se(
    zr,
    (p) => p.getSignature(a)?.signed ?? t.signed,
    t.signed
  ), l = r !== null && (s || !t.disabled), [d, c] = Dc(l);
  return /* @__PURE__ */ i(
    Et,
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
            style: ga
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(er, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: d, color: o.focus })
      ]
    }
  );
}), Rb = ot(function({
  item: t,
  page: n,
  colors: o
}) {
  const r = ee(zr), a = r !== null && !t.disabled, [s, l] = Dc(a);
  return /* @__PURE__ */ i(
    Et,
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
            style: ga
          }
        ) : null,
        t.placeholder !== null ? /* @__PURE__ */ i(er, { item: t, page: n }) : null,
        /* @__PURE__ */ i(pn, { visible: s, color: o.focus })
      ]
    }
  );
});
function $c(e, t, n, o) {
  switch (e.control) {
    case "text":
      return /* @__PURE__ */ i(Tb, { item: e, page: t, colors: n }, o);
    case "toggle":
      return /* @__PURE__ */ i(Eb, { item: e, page: t, colors: n }, o);
    case "choice":
      return e.kind === "list" ? /* @__PURE__ */ i(Nb, { item: e, page: t, colors: n }, o) : /* @__PURE__ */ i(Ab, { item: e, page: t, colors: n }, o);
    case "button":
      return /* @__PURE__ */ i(Lb, { item: e, page: t, colors: n }, o);
    case "signature":
      return /* @__PURE__ */ i(Ib, { item: e, page: t, colors: n }, o);
    case "image":
      return /* @__PURE__ */ i(Rb, { item: e, page: t, colors: n }, o);
  }
}
const Db = (e, t) => e === t ? !0 : !e || !t ? !1 : e.kind === "picture" ? t.kind === "picture" && e.picture === t.picture : t.kind === "painting" && e.painting === t.painting, $b = ot(function({
  item: t,
  control: n,
  page: o,
  colors: r,
  look: a
}) {
  const s = H(we), l = fn(t.annotationRef), d = G(we, (g) => g.isWidgetFocused(t.ref)), c = lf(t, o.transform), p = k({ form: s, field: t.fieldRef, activate: l });
  p.current = { form: s, field: t.fieldRef, activate: l };
  const f = F(
    () => cf(
      (g) => p.current.form.setValue(p.current.field, g),
      () => p.current.activate()
    ),
    []
  ), u = n.component, m = /* @__PURE__ */ i("div", { style: c.nativeStyle, children: [
    a && zc(a, t.rect, c.pictureStyle),
    /* @__PURE__ */ i(Rc.Provider, { value: !0, children: $c(t, o, r) })
  ] });
  return /* @__PURE__ */ i(
    Et,
    {
      item: t,
      page: o,
      colors: r,
      edge: !1,
      custom: !0,
      onClick: (g) => {
        !df(g.nativeEvent) && uf(t) && f.click();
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
}, zb);
function zb(e, t) {
  return e.item === t.item && e.control === t.control && e.page === t.page && e.colors === t.colors && Db(e.look, t.look);
}
function Fb({ controls: e }) {
  const t = Be(), n = H(we), o = Ob(), r = G(we, (f) => f.getLayerMode());
  Sc(t.ref, "formFields"), T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]);
  const a = G(
    we,
    (f) => f.listWidgets(t.ref),
    Je
  ), s = jb(t), l = r === "design" ? Bb : a, d = F(() => {
    const f = /* @__PURE__ */ new Map();
    if (e?.length)
      for (const u of l) {
        const m = qp(u, e);
        m && f.set(xo(u.ref), m);
      }
    return f;
  }, [l, e]), c = F(
    () => d.size === 0 ? s : s.filter(({ key: f }) => !d.has(f)),
    [s, d]
  ), p = F(
    () => d.size === 0 ? Kb : new Map(s.map(({ key: f, look: u }) => [f, u])),
    [s, d]
  );
  return /* @__PURE__ */ i(
    "div",
    {
      style: { position: "absolute", inset: 0, pointerEvents: "none" },
      ...r === "show" ? za : {},
      children: [
        /* @__PURE__ */ i(Hb, { page: t, looks: c }),
        l.map((f) => {
          const u = `${f.key}:${f.annotObjectNumber}`, m = xo(f.ref), g = d.get(m);
          return g ? /* @__PURE__ */ i(
            $b,
            {
              item: f,
              control: g,
              page: t,
              colors: o,
              look: p.get(m) ?? null
            },
            u
          ) : $c(f, t, o, u);
        })
      ]
    }
  );
}
const Bb = Object.freeze([]), Kb = /* @__PURE__ */ new Map();
function jb(e) {
  const t = H(we), n = G(
    we,
    (d) => d.listShownWidgets(e.ref),
    Je
  ), o = G(we, (d) => d.getAppearanceEpoch(e.ref)), r = se(
    He,
    (d) => d.getAppearanceScale(e.transform.renderScale),
    0
  ), [a, s] = C(null), [l] = C(Tl);
  return T(() => () => l.release(), [l]), T(() => {
    if (r)
      return Ml(
        l,
        (d) => t.renderAppearances(e.ref, r, d),
        xo,
        s
      );
  }, [l, t, e.ref, r, o]), F(
    () => n.map((d) => {
      const c = xo(d.ref);
      return {
        key: c,
        widget: d,
        look: Ol({
          pending: d.pending,
          picture: a && Pl(a, c, d.appearanceState),
          version: d.pictureVersion,
          loaded: a !== null,
          paint: () => t.getWidgetPainting(d.ref)
        })
      };
    }),
    [t, n, a]
  );
}
const Hb = ot(function({
  page: t,
  looks: n
}) {
  return /* @__PURE__ */ i(D, { children: n.map(({ key: o, widget: r, look: a }) => {
    if (!a) return null;
    const s = Bt(r.rect, t.transform);
    return zc(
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
function zc(e, t, n, o) {
  if (e.kind === "painting") {
    const { x: r, y: a, width: s, height: l } = t;
    return /* @__PURE__ */ i(
      "svg",
      {
        viewBox: `${r} ${a} ${s} ${l}`,
        style: { ...n, overflow: "visible", pointerEvents: "none" },
        children: /* @__PURE__ */ i(Ec, { shapes: Cl(e.painting.scene, { miterLimit: Dl }) })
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
const Fc = Object.freeze([]);
Ne(Mm);
const cs = un(Kt);
function nk() {
  return H(ln);
}
const ok = Ne(Fm);
function eo(e, t) {
  Ra(ln, e, t);
}
function rk() {
  const e = _b({ kind: Bm }), t = Ic();
  return F(() => Km(e, t), [e, t]);
}
function Ub({
  onPress: e,
  ...t
}) {
  const n = k(null), o = k(e);
  return o.current = e, T(
    () => n.current ? ba(n.current, () => o.current()) : void 0,
    []
  ), /* @__PURE__ */ i("a", { ref: n, ...t });
}
function Gb() {
  const e = ee(Fl);
  T(() => e?.registerUriOpener(bf), [e]);
}
function Wb({ renderLink: e } = {}) {
  const t = Be(), n = H(ko);
  Gb();
  const o = ee(jt()), r = ee(oh), a = F(() => r ? nh(r.dispatch) : null, [r]), s = G(ko, (p) => p.listLinks(t.ref), Je), l = G(Fl, (p) => p.isNavigationEngaged()), d = se(
    Sa,
    (p) => p.activeToolEnables("annotation-edit"),
    !1
  );
  if (T(() => {
    n.ensureLoaded(t.ref);
  }, [n, t.ref]), !l || !s.length) return null;
  const c = pf(s, d);
  return c.length ? /* @__PURE__ */ i("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: c.map((p) => {
    const { box: f, href: u, label: m } = ff(
      p,
      t.transform,
      (b) => n.getLabel(b)
    ), g = mf(p, t.ref, o), h = /* @__PURE__ */ i(
      Ub,
      {
        onPress: () => Yn(r, p, t.ref, "mouseDown"),
        href: u ?? void 0,
        target: "_blank",
        rel: "noopener noreferrer",
        role: "link",
        tabIndex: 0,
        title: m,
        "aria-label": m,
        onClick: (b) => {
          u && gf(b) || (b.preventDefault(), n.activate(p, g));
        },
        onKeyDown: (b) => {
          (b.key === "Enter" || b.key === " ") && (b.preventDefault(), n.activate(p, g));
        },
        onPointerEnter: () => hf(a, p, t.ref),
        onPointerLeave: () => a?.hover(null),
        onPointerUp: () => Yn(r, p, t.ref, "mouseUp"),
        onFocus: () => Yn(r, p, t.ref, "focus"),
        onBlur: () => Yn(r, p, t.ref, "blur"),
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
    ), v = e?.({ link: p, native: h }) ?? h;
    return /* @__PURE__ */ i(D, { children: v }, p.id);
  }) }) : null;
}
const Co = Ne(gm);
function te() {
  return G(Go, (e) => e.getTranslator());
}
function Me() {
  return H(Fe);
}
const Vb = un(Fe);
function Bc(e, t = {}) {
  return wl(e, { isMac: t.isMac ?? jo() });
}
function Ee(e) {
  const t = H(Fe), n = xe() ?? void 0, o = de(
    () => t.resolveCommand(e, n),
    vm
  );
  return o === null && Hn(`useCommand:${e}`, `useCommand(): ${wm(e, t.listCommandIds())}`), F(
    () => ym(
      o ?? _m(e),
      (r) => t.execute(r, { documentId: n }),
      { isMac: jo() }
    ),
    [o, t, n, e]
  );
}
function qb(e) {
  const t = H(Ma), n = e?.isMac, o = e?.target, r = k(e?.onRefused);
  r.current = e?.onRefused, T(() => {
    const a = (s, l) => r.current?.(s, l);
    return o ? o.current ? Si(t, { isMac: n, target: o.current, onRefused: a }) : void 0 : Si(t, { isMac: n, onRefused: a });
  }, [t, n, o]);
}
function Yb() {
  return H(j);
}
function Xb(e, t) {
  Ra(j, e, t);
}
const Zb = Ne(Wf), ds = Object.freeze({});
function rt(e) {
  const t = ee(j), n = se(j, (r) => r.isOpen(e), !1), o = se(
    j,
    (r) => r.getSurface(e)?.props ?? ds,
    ds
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
function ak(e, t, n = {}) {
  const o = ee(j), r = se(
    j,
    (l) => l.getSurface(e)?.focusRequest ?? 0,
    0
  ), [a] = C(vf), s = n.select ?? !1;
  T(() => a.follow(t.current, o, r, { select: s }));
}
const Jb = "attachments", Qb = "attachment-item", qe = (e) => e.tryGet(qo), Nt = (e) => qe(e)?.getSelected()[0] ?? null;
async function us(e, t) {
  const { bytes: n, name: o, mimeType: r } = await e.download(t);
  va(n, o, r ?? void 0);
}
const ps = (e) => {
  const t = e.tryGet(_e)?.selection.getSelected() ?? [], [n] = t;
  if (t.length !== 1 || n?.subtype !== "file-attachment") return null;
  const o = qt(n.ref);
  return (qe(e)?.list() ?? []).find((r) => r.home.kind === "page" && qt(r.home.ref) === o) ?? null;
}, fs = {
  categories: ["documents.download"],
  allowed: (e) => qe(e)?.canDownload() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-download"
}, ms = {
  categories: ["attachments.adding"],
  allowed: (e) => qe(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-attachments-modify"
}, ev = [
  {
    id: "attachment:add",
    labelKey: "commands.attachment.add",
    icon: "plus",
    ...ms,
    run: async (e) => {
      const t = qe(e);
      if (!t) return;
      const n = e.args?.files ?? [await wa()].filter((o) => o !== null);
      n.length !== 0 && (e.tryGet(j)?.open(Jb), await t.create(n.map((o) => ({ data: o }))));
    }
  },
  {
    id: "attachment:save",
    labelKey: "commands.attachment.save",
    icon: "download",
    ...fs,
    enabled: (e) => Nt(e) !== null,
    run: async (e) => {
      const t = qe(e), n = Nt(e);
      t && n && await us(t, n);
    }
  },
  {
    id: "attachment:go-to",
    labelKey: "commands.attachment.goTo",
    visible: (e) => Nt(e)?.home.kind === "page",
    run: (e) => {
      const t = Nt(e);
      t && qe(e)?.reveal(t);
    }
  },
  {
    id: "attachment:delete",
    labelKey: "commands.attachment.delete",
    icon: "trash",
    ...ms,
    allowed: (e) => {
      const t = qe(e), n = Nt(e);
      return t ? n ? t.canDelete(n) : t.canCreate() : !0;
    },
    enabled: (e) => Nt(e) !== null,
    run: async (e) => {
      const t = qe(e), n = Nt(e);
      t && n && await t.delete(n);
    }
  },
  {
    id: "menu:attachment-item",
    labelKey: "commands.attachment.more",
    icon: "dots",
    menu: Qb,
    categories: ["attachments"]
  },
  {
    id: "annotation:save-file",
    labelKey: "commands.annotate.saveFile",
    icon: "download",
    ...fs,
    visible: (e) => ps(e) !== null,
    run: async (e) => {
      const t = qe(e), n = ps(e);
      t && n && await us(t, n);
    }
  }
], tv = "comment-item", nv = [
  "accepted",
  "rejected",
  "cancelled",
  "completed",
  "none"
], ov = {
  none: "comments.statusNone",
  accepted: "comments.statusAccepted",
  rejected: "comments.statusRejected",
  cancelled: "comments.statusCancelled",
  completed: "comments.statusCompleted"
}, rv = (e) => !!e.root.contents?.trim() || e.replies.length > 0, av = (e) => e.review.lastChange?.state ?? "none", To = (e) => e.tryGet(_e)?.comments ?? null, Nn = (e) => {
  const t = e.tryGet(_e), [n] = t?.selection.getSelected() ?? [];
  return n ? t?.comments.getThread(n.ref) ?? null : null;
}, iv = (e) => {
  const t = Nn(e);
  return t !== null && rv(t) && !!To(e)?.canSetStatus(t.root.ref);
}, sv = (e) => ({
  id: `comment:status-${e}`,
  labelKey: ov[e],
  categories: ["comments.writing"],
  visible: iv,
  active: (t) => {
    const n = Nn(t);
    return n !== null && av(n) === e;
  },
  run: async (t) => {
    const n = Nn(t);
    n && await To(t)?.setStatus(n.root.ref, e);
  }
}), lv = [
  ...nv.map(sv),
  {
    id: "comment:delete-thread",
    labelKey: "comments.deleteThread",
    icon: "trash",
    categories: ["comments.writing"],
    enabled: (e) => {
      const t = Nn(e);
      return t !== null && !!To(e)?.canDeleteThread(t.root.ref);
    },
    run: async (e) => {
      const t = Nn(e);
      t && await To(e)?.deleteThread(t.root.ref);
    }
  },
  {
    id: "menu:comment-item",
    labelKey: "commands.commentThread.more",
    icon: "dots",
    menu: tv,
    categories: ["comments.writing"]
  }
], cv = "mode";
function Eo(e) {
  return e.listOpenSurfaces().find((t) => t.exclusive === "mode")?.id ?? null;
}
function dv(e) {
  return yl(e).map((t) => {
    const n = ku(e, t).map((o) => e.bars[o]).find((o) => o.title !== void 0 || o.titleKey !== void 0);
    return {
      mode: t,
      title: n?.title,
      titleKey: n?.titleKey
    };
  });
}
const uv = (e, t) => e.length === t.length && e.every((n, o) => n.mode === t[o].mode && n.title === t[o].title && n.titleKey === t[o].titleKey);
function pv(e, t) {
  return e.filter((n) => !t(yo(n.mode))).map((n) => {
    const o = yo(n.mode);
    return {
      id: o,
      label: n.title ?? (n.titleKey === void 0 ? n.mode : void 0),
      labelKey: n.titleKey,
      run: (r) => {
        r.tryGet(j)?.toggle(o, { exclusive: cv }), r.tryGet(Uo)?.activateTool("pointer");
      },
      active: (r) => r.tryGet(j)?.isOpen(o) ?? !1
    };
  });
}
const Wr = "document:open", Ba = "application/pdf", Ka = (e) => e.type === Ba || /\.pdf$/i.test(e.name);
function Kc(e) {
  if (!e || !Array.from(e.types).includes("Files")) return !1;
  const t = Array.from(e.items ?? []).filter((n) => n.kind === "file");
  return t.length === 0 || t.some((n) => n.type === Ba || n.type === "");
}
const fv = (e) => {
  const t = e?.files;
  return Array.isArray(t) ? t : null;
}, mv = () => wa({ accept: `.pdf,${Ba}` }).then((e) => e ? [e] : []);
function hv(e, t) {
  e.openAll(t.map((n) => ({
    name: n.name.replace(/\.pdf$/i, "") || n.name,
    source: async () => ({
      kind: "bytes",
      bytes: new Uint8Array(await n.arrayBuffer())
    })
  })));
}
const gv = {
  id: Wr,
  labelKey: "commands.open",
  icon: "fileImport",
  shortcut: "Mod+O",
  categories: ["documents.open"],
  visible: (e) => e.tryGet(Te)?.canOpenFiles() ?? !1,
  run: async (e) => {
    const t = e.tryGet(Te);
    t && hv(t, fv(e.args) ?? await mv());
  }
}, bv = "outline", Vr = "outline-rename", jc = "outline-properties", vv = "outline-item", wt = (e) => e.tryGet(Vo), On = (e) => {
  const t = wt(e), [n] = t?.getSelected() ?? [];
  return n ? t?.get(n) ?? null : null;
}, vn = (e) => On(e) !== null, Lt = {
  categories: ["outline.editing"],
  allowed: (e) => wt(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-outline-modify"
};
async function hs(e, t) {
  const n = wt(e);
  if (!n) return;
  const o = e.tryGet(j), r = On(e);
  o?.open(bv), o?.open(Vr, { props: { after: r?.ref.objectNumber ?? null } });
  try {
    await n.create(t(r), { select: !0 });
  } catch (a) {
    throw o?.close(Vr), a;
  }
}
const wv = [
  {
    id: "outline:add",
    labelKey: "commands.outline.add",
    icon: "plus",
    shortcut: "Mod+B",
    ...Lt,
    run: (e) => hs(e, (t) => t ? {
      parent: t.parent,
      position: { after: t.ref }
    } : {})
  },
  {
    id: "outline:add-child",
    labelKey: "commands.outline.addChild",
    ...Lt,
    enabled: vn,
    run: (e) => hs(e, (t) => t ? { parent: t.ref } : {})
  },
  {
    id: "outline:rename",
    labelKey: "commands.outline.rename",
    ...Lt,
    enabled: vn,
    run: (e) => {
      const t = On(e);
      t && e.tryGet(j)?.open(Vr, { props: { item: t.ref.objectNumber } });
    }
  },
  {
    id: "outline:set-destination",
    labelKey: "commands.outline.setDestination",
    ...Lt,
    enabled: (e) => vn(e) && wt(e)?.getCurrentViewTarget() != null,
    run: async (e) => {
      const t = wt(e), n = On(e), o = t?.getCurrentViewTarget() ?? null;
      t && n && o && await t.update(n.ref, { target: o });
    }
  },
  {
    id: "outline:properties",
    labelKey: "commands.outline.properties",
    ...Lt,
    enabled: vn,
    run: (e) => {
      const t = On(e);
      t && e.tryGet(j)?.open(jc, {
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
      const t = wt(e), n = t?.getSelected() ?? [];
      t && n.length > 0 && await t.delete(n);
    }
  },
  {
    id: "menu:outline-item",
    labelKey: "commands.outline.more",
    icon: "dots",
    menu: vv,
    ...Lt
  },
  {
    id: "outline:expand-all",
    labelKey: "commands.outline.expandAll",
    icon: "chevronsDown",
    categories: ["outline"],
    run: (e) => wt(e)?.expandAll()
  },
  {
    id: "outline:collapse-all",
    labelKey: "commands.outline.collapseAll",
    icon: "chevronsUp",
    categories: ["outline"],
    run: (e) => wt(e)?.collapseAll()
  }
], yv = "page", Hc = "application/pdf", We = (e) => e.tryGet(Yo), yt = (e) => We(e)?.getSelected() ?? [], qr = (e) => yt(e).length > 0, mo = (e) => e.tryGet(Te)?.listPages(e.documentId ?? void 0) ?? [], Uc = (e) => e.args ?? {}, It = {
  categories: ["pages"],
  allowed: (e) => We(e)?.canEdit() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-pages-assemble"
};
function gs(e) {
  const t = Uc(e).position;
  if (t) return t;
  const n = new Set(yt(e).map((r) => r.objectNumber)), o = mo(e).filter((r) => n.has(r.ref.objectNumber)).pop();
  return o ? { after: o.ref } : "end";
}
async function _v(e) {
  const t = Uc(e).files;
  if (t) return t.filter(Ka);
  const n = await wa({ accept: `.pdf,${Hc}` });
  return n ? [n] : [];
}
function xv(e) {
  const t = e.documentId ?? void 0;
  return `${e.tryGet(Te)?.get(t)?.name?.replace(/\.pdf$/i, "") || "document"}-pages.pdf`;
}
const bs = (e, t, n, o) => ({
  id: e,
  labelKey: t,
  icon: n,
  ...It,
  enabled: qr,
  run: async (r) => {
    const a = yt(r);
    a.length > 0 && await We(r)?.rotateBy(a, o);
  }
}), kv = [
  bs("page:rotate-clockwise", "commands.pages.rotateClockwise", "pageRotateClockwise", 90),
  bs("page:rotate-counterclockwise", "commands.pages.rotateCounterclockwise", "pageRotateCounterClockwise", -90),
  {
    id: "page:delete",
    labelKey: "commands.pages.delete",
    icon: "trash",
    ...It,
    enabled: (e) => {
      const t = yt(e).length;
      return t > 0 && t < mo(e).length;
    },
    run: async (e) => {
      const t = yt(e);
      t.length > 0 && await We(e)?.delete(t);
    }
  },
  {
    id: "page:duplicate",
    labelKey: "commands.pages.duplicate",
    icon: "copy",
    ...It,
    enabled: qr,
    run: async (e) => {
      const t = We(e), n = yt(e);
      if (!t || n.length === 0) return;
      const { pages: o } = await t.duplicate(n);
      t.select(o);
    }
  },
  {
    id: "page:insert-blank",
    labelKey: "commands.pages.insertBlank",
    icon: "filePlus",
    ...It,
    run: async (e) => {
      const t = We(e);
      if (!t) return;
      const { pages: n } = await t.insertBlank({ position: gs(e) });
      t.select(n);
    }
  },
  {
    id: "page:insert-file",
    labelKey: "commands.pages.insertFile",
    icon: "fileImport",
    ...It,
    run: async (e) => {
      const t = We(e);
      if (!t) return;
      let n = gs(e);
      const o = await _v(e), r = [];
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
    enabled: qr,
    run: async (e) => {
      const t = yt(e), n = We(e);
      !n || t.length === 0 || va(await n.extract(t), xv(e), Hc);
    }
  },
  {
    id: "page:select-all",
    labelKey: "commands.pages.selectAll",
    categories: It.categories,
    enabled: (e) => yt(e).length < mo(e).length,
    run: (e) => We(e)?.select(mo(e).map((t) => t.ref))
  },
  {
    id: "menu:page",
    labelKey: "commands.pages.more",
    icon: "dots",
    menu: yv,
    ...It
  }
], Gc = "go-to-page", Wc = "shortcuts", vs = "redact-confirm", Sv = "print", ws = "form-design", Mv = "form-edit", ys = (e) => e.tryGet(Kt)?.isDesigning() ?? !1, Ov = "embedpdf-custom", $ = (e) => e.tryGet(dt), to = (e) => ($(e)?.getPageCount() ?? 0) > 1, be = (e) => e.tryGet(Uo), ne = (e) => e.tryGet(_e), ho = (e) => e.tryGet(Bn), go = (e) => e.tryGet(sn), no = (e) => go(e)?.getSnapshot() ?? null, Pv = pg.find((e) => "id" in e && e.id === "document:download"), Cv = (e, t) => {
  const n = e.tryGet(Te), o = e.documentId ?? void 0;
  return `${(n?.get(o)?.name ?? "document").replace(/\.pdf$/i, "")} p${(n?.listPages(o).findIndex((r) => r.ref.objectNumber === t.objectNumber) ?? -1) + 1}.png`;
}, ie = {
  allowed: (e) => ne(e)?.canCreate() ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, ht = {
  allowed: (e) => e.tryGet(Kt)?.canDesign() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-forms-modify"
}, _s = {
  allowed: (e) => e.tryGet(Ce)?.canPlace(e.documentId ?? void 0) ?? !0,
  notAllowedKey: "commands.notAllowed.annotations-create"
}, Tv = (e, t) => e === t || !!e && !!t && e.start.page.objectNumber === t.start.page.objectNumber && e.start.index === t.start.index && e.end.page.objectNumber === t.end.page.objectNumber && e.end.index === t.end.index, oo = (e, t) => ({
  run: (n) => n.tryGet(Fe)?.execute(zt(e), { documentId: n.documentId ?? void 0 }),
  active: (n) => n.tryGet(j)?.isOpen(e) ?? !1,
  visible: (n) => (n.tryGet(Fe)?.hasCommand(zt(e)) ?? !1) && (t?.(n) ?? !0)
}), yr = (e) => {
  const t = $(e)?.getCurrentPage();
  return t != null && (e.tryGet(Ot)?.canMeasure(t) ?? !1);
}, _r = (e) => (ne(e)?.selection.getSelected().length ?? 0) > 0, xr = (e) => {
  const t = ne(e);
  return (t?.selection.getSelected() ?? []).every(({ ref: n }) => t.isEditable(n));
}, xs = (e) => (ne(e)?.selection.getProperties().properties ?? []).some((t) => t.key === "orientation"), kr = (e) => new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.subtype)), Sr = (e) => {
  const t = ne(e)?.selection.getSelected() ?? [];
  return t.every((n) => n.subtype === "redact") ? t.map((n) => n.ref) : [];
}, ro = (e) => {
  const t = ne(e)?.selection.getProperties();
  if (!(!t || !t.properties.some((n) => n.key === "link") || t.mixed.includes("link")))
    return t.values.link ?? null;
}, Xt = {};
Xt.stamp = { icon: "rubberStamp" };
const Vc = (e, t, n) => {
  if (!n) return null;
  const o = e.tryGet(_e);
  if (!o) return null;
  const r = o.tools.getDefaults(t), a = (s) => r[s] ?? void 0;
  return {
    primary: a(n.primary),
    secondary: n.secondary ? a(n.secondary) : void 0
  };
}, qc = {}, Yc = (e, t, n, { feature: o, check: r, accent: a }) => (n && (Xt[t] = {
  icon: n,
  ...a ? { accent: a } : {}
}), qc[t] = o, {
  id: e,
  ...n ? { icon: n } : {},
  categories: [o],
  ...r,
  run: (s) => be(s)?.activateTool(t),
  active: (s) => be(s)?.getActiveToolId() === t,
  enabled: (s) => be(s) != null,
  iconAccent: (s) => Vc(s, t, a)
}), Q = (e, t, n, o, r) => ({
  ...Yc(e, t, o, r),
  labelKey: n
}), Mr = (e, t, n, o, r) => ({
  id: e,
  labelKey: n,
  icon: o,
  categories: [r],
  ...ie,
  visible: (a) => ho(a)?.hasSelection() ?? !1,
  run: (a) => ne(a)?.createFromSelection(t),
  iconAccent: (a) => Vc(a, t, { primary: "color" })
}), Ev = (e) => {
  const t = e?.page;
  return typeof t == "number" && Number.isFinite(t) ? Math.round(t) : null;
}, wn = (e, t, n) => ({
  id: e,
  labelKey: n,
  run: (o) => $(o)?.zoomTo({ level: t }),
  enabled: (o) => $(o) != null
}), Or = (e, t, n, o) => ({
  id: e,
  labelKey: n,
  icon: o,
  run: (r) => $(r)?.updateSettings({ spread: t }),
  active: (r) => $(r)?.getSettings().spread === t,
  enabled: (r) => $(r) != null,
  locked: (r) => $(r)?.getLock("spread") ?? null
}), ks = (e, t, n, o) => ({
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
}), Ss = [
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
    visible: to
  },
  {
    id: "page:previous",
    labelKey: "commands.page.previous",
    icon: "chevronLeft",
    shortcut: "ArrowLeft",
    run: (e) => $(e)?.previousPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: to
  },
  {
    id: "page:first",
    labelKey: "commands.page.first",
    shortcut: "Home",
    run: (e) => $(e)?.goToFirstPage(),
    enabled: (e) => $(e)?.canGoPrevious() ?? !1,
    visible: to
  },
  {
    id: "page:last",
    labelKey: "commands.page.last",
    shortcut: "End",
    run: (e) => $(e)?.goToLastPage(),
    enabled: (e) => $(e)?.canGoNext() ?? !1,
    visible: to
  },
  {
    id: "page:go-to",
    labelKey: "commands.page.goTo",
    run: (e) => {
      const t = $(e);
      if (!t) return;
      const n = Ev(e.args);
      if (n === null) {
        e.tryGet(j)?.open(Gc, { exclusive: "modal" });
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
    allowed: (e) => go(e)?.canSnapshot() ?? !0,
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
  ...wv,
  ...ev,
  ...lv,
  ...kv,
  gv,
  {
    id: "document:download",
    labelKey: "commands.download",
    icon: "download",
    shortcut: "Mod+S",
    categories: ["documents.download"],
    allowed: (e) => e.tryGet(Te)?.canDownload() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-download",
    run: (e) => {
      e.tryGet(Te) && Promise.resolve(Pv.run?.(e)).catch((t) => console.warn("[embedpdf] download failed", t));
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
    modal: Sv,
    enabled: (e) => e.documentId != null
  },
  Or("view:single-page", "none", "commands.spread.none", "singlePage"),
  Or("view:two-pages", "odd", "commands.spread.odd", "doublePage"),
  Or("view:cover-page", "even", "commands.spread.even", "book2"),
  ks("view:scroll-vertical", "vertical", "commands.scroll.vertical", "vertical"),
  ks("view:scroll-horizontal", "horizontal", "commands.scroll.horizontal", "horizontal"),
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
      const t = e.tryGet(j), n = t ? Eo(t) : null;
      n && t?.close(n), be(e)?.activateTool("pointer");
    },
    active: (e) => {
      const t = e.tryGet(j);
      return t ? Eo(t) === null : !0;
    }
  },
  Ut("mode:annotate", "commands.mode.annotate", { feature: "annotations" }),
  Ut("mode:shapes", "commands.mode.shapes", { feature: "shapes" }),
  Ut("mode:insert", "commands.mode.insert"),
  Ut("mode:form", "commands.mode.form", { feature: "forms.building" }),
  Ut("mode:redact", "commands.mode.redact", { feature: "redaction" }),
  Ut("mode:measure", "commands.mode.measure", { feature: "measurement" }),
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
    ..._s,
    ...oo("stamps", (e) => e.tryGet(Ce) != null)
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
    ..._s,
    ...oo("signatures", (e) => e.tryGet(Ce) != null && e.tryGet(ln) != null)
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
    ...ht,
    run: (e) => {
      const t = be(e), n = e.tryGet(j);
      if (t) {
        if (ys(e)) {
          t.activateTool("pointer"), n?.close(ws);
          return;
        }
        n && !n.isOpen("mode:form") && n.open("mode:form", { exclusive: "mode" }), t.activateTool(Mv), n?.open(ws);
      }
    },
    active: ys,
    enabled: (e) => be(e) != null
  },
  Q("tool:text-field", "form-text", "commands.form.textfield", "formTextfield", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:checkbox", "form-checkbox", "commands.form.checkbox", "formCheckbox", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:radio", "form-radio", "commands.form.radio", "formRadio", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:combo-box", "form-combobox", "commands.form.select", "formSelect", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:list-box", "form-listbox", "commands.form.listbox", "formListbox", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:button", "form-button", "commands.form.button", "formButton", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:signature-field", "form-signature", "commands.form.signature", "signature", {
    feature: "forms.building",
    check: ht
  }),
  Q("tool:redact", "redact", "commands.redact.mark", "redactArea", {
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
    modal: vs,
    enabled: (e) => {
      const t = e.tryGet(vt);
      return !!t && t.getPendingCount() > 0 && !t.isApplying();
    }
  },
  {
    id: "annotation:apply-redaction",
    labelKey: "commands.redact.apply",
    labelParams: (e) => ({ count: Sr(e).length }),
    icon: "check",
    categories: ["redaction"],
    allowed: (e) => e.tryGet(vt)?.canApply() ?? !0,
    run: (e) => e.tryGet(j)?.open(vs, {
      exclusive: "modal",
      props: { refs: Sr(e) }
    }),
    visible: (e) => Sr(e).length > 0,
    enabled: (e) => {
      const t = e.tryGet(vt);
      return !!t && !t.isApplying();
    }
  },
  {
    ...Q("tool:distance", "distance", "measurement.distance", "distance", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: yr
  },
  {
    ...Q("tool:perimeter", "perimeter", "measurement.perimeter", "perimeter", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: yr
  },
  {
    ...Q("tool:area", "area", "measurement.area", "area", {
      feature: "measurement",
      check: ie,
      accent: { primary: "color" }
    }),
    enabled: yr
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
    visible: _r,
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
    ...oo("comments", (e) => _r(e) && !kr(e).has("widget"))
  },
  {
    id: "annotation:style",
    labelKey: "commands.style",
    icon: "palette",
    categories: ["annotations"],
    ...oo("style", (e) => (ne(e)?.selection.getProperties().properties.length ?? 0) > 0)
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
      const s = e.tryGet(Go), l = s?.t("demo.stampsCustomLabel") ?? "Custom stamp", d = s?.t("demo.stampsCustomLibrary") ?? "My stamps", c = Ov;
      (n.getLibrary(c) ? Promise.resolve(c) : n.createLibrary(d, {
        id: c,
        categories: ["custom"]
      }).then(({ library: p }) => p.id)).then((p) => n.createAssetFromAnnotations(a, r.map((f) => f.ref), {
        libraryId: p,
        label: `${l} ${n.listAssets({ libraryId: p }).length + 1}`
      }, { documentId: o })).then(async () => {
        const p = e.tryGet(j);
        p && (p.isOpen("stamps") || await e.tryGet(Fe)?.execute(zt("stamps"), { documentId: o }), p.updateSurfaceProps("stamps", { libraryId: c }));
      }).catch((p) => console.warn("[embedpdf] stamp from selection failed", p));
    },
    visible: (e) => e.tryGet(Ce) != null && _r(e) && !kr(e).has("widget") && !kr(e).has("redact") && new Set((ne(e)?.selection.getSelected() ?? []).map((t) => t.ref.page.objectNumber)).size === 1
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
      return n.length > 0 && xr(e) && n.every(({ ref: o }) => t.isMovable(o));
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
    visible: xs
  },
  {
    id: "annotation:rotate-clockwise",
    labelKey: "commands.annotate.rotateClockwise",
    icon: "rotateClockwise",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.rotateBy(90).catch(() => {
    }),
    visible: xs
  },
  {
    id: "annotation:group",
    labelKey: "commands.annotate.group",
    icon: "group",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.group(),
    visible: (e) => (ne(e)?.selection.canGroup() ?? !1) && xr(e)
  },
  {
    id: "annotation:ungroup",
    labelKey: "commands.annotate.ungroup",
    icon: "ungroup",
    categories: ["annotations"],
    run: (e) => void ne(e)?.selection.ungroup(),
    visible: (e) => (ne(e)?.selection.canUngroup() ?? !1) && xr(e)
  },
  {
    id: "selection:copy",
    labelKey: "commands.selection.copy",
    icon: "copy",
    categories: ["text.copy"],
    allowed: (e) => ho(e)?.canCopy() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-text-copy",
    visible: (e) => ho(e)?.hasSelection() ?? !1,
    run: (e) => {
      const t = ho(e);
      if (!t) return;
      const n = t.getRange();
      wf(t).then((o) => {
        o !== "" && Tv(t.getRange(), n) && t.clear();
      }, () => {
      });
    }
  },
  Mr("selection:highlight", "highlight", "commands.annotate.highlight", "highlight", "annotations.highlight"),
  Mr("selection:underline", "underline", "commands.annotate.underline", "underline", "annotations.markup"),
  Mr("selection:strikeout", "strikeout", "commands.annotate.strikeout", "strikethrough", "annotations.markup"),
  {
    id: "snapshot:copy",
    labelKey: "commands.snapshot.copy",
    icon: "copy",
    shortcut: "Mod+C",
    categories: ["snapshots"],
    visible: (e) => no(e) != null,
    run: (e) => {
      const t = go(e), n = t?.getSnapshot();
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
    visible: (e) => no(e) != null,
    run: (e) => {
      const t = no(e);
      if (!t) return;
      const n = Cv(e, t.page);
      t.image.then((o) => o.blob()).then((o) => va(o, n, "image/png")).catch((o) => console.warn("[snippet-react] snapshot save failed", o));
    }
  },
  {
    id: "snapshot:clear",
    labelKey: "commands.snapshot.clear",
    icon: "x",
    shortcut: "Escape",
    categories: ["snapshots"],
    visible: (e) => no(e) != null,
    run: (e) => go(e)?.clearSnapshot()
  },
  {
    id: "annotation:link",
    labelKey: "commands.annotate.link",
    icon: "link",
    categories: ["annotations.links"],
    run: (e) => e.tryGet(j)?.toggle("link-editor"),
    active: (e) => e.tryGet(j)?.isOpen("link-editor") ?? !1,
    visible: (e) => ro(e) === null
  },
  {
    id: "annotation:goto-link",
    labelKey: "commands.annotate.gotoLink",
    icon: "externalLink",
    run: (e) => {
      const t = ro(e);
      t && e.tryGet(ko)?.activate(t);
    },
    visible: (e) => ro(e) != null
  },
  {
    id: "annotation:remove-link",
    labelKey: "commands.annotate.removeLink",
    icon: "linkOff",
    categories: ["annotations.links"],
    run: (e) => ne(e)?.selection.updateLink(null),
    visible: (e) => ro(e) != null
  },
  {
    id: "help:shortcuts",
    labelKey: "commands.shortcuts",
    shortcut: "?",
    modal: Wc,
    enabled: (e) => e.tryGet(j) != null
  },
  {
    id: "history:undo",
    labelKey: "commands.undo",
    icon: "arrowBackUp",
    shortcut: "Mod+z",
    run: (e) => e.tryGet(Xn)?.undo(),
    enabled: (e) => e.tryGet(Xn)?.canUndo() ?? !1
  },
  {
    id: "history:redo",
    labelKey: "commands.redo",
    icon: "arrowForwardUp",
    shortcut: ["Shift+Mod+z", "Mod+y"],
    run: (e) => e.tryGet(Xn)?.redo(),
    enabled: (e) => e.tryGet(Xn)?.canRedo() ?? !1
  }
];
function Ut(e, t, { feature: n } = {}) {
  return {
    id: e,
    labelKey: t,
    ...n ? { categories: [n] } : {},
    run: (o) => {
      o.tryGet(j)?.toggle(e, { exclusive: "mode" }), be(o)?.activateTool("pointer");
    },
    active: (o) => o.tryGet(j)?.isOpen(e) ?? !1
  };
}
function Av(e, t) {
  return e.flatMap((n) => {
    const o = `tool:${n.id}`;
    if (t(o)) return [];
    const r = n.extends, a = n.meta ?? {}, s = typeof a.icon == "string" ? a.icon : r && Xt[r]?.icon;
    return [{
      ...Yc(o, n.id, s || void 0, {
        feature: r && qc[r] || "annotations",
        check: ie,
        ...r && Xt[r]?.accent ? { accent: Xt[r].accent } : {}
      }),
      label: typeof a.label == "string" ? a.label : n.id
    }];
  });
}
const Gt = {
  id: "style",
  items: ["panel:style"],
  importance: 4,
  dependent: !0
}, Wt = {
  id: "history",
  items: ["history:undo", "history:redo"],
  importance: 3,
  dependent: !0
}, Xc = {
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
        Gt,
        Wt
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
        Gt,
        Wt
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
        Gt,
        Wt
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
        Gt,
        Wt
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
        Gt,
        Wt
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
        Gt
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
      end: [Wt]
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
}, Nv = Su(Xc), Lv = [
  "iconAccent",
  "allowed",
  "enabled",
  "active",
  "visible",
  "labelParams",
  "run"
], Iv = [["label", "labelKey"], [
  "run",
  "menu",
  "panel",
  "modal"
]];
function Rv(e, t) {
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
function Dv(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = (a) => {
    let s = n.get(a);
    return s || (s = Rv(a, t), n.set(a, s)), s;
  }, r = { ...e };
  for (const a of Lv) {
    const s = e[a];
    s && (r[a] = (l) => s(o(l)));
  }
  return r;
}
function $v(e, t) {
  const n = { ...e };
  for (const o of Iv)
    if (o.some((r) => t[r] !== void 0))
      for (const r of o) delete n[r];
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
const Ms = (e) => e.shortcut === void 0 ? [] : [].concat(e.shortcut), zv = {
  commands: [],
  isYours: () => !1,
  over: (e) => e
};
function Fv(e, t, n, o) {
  const r = /* @__PURE__ */ new Map();
  for (const c of t) r.set(c.id, Dv(c, n));
  const a = [...r.values()].flatMap(Ms), s = (c) => a.some((p) => {
    try {
      return Pu(p, c, o);
    } catch {
      return !1;
    }
  }), l = (c) => {
    const p = Ms(c), f = p.filter((g) => !s(g)), u = f.length === p.length ? c : {
      ...c,
      shortcut: f
    }, m = r.get(c.id);
    return m ? $v(u, m) : u;
  }, d = new Set(e.map((c) => c.id));
  return {
    commands: [...e.map(l), ...[...r.values()].filter((c) => !d.has(c.id))],
    isYours: (c) => r.has(c) && !d.has(c),
    over: l
  };
}
const at = ve({
  icons: {},
  viewerCommands: zv,
  stamp: {},
  signature: {},
  fonts: [],
  warnBeforeLeaving: !0
}), Bv = at.Provider;
function Kv() {
  return Y(at).layout;
}
function jv() {
  const { size: e, touch: t } = Y(at);
  return {
    size: e,
    touch: t
  };
}
function Hv() {
  return Y(at).warnBeforeLeaving;
}
function Zc() {
  const { onPanelResize: e } = Y(at);
  return (t) => e?.(t);
}
const ja = {
  size: "expanded",
  width: Mu,
  touch: !1,
  dir: "ltr"
};
function bo(e, t, n) {
  const o = Ou(e, t).map(n).filter((a) => a !== null);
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
function Uv(e, t) {
  const n = (o) => xl(e, o);
  return {
    data: e,
    env: t,
    bar: n,
    strip: (o) => bo(e, o, n),
    menu: (o) => _l(e, o)
  };
}
const Un = ve(Uv(Xc, ja)), Gv = Un.Provider;
function it() {
  return Y(Un);
}
function pt() {
  return Y(Un).env;
}
function Wv(e) {
  return Y(Un).menu(e);
}
function Ha(e) {
  return Y(Un).strip(e) ?? void 0;
}
function Ua() {
  return Y(at).viewerCommands;
}
function Jc() {
  return Y(at).icons;
}
function Qc() {
  return Y(at).stamp;
}
function ik() {
  return Y(at).signature;
}
function Vv() {
  return Y(at).fonts;
}
const qv = (e) => Array.isArray(e);
function Yv(e) {
  if (typeof e == "string") return [e];
  if (qv(e)) return e;
  const t = typeof e.paths == "string" ? [e.paths] : e.paths;
  return e.fill ? t.map((n) => typeof n == "string" ? {
    d: n,
    fill: !0
  } : n) : t;
}
const Os = [{
  d: "M5 4H19M20 5V19M19 20H5M4 19V5",
  stroke: "primary"
}, {
  d: "M3.1 3.1h1.8v1.8H3.1zM19.1 3.1h1.8v1.8h-1.8zM3.1 19.1h1.8v1.8H3.1zM19.1 19.1h1.8v1.8h-1.8z",
  stroke: "primary"
}], ed = {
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
  perimeter: Os,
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
    ...Os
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
}, td = ed, Xv = (e) => Object.prototype.hasOwnProperty.call(td, e);
function nd(e, t) {
  const n = Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
  return n !== void 0 ? Yv(n) : Xv(e) ? td[e] : null;
}
const Zv = /* @__PURE__ */ new Set(["chevronLeft", "chevronRight"]), rn = (e) => Zv.has(e) ? "rtl:-scale-x-100" : "";
function J({ name: e, size: t = 20, strokeWidth: n = 2, className: o, title: r, accent: a }) {
  const s = nd(e, Jc());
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
const Ps = {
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
}, Cs = {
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
}, od = () => typeof navigator < "u" ? navigator.languages ?? [] : [], Ts = (e, t, n = "en") => Wo(t, e !== "auto" ? [e] : od()) ?? n, Jv = (e) => [...e !== "auto" ? [e] : [], ...od()];
function Qv(e) {
  try {
    return new Intl.Locale(e).region;
  } catch {
    return;
  }
}
function e0(e, t, n) {
  const o = n.find((r) => Qv(r) !== void 0 && Wo(t, [r]) === e);
  try {
    return Intl.getCanonicalLocales(o ?? e)[0];
  } catch {
    return;
  }
}
const t0 = (e, t) => e === void 0 ? "en" : Wo(t, [e]), Yr = (e) => typeof e == "object" && e !== null;
function Ao(e, t) {
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) {
    const a = o.split(".");
    let s = n;
    for (let c = 0; c < a.length - 1; c++) {
      const p = s[a[c]];
      s = s[a[c]] = Yr(p) ? { ...p } : {};
    }
    const l = a[a.length - 1], d = s[l];
    s[l] = typeof r == "string" ? r : Ao(Yr(d) ? d : {}, r);
  }
  return n;
}
const ao = (e, t) => t ? {
  ...e,
  translations: Ao(e.translations, t)
} : e, Pr = (e) => typeof e == "function", n0 = (e) => Yr(e.default) ? e.default : e;
function o0(e) {
  const t = e.filter((o) => !Pr(o)).reduce((o, r) => Ao(o ?? {}, r), void 0);
  return e.some(Pr) ? {
    words: t,
    load: () => Promise.all(e.map((o) => Pr(o) ? o().then(n0) : Promise.resolve(o))).then((o) => o.reduce(Ao, {}))
  } : {
    words: t,
    load: void 0
  };
}
const r0 = /* @__PURE__ */ new Set([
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
function a0(e) {
  try {
    const { script: t } = new Intl.Locale(e).maximize();
    return t !== void 0 && r0.has(t) ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
}
function i0(e) {
  try {
    return new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
  } catch {
    return e;
  }
}
function s0(e = {}) {
  const t = ["en", ...Object.keys(Cs)], n = (d) => t.find((c) => c.toLowerCase() === d.toLowerCase()), o = /* @__PURE__ */ new Map();
  for (const [d, c] of Object.entries(e)) {
    const p = n(d) ?? d;
    o.set(p, [...o.get(p) ?? [], c]);
  }
  const r = new Map([...o].map(([d, c]) => [d, o0(c)])), a = r.get("en"), s = [ao(Ps, a?.words)], l = {};
  if (a?.load) {
    const d = a.load;
    l.en = () => d().then((c) => ao(Ps, c));
  }
  for (const [d, c] of Object.entries(Cs)) {
    const p = r.get(d), f = p?.load, u = p?.words;
    l[d] = f ? () => Promise.all([c(), f()]).then(([m, g]) => ao(m, g)) : u ? () => c().then((m) => ao(m, u)) : c;
  }
  for (const [d, { words: c, load: p }] of r) {
    if (n(d) !== void 0) continue;
    const f = {
      code: d,
      name: i0(d),
      direction: a0(d)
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
const rd = ve(void 0);
function l0({ locale: e, children: t }) {
  const n = Co((a) => a.locale), o = Co((a) => a.locales), r = F(() => e0(n, o.map((a) => a.code), Jv(e)), [
    n,
    o,
    e
  ]);
  return /* @__PURE__ */ i(rd.Provider, {
    value: r,
    children: t
  });
}
function sk() {
  return Y(rd);
}
const c0 = {
  top: !1,
  right: !1,
  bottom: !1,
  left: !1
}, io = 1;
function ad(e, t) {
  const n = e.right > 0 && e.left < t.width, o = e.bottom > 0 && e.top < t.height;
  return {
    top: n && e.top <= io && e.bottom > 0,
    right: o && e.right >= t.width - io && e.left < t.width,
    bottom: n && e.bottom >= t.height - io && e.top < t.height,
    left: o && e.left <= io && e.right > 0
  };
}
const d0 = (e, t) => e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left, u0 = {
  top: "paddingTop",
  right: "paddingRight",
  bottom: "paddingBottom",
  left: "paddingLeft"
};
function id(e, t = [
  "top",
  "right",
  "bottom",
  "left"
]) {
  const n = {};
  for (const o of t) e[o] && (n[u0[o]] = `env(safe-area-inset-${o}, 0px)`);
  return n;
}
function sd(e) {
  const { clientWidth: t, clientHeight: n } = e.ownerDocument.documentElement;
  return {
    width: t,
    height: n
  };
}
const Ga = { popover: "manual" }, ld = "text-fg m-0 overflow-clip border-0 bg-transparent", p0 = "data-epdf-focus-root", Xr = (e) => e.getRootNode().fullscreenElement === e;
function f0(e) {
  for (let t = e; t; ) {
    if (Xr(t)) return !0;
    t = t.parentElement ?? t.getRootNode().host ?? null;
  }
  return !1;
}
function m0(e, t) {
  e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
  const n = e.getBoundingClientRect();
  (Math.abs(n.left - t.left) > 0.5 || Math.abs(n.top - t.top) > 0.5) && (e.style.left = `${2 * t.left - n.left}px`, e.style.top = `${2 * t.top - n.top}px`);
}
function cd(e, t) {
  const n = e.parentElement?.closest("[data-embedpdf-root]") ?? null;
  typeof e.showPopover == "function" && e.showPopover();
  let o = "";
  const r = () => {
    const f = sd(e), u = n?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
      right: f.width,
      bottom: f.height
    }, m = Math.max(0, u.left), g = Math.max(0, u.top), h = {
      left: m,
      top: g,
      width: Math.max(0, Math.min(f.width, u.right) - m),
      height: Math.max(0, Math.min(f.height, u.bottom) - g)
    }, v = `${h.left},${h.top},${h.width},${h.height},${f.width},${f.height}`;
    v !== o && (o = v, m0(e, h), t?.(ad(u, f)));
  };
  r();
  const a = new ResizeObserver(r);
  n && a.observe(n);
  const s = Ho(r), l = e.ownerDocument, d = () => {
    if (typeof e.showPopover != "function" || !e.matches(":popover-open")) return;
    const f = En(l);
    e.hidePopover(), e.showPopover(), f && f !== En(l) && f.focus({ preventScroll: !0 });
  }, c = () => {
    n && f0(n) && d();
  }, p = (f) => {
    f.newState === "open" && d();
  };
  return l.addEventListener("fullscreenchange", c), n?.addEventListener("toggle", p), () => {
    l.removeEventListener("fullscreenchange", c), n?.removeEventListener("toggle", p), s(), a.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function tr(e, t) {
  const n = e.ownerDocument, o = En(n), r = (l) => {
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
      const l = En(n), d = l === null || e.contains(l) || l.hasAttribute("data-epdf-focus-root");
      o?.isConnected && d && o.focus();
    }
  };
}
const dd = ve("top"), Gn = dd.Provider;
function Wa() {
  return Y(dd);
}
function ud(e, t, n = "start", o = "above") {
  return e === "start" || e === "end" ? `${e === "start" == (t === "ltr") ? "right" : "left"}-${n}` : `${e === "bottom" || e === "float-bottom" || e === "selection" && o === "above" ? "top" : "bottom"}-${n === "start" == (t === "ltr") ? "start" : "end"}`;
}
function pd(e) {
  return e === "ltr" ? "right-start" : "left-start";
}
function h0(e, t, n = !1, o = "above") {
  return (n ? pd(t) : ud(e, t, "start", o)).split("-")[0];
}
function fd(e) {
  return e === "ltr" ? {
    open: "ArrowRight",
    close: "ArrowLeft"
  } : {
    open: "ArrowLeft",
    close: "ArrowRight"
  };
}
const No = (e) => {
  const t = e.getBoundingClientRect();
  return {
    x: t.left,
    y: t.top,
    width: t.width,
    height: t.height
  };
}, md = (e) => e.closest("[data-placement]")?.getAttribute("data-placement")?.startsWith("bottom") ? "below" : "above";
function hd(e, t, n, o) {
  const r = El(e, "client");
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
let Vt = null, Es = Number.NEGATIVE_INFINITY;
const As = (e) => e.pointerType === "touch";
function g0(e, t, n) {
  let o = null, r = !1, a = !1, s = !1, l = !1, d, c;
  const p = { hide: () => h() }, f = () => {
    clearTimeout(d), clearTimeout(c);
  }, u = () => e.getAttribute("aria-expanded") === "true", m = () => Vt !== null || Date.now() - Es < 300, g = (O) => {
    if (f(), !(o === O || o === "pointer")) {
      if (o === null) {
        if (t.canShow && !t.canShow()) return;
        Vt !== p && Vt?.hide(), Vt = p, n.addEventListener("keydown", x, !0);
      }
      o = O, t.show(O);
    }
  }, h = () => {
    f(), o !== null && (o = null, Vt === p && (Vt = null), Es = Date.now(), n.removeEventListener("keydown", x, !0), t.hide());
  }, v = () => {
    clearTimeout(c), c = setTimeout(h, 100);
  }, b = (O) => {
    As(O) || (r = !0, clearTimeout(c), !(l || u()) && (o !== null || m() ? g("pointer") : d = setTimeout(() => g("pointer"), 500)));
  }, w = (O) => {
    As(O) || (r = !1, clearTimeout(d), !s && (l = !1, o !== null && !a && v()));
  }, _ = () => {
    e.matches(":focus-visible") && (s = !0, !l && !u() && g("focus"));
  }, S = () => {
    s = !1, !(r || a) && (l = !1, h());
  }, M = () => {
    l = !0, h();
  }, x = (O) => {
    O.key === "Escape" && (l = !0, h());
  };
  return e.addEventListener("pointerenter", b), e.addEventListener("pointerleave", w), e.addEventListener("focus", _), e.addEventListener("blur", S), e.addEventListener("pointerdown", M), {
    enterTooltip() {
      a = !0, clearTimeout(c);
    },
    leaveTooltip() {
      a = !1, !r && !s && v();
    },
    detach() {
      e.removeEventListener("pointerenter", b), e.removeEventListener("pointerleave", w), e.removeEventListener("focus", _), e.removeEventListener("blur", S), e.removeEventListener("pointerdown", M), h();
    }
  };
}
const b0 = 6, v0 = '[inert], [aria-hidden="true"]', w0 = "bg-tooltip text-tooltip-fg m-0 max-w-64 overflow-visible rounded-sm border border-transparent px-2 py-1 text-start text-xs font-normal leading-4 tracking-normal normal-case whitespace-normal shadow-md transition-opacity duration-100 starting:opacity-0 motion-reduce:transition-none", Ns = (e) => e.label !== "" && (!e.labelShown || !!e.shortcut || !!e.reason), y0 = (e) => e !== null && (e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight);
function ye(e, t = {}) {
  const [n, o] = C(null), [r, a] = C(null), s = k(null), l = Wa(), d = nt(), c = t.clipped !== void 0 && e !== null && !Ns(e), p = e !== null && (Ns(e) || c && e.label !== ""), f = k(t.clipped);
  f.current = t.clipped, R(() => {
    if (!n || !p || n.closest(v0)) return;
    const g = n.ownerDocument.defaultView ?? n.ownerDocument, h = g0(n, {
      show: a,
      hide: () => a(null),
      canShow: c ? () => y0(f.current?.(n) ?? null) : void 0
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
    element: u ? /* @__PURE__ */ i(_0, {
      id: d,
      button: n,
      content: e,
      named: m,
      interactive: r === "pointer",
      placement: () => h0(l, ya(n), t.inMenu === !0, l === "selection" ? md(n) : void 0),
      timing: s
    }) : null
  };
}
function nr({ content: e, options: t, children: n }) {
  const o = ye(e, t);
  return /* @__PURE__ */ i(D, { children: [n(o.trigger), o.element] });
}
function gd({ label: e, reason: t, inMenu: n, ...o }) {
  const r = ye({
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
function _0({ id: e, button: t, content: n, named: o, interactive: r, placement: a, timing: s }) {
  const l = k(null), d = k(a);
  return d.current = a, R(() => {
    const c = l.current;
    if (!c) return;
    typeof c.showPopover == "function" && c.showPopover();
    const p = () => hd(c, No(t), d.current(), b0);
    p();
    const f = new ResizeObserver(p);
    f.observe(c), f.observe(t);
    const u = Ho(p);
    return () => {
      u(), f.disconnect(), typeof c.hidePopover == "function" && c.matches(":popover-open") && c.hidePopover();
    };
  }, [t]), /* @__PURE__ */ i("div", {
    ref: l,
    ...Ga,
    id: e,
    role: "tooltip",
    part: "tooltip",
    className: `${w0} ${r ? "pointer-events-auto" : "pointer-events-none"}`,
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
async function bd(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`${e}: HTTP ${t.status}`);
  return new Uint8Array(await t.arrayBuffer());
}
async function Va(e, t) {
  if (e.data) return new Uint8Array(e.data);
  if (!e.url) throw new Error(`[embedpdf] ${t} has no url or data`);
  return bd(e.url);
}
const Zt = "embedpdf-standard", x0 = "standard";
function k0(e) {
  const t = `${x0}:`;
  return e.startsWith(t) ? `${Zt}:${e.slice(t.length)}` : e;
}
function S0(e) {
  return Wo(Hm, [e, ...typeof navigator < "u" ? navigator.languages ?? [] : []]) ?? "en";
}
const M0 = (e, t) => t ? bd(t.replace("{locale}", e)) : Um(e), Ls = /* @__PURE__ */ new WeakMap();
function O0(e, t, n) {
  if (n === !1) return Promise.resolve();
  const o = typeof n == "string" ? n : void 0, r = Ls.get(e);
  if (r?.locale === t) return r.promise;
  const s = (async () => {
    await r?.promise.catch(() => {
    });
    const l = e.getLibrary(Zt);
    l?.locale !== t && (r && !l || (l && await e.deleteLibrary(Zt), await e.importLibrary(await M0(t, o), { id: Zt })));
  })();
  return Ls.set(e, {
    locale: t,
    promise: s
  }), s;
}
const Is = /* @__PURE__ */ new WeakMap();
function P0(e, t) {
  let n = Is.get(e);
  n || Is.set(e, n = /* @__PURE__ */ new Map());
  const o = n, r = (a) => {
    const s = o.get(a.id);
    if (s) return s;
    const l = (async () => {
      if (e.getLibrary(a.id)) return;
      const d = await Va(a, `stamp library "${a.id}"`);
      await e.importLibrary(d, { id: a.id });
    })().catch((d) => {
      throw o.delete(a.id), d;
    });
    return o.set(a.id, l), l;
  };
  return Promise.all(t.map(r)).then(() => {
  });
}
const Lo = typeof indexedDB > "u" ? null : Sf("embedpdf-stamps", { storeName: "libraries" }), Rs = /* @__PURE__ */ new WeakMap(), vd = (e) => {
  let t = Rs.get(e);
  return t || (t = Lo ? mm(e, Lo) : Promise.resolve(), Rs.set(e, t)), t;
};
function C0() {
  const e = Fa(), { libraries: t } = Qc();
  return T(() => {
    vd(e).then(() => P0(e, t ?? [])).catch((o) => console.error("[embedpdf] stamp libraries failed:", o));
    const n = [Zt, ...(t ?? []).map((o) => o.id)];
    return Lo ? fm(e, Lo, { except: n }) : void 0;
  }, [e]), null;
}
const T0 = 0.5;
function E0(e, t, n) {
  if (e.length === 0) return null;
  if (n >= 500) {
    const o = e.filter((r) => r < t - 1);
    return o.length > 0 ? o[o.length - 1] : null;
  }
  return n <= -500 ? e.find((o) => o > t + 1) ?? e[e.length - 1] : t < e[0] / 2 ? null : e.reduce((o, r) => Math.abs(r - t) < Math.abs(o - t) ? r : o);
}
function Ds(e) {
  const t = Math.max(0, Math.round(e - 40)), n = Math.min(t, Math.round(e * T0));
  return n < t ? [n, t] : [t];
}
const A0 = 'button, a[href], input, select, textarea, [role="tab"], [contenteditable]:not([contenteditable="false"])', qa = "bg-black/30 transition-opacity duration-200 starting:opacity-0", wd = () => {
}, yd = ve(wd), _d = yd.Provider;
function N0() {
  return Y(yd);
}
const L0 = (e, t) => e.composedPath().some((n) => n instanceof Element && n !== t && n.matches('[aria-modal="true"]')), I0 = (e) => Object.fromEntries(Object.entries(e ?? {}).map(([t, n]) => [`data-${t}`, n])), R0 = 8;
function xd({ label: e, onClose: t, size: n = "content", list: o = !1, trapFocus: r = !0, header: a, width: s, part: l, data: d, children: c }) {
  const p = k(null), f = k(null), u = k(null), m = k(t);
  m.current = t;
  const g = k(0), h = k(null), v = () => n === "panel" ? Ds(p.current?.offsetHeight ?? 0) : [u.current?.offsetHeight ?? 0], b = (M, x) => {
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
    const O = cd(M, (z) => {
      const B = id(z, [
        "right",
        "bottom",
        "left"
      ]);
      if (x.style.paddingLeft = B.paddingLeft ?? "", x.style.paddingRight = B.paddingRight ?? "", x.style.paddingBottom = B.paddingBottom ?? "", x.style.maxHeight = `${Math.max(0, M.offsetHeight - 40)}px`, n === "panel" && !h.current) {
        const W = Ds(M.offsetHeight);
        b(W[Math.min(g.current, W.length - 1)], W);
      }
    }), P = r ? tr(x, { onEscape: () => m.current() }) : null, E = _a(M, (z) => {
      L0(z, x) || m.current();
    });
    return () => {
      E(), P?.release(), O();
    };
  }, []);
  const w = (M) => {
    if (M.pointerType === "mouse" && M.button !== 0 || M.target.closest(A0)) return;
    const x = u.current;
    if (!x) return;
    M.currentTarget.setPointerCapture(M.pointerId);
    const O = x.offsetHeight;
    h.current = {
      pointerId: M.pointerId,
      startY: M.clientY,
      startHeight: O,
      heights: v(),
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
    }), x.samples.length > R0 && x.samples.shift(), b(x.height, x.heights));
  }, S = (M) => {
    const x = h.current;
    if (!x || x.pointerId !== M.pointerId) return;
    h.current = null, p.current?.removeAttribute("data-dragging");
    const O = M.type === "pointercancel", P = O ? 0 : Mf(x.samples, M.timeStamp)?.vy ?? 0, E = O ? x.heights[g.current] : E0(x.heights, x.height, P);
    if (E === null) {
      m.current();
      return;
    }
    g.current = Math.max(0, x.heights.indexOf(E)), b(E, x.heights);
  };
  return /* @__PURE__ */ i("div", {
    ref: p,
    ...Ga,
    "data-epdf-layer": "",
    className: `${ld} p-0 open:flex open:flex-col open:justify-end`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      ref: f,
      "aria-hidden": "true",
      className: `absolute inset-0 ${qa} in-data-dragging:transition-none`,
      onClick: () => m.current()
    }), /* @__PURE__ */ i("div", {
      ref: u,
      role: r ? "dialog" : void 0,
      "aria-modal": r ? !0 : void 0,
      "aria-label": r ? e : void 0,
      part: l,
      ...I0(d),
      "data-epdf-sheet": "",
      className: `border-border-subtle bg-elevated starting:translate-y-full in-data-dragging:transition-none relative flex shrink-0 flex-col rounded-t-2xl border-t shadow-2xl transition-[translate,height] duration-200 ease-out motion-reduce:transition-none ${s === void 0 ? "w-full" : "max-w-full self-center border-x"}`,
      style: s === void 0 ? void 0 : { width: s },
      children: [/* @__PURE__ */ i("div", {
        className: "shrink-0 touch-pan-x select-none",
        onPointerDown: w,
        onPointerMove: _,
        onPointerUp: S,
        onPointerCancel: S,
        children: [/* @__PURE__ */ i("div", {
          "data-epdf-sheet-handle": "",
          className: "flex h-6 cursor-grab items-center justify-center active:cursor-grabbing",
          children: /* @__PURE__ */ i("span", { className: "bg-border-strong h-1 w-10 rounded-full" })
        }), a]
      }), /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-contain",
        children: /* @__PURE__ */ i(_d, {
          value: o ? () => m.current() : wd,
          children: c
        })
      })]
    })]
  });
}
const D0 = (e, t) => Tu(e, t, Gm), $0 = [];
function Ya(e) {
  const t = H(Ma), n = xe(), o = F(() => e ? fa(e) : null, [e]), r = de(
    () => o ? Cu(o, (a) => t.resolveCommand(a, n ?? void 0)) : $0,
    D0
  );
  return F(
    () => r.length === 0 ? null : {
      groups: r,
      execute: (a) => void t.execute(a, { documentId: n ?? void 0 })
    },
    [r, t, n]
  );
}
function $s({
  k: e,
  orientation: t,
  onLength: n,
  children: o
}) {
  const r = k(null);
  return R(
    () => r.current ? Nl(r.current, t, (a) => n(e, a)) : void 0,
    [e, t, n]
  ), /* @__PURE__ */ i("span", { ref: r, style: { display: "inline-flex", flexShrink: 0 }, children: o });
}
function z0({
  name: e,
  k: t,
  orientation: n,
  grow: o,
  onLength: r,
  children: a
}) {
  const s = k(null);
  return R(() => {
    const l = s.current;
    if (!l) return;
    const d = (c) => r(t, c);
    return o ? Tf(l, n, d) : Nl(l, n, d);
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
const F0 = (e) => ({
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
}), zs = { [Al]: "" }, B0 = { display: "contents" }, K0 = (e) => ({
  display: "flex",
  flexDirection: e === "vertical" ? "column" : "row",
  alignItems: "center",
  flex: "1 0 auto"
}), kd = zn("toolbar-surface"), an = zn("toolbar-border"), Xa = zn("toolbar-active"), j0 = (e, t, n) => /* @__PURE__ */ i(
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
      background: e.active ? Xa : "transparent",
      border: `1px solid ${an}`,
      borderRadius: 4,
      cursor: e.enabled ? "pointer" : "default",
      opacity: e.enabled ? 1 : 0.4
    },
    children: e.label
  }
);
function H0({ orientation: e }) {
  return /* @__PURE__ */ i(
    "span",
    {
      style: { ...e === "vertical" ? { height: 1 } : { width: 1 }, alignSelf: "stretch", background: "currentColor", opacity: 0.2 }
    }
  );
}
const Sd = (e, t) => /* @__PURE__ */ i(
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
      border: `1px solid ${an}`,
      borderRadius: 4,
      background: e ? Xa : "transparent",
      cursor: "pointer"
    },
    children: "⋯"
  }
), U0 = (e) => e === "vertical" ? { top: 0, insetInlineStart: "100%" } : { top: "100%", insetInlineEnd: 0 };
function Za({
  view: e,
  orientation: t
}) {
  const n = k(null), o = k(e.close);
  return o.current = e.close, R(() => {
    const r = n.current;
    if (!e.isOpen || !r) return;
    const a = r.parentElement ?? r, s = Cf(a).find((c) => !r.contains(c)) ?? null, l = _a(a, () => o.current()), d = xa(r, { trigger: s, close: () => o.current() });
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
        ...U0(t),
        zIndex: 41,
        minWidth: 200,
        padding: 4,
        background: kd,
        border: `1px solid ${an}`,
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)"
      },
      children: e.sections.map((r, a) => /* @__PURE__ */ i(D, { children: [
        a > 0 && /* @__PURE__ */ i("div", { style: { height: 1, background: an, margin: "4px 0" } }),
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
function G0({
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
          border: `1px solid ${an}`,
          background: kd
        },
        children: e.commands.map((o) => /* @__PURE__ */ i("option", { value: o.id, disabled: !o.enabled, children: o.label }, o.id))
      }
    );
  }
  return /* @__PURE__ */ i(W0, { view: e, orientation: t });
}
function W0({
  view: e,
  orientation: t
}) {
  const [n, o] = C(!1);
  return /* @__PURE__ */ i("span", { style: { position: "relative", display: "inline-flex" }, children: [
    Sd(n, () => o((r) => !r)),
    /* @__PURE__ */ i(
      Za,
      {
        view: $n(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function V0({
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
          border: `1px solid ${an}`,
          borderRadius: 4,
          // A hint that the active item is in here.
          background: n || r ? Xa : "transparent",
          cursor: "pointer"
        },
        children: "▾"
      }
    ),
    /* @__PURE__ */ i(
      Za,
      {
        view: $n(e, n, () => o(!1)),
        orientation: t
      }
    )
  ] });
}
function q0({
  bar: e,
  orientation: t = "horizontal",
  gap: n = 8,
  separatorWidth: o = 1,
  "aria-label": r,
  className: a,
  style: s,
  renderCommand: l = j0,
  renderCustom: d,
  renderCollapsed: c,
  renderGroupTrigger: p,
  renderSeparator: f,
  renderOverflowTrigger: u = Sd,
  renderOverflowMenu: m
}) {
  const g = ut(), h = H(Ma), v = xe(), b = t === "vertical", [, w] = Ct((A) => A + 1, 0);
  T(() => g.subscribe(w), [g]);
  const _ = k(null), [S, M] = C(0);
  R(
    () => _.current ? Of(_.current, t, M) : void 0,
    [t]
  );
  const [x] = C(Ef), [, O] = Ct((A) => A + 1, 0), P = F(
    () => (A, re) => {
      x.report(t, A, re) && O();
    },
    [x, t]
  ), E = k(null);
  R(() => {
    const A = _.current;
    if (!A) return;
    const re = Pf(A, t);
    return E.current = re, () => {
      re.detach(), E.current = null;
    };
  }, [t]), R(() => E.current?.refresh());
  const z = (A) => h.resolveCommand(A, v ?? void 0), B = (A) => void h.execute(A, { documentId: v ?? void 0 }), W = F(() => fa(e), [e]), oe = Eu({
    bar: W,
    resolve: z,
    unregistered: Wm,
    execute: B,
    menuTarget: (A) => h.getMenuTarget(A),
    metrics: x.metrics(t, n, o),
    measureKey: Mi,
    containerLength: S,
    orientation: t
  }), [L, X] = C(!1);
  T(() => {
    oe.hasOverflow || X(!1);
  }, [oe.hasOverflow]);
  const Le = (A) => A.kind === "custom" && !d?.[A.name], Ie = (A, re) => {
    switch (A.kind) {
      case "command":
        return l(A.command, A.variant, A.run);
      case "custom": {
        const ke = () => A.terminal ? l(A.terminal, "icon", A.runTerminal) : null, Pe = d?.[A.name];
        if (Pe) {
          const Ue = Pe(A.variant, {
            layer: re,
            measure: (mt) => P(A.measureKey, mt)
          });
          return Ue === void 0 ? ke() : Ue;
        }
        return re === "measure" ? null : /* @__PURE__ */ i(
          z0,
          {
            name: A.name,
            k: A.measureKey,
            orientation: t,
            grow: A.grow,
            onLength: P,
            children: ke()
          }
        );
      }
      case "collapsed": {
        const ke = c?.(A.view);
        return ke === void 0 ? /* @__PURE__ */ i(G0, { view: A.view, orientation: t }) : ke;
      }
      case "disclosure": {
        const ke = p?.(A.view);
        return ke === void 0 ? /* @__PURE__ */ i(V0, { view: A.view, orientation: t }) : ke;
      }
    }
  }, me = (A) => A.groups.map((re, ke) => /* @__PURE__ */ i(D, { children: [
    ke > 0 && (f ? f() : /* @__PURE__ */ i(H0, { orientation: t })),
    re.parts.map((Pe) => /* @__PURE__ */ i(
      "span",
      {
        ...zs,
        style: Pe.kind === "custom" && Pe.grow ? K0(t) : B0,
        children: Ie(Pe, "live")
      },
      Pe.key
    ))
  ] }, re.id)), mn = (A) => ({
    display: "flex",
    flexDirection: b ? "column" : "row",
    alignItems: "center",
    gap: n,
    flex: A.grows ? "1 0 auto" : "0 0 auto",
    ...A.spacing === "balance" ? b ? { marginTop: "auto", marginBottom: "auto" } : { marginLeft: "auto", marginRight: "auto" } : A.spacing === "gap" ? b ? { marginTop: n } : { marginInlineStart: n } : null
  }), ft = {
    sections: oe.overflow,
    isOpen: L,
    close: () => X(!1),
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
        oe.sections.map((A) => /* @__PURE__ */ i("div", { style: mn(A), children: [
          me(A),
          A.name === "end" && oe.hasOverflow && /* @__PURE__ */ i("span", { ...zs, style: { position: "relative", display: "inline-flex" }, children: [
            u(L, () => X((re) => !re)),
            m ? m(ft) : /* @__PURE__ */ i(Za, { view: ft, orientation: t })
          ] })
        ] }, A.name)),
        /* @__PURE__ */ i("div", { "aria-hidden": !0, ...za, style: F0(t), children: [
          oe.measured.filter((A) => !Le(A)).map((A) => {
            const re = Ie(A, "measure");
            return A.kind === "custom" && re === null ? null : /* @__PURE__ */ i(
              $s,
              {
                k: A.measureKey,
                orientation: t,
                onLength: P,
                children: re
              },
              A.measureKey
            );
          }),
          /* @__PURE__ */ i(
            $s,
            {
              k: Mi.overflowTrigger,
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
const Md = {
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
}, Y0 = [
  "forms.building",
  "redaction",
  "measurement",
  "snapshots"
], Od = [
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
], Zr = (e, t) => e === t || e.startsWith(`${t}.`), X0 = (e) => Od.every(e), Z0 = {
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
}, J0 = {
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
function Fs(e, t) {
  const n = Object.keys(e), o = n.filter((r) => !t.some((a) => Zr(r, a)));
  return o.length === n.length ? !0 : o.length === 0 ? !1 : o.flatMap((r) => e[r]);
}
const Q0 = (e) => Md[e] ?? [];
function e1(e) {
  if (!e) return [];
  const t = e === !0 ? [] : e.except, n = [], o = (r) => {
    if (t.some((s) => Zr(r, s))) return;
    const a = Q0(r);
    if (a.length === 0 || !t.some((s) => Zr(s, r))) {
      n.push(r);
      return;
    }
    for (const s of a) o(`${r}.${s}`);
  };
  for (const r of Od) o(r);
  return n;
}
const Ja = (e) => {
  const t = e.indexOf(".");
  return t < 0 ? [e, void 0] : [e.slice(0, t), e.slice(t + 1)];
};
function Pd(e) {
  const t = new Map(Object.entries(Md).map(([n, o]) => [n, [...o]]));
  for (const n of e) {
    const [o, r] = Ja(n), a = t.get(o) ?? [];
    r !== void 0 && !a.includes(r) && a.push(r), t.set(o, a);
  }
  return t;
}
function Cd({ features: e, disable: t, readOnly: n }, o) {
  const r = Pd(o), a = /* @__PURE__ */ new Map(), s = (c) => {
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
      const [m, g] = Ja(f), h = s(m);
      if (g !== void 0) {
        h.parts.set(g, u);
        continue;
      }
      h.on = u;
      for (const v of h.parts.keys()) h.parts.set(v, u);
    }
  }, d = (c) => c.map((p) => [p, !1]);
  return l(d(Y0)), l(d((t ?? []).filter((c) => !c.includes(":")))), l(Object.entries(e ?? {}).filter((c) => typeof c[1] == "boolean")), l(d(e1(n))), [...r.keys(), ...a.keys()].filter((c, p, f) => f.indexOf(c) === p && a.has(c)).flatMap((c) => {
    const { on: p, parts: f } = a.get(c), u = [...f].filter(([, m]) => !m);
    return !p && u.length === f.size ? [c] : u.map(([m]) => `${c}.${m}`);
  });
}
function t1(e, t) {
  const n = Pd(t);
  return Object.keys(e ?? {}).filter((o) => {
    const [r, a] = Ja(o), s = n.get(r);
    return !s || a !== void 0 && !s.includes(a);
  });
}
function n1(e, t = []) {
  const n = new Set((e.disable ?? []).filter((o) => o.includes(":")));
  return {
    disabledCategories: Cd(e, t),
    disabledCommands: [...n]
  };
}
function o1(e, t = []) {
  const n = Cd(e, t);
  return {
    editable: Fs(Z0, n),
    fillable: Fs(J0, n)
  };
}
function Bs(e, t) {
  return e === !0 ? t : t === !0 ? e : e === !1 || t === !1 ? !1 : e.filter((n) => t.includes(n));
}
const Ks = (e, t) => typeof e == "boolean" || typeof t == "boolean" ? e === t : e.length === t.length && e.every((n, o) => n === t[o]);
function r1() {
  const e = te(), t = Sb(G(dt, (r) => r.getCurrentPage())), n = rt("measurement"), o = ye({ label: e("measurement.title") });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    part: Oe(n.isOpen),
    className: ze(n.isOpen),
    "aria-pressed": n.isOpen,
    onClick: () => n.toggle(),
    children: /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [/* @__PURE__ */ i(J, {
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
function a1() {
  const e = te(), { files: t } = Oc();
  return /* @__PURE__ */ i("span", {
    className: "text-fg-muted whitespace-nowrap text-xs",
    children: e("attachments.count", { params: { count: t.length } })
  });
}
const Qa = ve(null);
function i1({ children: e }) {
  const t = xe() ?? "", [n, o] = C(() => /* @__PURE__ */ new Map()), r = Ze((l) => o((d) => new Map(d).set(t, l)), [t]), a = n.get(t) ?? "", s = F(() => [a, r], [a, r]);
  return /* @__PURE__ */ i(Qa.Provider, {
    value: s,
    children: e
  });
}
const s1 = ["", () => {
}];
function lk() {
  return Y(Qa) ?? s1;
}
function l1({ variant: e }) {
  const t = te(), n = Y(Qa);
  if (!n) return null;
  const [o, r] = n;
  return /* @__PURE__ */ i("div", {
    className: `relative ${e === "narrow" ? "w-24" : "w-36"}`,
    children: [/* @__PURE__ */ i("div", {
      className: "text-fg-muted pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2",
      children: /* @__PURE__ */ i(J, {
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
function c1(e) {
  const t = e.listCurrentPages().map((n) => n.index + 1);
  return t.length ? {
    first: Math.min(...t),
    last: Math.max(...t)
  } : null;
}
const d1 = (e, t) => e?.first === t?.first && e?.last === t?.last;
function u1() {
  const e = te(), t = ee(dt), n = on((S) => S.currentPageIndex + 1), o = on((S) => S.pageCount), r = se(dt, c1, null, d1), a = r !== null && r.last > r.first, s = a ? r.first : n, [l, d] = C(null), c = k(null), p = k(null), f = k(!1), u = l !== null, m = ye({ label: e("pageNumber.goToPage") }), g = m.trigger.ref, h = Ze((S) => {
    p.current = S, g(S);
  }, [g]);
  if (R(() => {
    u ? (c.current?.focus(), c.current?.select()) : f.current && (f.current = !1, p.current?.focus());
  }, [u]), o <= 1) return null;
  const v = () => {
    f.current = !0, d(null);
  }, b = () => {
    const S = Number.parseInt(l ?? "", 10);
    Number.isFinite(S) && t?.goToPage(Math.min(Math.max(S, 1), o) - 1), v();
  }, [w, _ = ""] = (a ? e("pageNumber.pages", { params: {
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
        w,
        /* @__PURE__ */ i("input", {
          ref: c,
          type: "text",
          inputMode: "numeric",
          "aria-label": e("pageNumber.goToPage"),
          value: l,
          onChange: (S) => d(S.target.value.replace(/[^0-9]/g, "")),
          onKeyDown: (S) => {
            S.key === "Enter" ? (S.preventDefault(), b()) : S.key === "Escape" && (S.preventDefault(), v());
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
        w,
        s,
        _
      ]
    }), m.element] })
  });
}
function p1() {
  const e = te(), t = Fa(), { standard: n, quick: o } = Qc(), { locale: r } = Co(), a = Ic(), s = xe(), l = se(Uo, (u) => u.getActiveToolId(), null), d = yb((u) => u.armedAsset?.id ?? null), c = (o ?? []).map(k0), p = c.some((u) => u.startsWith(`${Zt}:`));
  T(() => {
    p && vd(t).then(() => O0(t, S0(r), n)).catch((u) => console.error("[embedpdf] quick stamps failed:", u));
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
    children: f.map((u) => /* @__PURE__ */ i(f1, {
      asset: u,
      active: l === "stamp" && d === u.id,
      onArm: () => void t.armAsset(u.id).catch((m) => console.error("[embedpdf] arm failed", m))
    }, u.id))
  });
}
function f1({ asset: e, active: t, onArm: n }) {
  const o = xb(e.id), r = ye({
    label: e.label,
    labelShown: !o
  });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...r.trigger,
    type: "button",
    onClick: n,
    "aria-label": e.label,
    "aria-pressed": t,
    part: Oe(t),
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
function m1(e) {
  return e.canCreate() ? !0 : e.list().some(({ ref: t }) => e.canUpdate(t) || e.canDelete(t));
}
function h1(e, t) {
  return e.canDesign() ? !0 : e.list().some((n) => n.kind === "signature" ? t?.canSign(n.ref) ?? !1 : e.canFill(n.ref));
}
function g1() {
  const e = ee(_e) !== null, t = ee(ln), n = se(_e, m1, !1), o = se(Kt, (s) => h1(s, t), !1), r = se(Yo, (s) => s.canEdit(), !1), a = se(vt, (s) => s.canApply(), !1);
  return e && !n && !o && !r && !a;
}
function b1({ compact: e = !1 }) {
  const t = te(), n = Me();
  Vb((a) => a.disabledCategories);
  const o = X0((a) => n.isCategoryDisabled(a)), r = g1();
  return !o && !r ? null : /* @__PURE__ */ i(nr, {
    content: { label: t(o ? "viewOnly.turnedOff" : "viewOnly.notAllowed") },
    children: (a) => /* @__PURE__ */ i("span", {
      ...a,
      className: "bg-hover text-fg-secondary flex h-7 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
      children: [/* @__PURE__ */ i(J, {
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
const v1 = {
  orientation: "data-orientation",
  edge: "data-edge",
  variant: "data-variant",
  size: "data-size"
}, w1 = (e) => e === "float-top" || e === "float-bottom" ? "float" : e;
function y1(e, t) {
  for (const [n, o] of Object.entries(v1)) {
    const r = t[n];
    r === null ? e.removeAttribute(o) : e.getAttribute(o) !== r && e.setAttribute(o, r);
  }
}
const _1 = (e) => e.parentElement ?? e.getRootNode().host ?? null;
function Td() {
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
      for (let r = o; r; r = _1(r)) {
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
const Ed = ve(Td()), x1 = Ed.Provider;
function Ad() {
  return Y(Ed);
}
const Nd = {
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0
}, k1 = {
  ...Nd,
  flexGrow: 1
};
function S1({ id: e, variant: t, orientation: n, grow: o = !1, measure: r, children: a }) {
  const s = k(null), l = Wa(), { size: d } = pt(), c = Ad(), p = k(r);
  p.current = r;
  const f = k(null), u = t !== null;
  return R(() => {
    const m = s.current;
    if (!m) return;
    const g = n === "vertical" ? "height" : "width", h = () => p.current(o ? Af(m, n) : m.getBoundingClientRect()[g]);
    u || h();
    const v = new ResizeObserver(h);
    return v.observe(m), f.current = v, () => {
      v.disconnect(), f.current = null;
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
      edge: w1(l),
      variant: t,
      size: d
    }, h = () => {
      for (const v of m.assignedElements())
        y1(v, g), c.set(v, l);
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
    style: o ? k1 : Nd,
    children: a
  });
}
const Ld = 4, M1 = { popover: "manual" }, O1 = '[role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]', Id = '[inert], [aria-hidden="true"]', Jr = ve(!1), Pn = (e) => [...e.querySelectorAll(O1)].filter((t) => t.closest('[role="menu"]') === e), Rd = (e) => e?.getAttribute("aria-label") || e?.textContent?.trim() || void 0, Dd = (e, t) => [...e.querySelectorAll("[aria-haspopup]")].find((n) => !t.contains(n)) ?? null;
function P1(e, t) {
  const n = No(e), o = e.closest('[role="menu"]'), r = o ? No(o) : n, a = t.clientTop + parseFloat(getComputedStyle(t).paddingTop || "0");
  return {
    x: r.x,
    y: n.y - a,
    width: r.width,
    height: n.height
  };
}
function C1(e, t, n, o) {
  const r = El(e, "client");
  r && (e.style.maxHeight = `${Math.max(0, r.height - 2 * Ld)}px`, hd(e, t, n, o));
}
function T1(e, t, n) {
  const { nested: o, close: r } = n, a = Dd(t, e), s = ya(t), l = n.placement(s), d = Rd(a);
  d && e.setAttribute("aria-label", d), typeof e.showPopover == "function" && e.showPopover();
  const c = () => C1(e, o ? P1(t, e) : No(t), l, o ? 0 : Ld);
  c();
  const p = new ResizeObserver(c);
  p.observe(e), p.observe(t);
  const f = Ho(c), u = _a(e, (v) => {
    (!a || !v.composedPath().includes(a)) && r();
  }), m = xa(e, {
    trigger: a,
    close: r,
    items: () => Pn(e)
  }), g = fd(s), h = (v) => {
    const b = v.target, w = !v.defaultPrevented, _ = b.getAttribute("aria-haspopup") === "menu";
    if (w && v.key === g.open && _ && Pn(e).includes(b))
      if (v.preventDefault(), b.getAttribute("aria-expanded") !== "true") b.click();
      else {
        const S = b.parentElement?.querySelector('[role="menu"]');
        S && Pn(S)[0]?.focus();
      }
    else w && v.key === g.close && o && (v.preventDefault(), r(), a?.focus());
    o && v.key !== "Tab" && v.stopPropagation();
  };
  return e.addEventListener("keydown", h), () => {
    e.removeEventListener("keydown", h), m(), u(), f(), p.disconnect(), typeof e.hidePopover == "function" && e.matches(":popover-open") && e.hidePopover();
  };
}
function Wn(e) {
  const t = k(null), [n, o] = C(!1), r = pt().size === "compact";
  return R(() => {
    const a = t.current?.parentElement;
    a && !a.closest(Id) && o(!0);
  }, []), n ? r ? /* @__PURE__ */ i(N1, { ...e }) : /* @__PURE__ */ i(E1, { ...e }) : /* @__PURE__ */ i("span", {
    ref: t,
    hidden: !0
  });
}
function E1({ children: e, onClose: t, align: n = "start" }) {
  const o = k(null), r = Wa(), a = Y(Jr), s = k(t);
  return s.current = t, R(() => {
    const l = o.current, d = l?.parentElement;
    if (!(!l || !d))
      return T1(l, d, {
        placement: (c) => a ? pd(c) : ud(r, c, n, r === "selection" ? md(d) : void 0),
        nested: a,
        close: () => s.current()
      });
  }, []), /* @__PURE__ */ i("div", {
    ref: o,
    ...M1,
    role: "menu",
    part: "menu",
    className: "border-border-subtle bg-elevated text-fg z-50 overflow-y-auto rounded-lg border shadow-xl",
    style: {
      position: "fixed",
      right: "auto",
      bottom: "auto",
      margin: 0
    },
    children: /* @__PURE__ */ i(Jr.Provider, {
      value: !0,
      children: e
    })
  });
}
const $d = ve(null);
function A1(e) {
  const t = e.closest("[data-epdf-layer]"), n = t?.parentElement;
  return t && n ? Dd(n, t) : null;
}
function N1({ children: e, onClose: t }) {
  const [n, o] = C([]), r = k(n);
  r.current = n;
  const a = k(null), s = k(t);
  s.current = t;
  const l = (c) => o([...r.current, c]), d = () => {
    const c = r.current;
    c.length !== 0 && (a.current = c[c.length - 1].opener, o(c.slice(0, -1)));
  };
  return R(() => {
    a.current?.focus(), a.current = null;
  }, [n]), /* @__PURE__ */ i(xd, {
    label: "",
    onClose: t,
    trapFocus: !1,
    children: /* @__PURE__ */ i($d.Provider, {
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
          children: /* @__PURE__ */ i(ti, {
            menuId: c.menuId,
            onRun: c.onRun
          })
        }, p))]
      })
    })
  });
}
function js({ covered: e, close: t, opener: n, label: o, onBack: r, children: a }) {
  const s = te(), l = k(null), d = k({
    close: t,
    onBack: r
  });
  return d.current = {
    close: t,
    onBack: r
  }, R(() => {
    const c = l.current;
    if (!c) return;
    const p = n ?? A1(c), f = o ?? Rd(p);
    f && c.setAttribute("aria-label", f);
    const u = xa(c, {
      trigger: p,
      close: () => d.current.close(),
      items: () => Pn(c),
      initialFocus: "none"
    });
    queueMicrotask(() => {
      c.isConnected && !c.inert && Pn(c).find((h) => !Nf(h))?.focus();
    });
    const m = fd(ya(c)), g = (h) => {
      if (h.defaultPrevented) return;
      const v = h.target;
      h.key === m.open && v.getAttribute("aria-haspopup") === "menu" ? (h.preventDefault(), v.click()) : h.key === m.close && d.current.onBack && (h.preventDefault(), d.current.onBack());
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
        className: ei,
        children: [/* @__PURE__ */ i(J, {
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
    }), /* @__PURE__ */ i(Jr.Provider, {
      value: !0,
      children: a
    })]
  });
}
const Hs = /* @__PURE__ */ new WeakMap();
function Cr(e) {
  let t = Hs.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Hs.set(e, t)), t;
}
function or({ menuId: e, className: t = "relative inline-flex", children: n }) {
  const o = ee(j), r = Zb((c) => c.openMenus.includes(e)), a = k(null), [, s] = Ct((c) => c + 1, 0), l = o ? Cr(o).get(e) : void 0, d = r && l !== void 0 && l === a.current;
  return R(() => {
    const c = a.current;
    if (!o || !c) return;
    const p = Cr(o), f = p.get(e);
    if (!r) {
      f === c && p.delete(e);
      return;
    }
    !f?.isConnected && !c.closest(Id) && (p.set(e, c), s());
  }), /* @__PURE__ */ i("span", {
    ref: a,
    className: t,
    onClickCapture: (c) => {
      const p = c.target, f = p.closest("[aria-haspopup]") && !p.closest('[role="menu"]');
      o && a.current && f && Cr(o).set(e, a.current);
    },
    children: [n(d), d && /* @__PURE__ */ i(Wn, {
      onClose: () => o?.closeMenu(e),
      children: /* @__PURE__ */ i(ti, {
        menuId: e,
        onRun: () => o?.closeMenu(e)
      })
    })]
  });
}
const zd = (e) => {
  const t = e.filter((o) => !o.menu), n = t.filter((o) => o.active).length;
  return n === 0 ? "none" : n === 1 && t.length > 1 ? "radio" : "checkbox";
}, L1 = {
  none: "menuitem",
  radio: "menuitemradio",
  checkbox: "menuitemcheckbox"
}, Fd = "flex w-full items-center gap-3 rounded-md px-2.5 py-1.5 text-start text-sm outline-none transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-40", ei = `${Fd} text-fg-secondary hover:bg-hover focus-visible:bg-hover aria-disabled:hover:bg-transparent`, I1 = `${Fd} bg-selected text-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2`, Bd = (e) => ye(e.enabled ? null : {
  label: e.label,
  reason: e.disabledReason,
  labelShown: !0
}, { inMenu: !0 });
function Vn({ command: e, choice: t, onSelect: n }) {
  const o = t !== "none" && e.active, [r] = e.shortcuts, a = Bd(e);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    tabIndex: -1,
    role: L1[t],
    "aria-checked": t === "none" ? void 0 : e.active,
    "aria-disabled": e.enabled ? void 0 : !0,
    part: o ? "menu-item menu-item-active" : "menu-item",
    onClick: () => {
      e.enabled && n();
    },
    className: o ? I1 : ei,
    children: [
      e.icon && /* @__PURE__ */ i(J, {
        name: e.icon,
        size: 16,
        accent: e.iconAccent,
        className: `${o ? "text-accent" : "text-fg-muted"} ${rn(e.icon)}`
      }),
      /* @__PURE__ */ i("span", {
        className: "flex-1 truncate",
        children: e.label
      }),
      r && /* @__PURE__ */ i("span", {
        className: "text-fg-muted ms-4 text-xs [font-variant-emoji:text]",
        children: Bc(r)
      })
    ]
  }), a.element] });
}
function Kd({ command: e, menuId: t, onRun: n }) {
  const [o, r] = C(!1), a = Y($d), s = Bd(e);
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
        className: `${ei} ${o ? "bg-hover" : ""}`,
        children: [
          e.icon && /* @__PURE__ */ i(J, {
            name: e.icon,
            size: 16,
            accent: e.iconAccent,
            className: `text-fg-muted ${rn(e.icon)}`
          }),
          /* @__PURE__ */ i("span", {
            className: "flex-1 truncate",
            children: e.label
          }),
          /* @__PURE__ */ i(J, {
            name: "chevronRight",
            size: 16,
            className: "text-fg-muted rtl:-scale-x-100"
          })
        ]
      }),
      s.element,
      o && /* @__PURE__ */ i(Wn, {
        onClose: () => r(!1),
        children: /* @__PURE__ */ i(ti, {
          menuId: t,
          onRun: n
        })
      })
    ]
  });
}
function R1({ commandId: e, choice: t, onRun: n }) {
  const o = Ee(e);
  return o.visible ? o.menu ? /* @__PURE__ */ i(Kd, {
    command: o,
    menuId: o.menu,
    onRun: n
  }) : /* @__PURE__ */ i(Vn, {
    command: o,
    choice: t,
    onSelect: () => {
      o.run(), n?.();
    }
  }) : null;
}
function jd({ title: e, first: t, children: n }) {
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
const D1 = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function ti({ menuId: e, onRun: t }) {
  const n = te(), o = Wv(e), r = Me(), a = xe() ?? void 0, s = de(() => (o ?? []).map((d) => {
    const c = d.items.map((p) => r.resolveCommand(p, a)).filter((p) => p?.visible === !0);
    return c.length === 0 ? null : zd(c);
  }), D1);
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
    children: l.map(({ section: d, choice: c }, p) => /* @__PURE__ */ i(jd, {
      first: p === 0,
      title: d.title ?? (d.titleKey ? n(d.titleKey) : void 0),
      children: d.items.map((f) => /* @__PURE__ */ i(R1, {
        commandId: f,
        choice: c,
        onRun: t
      }, f))
    }, p))
  });
}
function rr({ view: e, align: t }) {
  const n = te();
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
      choice: r.role === "radio" ? "radio" : zd(a.map(({ command: s }) => s))
    };
  });
  return /* @__PURE__ */ i(Wn, {
    onClose: e.close,
    align: t,
    children: /* @__PURE__ */ i("div", {
      className: "min-w-56 p-1",
      children: o.map(({ section: r, rows: a, choice: s }, l) => /* @__PURE__ */ i(jd, {
        first: l === 0,
        title: r.labelKey ? n(r.labelKey) : void 0,
        children: a.map(({ row: d, command: c }) => d.kind === "submenu" ? /* @__PURE__ */ i(Kd, {
          command: c,
          menuId: d.menu,
          onRun: e.close
        }, d.command) : /* @__PURE__ */ i(Vn, {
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
const Us = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-md p-[5px] transition-colors", $1 = "hover:bg-hover hover:ring hover:ring-accent", z1 = "border-none bg-selected text-accent shadow ring ring-accent", F1 = "cursor-not-allowed opacity-50 hover:bg-transparent hover:ring-0", B1 = "bg-accent text-on-accent hover:bg-accent-hover", K1 = "border-none bg-accent-active text-on-accent shadow", j1 = "cursor-not-allowed opacity-50 hover:bg-accent";
function ze(e, t = !0, n) {
  return n === "primary" ? `${Us} ${e ? K1 : B1} ${t ? "" : j1}` : `${Us} ${e ? z1 : $1} ${t ? "" : F1}`;
}
const Oe = (e, t) => [
  "toolbar-button",
  t === "primary" ? "toolbar-button-primary" : null,
  e ? "toolbar-button-active" : null
].filter(Boolean).join(" "), ar = (e) => `toolbar toolbar-${e}`, Hd = (e) => e ? "mode-tab mode-tab-active" : "mode-tab", H1 = "flex h-8 w-auto min-w-8 cursor-pointer items-center justify-center rounded-none border-b-2 px-2 py-1 text-sm transition-colors hover:bg-transparent hover:border-b-fg-muted", U1 = "border-b-accent text-accent hover:border-b-accent", G1 = "border-b-transparent", Ud = (e, t = !0) => `${H1} ${e ? U1 : G1} ${t ? "" : "cursor-not-allowed opacity-50"}`;
function Jt(e, t = !1) {
  const [n] = e.shortcuts;
  return {
    label: e.label,
    shortcut: n === void 0 ? null : Bc(n),
    reason: e.enabled ? null : e.disabledReason ?? null,
    labelShown: t
  };
}
function ir({ cmd: e, variant: t, run: n, emphasis: o }) {
  const r = t === "label", a = ye(Jt(e, r || t === "icon+label" || !e.icon)), s = (l) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...a.trigger,
    type: "button",
    onClick: n,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? l : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? l : void 0,
    "aria-label": e.label,
    part: r ? Hd(l) : Oe(l, o),
    className: r ? Ud(l, e.enabled) : `${ze(l, e.enabled, o)} ${o === "primary" && t === "icon+label" ? "px-2.5" : ""}`,
    children: r ? /* @__PURE__ */ i("span", {
      className: "whitespace-nowrap px-1",
      children: e.label
    }) : t === "icon+label" ? /* @__PURE__ */ i("span", {
      className: "flex items-center whitespace-nowrap text-sm",
      children: [e.icon && /* @__PURE__ */ i(J, {
        name: e.icon,
        size: 20,
        accent: e.iconAccent,
        className: `me-1.5 shrink-0 ${rn(e.icon)}`
      }), /* @__PURE__ */ i("span", { children: e.label })]
    }) : e.icon ? /* @__PURE__ */ i(J, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: rn(e.icon)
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
const Tr = {
  [Al]: "",
  className: "contents"
};
function W1() {
  const e = te(), t = Me(), n = Ee("zoom:in"), o = Ee("zoom:out"), r = Ee("menu:zoom"), a = ye(Jt(n)), s = ye(Jt(o)), l = ye(Jt(r)), d = ee(j), c = ee(dt), p = se(dt, (h) => h.getZoomLevel(), 1), f = Math.round((p ?? 1) * 100), [u, m] = C(String(f));
  T(() => m(String(f)), [f]);
  const g = (h) => {
    h.preventDefault();
    const v = parseFloat(u);
    !isNaN(v) && v > 0 && c?.zoomTo({ level: v / 100 });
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
            onChange: (v) => m(v.target.value.replace(/[^0-9]/g, "")),
            onBlur: () => {
              (!u || parseFloat(u) <= 0) && m(String(f));
            }
          }), /* @__PURE__ */ i("span", {
            className: "shrink-0 text-sm",
            children: "%"
          })]
        }),
        /* @__PURE__ */ i("span", {
          ...Tr,
          children: [/* @__PURE__ */ i("button", {
            ...l.trigger,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": h,
            "aria-label": r.label,
            part: Oe(!1),
            className: ze(!1),
            onClick: () => d?.toggleMenu("zoom"),
            children: /* @__PURE__ */ i(J, {
              name: "chevronDown",
              size: 20
            })
          }), l.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Tr,
          children: [/* @__PURE__ */ i("button", {
            ...s.trigger,
            type: "button",
            "aria-label": o.label,
            disabled: !o.enabled,
            part: Oe(!1),
            className: ze(!1, o.enabled),
            onClick: () => t.execute("zoom:out"),
            children: /* @__PURE__ */ i(J, {
              name: "zoomOut",
              size: 20
            })
          }), s.element]
        }),
        /* @__PURE__ */ i("span", {
          ...Tr,
          children: [/* @__PURE__ */ i("button", {
            ...a.trigger,
            type: "button",
            "aria-label": n.label,
            disabled: !n.enabled,
            part: Oe(!1),
            className: ze(!1, n.enabled),
            onClick: () => t.execute("zoom:in"),
            children: /* @__PURE__ */ i(J, {
              name: "zoomIn",
              size: 20
            })
          }), a.element]
        })
      ]
    })
  });
}
function V1() {
  const e = ee(j), t = Ee("menu:zoom"), n = ye(Jt(t));
  return /* @__PURE__ */ i(or, {
    menuId: "zoom",
    children: (o) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
      ...n.trigger,
      type: "button",
      "aria-label": t.label,
      "aria-haspopup": "menu",
      "aria-expanded": o,
      part: Oe(o),
      className: ze(o),
      onClick: () => e?.toggleMenu("zoom"),
      children: /* @__PURE__ */ i(J, {
        name: "zoomIn",
        size: 20
      })
    }), n.element] })
  });
}
function q1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.some((r) => r.active);
  return /* @__PURE__ */ i("span", {
    className: "relative inline-flex",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((r) => !r),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: e.id === "modes" ? Hd(o) : Oe(t),
      className: Ud(o),
      children: /* @__PURE__ */ i(J, {
        name: "chevronDown",
        size: 18
      })
    }), /* @__PURE__ */ i(rr, { view: $n(e, t, () => n(!1)) })]
  });
}
function Y1({ view: e }) {
  const [t, n] = C(!1), o = e.commands.find((a) => a.active) ?? e.commands[0], r = !!(o?.active && o.id !== kl);
  return /* @__PURE__ */ i("div", {
    style: { width: 100 },
    className: "relative",
    children: [/* @__PURE__ */ i("button", {
      type: "button",
      onClick: () => n((a) => !a),
      "aria-haspopup": "menu",
      "aria-expanded": t,
      part: Oe(t),
      className: "bg-surface hover:bg-hover flex w-full cursor-pointer appearance-none items-center rounded-md py-1.5 pe-2 ps-3 text-[13px] transition-colors",
      children: [/* @__PURE__ */ i("span", {
        className: `min-w-0 flex-1 truncate text-start ${r ? "text-accent" : "text-fg"}`,
        children: o?.label
      }), /* @__PURE__ */ i(J, {
        name: "chevronDown",
        size: 16,
        className: r ? "text-accent" : "text-fg-secondary"
      })]
    }), /* @__PURE__ */ i(rr, { view: $n(e, t, () => n(!1)) })]
  });
}
function X1({ view: e }) {
  const t = te(), [n, o] = C(!1), r = e.commands.find((l) => l.active) ?? e.commands[0], a = e.labelKey ? t(e.labelKey) : r?.label, s = ye(a ? {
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
        part: Oe(n),
        className: ze(n),
        children: [r?.icon ? /* @__PURE__ */ i(J, {
          name: r.icon,
          size: 20,
          accent: r.iconAccent,
          className: rn(r.icon)
        }) : /* @__PURE__ */ i("span", {
          className: "whitespace-nowrap px-1 text-sm",
          children: a
        }), /* @__PURE__ */ i(J, {
          name: "chevronDown",
          size: 14,
          className: "text-fg-secondary"
        })]
      }),
      s.element,
      /* @__PURE__ */ i(rr, { view: $n(e, n, () => o(!1)) })
    ]
  });
}
function Z1({ view: e }) {
  return /* @__PURE__ */ i(rr, {
    view: e,
    align: "end"
  });
}
function J1({ isOpen: e, toggle: t }) {
  const n = te()("demo.more"), o = ye({ label: n });
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    "aria-haspopup": "menu",
    "aria-expanded": e,
    "aria-label": n,
    part: Oe(e),
    className: ze(e),
    children: /* @__PURE__ */ i(J, {
      name: "dots",
      size: 20
    })
  }), o.element] });
}
const Gd = (e) => [
  ...e.sections.start ?? [],
  ...e.sections.center ?? [],
  ...e.sections.end ?? []
].flatMap((t) => t.items);
function Q1(e) {
  return Gd(e).filter((t) => typeof t == "object" && "slot" in t);
}
function Wd(e) {
  return new Set(Gd(e).flatMap((t) => typeof t == "object" && "command" in t && t.emphasis === "primary" ? [t.command] : []));
}
function ew({ commandId: e }) {
  const t = Ee(e);
  return t.visible ? /* @__PURE__ */ i(ir, {
    cmd: t,
    variant: "icon",
    run: () => void t.run()
  }) : null;
}
function ni({ bar: e, orientation: t = "horizontal", gap: n = 8, className: o }) {
  const r = t === "vertical", a = F(() => Wd(e), [e]), s = {
    "measurement-scale": () => /* @__PURE__ */ i(r1, {}),
    zoom: (l) => l === "button" || r ? /* @__PURE__ */ i(V1, {}) : /* @__PURE__ */ i(W1, {}),
    "quick-stamps": () => /* @__PURE__ */ i(p1, {}),
    "page-number": () => /* @__PURE__ */ i(u1, {}),
    "view-only": (l) => /* @__PURE__ */ i(b1, { compact: l === "icon" || r }),
    "outline-filter": (l) => /* @__PURE__ */ i(l1, { variant: l }),
    "attachments-count": () => /* @__PURE__ */ i(a1, {})
  };
  return /* @__PURE__ */ i(q0, {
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
      ...Object.fromEntries(Q1(e).filter((l) => !Object.prototype.hasOwnProperty.call(s, l.slot)).map((l) => [l.slot, (d, c) => c.layer === "measure" ? null : /* @__PURE__ */ i(S1, {
        id: l.slot,
        variant: l.variants ? d : null,
        orientation: t,
        grow: l.grow === !0,
        measure: c.measure,
        children: l.terminal ? /* @__PURE__ */ i(ew, { commandId: l.terminal }) : null
      })])),
      ...s
    },
    renderCollapsed: (l) => l.id === "modes" ? /* @__PURE__ */ i(Y1, { view: l }) : l.collapse === "menu" ? /* @__PURE__ */ i(X1, { view: l }) : void 0,
    renderGroupTrigger: (l) => /* @__PURE__ */ i(q1, { view: l }),
    renderSeparator: () => /* @__PURE__ */ i("span", { className: `bg-border self-center ${r ? "h-px w-6" : "h-6 w-px"}` }),
    renderOverflowTrigger: (l, d) => /* @__PURE__ */ i(J1, {
      isOpen: l,
      toggle: d
    }),
    renderOverflowMenu: (l) => /* @__PURE__ */ i(Z1, { view: l })
  });
}
const tw = [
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
], Vd = (e) => typeof e == "string" ? { preference: e } : e ?? {}, nw = (e) => tw.includes(e);
function ow(e) {
  return Object.entries(e).filter(([t, n]) => n === void 0 ? !1 : nw(t) ? typeof n != "string" || /[{};]/.test(n) ? (console.warn(`[embedpdf] theme: ignoring the invalid value of "${t}"`), !1) : !0 : (console.warn(`[embedpdf] theme: "${t}" isn't a token, ignored`), !1)).map(([t, n]) => `--epdf-${t}:var(--embedpdf-host-${t},${n});`).join("");
}
function Er(e, t) {
  const n = t ? ow(t) : "";
  return n ? `${e}{${n}}` : "";
}
function rw(e, t) {
  const { accent: n, tokens: o, light: r, dark: a } = Vd(e);
  return Er(t, {
    ...n === void 0 ? null : { accent: n },
    ...o
  }) + Er(`${t}:not(.dark)`, r) + Er(`${t}.dark`, a);
}
const qd = ve(null), Yd = "(prefers-color-scheme: dark)", aw = () => typeof window < "u" && window.matchMedia?.(Yd).matches ? "dark" : "light";
function iw({ children: e, preference: t = "system", target: n }) {
  const [o, r] = C(aw);
  T(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const l = window.matchMedia(Yd), d = () => r(l.matches ? "dark" : "light");
    return d(), l.addEventListener("change", d), () => l.removeEventListener("change", d);
  }, [t]);
  const a = t === "system" ? o : t;
  R(() => {
    (n ?? document.documentElement).classList.toggle("dark", a === "dark");
  }, [a, n]);
  const s = F(() => ({ mode: a }), [a]);
  return /* @__PURE__ */ i(qd.Provider, {
    value: s,
    children: e
  });
}
function ck() {
  const e = Y(qd);
  if (!e) throw new Error("useTheme must be used within <ThemeProvider>");
  return e;
}
function oi({ labelledBy: e, onClose: t, className: n, children: o }) {
  const r = k(null), a = k(null), s = k(t);
  return s.current = t, R(() => {
    const l = r.current, d = a.current;
    if (!l || !d) return;
    const c = cd(l), p = tr(d, { onEscape: () => s.current() });
    return () => {
      p.release(), c();
    };
  }, []), /* @__PURE__ */ i("div", {
    ref: r,
    ...Ga,
    "data-epdf-layer": "",
    className: `${ld} place-items-center p-4 open:grid`,
    style: {
      position: "fixed",
      inset: "auto",
      maxWidth: "none",
      maxHeight: "none"
    },
    children: [/* @__PURE__ */ i("div", {
      "aria-hidden": "true",
      className: `absolute inset-0 ${qa}`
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
function Xd(e) {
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
const sw = qm.map((e) => ({
  key: e.key,
  label: e.label,
  bytes: Xd(() => Ym(e.key))
})), lw = (e) => () => Va(e, `signature font "${e.key}"`), Gs = /* @__PURE__ */ new WeakMap();
function cw(e) {
  if (!e) return sw;
  let t = Gs.get(e);
  return t || (t = e.map((n) => ({
    key: n.key,
    label: n.label,
    bytes: Xd(lw(n))
  })), Gs.set(e, t)), t;
}
const dw = (e) => cw(e).map((t) => ({
  key: t.key,
  load: t.bytes
})), Ar = /* @__PURE__ */ new WeakMap();
function dk(e) {
  let t = Ar.get(e);
  return t || (t = (async () => {
    if (!globalThis.crypto?.subtle) return null;
    const n = await e.bytes(), o = new Uint8Array(await crypto.subtle.digest("SHA-256", n)), r = Array.from(o, (a) => a.toString(16).padStart(2, "0")).join("");
    return {
      hash: r,
      family: Vm(r),
      weight: 400,
      style: "normal",
      load: async () => n
    };
  })(), Ar.set(e, t), t.catch(() => Ar.delete(e))), t;
}
function uw(e) {
  const t = ee(zl), n = ee(Rl), o = k(e);
  o.current = e, T(() => {
    if (!t) return;
    const r = Lf({
      overrides: () => o.current,
      goToPage: (a) => n?.goToPage(a)
    });
    return t.setUiAdapter(r);
  }, [t, n]);
}
function pw({ onHitClick: e }) {
  const t = Be(), n = gw(t.ref), o = fw((u) => u.activeHit), r = mw((u) => u.highlight), [a] = C(Rf);
  if (n.length === 0) return null;
  const s = Xe("search-highlight", r.color), l = Xe("search-highlight-active", r.activeColor), d = Xe(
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
function uk() {
  return H(cn);
}
const fw = Ne(rh), mw = un(cn), hw = Object.freeze([]);
function gw(e) {
  const t = tt();
  return de(
    (n) => n.tryCapability(cn, t ?? void 0)?.listHits(e === void 0 ? void 0 : { page: e }) ?? hw
  );
}
const Cn = rm("stage-thumbs"), ri = {
  stage: dt,
  thumbnails: Cn,
  render: sn,
  link: ko,
  selection: Bn,
  search: cn,
  annotation: _e,
  stamp: Ce,
  measurement: Ot,
  redaction: vt,
  form: Kt,
  signature: ln,
  pageEdit: Yo,
  metadata: lh,
  fonts: ih,
  outline: Vo,
  attachment: qo,
  actions: zl,
  documents: Te,
  interaction: Uo,
  commands: Fe,
  shell: j,
  i18n: Go
}, bw = Symbol.for("@embedpdf/viewer/kernel"), vw = "this viewer is gone: it was unmounted, or mounted again with a new config. Use the viewer the new onReady gives you.", ww = /^(?:on|register)(?:[A-Z]|$)/, yw = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function _w(e, t) {
  let n = !1;
  const o = /* @__PURE__ */ new Set(), r = (h) => new An("instance-closed", h, vw), a = (h) => {
    const v = () => {
      o.delete(v), h();
    };
    return o.add(v), v;
  }, s = /* @__PURE__ */ new WeakMap(), l = (h, v) => {
    const b = s.get(h);
    if (b) return b;
    const w = /* @__PURE__ */ new Map(), _ = (x, O) => ww.test(x) ? (...P) => {
      if (n) return () => {
      };
      const E = O.apply(h, P);
      return typeof E == "function" ? a(E) : E;
    } : im(x) ? (...P) => {
      if (n) throw r(v);
      return O.apply(h, P);
    } : (...P) => n ? Promise.reject(r(v)) : O.apply(h, P), S = (x) => {
      const O = Reflect.get(h, x, h);
      if (typeof x == "symbol") return O;
      if (yw(O)) return l(O, v);
      if (typeof O != "function") return O;
      const P = w.get(x);
      if (P?.value === O) return P.member;
      const E = _(x, O);
      return w.set(x, {
        value: O,
        member: E
      }), E;
    }, M = new Proxy({}, {
      get: (x, O) => S(O),
      has: (x, O) => Reflect.has(h, O),
      ownKeys: () => Reflect.ownKeys(h),
      getOwnPropertyDescriptor: (x, O) => {
        const P = Reflect.getOwnPropertyDescriptor(h, O);
        return P && {
          configurable: !0,
          enumerable: P.enumerable,
          value: S(O)
        };
      }
    });
    return s.set(h, M), M;
  }, d = (h) => Object.prototype.hasOwnProperty.call(t, h) ? t[h] ?? null : null, c = (h) => {
    if (typeof h != "string") return h;
    const v = d(h);
    if (!v) throw new Error(`[embedpdf] the viewer has no plugin named "${h}". Its plugins: ${Object.keys(t).join(", ")}.`);
    return v;
  }, p = (h, v) => {
    try {
      return e.capability(h, v);
    } catch (b) {
      if (Ei(b) || e.scopeOf(h) !== "document") throw b;
      const w = b instanceof Error ? b.message : String(b);
      throw new An("not-ready", h.name, w, { cause: b });
    }
  }, f = (h) => {
    function v(w) {
      const _ = c(w);
      if (n) throw r(_.name);
      return l(p(_, h), _.name);
    }
    function b(w) {
      const _ = typeof w == "string" ? d(w) : w, S = _ && !n ? e.tryCapability(_, h) : null;
      return S === null ? null : l(S, _.name);
    }
    return {
      get: v,
      tryGet: b
    };
  }, u = (h, v, b = {}) => {
    if (n) return () => {
    };
    const { immediate: w = !1, isEqual: _ = Object.is } = b, S = v;
    let M = null;
    const x = () => {
      let O;
      try {
        O = h();
      } catch (E) {
        if (Ei(E, "not-ready")) return;
        throw E;
      }
      if (M === null) {
        M = { value: O }, w && S(O, void 0);
        return;
      }
      if (_(M.value, O)) return;
      const P = M.value;
      M = { value: O }, S(O, P);
    };
    return x(), a(e.subscribe(x));
  }, m = {
    ...f(void 0),
    documents: l(e.documents, Te.name),
    commands: l(e.capability(Fe), Fe.name),
    forDocument: f,
    watch: u
  };
  return Object.defineProperty(m, bw, { value: e }), {
    viewer: m,
    destroy: () => {
      if (!n) {
        n = !0;
        for (const h of [...o]) h();
      }
    }
  };
}
function xw(e) {
  let t = null;
  return {
    attach: (n) => (t?.kernel !== n && (t?.lifetime.destroy(), t = {
      kernel: n,
      lifetime: _w(n, e)
    }), t.lifetime.viewer),
    current: () => t?.lifetime.viewer ?? null,
    release: (n) => {
      t?.kernel === n && (t.lifetime.destroy(), t = null);
    }
  };
}
const kw = [
  "standard",
  "libraries",
  "quick",
  "sidebar"
], Sw = [
  "kinds",
  "fonts",
  "libraries"
], Mw = /* @__PURE__ */ new Set([
  "link",
  "pageEdit",
  "metadata",
  "fonts",
  "outline",
  "attachment",
  "documents",
  "shell"
]), Ow = (e) => Object.prototype.hasOwnProperty.call(ri, e), Zd = (e) => typeof e == "object" && e !== null;
function Ws(e) {
  if (!Zd(e)) return !1;
  const { id: t, create: n } = e;
  return typeof t == "string" && typeof n == "function";
}
function Pw(e) {
  const t = {}, n = [], o = [];
  for (const [r, a] of Object.entries(e ?? {}))
    a !== void 0 && (Ow(r) ? Ws(a) ? o.push(`"${r}" is the viewer's own ${r} plugin: give it settings, or give your plugin a name of its own`) : Mw.has(r) ? o.push(`the ${r} plugin takes no settings`) : !Zd(a) || Array.isArray(a) ? o.push(`the ${r} plugin's settings are an object`) : t[r] = a : Ws(a) ? n.push({
      name: r,
      plugin: a
    }) : o.push(`"${r}" is not one of the viewer's plugins, and not a plugin definition` + Gu(r, Object.keys(ri))));
  return t.i18n && (t.i18n = Cw(t.i18n, o)), {
    settings: t,
    viewer: {
      stamp: Vs(t, "stamp", kw),
      signature: Vs(t, "signature", Sw)
    },
    own: n,
    problems: o
  };
}
function Cw(e, t) {
  const { fallbackLocale: n, ...o } = e;
  for (const r of Object.keys(o)) t.push(r === "locale" ? "the i18n plugin's locale is the viewer's `locale`" : `the i18n plugin's ${r} are the viewer's \`strings\`: give your words there`);
  return n === void 0 ? {} : { fallbackLocale: n };
}
function Vs(e, t, n) {
  const o = e[t];
  if (!o) return {};
  const r = {}, a = { ...o };
  for (const s of n)
    a[s] !== void 0 && (r[s] = a[s]), delete a[s];
  return e[t] = a, r;
}
function qs(e, t) {
  return am(e, t);
}
function Tw(e) {
  return e.screen ? "screen" : e.topLevel && e.popover ? "window" : null;
}
function Jd(e) {
  const t = e.ownerDocument, n = t.defaultView;
  return {
    screen: t.fullscreenEnabled === !0 && typeof e.requestFullscreen == "function",
    topLevel: n !== null && n.top === n,
    popover: typeof e.showPopover == "function"
  };
}
const Qd = (e) => e.closest("[data-embedpdf-root]") ?? e, ai = "data-epdf-fills-window";
function Qt(e) {
  if (e.hasAttribute(ai)) return "window";
  const t = e.getRootNode().host ?? null;
  return Xr(e) || t !== null && Xr(t) ? "screen" : null;
}
async function Ew(e) {
  if (Qt(e) !== null) return;
  const t = Jd(e);
  if (t.screen) try {
    await e.requestFullscreen({ navigationUI: "hide" });
    return;
  } catch {
  }
  t.topLevel && t.popover && Nw(e);
}
async function Aw(e) {
  const t = Qt(e);
  t === "window" ? Qr(e) : t === "screen" && await e.ownerDocument.exitFullscreen();
}
function Nw(e) {
  e.setAttribute(ai, ""), e.setAttribute("popover", "manual"), e.showPopover();
}
function Qr(e) {
  e.matches(":popover-open") && e.hidePopover(), e.removeAttribute("popover"), e.removeAttribute(ai);
}
const Lw = {
  way: null,
  current: null
};
function Iw(e) {
  const [t, n] = C(Lw);
  return R(() => {
    const o = e.current;
    if (!o) return;
    const r = Qd(o), a = Tw(Jd(r)), s = () => {
      const c = Qt(r);
      n((p) => p.way === a && p.current === c ? p : {
        way: a,
        current: c
      });
    }, l = (c) => {
      c.key !== "Escape" || c.defaultPrevented || Df(c) || Qt(r) === "window" && (c.preventDefault(), Qr(r));
    }, d = r.ownerDocument;
    return s(), d.addEventListener("fullscreenchange", s), r.addEventListener("toggle", s), r.addEventListener("keydown", l), () => {
      d.removeEventListener("fullscreenchange", s), r.removeEventListener("toggle", s), r.removeEventListener("keydown", l), Qt(r) === "window" && Qr(r);
    };
  }, [e]), t;
}
const Rw = "view:fullscreen";
function Dw(e, t, n) {
  const o = t.current !== null, r = o || t.way === "screen" || t.way === "window" && !n;
  return {
    id: Rw,
    labelKey: "commands.fullscreen",
    icon: o ? "fullscreenExit" : "fullscreen",
    visible: () => r,
    active: () => o,
    run: () => Qt(e) === null ? Ew(e) : Aw(e)
  };
}
const ii = (e) => typeof e == "object" && e !== null, $w = (e) => e.side === "start" ? "start" : "end";
function zw(e, t) {
  return Object.entries(e.panels ?? {}).filter(([, n]) => ii(n) && $w(n) === t).map(([n]) => n);
}
function Fw(e, t, n) {
  const o = t.ids.filter((a) => t.shown.includes(a) && ii(e[a])), r = o.filter((a) => e[a].open === !0 && !n.has(a));
  return t.current !== null ? {
    open: null,
    started: r
  } : {
    open: o.find((a) => t.docks(a) && (e[a].closable === !1 || r.includes(a))) ?? null,
    started: r
  };
}
const Ys = (e, t, n, o) => t > 0 || n && !(e.tryGet(Fe)?.isCategoryDisabled(o) ?? !1), si = "search", eu = {
  categories: ["search"],
  allowed: (e) => e.tryGet(cn)?.canSearch() ?? !0,
  notAllowedKey: "commands.notAllowed.doc-text-search"
}, Xs = {
  id: "search:find",
  labelKey: "commands.find",
  icon: "search",
  shortcut: "Mod+F",
  shortcutInTextFields: !0,
  ...eu,
  run: (e) => e.tryGet(j)?.open(si, { focus: !0 })
}, Bw = /* @__PURE__ */ new Map([
  ["thumbnails", {
    titleKey: "panels.thumbnails",
    icon: "sidebar",
    categories: ["thumbnails"],
    allowed: (e) => e.tryGet(sn)?.canRenderThumbnail() ?? !0,
    notAllowedKey: "commands.notAllowed.doc-render-thumbnail"
  }],
  ["outline", {
    titleKey: "panels.outline",
    icon: "listTree",
    categories: ["outline"],
    visible: (e) => {
      const t = e.tryGet(Vo);
      return t != null && Ys(e, t.list().length, t.canEdit(), "outline.editing");
    }
  }],
  ["attachments", {
    titleKey: "panels.attachments",
    icon: "paperclip",
    categories: ["attachments"],
    visible: (e) => {
      const t = e.tryGet(qo);
      return t != null && Ys(e, t.list().length, t.canCreate(), "attachments.adding");
    }
  }],
  [si, {
    titleKey: "panels.search",
    icon: "search",
    ...eu,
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
    visible: (e) => e.tryGet(Ce) != null && e.tryGet(ln) != null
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
    allowed: (e) => e.tryGet(Kt)?.canDesign() ?? !0,
    visible: (e) => e.tryGet(j)?.isOpen("mode:form") ?? !1
  }]
]), Kw = (e, t, n) => n ? { panel: t ? {
  id: e,
  focus: t
} : e } : {
  run: (o) => o.tryGet(j)?.open(e, t ? { focus: t } : void 0),
  active: (o) => o.tryGet(j)?.isOpen(e) ?? !1
};
function jw(e, t) {
  return Object.entries(e ?? {}).flatMap(([n, o]) => {
    const r = zt(n);
    if (!ii(o)) return [];
    const a = n === si && !t(Xs.id) ? [Xs] : [];
    if (t(r)) return a;
    const s = Bw.get(n), { focus: l, titleKey: d, icon: c, ...p } = s ?? {}, f = o.titleKey ?? (o.title === void 0 ? s?.titleKey : void 0);
    return [{
      id: r,
      label: o.title ?? (f === void 0 ? n : void 0),
      labelKey: f,
      icon: o.icon ?? s?.icon,
      ...Kw(n, l, o.closable !== !1),
      ...p
    }, ...a];
  });
}
const Hw = (e, t) => e === t || JSON.stringify(e ?? {}) === JSON.stringify(t ?? {}), Uw = 2e3;
function Gw(e, t) {
  const { start: n = [], center: o = [], end: r = [] } = e.sections;
  return [
    ...n,
    ...o,
    ...r
  ].some((a) => a.items.some((s) => typeof s == "object" && "slot" in s && s.slot === t));
}
function Ww(e, t) {
  return t === null ? !1 : e ?? Gw(t, "page-number");
}
function Vw(e, t) {
  const n = ee(dt), [o, r] = C(!1);
  return T(() => {
    const a = t.current;
    if (!e || !a) return;
    let s = !1, l;
    const d = () => {
      const v = En(a.ownerDocument);
      return s || v !== null && a.contains(v) && v.matches(":focus-visible") || a.querySelector('[aria-expanded="true"]') !== null;
    }, c = () => {
      r(!1), clearTimeout(l), l = setTimeout(p, Uw);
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
function qw(e) {
  const [t, n] = C(c0);
  return R(() => {
    const o = e.current;
    if (!o) return;
    const r = () => {
      const l = ad(o.getBoundingClientRect(), sd(o));
      n((d) => d0(d, l) ? d : l);
    };
    r();
    const a = new ResizeObserver(r);
    a.observe(o);
    const s = Ho(r);
    return () => {
      s(), a.disconnect();
    };
  }, [e]), t;
}
const tu = "(pointer: coarse)", Yw = () => typeof matchMedia == "function" && matchMedia(tu).matches, Zs = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function Js(e, t) {
  const n = k(e);
  return n.current !== e && !t(n.current, e) && (n.current = e), n.current;
}
const Qs = [
  "compact",
  "medium",
  "expanded"
];
function Xw(e, t) {
  const n = [], o = (r) => r === void 0 || r === "auto";
  return !o(e) && !Qs.includes(e) && n.push(`size: ${JSON.stringify(e)} is not auto, compact, medium or expanded; the viewer measures its width`), !o(t) && typeof t != "boolean" && n.push(`touch: ${JSON.stringify(t)} is not auto, true or false; the viewer asks the browser`), {
    size: Qs.includes(e) ? e : null,
    touch: typeof t == "boolean" ? t : null,
    problems: n
  };
}
function Zw(e, t) {
  const n = Co((p) => p.direction), [o, r] = C(null), [a, s] = C(Yw);
  R(() => {
    const p = e.current;
    return p ? ka(p, (f) => r(Math.round(f))) : void 0;
  }, [e]);
  const l = t.touch === null;
  T(() => {
    if (!l || typeof matchMedia != "function") return;
    const p = matchMedia(tu), f = () => s(p.matches);
    return p.addEventListener("change", f), () => p.removeEventListener("change", f);
  }, [l]);
  const d = t.size, c = t.touch ?? a;
  return F(() => o === null ? null : {
    size: d ?? Ru(o),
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
function Jw({ className: e, rootRef: t, children: n }) {
  const o = k(null), r = t ?? o, a = jv(), [s] = C(() => Xw(a.size, a.touch));
  T(() => {
    for (const _ of s.problems) console.warn(`[embedpdf] ${_}`);
  }, [s]);
  const l = Zw(r, s), d = l ?? ja, c = Kv(), p = F(() => Au(c, Nv, d), [c, d]), f = p.toJSON(), u = Me(), m = xe() ?? void 0, g = de(() => Du(f, (_) => u.resolveCommand(_, m), (_) => u.getCommand(_)), Zs), h = k(/* @__PURE__ */ new Map()), v = F(() => {
    const _ = (E, z) => {
      const B = JSON.stringify(z), W = h.current.get(E);
      return W?.key === B ? W.value : (h.current.set(E, {
        key: B,
        value: z
      }), z);
    }, S = new Set(g), M = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.bars ?? {})) M.set(E, _(`bar:${E}`, xl(f, E, { omit: S })));
    const x = (E) => M.get(E) ?? null, O = {
      selection: _("strip:selection", bo(f, "selection", x)),
      annotation: _("strip:annotation", bo(f, "annotation", x)),
      snapshot: _("strip:snapshot", bo(f, "snapshot", x))
    }, P = /* @__PURE__ */ new Map();
    for (const E of Object.keys(f.menus ?? {})) P.set(E, _(`menu:${E}`, _l(f, E)));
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
  ]), b = de(() => yl(f).map(yo).filter((_) => !g.includes(_) && u.resolveCommand(_, m)?.visible === !0), Zs);
  Qw(Js(dv(f), uv)), ey(Js(f.panels, Hw)), ny(b), oy(l === null ? null : p);
  const w = qw(r);
  return ty(r, w.top && w.right && w.bottom && w.left), /* @__PURE__ */ i("div", {
    ref: r,
    tabIndex: -1,
    [p0]: "",
    dir: d.dir,
    "data-touch": d.touch ? "" : void 0,
    className: e,
    style: id(w),
    children: /* @__PURE__ */ i(Gv, {
      value: v,
      children: n
    })
  });
}
function Qw(e) {
  const t = Me(), n = Ua();
  R(() => {
    const o = pv(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function ey(e) {
  const t = Me(), n = Ua();
  R(() => {
    const o = jw(e, (r) => t.hasCommand(r) && !n.isYours(r)).map(n.over);
    return o.length > 0 ? t.registerCommands(o, { replace: !0 }) : void 0;
  }, [
    t,
    e,
    n
  ]);
}
function ty(e, t) {
  const n = Me(), o = Ua(), r = Iw(e);
  R(() => {
    const a = e.current;
    if (!a) return;
    const s = Dw(Qd(a), r, t);
    return n.registerCommands([o.over(s)], { replace: !0 });
  }, [
    n,
    o,
    e,
    r,
    t
  ]);
}
function ny(e) {
  const t = Me(), n = ee(j), o = se(j, Eo, null);
  T(() => {
    o === null || e.includes(o) || (n?.close(o), t.execute(kl).catch(() => {
    }));
  }, [
    t,
    n,
    o,
    e
  ]);
}
function oy(e) {
  const t = Me(), n = k(/* @__PURE__ */ new Set());
  T(() => {
    if (e === null) return;
    const o = $u(e, {
      commands: t.listCommandIds(),
      hasCommand: (r) => t.hasCommand(r)
    });
    for (const r of o)
      n.current.has(r) || (n.current.add(r), console.warn(`[embedpdf] layout: ${r}`));
  }, [t, e]);
}
const ry = {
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
function ay(e, t, n, o) {
  const r = n + t / 2, a = e - o - t / 2;
  if (r > a) return null;
  const s = Math.min(Math.max(e / 2, r), a), l = Math.min(s - n, e - o - s);
  return {
    insetStart: s - l,
    insetEnd: e - s - l,
    offset: 0
  };
}
function iy({ length: e, gap: t, start: n, middle: o, end: r }) {
  const a = bt(n) ? n.width + t : 0, s = bt(r) ? r.width + t : 0, l = bt(o) ? ay(e, o.width, a, s) : null, d = bt(o) && l === null ? o.height + t : 0, c = bt(n) && bt(r) && n.width + t + r.width > e;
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
function sy({ length: e, gap: t, start: n, end: o }) {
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
function li(e) {
  const t = Me(), n = xe() ?? void 0, o = F(() => e ? fa(e) : null, [e]);
  return de(() => o !== null && Hu(o, (r) => {
    const a = Uu(r);
    return a !== null && t.resolveCommand(a, n)?.visible === !0;
  }));
}
function ci(e) {
  const { data: t } = it(), n = se(j, Eo, null);
  return e.filter((o) => {
    const r = t.bars?.[o]?.mode;
    return r === void 0 || n === yo(r);
  });
}
const ly = {
  top: "border-b",
  bottom: "border-t",
  start: "border-e",
  end: "border-s"
};
function cy({ id: e, edge: t, rides: n }) {
  const o = it().bar(e), r = li(o);
  if (!o || !r) return null;
  const a = t === "start" || t === "end";
  return /* @__PURE__ */ i(Gn, {
    value: t,
    children: /* @__PURE__ */ i("div", {
      part: ar(e),
      "data-bar": e,
      className: `border-border flex shrink-0 ${a ? "flex-col px-2 py-4" : "items-center px-4 py-2"} ${n ? "bg-surface-alt" : "bg-surface"} ${ly[t]}`,
      children: /* @__PURE__ */ i(ni, {
        bar: o,
        orientation: a ? "vertical" : "horizontal",
        className: a ? "min-h-0 flex-1" : "w-full"
      })
    })
  });
}
function so({ edge: e }) {
  const { data: t } = it(), n = ci(F(() => Lu(t, e), [t, e]));
  return /* @__PURE__ */ i(D, { children: (e === "top" || e === "start" ? n : [...n].reverse()).map((o) => /* @__PURE__ */ i(cy, {
    id: o,
    edge: e,
    rides: Iu(t.bars?.[o]?.place) !== null
  }, o)) });
}
const el = {
  "top-start": "start",
  top: "center",
  "top-end": "end",
  start: "start",
  end: "end",
  "bottom-start": "start",
  bottom: "center",
  "bottom-end": "end"
}, dy = [
  "start",
  "center",
  "end"
], uy = (e) => e.startsWith("bottom") ? "float-bottom" : "float-top";
function py(e, t) {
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
const nu = ve(() => {
});
function fy({ id: e, position: t }) {
  const { data: n, bar: o } = it(), r = o(e), a = li(r), s = F(() => r ? py(r, el[t]) : null, [r, t]), l = k(null), d = s !== null && a;
  T(() => d && l.current ? ba(l.current) : void 0, [d]);
  const c = Vw(d && Ww(Ku(n, e), r), l), p = Y(nu);
  return R(() => {
    let f = null;
    if (l.current?.querySelectorAll(':scope > [role="toolbar"] > div')?.forEach((m, g) => {
      dy[g] === el[t] ? (m.setAttribute("part", ar(e)), f = m) : m.removeAttribute("part");
    }), f === null) return;
    const u = ka(f, (m) => p(e, m));
    return () => {
      u(), p(e, null);
    };
  }, [
    d,
    t,
    e,
    p
  ]), d ? /* @__PURE__ */ i(Gn, {
    value: uy(t),
    children: /* @__PURE__ */ i("div", {
      ref: l,
      "data-bar": e,
      "data-idle-hidden": c ? "" : void 0,
      className: "flex w-full",
      children: /* @__PURE__ */ i(ni, {
        bar: s,
        className: "float-pill:pointer-events-auto float-pill:rounded-lg float-pill:border float-pill:border-border-subtle float-pill:bg-elevated/95 float-pill:p-0.5 float-pill:shadow-lg pointer-events-none w-full"
      })
    })
  }) : null;
}
const my = 8, Mt = 20, hy = [
  "top",
  "sides",
  "bottom"
], gy = [
  "start",
  "middle",
  "end"
], by = {
  top: { top: Mt },
  sides: {
    top: Mt,
    bottom: Mt,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  bottom: { bottom: Mt }
}, vy = (e, t) => e === "top" || e === "sides" && t === "end" ? "paddingTop" : "paddingBottom";
function wy() {
  const e = k(null), [t, n] = C(0);
  return R(() => e.current ? ka(e.current, n) : void 0, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    ref: e,
    "aria-hidden": !0,
    className: "pointer-events-none absolute top-0 h-0",
    style: {
      insetInlineStart: Mt,
      insetInlineEnd: Mt
    }
  }), hy.map((o) => /* @__PURE__ */ i(xy, {
    row: o,
    length: t
  }, o))] });
}
const yy = {
  start: null,
  middle: null,
  end: null
}, _y = (e, t) => e === t || e !== null && t !== null && Math.abs(e.width - t.width) <= 0.5 && Math.abs(e.height - t.height) <= 0.5;
function xy({ row: e, length: t }) {
  const { data: n } = it(), o = ry[e], [r, a] = C(yy), s = Ze((d, c) => a((p) => _y(p[d], c) ? p : {
    ...p,
    [d]: c
  }), []), l = (e === "sides" ? sy : iy)({
    length: t,
    gap: my,
    ...r
  });
  return /* @__PURE__ */ i(D, { children: gy.map((d) => {
    const c = o[d];
    return c === null ? null : /* @__PURE__ */ i(ky, {
      row: e,
      slot: d,
      position: c,
      stack: zu(n, c),
      spot: l[d],
      onColumn: s
    }, c);
  }) });
}
function ky({ row: e, slot: t, position: n, stack: o, spot: r, onColumn: a }) {
  const s = ci(o), l = k(null), [d, c] = C(0), [p, f] = C(() => /* @__PURE__ */ new Map()), u = Ze((h, v) => f((b) => {
    const w = b.get(h);
    if (v === null ? w === void 0 : w !== void 0 && Math.abs(w - v) <= 0.5) return b;
    const _ = new Map(b);
    return v === null ? _.delete(h) : _.set(h, v), _;
  }), []), m = o.length > 0;
  R(() => m && l.current ? $f(l.current, c) : void 0, [m]);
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
      ...by[e],
      insetInlineStart: Mt + r.insetStart,
      insetInlineEnd: Mt + r.insetEnd,
      [vy(e, t)]: r.offset
    },
    children: /* @__PURE__ */ i("div", {
      ref: l,
      className: `flex gap-2 ${e === "bottom" ? "flex-col-reverse" : "flex-col"}`,
      children: /* @__PURE__ */ i(nu.Provider, {
        value: u,
        children: s.map((h) => /* @__PURE__ */ i(fy, {
          id: h,
          position: n
        }, h))
      })
    })
  }) : null;
}
function Sy({ id: e }) {
  const t = it().bar(e), n = li(t);
  return !t || !n ? null : /* @__PURE__ */ i(Gn, {
    value: "top",
    children: /* @__PURE__ */ i("div", {
      part: ar(e),
      "data-bar": e,
      className: "border-border-subtle flex shrink-0 items-center border-b p-2",
      children: /* @__PURE__ */ i(ni, {
        bar: t,
        gap: 4,
        className: "w-full"
      })
    })
  });
}
function My({ panel: e }) {
  const { data: t } = it();
  return /* @__PURE__ */ i(D, { children: ci(F(() => Fu(t, e), [t, e])).map((n) => /* @__PURE__ */ i(Sy, { id: n }, n)) });
}
const Oy = (e) => Va(e, `font "${e.key}"`);
function Py() {
  const e = ut(), t = Vv();
  return T(() => {
    if (!t.length) return;
    if (!Ll(e.engine)) {
      console.warn("[embedpdf] the `fonts` setting is ignored: only a local engine takes an app’s fonts. A cloud engine’s fonts are its server’s.");
      return;
    }
    const n = e.engine.fonts;
    let o = !1;
    const r = t.map((a) => Oy(a));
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
const ou = [];
function ge(e, { shownWhile: t, prefetch: n = !0 } = {}) {
  let o = null;
  const r = () => o ?? (o = e().catch((l) => {
    throw o = null, l;
  }));
  n && ou.push(r);
  const a = dc(async () => ({ default: await r() })), s = (l) => /* @__PURE__ */ i(Mn, {
    fallback: null,
    children: /* @__PURE__ */ i(a, { ...l })
  });
  return t ? function(d) {
    return t() ? /* @__PURE__ */ i(s, { ...d }) : null;
  } : s;
}
const Cy = 1e4, Ty = 1e3;
function Ey(e) {
  if (typeof requestIdleCallback == "function") {
    const n = requestIdleCallback(e, { timeout: Cy });
    return () => cancelIdleCallback(n);
  }
  const t = setTimeout(e, Ty);
  return () => clearTimeout(t);
}
let yn = "not-yet";
function Ay() {
  if (yn !== "not-yet") return () => {
  };
  yn = "running";
  const e = [...ou];
  let t = () => {
  }, n = !1;
  const o = () => {
    const r = e.shift();
    if (!n) {
      if (!r) {
        yn = "done";
        return;
      }
      t = Ey(() => {
        r().catch(() => {
        }).finally(o);
      });
    }
  };
  return o(), () => {
    n = !0, t(), yn === "running" && (yn = "not-yet");
  };
}
function Ny() {
  return T(() => Ay(), []), null;
}
function Ly({ cmd: e, run: t, emphasis: n }) {
  const o = ye(Jt(e)), r = (a) => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    onClick: t,
    disabled: !e.enabled,
    "aria-pressed": e.pressable ? a : void 0,
    "aria-haspopup": e.menu ? "menu" : void 0,
    "aria-expanded": e.menu ? a : void 0,
    "aria-label": e.label,
    part: Oe(a, n),
    className: ze(a, e.enabled, n),
    children: e.icon && /* @__PURE__ */ i(J, {
      name: e.icon,
      size: 20,
      accent: e.iconAccent,
      className: rn(e.icon)
    })
  }), o.element] });
  return e.menu ? /* @__PURE__ */ i(or, {
    menuId: e.menu,
    children: r
  }) : r(e.active);
}
function di({ bar: e, view: t, label: n }) {
  const o = F(() => Wd(e), [e]);
  return /* @__PURE__ */ i(Gn, {
    value: "selection",
    children: /* @__PURE__ */ i("div", {
      role: "toolbar",
      "aria-label": n,
      part: ar(e.id),
      className: "border-border-subtle bg-elevated flex items-center gap-1 rounded-lg border p-1 shadow-xl",
      children: t.groups.map((r, a) => /* @__PURE__ */ i(D, { children: [a > 0 && /* @__PURE__ */ i("span", {
        "aria-hidden": !0,
        className: "bg-border h-5 w-px"
      }), r.commands.map((s) => /* @__PURE__ */ i(Ly, {
        cmd: s,
        run: () => t.execute(s.id),
        emphasis: o.has(s.id) ? "primary" : void 0
      }, s.id))] }, r.id))
    })
  });
}
const Iy = ge(() => import("./link-editor-BQl5WwML-Cpmim4Gj.js").then((e) => e.LinkEditorCard));
function Ry() {
  const e = te(), t = Ha("annotation"), n = Ya(t), o = rt("link-editor"), r = Xg((a) => a.selected);
  return T(() => {
    !r.length && o.isOpen && o.close();
  }, [r.length, o.isOpen]), !t || !n ? null : /* @__PURE__ */ i(Qg, {
    placement: "bottom",
    gap: 15,
    children: o.isOpen ? /* @__PURE__ */ i(Iy, { onClose: o.close }) : /* @__PURE__ */ i(di, {
      bar: t,
      view: n,
      label: e("commands.annotate.strip")
    })
  });
}
function Dy() {
  const e = xe(), { unlock: t, close: n } = Da(), o = Zo((g) => g.documents), r = te(), [a, s] = C(""), [l, d] = C(!1), [c, p] = C(!1), f = o.find((g) => g.id === e);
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
              children: /* @__PURE__ */ i(J, {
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
          children: [/* @__PURE__ */ i(J, {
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
function ea(e) {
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
function $y() {
  const e = xe(), { close: t, retry: n } = Da(), o = Zo((s) => s.documents), r = te(), a = o.find((s) => s.id === e);
  return !e || !a ? null : /* @__PURE__ */ i("div", {
    className: "bg-app flex h-full w-full items-center justify-center p-8",
    children: /* @__PURE__ */ i("div", {
      role: "alert",
      className: "bg-surface border-border flex max-w-sm flex-col items-center rounded-xl border p-6 text-center shadow-lg",
      children: [
        /* @__PURE__ */ i("div", {
          className: "mb-4 rounded-full bg-red-500/10 p-4",
          children: /* @__PURE__ */ i(J, {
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
          children: r(ea(a.error))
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
function zy({ className: e, children: t }) {
  const n = te(), o = Me(), r = Ee(Wr), a = r.visible && r.enabled, s = k(0), [l, d] = C(!1), c = (f) => a && Kc(f.dataTransfer), p = () => {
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
      const u = Array.from(f.dataTransfer.files).filter(Ka);
      if (u.length === 0) return;
      const m = { files: u };
      o.execute(Wr, { args: m }).catch(() => {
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
function Fy() {
  const e = rt(Gc);
  return e.isOpen ? /* @__PURE__ */ i(By, { onClose: e.close }) : null;
}
function By({ onClose: e }) {
  const t = te(), n = nt(), o = ee(dt), r = on((f) => f.currentPageIndex + 1), a = on((f) => f.pageCount), [s, l] = C(() => String(r)), d = () => {
    const f = Number.parseInt(s, 10);
    Number.isFinite(f) && a > 0 && o?.goToPage(Math.min(Math.max(f, 1), a) - 1), e();
  }, [c, p = ""] = t("pageNumber.page", { params: {
    current: "",
    total: a
  } }).split("");
  return /* @__PURE__ */ i(oi, {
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
function ru({ small: e = !1 }) {
  const t = te(), n = Be(), { status: o, slow: r } = Lg(), a = o === "loading" && r;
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
const Nr = {
  initial: 288,
  min: 200,
  max: 640
}, Ky = {
  compact: "sheet",
  medium: "overlay",
  expanded: "dock"
};
function au(e, t) {
  return (t === void 0 ? void 0 : Bu(t)[e]) ?? Ky[e];
}
function ui(e) {
  const t = e === void 0 ? {} : ju(e), n = t.max ?? Nr.max, o = Math.min(t.min ?? Nr.min, n);
  return {
    initial: t.initial ?? Nr.initial,
    min: o,
    max: n
  };
}
function pi(e, t) {
  return Math.max(t.min, Math.min(t.max, Math.floor(e / 2)));
}
function sr(e, t, n) {
  const o = pi(t, n);
  return Math.round(Math.min(o, Math.max(n.min, e)));
}
function jy(e, t) {
  return Math.round(Math.max(0, Math.min(e, t - 48)));
}
function Hy(e, t, n) {
  const o = Math.min(n.max, Math.max(n.min, e));
  return Math.round(Math.max(0, Math.min(o, t)));
}
const Uy = (e, t) => au(e, t) === "dock";
function Gy(e, t) {
  return e === "start" == (t === "ltr") ? 1 : -1;
}
function ta(e, t, n) {
  return sr(e + t * Gy(n.side, n.dir), n.viewerWidth, n.widths);
}
function Wy(e, t, n, o) {
  const r = 16 * (n ? 4 : 1);
  return t === "ArrowRight" ? ta(e, r, o) : t === "ArrowLeft" ? ta(e, -r, o) : t === "Home" ? sr(o.widths.min, o.viewerWidth, o.widths) : t === "End" ? pi(o.viewerWidth, o.widths) : null;
}
function Vy(e) {
  const { size: t } = pt(), n = au(t, e.present);
  return n === "sheet" ? /* @__PURE__ */ i(Jy, { ...e }) : n === "overlay" ? /* @__PURE__ */ i(Zy, { ...e }) : /* @__PURE__ */ i(Yy, { ...e });
}
function fi({ title: e, header: t, onClose: n }) {
  const o = te();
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
    }), n && /* @__PURE__ */ i(nr, {
      content: { label: o("panel.close") },
      children: (r) => /* @__PURE__ */ i("button", {
        ...r,
        type: "button",
        onClick: n,
        "aria-label": o("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-7 w-7 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(J, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
const tl = /* @__PURE__ */ new WeakMap();
function qy(e) {
  let t = tl.get(e);
  return t || (t = /* @__PURE__ */ new Map(), tl.set(e, t)), t;
}
function mi(e, t) {
  const n = qy(ut()), [, o] = Ct((s) => s + 1, 0);
  return [n.get(e) ?? t.initial, (s) => {
    n.get(e) !== s && (n.set(e, s), o());
  }];
}
function Yy({ id: e, side: t, width: n, resizable: o = !0, closable: r = !0, title: a, onClose: s, header: l, bars: d, children: c }) {
  const p = pt(), f = nt(), u = ui(n), [m, g] = mi(e, u), h = sr(m, p.width, u), v = Zc(), b = {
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
      /* @__PURE__ */ i(fi, {
        title: a,
        header: l,
        onClose: r ? s : void 0
      }),
      d,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: c
      }),
      o && /* @__PURE__ */ i(iu, {
        regionId: f,
        edge: b,
        title: a,
        width: h,
        onWidth: g,
        onResized: (w) => v({
          id: e,
          width: w
        })
      })
    ]
  });
}
function iu({ regionId: e, edge: t, title: n, width: o, onWidth: r, onResized: a }) {
  const s = te(), l = k(null), d = (f) => {
    f.pointerType === "mouse" && f.button !== 0 || (f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId), l.current = {
      pointerId: f.pointerId,
      startX: f.clientX,
      startWidth: o,
      width: o
    });
  }, c = (f) => {
    const u = l.current;
    !u || u.pointerId !== f.pointerId || (u.width = ta(u.startWidth, f.clientX - u.startX, t), r(u.width));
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
    "aria-valuemax": pi(t.viewerWidth, t.widths),
    tabIndex: 0,
    "data-epdf-panel-edge": "",
    className: `focus-visible:bg-accent/40 hover:bg-accent/20 absolute inset-y-0 z-10 w-2 cursor-col-resize touch-none outline-none transition-colors ${t.side === "start" ? "-end-1" : "-start-1"}`,
    onPointerDown: d,
    onPointerMove: c,
    onPointerUp: p,
    onPointerCancel: p,
    onKeyDown: (f) => {
      const u = Wy(o, f.key, f.shiftKey, t);
      u !== null && (f.preventDefault(), u !== o && (r(u), a(u)));
    }
  });
}
const Xy = {
  start: "start-0 border-e starting:-translate-x-full rtl:starting:translate-x-full",
  end: "end-0 border-s starting:translate-x-full rtl:starting:-translate-x-full"
};
function Zy({ id: e, side: t, width: n, resizable: o = !0, title: r, onClose: a, header: s, bars: l, list: d, children: c }) {
  const p = pt(), f = nt(), u = ui(n), [m, g] = mi(e, u), h = sr(m, p.width, u), v = Zc(), b = {
    side: t,
    dir: p.dir,
    viewerWidth: p.width,
    widths: u
  }, w = k(null), _ = k(a);
  return _.current = a, R(() => {
    const S = w.current;
    if (!S) return;
    const M = tr(S, {
      onEscape: () => _.current(),
      trap: !1
    });
    return () => M.release();
  }, []), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("div", {
    "aria-hidden": "true",
    "data-epdf-scrim": "",
    className: `absolute inset-0 z-30 ${qa}`,
    onClick: () => _.current()
  }), /* @__PURE__ */ i("section", {
    ref: w,
    id: f,
    role: "dialog",
    "aria-label": r,
    part: "panel",
    "data-epdf-panel": e,
    "data-present": "overlay",
    className: `bg-surface border-border-subtle absolute inset-y-0 z-40 flex flex-col shadow-xl transition-[translate] duration-200 ease-out motion-reduce:transition-none ${Xy[t]}`,
    style: { width: jy(h, p.width) },
    children: [
      /* @__PURE__ */ i(fi, {
        title: r,
        header: s,
        onClose: a
      }),
      l,
      /* @__PURE__ */ i("div", {
        className: "flex min-h-0 flex-1 flex-col",
        children: /* @__PURE__ */ i(_d, {
          value: d ? () => _.current() : () => {
          },
          children: c
        })
      }),
      o && /* @__PURE__ */ i(iu, {
        regionId: f,
        edge: b,
        title: r,
        width: h,
        onWidth: g,
        onResized: (S) => v({
          id: e,
          width: S
        })
      })
    ]
  })] });
}
function Jy({ id: e, width: t, title: n, onClose: o, header: r, bars: a, list: s, children: l }) {
  const d = pt(), c = ui(t), [p] = mi(e, c);
  return /* @__PURE__ */ i(xd, {
    label: n,
    onClose: o,
    size: "panel",
    width: d.size === "compact" ? void 0 : Hy(p, d.width, c),
    list: s,
    part: "panel",
    data: {
      "epdf-panel": e,
      present: "sheet"
    },
    header: /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(fi, {
      title: n,
      header: r,
      onClose: o
    }), a] }),
    children: l
  });
}
function Qy({ id: e, side: t, title: n, onClose: o, children: r }) {
  const a = te(), { size: s } = pt(), l = k(null), d = k(o);
  return d.current = o, R(() => {
    const c = l.current;
    if (!c) return;
    const p = tr(c, {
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
    }), /* @__PURE__ */ i(nr, {
      content: { label: a("panel.close") },
      children: (c) => /* @__PURE__ */ i("button", {
        ...c,
        type: "button",
        onClick: o,
        "aria-label": a("panel.close"),
        className: "text-fg-muted hover:bg-hover grid h-8 w-8 shrink-0 place-items-center rounded-md",
        children: /* @__PURE__ */ i(J, {
          name: "x",
          size: 16
        })
      })
    })]
  });
}
function e2({ id: e, title: t, panels: n }) {
  const o = te(), [r, a] = C(!1), s = ye({ label: o("panels.switch") });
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
        }), /* @__PURE__ */ i(J, {
          name: "chevronDown",
          size: 16,
          className: "text-fg-muted shrink-0"
        })]
      }),
      s.element,
      r && /* @__PURE__ */ i(Wn, {
        onClose: () => a(!1),
        children: /* @__PURE__ */ i("div", {
          className: "min-w-48 p-1",
          children: n.map((l) => /* @__PURE__ */ i(t2, {
            panel: l,
            current: l === e,
            onPicked: () => a(!1)
          }, l))
        })
      })
    ]
  });
}
function t2({ panel: e, current: t, onPicked: n }) {
  const o = Ee(zt(e));
  return o.visible ? /* @__PURE__ */ i(Vn, {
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
const lo = 2;
function su(e) {
  const t = e[0];
  return t ? Math.max(1, e.filter((n) => Math.abs(n.y - t.y) < 1).length) : 1;
}
function nl(e, t, n) {
  const o = Math.max(e.x - t, 0, t - (e.x + e.width)), r = Math.max(e.y - n, 0, n - (e.y + e.height));
  return Math.hypot(o, r);
}
function n2(e, t, n) {
  const o = e.filter((l) => !t.has(l)), r = "before" in n ? n.before : n.after, a = o.indexOf(r) + ("after" in n ? 1 : 0), s = e.filter((l) => t.has(l));
  return [
    ...o.slice(0, a),
    ...s,
    ...o.slice(a)
  ];
}
function o2(e, t, n, o, r) {
  let a = null;
  for (const p of e) (!a || nl(p, t.x, t.y) < nl(a, t.x, t.y)) && (a = p);
  if (!a || r.has(a.page)) return null;
  const s = su(e) > 1, l = s ? t.x < a.x + a.width / 2 : t.y < a.y + a.height / 2, d = l ? { before: a.page } : { after: a.page };
  if (r.size > 0 && n2(o, r, d).every((p, f) => p === o[f]))
    return null;
  const c = n.gap / 2;
  return {
    position: d,
    line: s ? {
      x: (l ? a.x - c : a.x + a.width + c) - lo / 2,
      y: a.y,
      width: lo,
      height: a.height
    } : {
      x: a.x,
      y: (l ? a.y - c : a.y + a.height + n.band + c) - lo / 2,
      width: a.width,
      height: lo
    }
  };
}
function r2(e, t, n) {
  const o = e.flatMap((r, a) => t.has(r) ? [a] : []);
  if (o.length === 0) return null;
  if (n < 0) {
    for (let r = o[0] - 1; r >= 0; r -= 1) if (!t.has(e[r])) return { before: e[r] };
    return null;
  }
  for (let r = o[o.length - 1] + 1; r < e.length; r += 1) if (!t.has(e[r])) return { after: e[r] };
  return null;
}
const a2 = 4, i2 = 450, ol = 28, s2 = 16;
function rl(e) {
  return e.listVisiblePages().map((t) => ({
    page: t.ref.objectNumber,
    x: t.screenX,
    y: t.screenY,
    width: t.transform.viewWidth,
    height: t.transform.viewHeight
  }));
}
const Lr = (e) => "before" in e ? { before: _o(e.before) } : { after: _o(e.after) };
function l2() {
  const e = te(), t = nt(), n = ss(), o = ss(Cn), r = on((y) => y.currentPageIndex), a = bg(), s = Kg(), l = jg((y) => y.selected), d = Me(), c = Ee("page:insert-file"), p = Ee("page:insert-blank"), f = p.visible && p.enabled, u = N0(), m = k(null), [g, h] = C(null), [v, b] = C(null), [w, _] = C(!1), [S, M] = C(null), x = k(null);
  x.current = S;
  const [O, P] = C(null), E = k(null), z = k(!1), B = a.map((y) => y.ref.objectNumber), W = (y) => y === null ? -1 : B.indexOf(y), oe = new Set(l.map((y) => y.objectNumber)), L = W(g) >= 0 ? W(g) : r;
  T(() => o.reveal(r), [r, o]);
  const X = on((y) => y.pageCount, Cn), Le = l[l.length - 1]?.objectNumber ?? null, Ie = Le === null ? -1 : B.indexOf(Le);
  T(() => {
    Ie >= 0 && Ie < X && o.reveal(Ie);
  }, [
    Ie,
    X,
    o
  ]);
  const me = () => {
    const { gap: y, pageFrame: K } = o.getSettings();
    return {
      gap: typeof y == "object" && y !== null && "px" in y ? y.px : s2,
      band: K.bottom
    };
  }, mn = (y, K) => {
    const V = m.current?.getBoundingClientRect();
    return V ? {
      x: y - V.left,
      y: K - V.top
    } : null;
  }, ft = (y, K, V) => {
    const ae = mn(y, K);
    return ae ? o2(rl(o), ae, me(), B, V) : null;
  }, A = (y) => {
    n.goToPage(y), u();
  }, re = (y) => s.select(y), ke = (y, K, V) => {
    if (z.current) {
      z.current = !1;
      return;
    }
    const ae = y.objectNumber;
    if (h(ae), f && (V.metaKey || V.ctrlKey)) {
      re(oe.has(ae) ? l.filter((U) => U.objectNumber !== ae) : [...l, y]), b(ae);
      return;
    }
    if (f && V.shiftKey && W(v) >= 0) {
      const U = W(v), [ue, Z] = U < K ? [U, K] : [K, U];
      re(a.slice(ue, Z + 1).map((ur) => ur.ref));
      return;
    }
    b(ae), f && re([y]), A(K);
  }, Pe = (y) => {
    h(y.objectNumber), oe.has(y.objectNumber) || re([y]);
  }, Ue = (y) => m.current?.querySelector(`[data-epdf-page-menu="${y}"] button`)?.click(), mt = () => {
    E.current !== null && clearTimeout(E.current), E.current = null;
  }, cr = (y, K) => {
    if (!f || K.button !== 0 || K.target.closest("[data-epdf-page-menu]")) return;
    const V = y.objectNumber, ae = oe.has(V) ? oe : /* @__PURE__ */ new Set([V]);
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
      const U = x.current;
      U && !U.active && M({
        ...U,
        held: !0
      });
    }, i2));
  }, Ht = S?.active === !0, qn = S !== null;
  T(() => {
    if (!qn) return;
    const y = (U) => {
      const ue = x.current;
      if (!ue || U.pointerId !== ue.pointerId) return;
      if (!ue.active) {
        if (Math.hypot(U.clientX - ue.startX, U.clientY - ue.startY) <= a2) return;
        if (U.pointerType !== "mouse" && !ue.held) {
          mt(), M(null);
          return;
        }
      }
      const Z = m.current?.getBoundingClientRect();
      Z && U.clientY < Z.top + ol ? o.scrollBy({ top: -8 }) : Z && U.clientY > Z.bottom - ol && o.scrollBy({ top: 8 }), M({
        ...ue,
        active: !0,
        drop: ft(U.clientX, U.clientY, ue.moving)
      });
    }, K = (U, ue) => {
      mt();
      const Z = x.current;
      if (!Z || U.pointerId !== Z.pointerId) return;
      if (M(null), !Z.active) {
        Z.held && ue && (z.current = !0, Pe(_o(Z.page)), Ue(Z.page));
        return;
      }
      if (z.current = !0, setTimeout(() => {
        z.current = !1;
      }, 0), !ue || !Z.drop) return;
      const ur = a.filter((pr) => Z.moving.has(pr.ref.objectNumber));
      s.reorder(ur.map((pr) => pr.ref), Lr(Z.drop.position)).catch(() => {
      });
    }, V = (U) => K(U, !0), ae = (U) => K(U, !1);
    return window.addEventListener("pointermove", y), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", ae), () => {
      window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", ae);
    };
  }), T(() => {
    if (!Ht) return;
    const y = (K) => K.preventDefault();
    return document.addEventListener("touchmove", y, { passive: !1 }), () => document.removeEventListener("touchmove", y);
  }, [Ht]), T(() => mt, []);
  const Ke = (y) => f && c.visible && c.enabled && Kc(y.dataTransfer), hn = (y) => {
    Ke(y) && (y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "copy", P(ft(y.clientX, y.clientY, /* @__PURE__ */ new Set())));
  }, yu = (y) => {
    if (!Ke(y)) return;
    y.stopPropagation();
    const K = y.relatedTarget;
    (!K || !m.current?.contains(K)) && P(null);
  }, _u = (y) => {
    if (!Ke(y)) return;
    y.preventDefault(), y.stopPropagation();
    const K = ft(y.clientX, y.clientY, /* @__PURE__ */ new Set());
    P(null);
    const V = Array.from(y.dataTransfer.files).filter(Ka);
    if (V.length === 0) return;
    const ae = {
      files: V,
      ...K ? { position: Lr(K.position) } : {}
    };
    d.execute("page:insert-file", { args: ae }).catch(() => {
    });
  }, yi = (y, K) => {
    const V = a[y];
    if (V) {
      if (h(V.ref.objectNumber), o.reveal(y), !f) {
        n.goToPage(y);
        return;
      }
      if (K && W(v) >= 0) {
        const ae = W(v), [U, ue] = ae < y ? [ae, y] : [y, ae];
        re(a.slice(U, ue + 1).map((Z) => Z.ref));
        return;
      }
      b(V.ref.objectNumber), re([V.ref]), n.goToPage(y);
    }
  }, xu = (y) => {
    if (y.target !== y.currentTarget || a.length === 0) return;
    _(!0);
    const K = su(rl(o)), V = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -K,
      ArrowDown: K
    }[y.key], ae = y.metaKey || y.ctrlKey;
    if (V !== void 0 && y.altKey && f) {
      y.preventDefault();
      const U = r2(B, oe, V < 0 ? -1 : 1), ue = a.filter((Z) => oe.has(Z.ref.objectNumber));
      U && ue.length > 0 && s.reorder(ue.map((Z) => Z.ref), Lr(U)).catch(() => {
      });
      return;
    }
    if (V !== void 0) {
      y.preventDefault(), yi(Math.max(0, Math.min(a.length - 1, L + V)), y.shiftKey);
      return;
    }
    switch (y.key) {
      case "Home":
      case "End":
        y.preventDefault(), yi(y.key === "Home" ? 0 : a.length - 1, y.shiftKey);
        return;
      case "Enter":
        y.preventDefault(), A(L);
        return;
      case " ": {
        if (!f) return;
        y.preventDefault();
        const U = a[L];
        if (!U) return;
        const ue = U.ref.objectNumber;
        b(ue), re(oe.has(ue) ? l.filter((Z) => Z.objectNumber !== ue) : [...l, U.ref]);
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
  }, dr = a[L]?.ref ?? null, gn = Ht ? S.drop : O;
  return /* @__PURE__ */ i("div", {
    className: "flex min-h-0 flex-1 flex-col",
    children: /* @__PURE__ */ i("div", {
      ref: m,
      role: "listbox",
      "aria-label": e("panels.thumbnails"),
      "aria-multiselectable": f || void 0,
      tabIndex: 0,
      "aria-activedescendant": w && dr ? `${t}-${dr.objectNumber}` : void 0,
      onKeyDown: xu,
      onFocus: (y) => y.target === y.currentTarget && _(y.currentTarget.matches(":focus-visible")),
      onBlur: (y) => y.target === y.currentTarget && _(!1),
      onDragEnter: hn,
      onDragOver: hn,
      onDragLeave: yu,
      onDrop: _u,
      className: "focus-visible:ring-accent relative flex min-h-0 flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset",
      children: /* @__PURE__ */ i(kc, {
        token: Cn,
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
        }), /* @__PURE__ */ i(Gr, { axis: "y" })] }),
        pageChrome: (y) => {
          const K = y.ref.objectNumber, V = f && oe.has(K), ae = y.pageIndex === r, U = w && dr?.objectNumber === K, ue = Ht && S.moving.has(K);
          return /* @__PURE__ */ i("div", {
            className: "group",
            style: {
              position: "absolute",
              inset: 0
            },
            children: [
              /* @__PURE__ */ i(gd, {
                label: e("thumbnails.page", { params: { page: y.pageIndex + 1 } }),
                id: `${t}-${K}`,
                role: "option",
                "aria-selected": f ? V : ae,
                "aria-current": ae ? "page" : void 0,
                tabIndex: -1,
                onClick: (Z) => ke(y.ref, y.pageIndex, Z),
                onPointerDown: (Z) => cr(y.ref, Z),
                onContextMenu: (Z) => {
                  f && (Z.preventDefault(), Pe(y.ref), Ue(K));
                },
                className: `box-border cursor-pointer touch-manipulation rounded ${V || ae ? "border-accent border-2" : "border-border-subtle border"} ${ae ? "ring-accent-light ring-2" : ""} ${V ? "bg-accent/10" : ""} ${U ? "outline-accent outline outline-2 outline-offset-2" : ""} ${ue ? "bg-surface/60" : ""}`,
                style: {
                  position: "absolute",
                  top: y.frame.top,
                  left: y.frame.left,
                  right: y.frame.right,
                  bottom: y.frame.bottom
                }
              }),
              f && /* @__PURE__ */ i("span", {
                "data-epdf-page-menu": K,
                onClick: (Z) => Z.stopPropagation(),
                onPointerDownCapture: () => Pe(y.ref),
                className: `bg-elevated absolute rounded shadow-sm ${V || U ? "" : "opacity-0 focus-within:opacity-100 group-hover:opacity-100"}`,
                style: {
                  top: y.frame.top + 4,
                  right: y.frame.right + 4
                },
                children: /* @__PURE__ */ i(c2, {})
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
        children: () => /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(Mc, { thumbnail: !0 }), /* @__PURE__ */ i(ru, { small: !0 })] })
      })
    })
  });
}
function c2() {
  const e = Ee("menu:page");
  return e.visible ? /* @__PURE__ */ i(ir, {
    cmd: e,
    variant: "icon",
    run: () => void e.run()
  }) : null;
}
const d2 = ge(() => import("./search-panel-BsY-2v13-CduifvlP.js").then((e) => e.SearchPanel)), u2 = ge(() => import("./search-panel-BsY-2v13-CduifvlP.js").then((e) => e.FindBar)), p2 = ge(() => import("./comments-panel-BJ1GRhZ0-bGM1anJx.js").then((e) => e.CommentsPanel)), f2 = ge(() => import("./measurement-6M_KEsFK-MWFhqb-J.js").then((e) => e.MeasurementSection)), m2 = ge(() => import("./annotation-style-BZv7nj7j-V6OaJaqy.js").then((e) => e.AnnotationStylePanel)), h2 = ge(() => import("./stamps-panel-BfRJ9uBl-Bo_mh9V-.js").then((e) => e.StampsPanel)), g2 = ge(() => import("./signatures-panel-smWbAS42--1WvFe03.js").then((e) => e.SignaturesPanel)), b2 = ge(() => import("./redaction-panel-Djm12Ydh-CjXK-Nwp.js").then((e) => e.RedactionPanel)), v2 = ge(() => import("./outline-panel-BfusJ14a-BhkjbdhZ.js").then((e) => e.OutlinePanel)), w2 = ge(() => import("./attachments-panel-CBvOCDpU-CFIrt02T.js").then((e) => e.AttachmentsPanel)), y2 = ge(() => import("./form-design-panel-B4qGH4r--Bn7kFuNw.js").then((e) => e.FormDesignPanel)), lu = /* @__PURE__ */ new Map([
  ["thumbnails", {
    draw: () => /* @__PURE__ */ i(l2, {}),
    list: !0
  }],
  ["outline", {
    draw: (e) => /* @__PURE__ */ i(v2, {}, e ?? "none"),
    list: !0,
    scope: i1
  }],
  ["attachments", {
    draw: (e) => /* @__PURE__ */ i(w2, {}, e ?? "none"),
    list: !0
  }],
  ["search", {
    draw: (e) => /* @__PURE__ */ i(d2, {}, e ?? "none"),
    list: !0,
    bar: {
      when: (e, t) => e.tryCapability(cn, t ?? void 0)?.canSearch({ snippets: !0 }) === !1,
      draw: (e) => /* @__PURE__ */ i(u2, {}, e ?? "none")
    }
  }],
  ["comments", { draw: (e) => /* @__PURE__ */ i(p2, {}, e ?? "none") }],
  ["measurement", { draw: (e) => /* @__PURE__ */ i(f2, {}, e ?? "none") }],
  ["style", { draw: () => /* @__PURE__ */ i(m2, {}) }],
  ["stamps", { draw: () => /* @__PURE__ */ i(h2, {}) }],
  ["signatures", { draw: () => /* @__PURE__ */ i(g2, {}) }],
  ["redaction", { draw: () => /* @__PURE__ */ i(b2, {}) }],
  ["form-design", { draw: (e) => /* @__PURE__ */ i(y2, {}, e ?? "none") }]
]), _2 = [], co = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]), x2 = (e, t) => co(e.shown, t.shown) && co(e.off, t.off) && co(e.open, t.open) && co(e.bars, t.bars), al = /* @__PURE__ */ new WeakMap();
function k2(e, t) {
  let n = al.get(e);
  return n || (n = {
    start: /* @__PURE__ */ new Set(),
    end: /* @__PURE__ */ new Set()
  }, al.set(e, n)), n[t];
}
function il({ side: e }) {
  const { data: t, env: n } = it(), o = Me(), r = ee(j), a = xe(), s = F(() => zw(t, e), [t, e]), { shown: l, off: d, open: c, bars: p } = de((u) => {
    const m = (g) => o.resolveCommand(zt(g), a ?? void 0)?.visible;
    return {
      shown: s.filter((g) => m(g) === !0),
      off: s.filter((g) => m(g) === !1),
      open: r ? s.filter((g) => r.isOpen(g)) : _2,
      bars: s.filter((g) => lu.get(g)?.bar?.when(u, a) === !0)
    };
  }, x2);
  Xb((u) => u.onSurfaceOpened, (u) => {
    if (!(!r || !s.includes(u.id)))
      for (const m of s) m !== u.id && r.isOpen(m) && r.close(m);
  });
  const f = c.find((u) => l.includes(u)) ?? null;
  return R(() => {
    if (!r) return;
    for (const h of c) h !== f && (f !== null || d.includes(h)) && r.close(h);
    if (n === ja) return;
    const u = t.panels ?? {}, m = k2(r, e), g = Fw(u, {
      ids: s,
      shown: l,
      current: f,
      docks: (h) => Uy(n.size, u[h]?.present) && !p.includes(h)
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
  ]), f === null ? null : /* @__PURE__ */ i(S2, {
    id: f,
    side: e,
    siblings: l
  }, f);
}
function S2({ id: e, side: t, siblings: n }) {
  const o = it().data.panels?.[e], r = Me(), a = ee(j), s = xe(), l = lu.get(e), d = de((f) => l?.bar?.when(f, s) === !0), c = de(() => r.resolveCommand(zt(e), s ?? void 0)?.label ?? null);
  if (!o) return null;
  const p = c ?? o.title ?? e;
  return d ? /* @__PURE__ */ i(Qy, {
    id: e,
    side: t,
    title: p,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.bar?.draw(s)
    })
  }) : /* @__PURE__ */ i(l?.scope ?? D, { children: /* @__PURE__ */ i(Vy, {
    id: e,
    side: t,
    present: o.present,
    width: o.width,
    resizable: o.resizable,
    closable: o.closable !== !1,
    title: p,
    header: n.length > 1 ? /* @__PURE__ */ i(e2, {
      id: e,
      title: p,
      panels: n
    }) : void 0,
    bars: /* @__PURE__ */ i(My, { panel: e }),
    list: l?.list,
    onClose: () => a?.close(e),
    children: /* @__PURE__ */ i("slot", {
      name: `panel:${e}`,
      children: l?.draw(s)
    })
  }) });
}
function M2() {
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
const Ir = /* @__PURE__ */ new WeakSet();
function O2(e, t) {
  const { visible: n, enabled: o } = t;
  R(() => {
    !n && !e.hidden ? (e.hidden = !0, Ir.add(e)) : n && Ir.has(e) && (e.hidden = !1, Ir.delete(e)), o ? e.removeAttribute("aria-disabled") : e.setAttribute("aria-disabled", "true");
  }, [
    e,
    n,
    o
  ]);
}
function cu({ icon: e, label: t }) {
  return e ? /* @__PURE__ */ i(J, {
    name: e,
    size: 20
  }) : /* @__PURE__ */ i("span", {
    className: "whitespace-nowrap px-1 text-sm",
    children: t
  });
}
function P2({ host: e, commandId: t, active: n }) {
  const o = Ee(t);
  return O2(e, o), o.visible ? /* @__PURE__ */ i(ir, {
    cmd: n ? {
      ...o,
      active: n
    } : o,
    variant: "icon",
    run: () => void o.run()
  }) : null;
}
function C2({ icon: e, label: t, active: n }) {
  const o = ye(t ? {
    label: t,
    labelShown: !e
  } : null);
  return /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i("button", {
    ...o.trigger,
    type: "button",
    "aria-label": t ?? void 0,
    "aria-pressed": n || void 0,
    part: Oe(n),
    className: ze(n),
    children: /* @__PURE__ */ i(cu, {
      icon: e,
      label: t
    })
  }), o.element] });
}
function T2({ button: e }) {
  return e.command ? /* @__PURE__ */ i(P2, {
    host: e.host,
    commandId: e.command,
    active: e.active
  }) : /* @__PURE__ */ i(C2, {
    icon: e.icon,
    label: e.label,
    active: e.active
  });
}
const E2 = (e) => ({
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
function A2({ item: e, commandId: t, onPicked: n }) {
  const o = Ee(t);
  if (!o.visible) return null;
  const r = {
    ...o,
    label: e.label || o.label,
    icon: e.icon ?? o.icon,
    active: e.active || o.active
  };
  return /* @__PURE__ */ i(Vn, {
    command: r,
    choice: r.active ? "checkbox" : "none",
    onSelect: () => {
      o.run(), e.select(), n();
    }
  });
}
function N2({ menu: e }) {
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
        part: Oe(t),
        className: ze(t),
        onClick: () => n((a) => !a),
        children: /* @__PURE__ */ i(cu, {
          icon: e.icon,
          label: e.label
        })
      }),
      r.element,
      t && /* @__PURE__ */ i(Wn, {
        onClose: o,
        children: /* @__PURE__ */ i("div", {
          className: "min-w-52 p-1",
          children: e.items.map((a, s) => a.command ? /* @__PURE__ */ i(A2, {
            item: a,
            commandId: a.command,
            onPicked: o
          }, s) : /* @__PURE__ */ i(Vn, {
            command: E2(a),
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
function L2({ icon: e }) {
  return e.icon ? /* @__PURE__ */ i(J, {
    name: e.icon,
    size: e.size ?? 20,
    title: e.label ?? void 0,
    className: "block"
  }) : null;
}
const sl = /* @__PURE__ */ new WeakMap();
let I2 = 0;
const R2 = (e) => {
  let t = sl.get(e);
  return t === void 0 && (t = I2++, sl.set(e, t)), t;
};
function D2({ components: e }) {
  const t = et(e.subscribe, e.list, e.list), n = Ad();
  return et(n.subscribe, n.version, n.version), /* @__PURE__ */ i(D, { children: t.map((o) => /* @__PURE__ */ i(D, { children: La(/* @__PURE__ */ i(Gn, {
    value: n.edgeOf(o.host),
    children: o.kind === "button" ? /* @__PURE__ */ i(T2, { button: o }) : o.kind === "menu" ? /* @__PURE__ */ i(N2, { menu: o }) : /* @__PURE__ */ i(L2, { icon: o })
  }), o.root) }, R2(o.host))) });
}
const $2 = 2500;
function z2() {
  const e = te(), [t, n] = C(null), o = Ze((r) => n((a) => ({
    message: r,
    count: (a?.count ?? 0) + 1
  })), []);
  return T(() => {
    if (!t) return;
    const r = setTimeout(() => n(null), $2);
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
function F2() {
  return /* @__PURE__ */ i(eb, { children: ({ angle: e }) => /* @__PURE__ */ i("div", {
    className: "pointer-events-none whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs text-white",
    children: [e, "°"]
  }) });
}
const B2 = 12, K2 = 38;
function j2() {
  const e = te(), { touch: t } = pt(), n = Ha("selection"), o = Ya(n);
  return !n || !o ? null : /* @__PURE__ */ i(Vg, {
    placement: "bottom",
    gap: t ? K2 : B2,
    children: /* @__PURE__ */ i(di, {
      bar: n,
      view: o,
      label: e("commands.selection.strip")
    })
  });
}
const H2 = 12;
function U2() {
  const e = te(), t = Ha("snapshot"), n = Ya(t);
  return !t || !n ? null : /* @__PURE__ */ i(Fg, {
    placement: "bottom",
    gap: H2,
    children: /* @__PURE__ */ i(di, {
      bar: t,
      view: n,
      label: e("commands.snapshot.strip")
    })
  });
}
const ll = [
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
], cl = "shortcuts.other", G2 = /* @__PURE__ */ new Set([
  "selection",
  "annotation",
  "snapshot"
]), dl = (e) => e.split(":")[0] ?? e;
function W2(e, t) {
  const n = [...new Set(e.listShortcuts().map((r) => r.commandId))].flatMap((r) => {
    if (e.getRefusal(r, t)) return [];
    const a = e.resolveCommand(r, t);
    return !a || a.shortcuts.length === 0 ? [] : !a.visible && !G2.has(dl(r)) ? [] : [{
      commandId: r,
      label: a.label,
      shortcuts: a.shortcuts
    }];
  }), o = (r) => ll.find((a) => a.areas.includes(dl(r.commandId)))?.titleKey ?? cl;
  return [...ll.map((r) => r.titleKey), cl].map((r) => ({
    titleKey: r,
    rows: n.filter((a) => o(a) === r)
  })).filter((r) => r.rows.length > 0);
}
const V2 = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function q2() {
  const e = rt(Wc);
  return e.isOpen ? /* @__PURE__ */ i(Y2, { onClose: e.close }) : null;
}
function Y2({ onClose: e }) {
  const t = te(), n = nt(), o = Me(), r = xe() ?? void 0, a = de(() => W2(o, r), V2), s = jo();
  return /* @__PURE__ */ i(oi, {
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
        }), /* @__PURE__ */ i(gd, {
          label: t("panel.close"),
          onClick: e,
          className: "text-fg-muted hover:bg-hover hover:text-fg grid h-7 w-7 place-items-center rounded-md",
          children: /* @__PURE__ */ i(J, {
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
                children: wl(c, { isMac: s })
              }, c))
            })]
          }, d.commandId))
        })]
      }, l.titleKey))]
    })
  });
}
function X2() {
  return Hg((e) => e.status), Oc((e) => e.status), null;
}
function Z2() {
  const e = Yb();
  return eo((t) => t.onTargetChanged, (t) => {
    t.field && e.open("signatures");
  }), eo((t) => t.onSignRequested, (t) => e.open("signature-sign", {
    exclusive: "modal",
    props: {
      field: t.field,
      mark: t.mark
    }
  })), eo((t) => t.onInspectionRequested, (t) => e.open("signature-inspector", { props: { field: t.field } })), eo((t) => t.onInvalidationPredicted, () => e.open("signatures")), null;
}
function J2() {
  const e = Hv(), t = Zo((n) => n.documents.some((o) => o.hasUnsavedChanges));
  return T(() => {
    if (!e || !t) return;
    const n = (o) => {
      o.preventDefault(), o.returnValue = "";
    };
    return window.addEventListener("beforeunload", n), () => window.removeEventListener("beforeunload", n);
  }, [e, t]), null;
}
function Q2({ name: e, onCancel: t, onClose: n }) {
  const o = te(), r = nt();
  return /* @__PURE__ */ i(oi, {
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
function e_({ visibility: e }) {
  const { setActive: t, close: n } = Da(), { documents: o, activeId: r } = Zo(), a = te(), [s, l] = C(null);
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
            c.status === "locked" && /* @__PURE__ */ i(J, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && c.openRequest && /* @__PURE__ */ i(J, {
              name: "lock",
              size: 13,
              className: "text-fg-muted flex-shrink-0"
            }),
            c.status === "error" && !c.openRequest && /* @__PURE__ */ i(nr, {
              content: { label: a(ea(c.error)) },
              children: (u) => /* @__PURE__ */ i("span", {
                ...u,
                className: "flex flex-shrink-0",
                role: "img",
                "aria-label": a(ea(c.error)),
                children: /* @__PURE__ */ i(J, {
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
              children: /* @__PURE__ */ i(J, {
                name: "x",
                size: 14
              })
            })
          ]
        }, c.id);
      })
    }), s && /* @__PURE__ */ i(Q2, {
      name: s.name,
      onCancel: () => l(null),
      onClose: () => {
        l(null), n(s.id);
      }
    })]
  });
}
const uo = 40, du = {
  x: 8,
  y: 28
}, vo = "#1a1a1a", Tn = "#ffffff", t_ = "#34a853";
function n_(e, t, n) {
  const o = nd(e, n);
  if (!o) return null;
  const r = [], a = [];
  for (const s of o) {
    const l = typeof s == "string" ? {
      d: s,
      fill: void 0,
      stroke: void 0
    } : s, d = l.fill === !0 ? vo : l.fill ? t?.[l.fill] : void 0, c = l.stroke ? t?.[l.stroke] ?? vo : l.fill ? "none" : vo;
    r.push(`<path d="${l.d}" fill="none" stroke="${Tn}" stroke-width="3.5"/>`);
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
const _n = (e, t, n, o) => `<line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${Tn}" stroke-width="3"/><line x1="${e}" y1="${t}" x2="${n}" y2="${o}" stroke="${vo}" stroke-width="1.25"/>`;
function o_(e) {
  const { x: t, y: n } = du;
  return e === "crosshair" ? _n(t, n - 6, t, n + 6) + _n(t - 6, n, t + 6, n) : e === "ibeam" ? _n(t, n - 6.5, t, n + 6.5) + _n(t - 2.5, n - 6.5, t + 2.5, n - 6.5) + _n(t - 2.5, n + 6.5, t + 2.5, n + 6.5) : `<circle cx="${t}" cy="${n}" r="7.5" fill="${t_}" stroke="${Tn}" stroke-width="1.5"/><line x1="${t}" y1="${n - 3.5}" x2="${t}" y2="${n + 3.5}" stroke="${Tn}" stroke-width="2"/><line x1="${t - 3.5}" y1="${n}" x2="${t + 3.5}" y2="${n}" stroke="${Tn}" stroke-width="2"/>`;
}
function r_(e, t, n, o) {
  const r = n_(t, n, o);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${uo}" height="${uo}" viewBox="0 0 ${uo} ${uo}" fill="none" stroke-linecap="round" stroke-linejoin="round">` + o_(e) + (r ? `<g transform="translate(17 3) scale(${(20 / 24).toFixed(4)})" stroke-width="2">${r}</g>` : "") + "</svg>";
}
const a_ = {
  crosshair: "crosshair",
  text: "ibeam",
  copy: "plus"
};
function i_() {
  const e = Ug((s) => s.activeToolId) ?? "pointer", t = gb(e), n = Jc(), o = mb().tools.get(e)?.ghost ? void 0 : Xt[e], r = (s) => t[s] ?? void 0, a = o?.accent ? {
    primary: r(o.accent.primary),
    secondary: o.accent.secondary ? r(o.accent.secondary) : void 0
  } : void 0;
  return Gg(o ? {
    toolId: e,
    cursors: Object.fromEntries(Object.entries(a_).map(([s, l]) => [s, {
      svg: r_(l, o.icon, a, n),
      hotspot: du
    }]))
  } : null), null;
}
const s_ = () => rt("redact-confirm").isOpen, l_ = () => kb((e) => e.calibrationRequest !== null), c_ = () => rt("signature-sign").isOpen, d_ = () => rt("signature-maker").isOpen, u_ = () => rt("signature-inspector").isOpen, p_ = () => rt("print").isOpen, f_ = ge(() => import("./redact-confirm-C0AI8Tbt-3tZvvJxH.js").then((e) => e.RedactConfirmModal), { shownWhile: s_ }), m_ = ge(() => import("./measurement-6M_KEsFK-MWFhqb-J.js").then((e) => e.CalibrationDialog), { shownWhile: l_ }), h_ = ge(() => import("./sign-dialog-BZ-u3DaO-wkeqdGK6.js").then((e) => e.SignDialog), { shownWhile: c_ }), g_ = ge(() => import("./signature-maker-Lp7uuutB-0AUbTXjt.js").then((e) => e.SignatureMakerModal), { shownWhile: d_ }), b_ = ge(() => import("./signature-inspector-DgkYwQHv-rI3nsEBP.js").then((e) => e.SignatureInspector), { shownWhile: u_ }), v_ = ge(() => import("./print-dialog-DPur4IlU-BAvNgk2x.js").then((e) => e.PrintDialog), { shownWhile: p_ }), w_ = () => rt(jc).isOpen, ul = ge(() => import("./grant-prompt-Co4bzHaR-BMqHxsFw.js").then((e) => e.GrantPrompt), { prefetch: !1 }), y_ = () => Po((e) => e.identityRequest !== void 0), __ = ge(() => import("./grant-prompt-Co4bzHaR-BMqHxsFw.js").then((e) => e.VisitorIdentityDialog), {
  shownWhile: y_,
  prefetch: !1
}), x_ = ge(() => import("./outline-properties-D2EBON1r-DMTXvbYW.js").then((e) => e.OutlinePropertiesDialog), { shownWhile: w_ });
function k_() {
  const e = Nu(it().data);
  return e === "never" ? null : /* @__PURE__ */ i("slot", {
    name: "tabs",
    children: /* @__PURE__ */ i(e_, { visibility: e })
  });
}
function S_() {
  const e = te();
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
function M_({ children: e }) {
  const t = xe(), n = Po((r) => r.status), o = Po((r) => r.openRequest !== void 0);
  return t === null ? /* @__PURE__ */ i("div", {
    className: "min-w-0 flex-1 overflow-auto",
    children: /* @__PURE__ */ i("slot", { name: "empty" })
  }) : n === "locked" ? /* @__PURE__ */ i(Dy, {}, t) : n === "error" ? o ? /* @__PURE__ */ i(ul, {}, t) : /* @__PURE__ */ i($y, {}, t) : /* @__PURE__ */ i(hg, {
    fallback: /* @__PURE__ */ i(S_, {}),
    children: [e, o && /* @__PURE__ */ i("div", {
      className: "absolute inset-0 z-40",
      children: /* @__PURE__ */ i(ul, {}, t)
    })]
  });
}
function O_({ children: e }) {
  const { dir: t } = pt();
  return /* @__PURE__ */ i("div", {
    dir: t,
    className: "contents",
    children: e
  });
}
function P_({ components: e }) {
  const t = z2(), n = k(null);
  return qb({
    target: n,
    onRefused: t.onShortcutRefused
  }), fb(), uw(), /* @__PURE__ */ i(D, { children: [/* @__PURE__ */ i(Py, {}), /* @__PURE__ */ i(Jw, {
    rootRef: n,
    className: "bg-app text-fg flex h-full flex-col outline-none",
    children: [
      e && /* @__PURE__ */ i(D2, { components: e }),
      /* @__PURE__ */ i(C0, {}),
      /* @__PURE__ */ i(J2, {}),
      /* @__PURE__ */ i("slot", { name: "header" }),
      /* @__PURE__ */ i(k_, {}),
      /* @__PURE__ */ i(so, { edge: "top" }),
      /* @__PURE__ */ i("div", {
        className: "relative flex min-h-0 flex-1",
        children: [
          t.element,
          /* @__PURE__ */ i(so, { edge: "start" }),
          /* @__PURE__ */ i(zy, {
            className: "relative flex min-w-0 flex-1",
            children: /* @__PURE__ */ i(M_, { children: [
              /* @__PURE__ */ i(il, { side: "start" }),
              /* @__PURE__ */ i("div", {
                className: "relative min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ i(i_, {}),
                  /* @__PURE__ */ i(Yg, {
                    target: n,
                    onRefused: t.onCopyRefused
                  }),
                  /* @__PURE__ */ i(kc, {
                    overlay: /* @__PURE__ */ i(O_, { children: [
                      /* @__PURE__ */ i(wy, {}),
                      /* @__PURE__ */ i(Ry, {}),
                      /* @__PURE__ */ i(F2, {}),
                      /* @__PURE__ */ i(j2, {}),
                      /* @__PURE__ */ i(U2, {}),
                      /* @__PURE__ */ i(b_, {}),
                      /* @__PURE__ */ i(qg, {}),
                      /* @__PURE__ */ i(Gr, { axis: "y" }),
                      /* @__PURE__ */ i(Gr, { axis: "x" })
                    ] }),
                    className: "h-full w-full",
                    style: {
                      background: "var(--epdf-canvas)",
                      direction: "ltr"
                    },
                    children: () => /* @__PURE__ */ i(D, { children: [
                      /* @__PURE__ */ i(Mc, {}),
                      /* @__PURE__ */ i(ru, {}),
                      /* @__PURE__ */ i(Wg, {}),
                      /* @__PURE__ */ i(pw, {}),
                      /* @__PURE__ */ i(Wb, {}),
                      /* @__PURE__ */ i(ub, {}),
                      /* @__PURE__ */ i(Fb, {}),
                      /* @__PURE__ */ i(Bg, {})
                    ] })
                  })
                ]
              }),
              /* @__PURE__ */ i(il, { side: "end" }),
              /* @__PURE__ */ i(f_, {}),
              /* @__PURE__ */ i(m_, {}),
              /* @__PURE__ */ i(Fy, {}),
              /* @__PURE__ */ i(v_, {}),
              /* @__PURE__ */ i(x_, {}),
              /* @__PURE__ */ i(q2, {}),
              /* @__PURE__ */ i(Z2, {}),
              /* @__PURE__ */ i(X2, {}),
              /* @__PURE__ */ i(Ny, {}),
              /* @__PURE__ */ i(h_, {}),
              /* @__PURE__ */ i(g_, {}),
              /* @__PURE__ */ i(__, {})
            ] })
          }),
          /* @__PURE__ */ i(so, { edge: "end" })
        ]
      }),
      /* @__PURE__ */ i(so, { edge: "bottom" }),
      /* @__PURE__ */ i("slot", { name: "footer" })
    ]
  })] });
}
function C_({ slot: e, onReady: t, onDocumentChange: n }) {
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
const pl = /* @__PURE__ */ new Set(), fl = (e, t) => e.length === t.length && e.every((n, o) => n === t[o]);
function uu(e, t, n) {
  const o = n1(e, t), r = o1(e, t), a = (s, l) => l?.length ? [.../* @__PURE__ */ new Set([...s, ...l])] : s;
  return {
    disabled: {
      disabledCategories: a(o.disabledCategories, n.commands?.disabledCategories),
      disabledCommands: a(o.disabledCommands, n.commands?.disabledCommands)
    },
    byHand: {
      editable: Bs(n.annotation?.editable ?? !0, r.editable),
      fillable: Bs(n.form?.fillable ?? !0, r.fillable)
    }
  };
}
function T_({ registered: e, settings: t, yours: n, locale: o, features: r, disable: a, readOnly: s, appState: l }) {
  const d = ut(), c = k(e);
  return R(() => {
    const { disabled: p, byHand: f } = uu({
      features: r,
      disable: a,
      readOnly: s
    }, n, t), u = c.current;
    c.current = {
      locale: o,
      disabled: p,
      byHand: f,
      appState: l
    }, Object.is(u.appState, l) || d.capability(Fe).updateSettings({ appState: l }), Ks(u.byHand.editable, f.editable) || d.settingsOf(_e).updateSettings({ editable: f.editable }), Ks(u.byHand.fillable, f.fillable) || d.settingsOf(Kt).updateSettings({ fillable: f.fillable }), (!fl(u.disabled.disabledCategories, p.disabledCategories) || !fl(u.disabled.disabledCommands, p.disabledCommands)) && d.capability(Fe).updateSettings(p), u.locale !== o && d.capability(Go).setLocale(o).catch(() => {
    });
  }), null;
}
function E_() {
  return /* @__PURE__ */ i("div", {
    className: "bg-app text-fg-muted grid h-full place-items-center",
    children: /* @__PURE__ */ i("div", {
      className: "animate-pulse text-sm",
      children: te()("demo.starting")
    })
  });
}
function ml({ engine: e, initialDocuments: t, fetch: n, fallback: o, commands: r, appState: a, icons: s, strings: l, locale: d = "auto", features: c, disable: p, readOnly: f, scope: u, identity: m, sync: g, annotationNamePrefix: h, notAllowed: v, layout: b, size: w, touch: _, plugins: S, fonts: M, warnBeforeLeaving: x, theme: O, themeTarget: P, components: E, onReady: z, onDocumentChange: B, onPanelResize: W }) {
  const [oe] = C(Td), [L] = C(() => {
    const me = Pw(S), { locales: mn, loaders: ft, codes: A } = s0(l), re = me.settings.i18n?.fallbackLocale, ke = t0(re, A), Pe = ke === null ? [`the viewer has no language "${re}" to fall back to, so it falls back to English: give its words in \`strings\``] : [], Ue = { ...ri };
    for (const { name: Ke, plugin: hn } of me.own) hn.token && (Ue[Ke] = hn.token);
    const mt = xw(Ue), cr = new Set(Ss.map((Ke) => Ke.id)), Ht = Fv([...Ss, ...Av(me.settings.annotation?.tools ?? [], (Ke) => cr.has(Ke))], r ?? [], {
      plugins: Ue,
      viewer: mt.current
    }, { isMac: jo() }), qn = (r ?? []).flatMap((Ke) => Ke.categories ?? []);
    return {
      slot: mt,
      viewerCommands: Ht,
      layout: b,
      size: w,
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
        codes: A,
        fallback: ke ?? "en",
        initial: Ts(d, A, ke ?? "en")
      },
      plugins: {
        ...me,
        problems: [...me.problems, ...Pe]
      },
      tokens: Ue,
      yourCategories: qn,
      ...uu({
        features: c,
        disable: p,
        readOnly: f
      }, qn, me.settings),
      appState: a
    };
  });
  T(() => {
  }, [L]), T(() => {
    for (const me of L.plugins.problems) console.warn(`[embedpdf] plugins: ${me}`);
  }, [L]), T(() => {
    for (const me of t1(c, L.yourCategories))
      pl.has(me) || (pl.add(me), console.warn(`[embedpdf] features: no feature or part is called "${me}"`));
  }, [c, L]);
  const { settings: X } = L.plugins, [Le] = C(() => [
    Pi(qs({ layout: "vertical" }, X.stage)),
    Pi({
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
      ...X.thumbnails,
      id: "stage-thumbs",
      token: Cn
    }),
    Qf(X.render),
    zm(),
    ch(),
    sh(),
    Im(),
    Dm(),
    Yf(X.interaction),
    Xf({ provider: zf }),
    Nm(X.selection),
    Pm({
      ...X.annotation,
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
        ...X.annotation?.tools ?? []
      ],
      editable: L.byHand.editable
    }),
    Sm(),
    hm({
      fonts: dw(L.signature.fonts),
      ...X.stamp
    }),
    eh(qs({ javascript: { enabled: !0 } }, X.actions)),
    Om({
      ...X.form,
      fillable: L.byHand.fillable
    }),
    jm(X.signature),
    km(),
    lm(X.redaction),
    um(X.measurement),
    ah(X.search),
    bm({
      locale: L.i18n.initial,
      fallbackLocale: L.i18n.fallback,
      locales: L.i18n.locales,
      loaders: L.i18n.loaders
    }),
    xm({
      ...X.commands,
      commands: [...L.viewerCommands.commands, ...X.commands?.commands ?? []],
      ...L.appState === void 0 ? {} : { appState: L.appState },
      ...L.disabled,
      ...v ? { notAllowed: v } : {}
    }),
    Vf(),
    ...L.plugins.own.map(({ plugin: me }) => me)
  ]), Ie = L;
  return /* @__PURE__ */ i(iw, {
    preference: Vd(O).preference,
    target: P,
    children: /* @__PURE__ */ i(wg, {
      engine: e,
      plugins: Le,
      initialDocuments: t,
      fetch: n,
      scope: u,
      identity: m,
      sync: g,
      annotationNamePrefix: h,
      fallback: o ?? /* @__PURE__ */ i(E_, {}),
      onReady: (me) => void L.slot.attach(me),
      children: /* @__PURE__ */ i(Bv, {
        value: Ie,
        children: [
          /* @__PURE__ */ i(T_, {
            registered: {
              locale: L.i18n.initial,
              disabled: L.disabled,
              byHand: L.byHand,
              appState: L.appState
            },
            settings: X,
            yours: L.yourCategories,
            locale: Ts(d, L.i18n.codes, L.i18n.fallback),
            features: c,
            disable: p,
            readOnly: f,
            appState: a
          }),
          /* @__PURE__ */ i(C_, {
            slot: L.slot,
            onReady: z,
            onDocumentChange: B
          }),
          /* @__PURE__ */ i(x1, {
            value: oe,
            children: /* @__PURE__ */ i(l0, {
              locale: d,
              children: /* @__PURE__ */ i(P_, { components: E })
            })
          })
        ]
      })
    })
  });
}
const A_ = /* @__PURE__ */ new Set([
  "src",
  "theme",
  "locale",
  "features",
  "disable",
  "readOnly",
  "fetch",
  "sync",
  "appState"
]), N_ = (e) => A_.has(e), hl = (e) => {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
function na(e, t) {
  return Object.is(e, t) ? !0 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((n, o) => na(n, t[o])) : hl(e) && hl(t) ? [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].every((o) => na(e[o], t[o])) : !1;
}
function L_(e, t) {
  const n = e, o = t;
  return [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(o)])].filter((a) => !na(n[a], o[a]));
}
function I_(e, t) {
  if (!e) return t;
  const n = { ...e };
  for (const [o, r] of Object.entries(t ?? {})) {
    const a = e[o];
    n[o] = a && r && Object.getPrototypeOf(r) === Object.prototype ? { ...a, ...r } : r;
  }
  return n;
}
const Ln = (e) => typeof e == "object" && "kind" in e, R_ = (e) => typeof e == "string" || e instanceof ArrayBuffer || e instanceof Uint8Array || typeof Blob < "u" && e instanceof Blob;
function D_(e) {
  return (typeof e == "string" ? decodeURIComponent(e.split("?")[0].split("/").pop() ?? "") : typeof File < "u" && e instanceof File ? e.name : "").replace(/\.pdf$/i, "") || "Document";
}
const pu = (e) => typeof e == "string" ? e : Ln(e) ? "id" in e && typeof e.id == "string" ? e.id : "document" : typeof File < "u" && e instanceof File ? e.name : "document";
function oa(e, t, n = Promise.resolve()) {
  if (Ln(e))
    return {
      source: async () => (await n, e)
    };
  if (!R_(e))
    return {
      source: async () => {
        throw new An("invalid-input", "documents", "this viewer can't open that document");
      }
    };
  const o = D_(e);
  return typeof e == "string" ? { name: o, source: async () => ({ kind: "url", url: e, id: t }) } : {
    name: o,
    source: async () => {
      const r = e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : new Uint8Array(e);
      if (!sm(r)) throw new An("invalid-input", "documents", `${o} isn't a PDF`);
      return { kind: "bytes", id: t, bytes: r };
    }
  };
}
const $_ = (e) => Object.fromEntries(
  Object.entries(e).filter(([, t]) => t !== void 0)
);
function z_(e, t = (o) => o, n = () => {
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
    if (f === void 0) return oa(p, l(pu(p)));
    const u = oa(p, f);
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
    ...$_(u),
    ...f ? { active: f } : {}
  }));
}
function F_(e, t) {
  if (!t) return e;
  const n = { ...e };
  for (const [o, r] of Object.entries(t)) r !== void 0 && (n[o] = r);
  return n;
}
function B_(e) {
  const t = {}, n = e.getAttribute("src"), o = e.getAttribute("locale"), r = e.getAttribute("theme");
  return n && (t.src = n), o && (t.locale = o), (r === "light" || r === "dark" || r === "system") && (t.theme = r), t;
}
const K_ = '/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-green-600:oklch(62.7% .194 149.214);--color-black:#000;--color-white:#fff;--spacing:4px;--container-sm:384px;--text-xs:12px;--text-xs--line-height:calc(1/.75);--text-sm:14px;--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg:18px;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--tracking-normal:0em;--tracking-wide:.025em;--ease-out:cubic-bezier(0,0,.2,1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-1{inset:calc(var(--spacing)*1)}.inset-2{inset:calc(var(--spacing)*2)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-2{inset-inline:calc(var(--spacing)*2)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.inset-y-1{inset-block:calc(var(--spacing)*1)}.-start-1{inset-inline-start:calc(var(--spacing)*-1)}.start-0{inset-inline-start:calc(var(--spacing)*0)}.start-2{inset-inline-start:calc(var(--spacing)*2)}.-end-1{inset-inline-end:calc(var(--spacing)*-1)}.end-0{inset-inline-end:calc(var(--spacing)*0)}.end-1{inset-inline-end:calc(var(--spacing)*1)}.end-2{inset-inline-end:calc(var(--spacing)*2)}.end-4{inset-inline-end:calc(var(--spacing)*4)}.top-0{top:calc(var(--spacing)*0)}.top-1{top:calc(var(--spacing)*1)}.top-2{top:calc(var(--spacing)*2)}.top-4{top:calc(var(--spacing)*4)}.bottom-16{bottom:calc(var(--spacing)*16)}.isolate{isolation:isolate}.z-10{z-index:10}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[35\\]{z-index:35}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.m-0{margin:calc(var(--spacing)*0)}.my-1{margin-block:calc(var(--spacing)*1)}.-ms-1\\.5{margin-inline-start:calc(var(--spacing)*-1.5)}.ms-1{margin-inline-start:calc(var(--spacing)*1)}.ms-1\\.5{margin-inline-start:calc(var(--spacing)*1.5)}.ms-4{margin-inline-start:calc(var(--spacing)*4)}.me-1\\.5{margin-inline-end:calc(var(--spacing)*1.5)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-2\\.5{margin-top:calc(var(--spacing)*2.5)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-5{margin-top:calc(var(--spacing)*5)}.mt-6{margin-top:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-5{margin-bottom:calc(var(--spacing)*5)}.box-border{box-sizing:border-box}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.h-0{height:calc(var(--spacing)*0)}.h-0\\.5{height:calc(var(--spacing)*.5)}.h-1{height:calc(var(--spacing)*1)}.h-1\\.5{height:calc(var(--spacing)*1.5)}.h-3{height:calc(var(--spacing)*3)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-6{height:calc(var(--spacing)*6)}.h-7{height:calc(var(--spacing)*7)}.h-8{height:calc(var(--spacing)*8)}.h-9{height:calc(var(--spacing)*9)}.h-16{height:calc(var(--spacing)*16)}.h-24{height:calc(var(--spacing)*24)}.h-\\[22px\\]{height:22px}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:calc(var(--spacing)*48)}.max-h-60{max-height:calc(var(--spacing)*60)}.max-h-full{max-height:100%}.min-h-0{min-height:calc(var(--spacing)*0)}.min-h-5{min-height:calc(var(--spacing)*5)}.min-h-11{min-height:calc(var(--spacing)*11)}.w-0\\.5{width:calc(var(--spacing)*.5)}.w-2{width:calc(var(--spacing)*2)}.w-3{width:calc(var(--spacing)*3)}.w-4{width:calc(var(--spacing)*4)}.w-5{width:calc(var(--spacing)*5)}.w-6{width:calc(var(--spacing)*6)}.w-7{width:calc(var(--spacing)*7)}.w-8{width:calc(var(--spacing)*8)}.w-9{width:calc(var(--spacing)*9)}.w-10{width:calc(var(--spacing)*10)}.w-24{width:calc(var(--spacing)*24)}.w-36{width:calc(var(--spacing)*36)}.w-64{width:calc(var(--spacing)*64)}.w-72{width:calc(var(--spacing)*72)}.w-80{width:calc(var(--spacing)*80)}.w-96{width:calc(var(--spacing)*96)}.w-\\[24rem\\]{width:384px}.w-\\[26rem\\]{width:416px}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.max-w-24{max-width:calc(var(--spacing)*24)}.max-w-64{max-width:calc(var(--spacing)*64)}.max-w-\\[16rem\\]{max-width:256px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[calc\\(100\\%-1rem\\)\\]{max-width:calc(100% - 16px)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 32px)}.max-w-full{max-width:100%}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-8{min-width:calc(var(--spacing)*8)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-52{min-width:calc(var(--spacing)*52)}.min-w-56{min-width:calc(var(--spacing)*56)}.min-w-\\[120px\\]{min-width:120px}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.rotate-90{rotate:90deg}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-col-resize{cursor:col-resize}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-pan-x{--tw-pan-x:pan-x;touch-action:var(--tw-pan-x,)var(--tw-pan-y,)var(--tw-pinch-zoom,)}.touch-manipulation{touch-action:manipulation}.touch-none{touch-action:none}.resize{resize:both}.resize-none{resize:none}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-\\[2fr_1fr\\]{grid-template-columns:2fr 1fr}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-nowrap{flex-wrap:nowrap}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-2\\.5{gap:calc(var(--spacing)*2.5)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-x-1{column-gap:calc(var(--spacing)*1)}.gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}.gap-x-4{column-gap:calc(var(--spacing)*4)}.gap-y-0\\.5{row-gap:calc(var(--spacing)*.5)}.gap-y-2{row-gap:calc(var(--spacing)*2)}.gap-y-3{row-gap:calc(var(--spacing)*3)}.self-center{align-self:center}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-clip{overflow:clip}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:calc(var(--epdf-radius)*4/3)}.rounded-md{border-radius:var(--epdf-radius)}.rounded-none{border-radius:0}.rounded-sm{border-radius:calc(var(--epdf-radius)*2/3)}.rounded-xl{border-radius:calc(var(--epdf-radius)*2)}.rounded-xs{border-radius:calc(var(--epdf-radius)/2)}.rounded-t-2xl{border-top-left-radius:calc(var(--epdf-radius)*8/3);border-top-right-radius:calc(var(--epdf-radius)*8/3)}.rounded-t-lg{border-top-left-radius:calc(var(--epdf-radius)*4/3);border-top-right-radius:calc(var(--epdf-radius)*4/3)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-s-2{border-inline-start-style:var(--tw-border-style);border-inline-start-width:2px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-none{--tw-border-style:none;border-style:none}.border-accent{border-color:var(--epdf-accent)}.border-border,.border-border-strong{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-strong{border-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.border-border-subtle{border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.border-border-subtle{border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.border-red-400{border-color:var(--color-red-400)}.border-red-500\\/40{border-color:#fb2c3666}@supports (color:color-mix(in lab,red,red)){.border-red-500\\/40{border-color:color-mix(in oklab,var(--color-red-500)40%,transparent)}}.border-transparent{border-color:#0000}.border-t-accent{border-top-color:var(--epdf-accent)}.border-b-accent{border-bottom-color:var(--epdf-accent)}.border-b-transparent{border-bottom-color:#0000}.bg-accent,.bg-accent-active{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent-active{background-color:color-mix(in srgb,var(--epdf-accent)65%,black)}}.bg-accent-light,.bg-accent-light\\/60{background-color:var(--embedpdf-accent-tint)}@supports (color:color-mix(in lab,red,red)){.bg-accent-light\\/60{background-color:color-mix(in oklab,var(--embedpdf-accent-tint)60%,transparent)}}.bg-accent\\/10{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.bg-accent\\/10{background-color:color-mix(in oklab,var(--epdf-accent)10%,transparent)}}.bg-app{background-color:var(--epdf-background)}.bg-black\\/30{background-color:#0000004d}@supports (color:color-mix(in lab,red,red)){.bg-black\\/30{background-color:color-mix(in oklab,var(--color-black)30%,transparent)}}.bg-black\\/80{background-color:#000c}@supports (color:color-mix(in lab,red,red)){.bg-black\\/80{background-color:color-mix(in oklab,var(--color-black)80%,transparent)}}.bg-border,.bg-border-strong{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-strong{background-color:color-mix(in srgb,var(--epdf-border)75%,var(--epdf-text))}}.bg-border-subtle{background-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.bg-border-subtle{background-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.bg-elevated,.bg-elevated\\/95{background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.bg-elevated\\/95{background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.bg-hover{background-color:var(--epdf-hover)}.bg-red-500\\/10{background-color:#fb2c361a}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}}.bg-red-600{background-color:var(--color-red-600)}.bg-selected{background-color:var(--embedpdf-accent-tint)}.bg-surface,.bg-surface-alt{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface-alt{background-color:color-mix(in srgb,var(--epdf-surface),var(--epdf-text)6%)}}.bg-surface\\/60{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/60{background-color:color-mix(in oklab,var(--epdf-surface)60%,transparent)}}.bg-surface\\/80{background-color:var(--epdf-surface)}@supports (color:color-mix(in lab,red,red)){.bg-surface\\/80{background-color:color-mix(in oklab,var(--epdf-surface)80%,transparent)}}.bg-tooltip{background-color:var(--epdf-tooltip)}.bg-transparent{background-color:#0000}.object-contain{object-fit:contain}.p-0{padding:calc(var(--spacing)*0)}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-5{padding:calc(var(--spacing)*5)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.p-\\[5px\\]{padding:5px}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.py-4{padding-block:calc(var(--spacing)*4)}.py-8{padding-block:calc(var(--spacing)*8)}.py-10{padding-block:calc(var(--spacing)*10)}.ps-2{padding-inline-start:calc(var(--spacing)*2)}.ps-2\\.5{padding-inline-start:calc(var(--spacing)*2.5)}.ps-3{padding-inline-start:calc(var(--spacing)*3)}.ps-7{padding-inline-start:calc(var(--spacing)*7)}.ps-8{padding-inline-start:calc(var(--spacing)*8)}.pe-1{padding-inline-end:calc(var(--spacing)*1)}.pe-2{padding-inline-end:calc(var(--spacing)*2)}.pe-2\\.5{padding-inline-end:calc(var(--spacing)*2.5)}.pe-7{padding-inline-end:calc(var(--spacing)*7)}.pe-9{padding-inline-end:calc(var(--spacing)*9)}.pt-1\\.5{padding-top:calc(var(--spacing)*1.5)}.pt-2{padding-top:calc(var(--spacing)*2)}.pt-3{padding-top:calc(var(--spacing)*3)}.pt-4{padding-top:calc(var(--spacing)*4)}.pr-2{padding-right:calc(var(--spacing)*2)}.pb-0{padding-bottom:calc(var(--spacing)*0)}.pb-1{padding-bottom:calc(var(--spacing)*1)}.pb-1\\.5{padding-bottom:calc(var(--spacing)*1.5)}.pb-3{padding-bottom:calc(var(--spacing)*3)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-end{text-align:end}.text-left{text-align:left}.text-start{text-align:start}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-8{--tw-leading:calc(var(--spacing)*8);line-height:calc(var(--spacing)*8)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-normal{--tw-tracking:var(--tracking-normal);letter-spacing:var(--tracking-normal)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent{color:var(--epdf-accent)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-fg{color:var(--epdf-text)}.text-fg-disabled{color:var(--epdf-text-muted)}@supports (color:color-mix(in lab,red,red)){.text-fg-disabled{color:color-mix(in srgb,var(--epdf-text-muted)60%,var(--epdf-surface))}}.text-fg-muted{color:var(--epdf-text-muted)}.text-fg-secondary{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.text-fg-secondary{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.text-green-600{color:var(--color-green-600)}.text-on-accent{color:var(--epdf-surface)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-tooltip-fg{color:var(--epdf-tooltip-text)}.text-white{color:var(--color-white)}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.accent-accent{accent-color:var(--epdf-accent)}.opacity-0{opacity:0}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-accent{--tw-ring-color:var(--epdf-accent)}.ring-accent-light{--tw-ring-color:var(--embedpdf-accent-tint)}.ring-accent\\/40{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/40{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.ring-accent\\/60{--tw-ring-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.ring-accent\\/60{--tw-ring-color:color-mix(in oklab,var(--epdf-accent)60%,transparent)}}.ring-offset-1{--tw-ring-offset-width:1px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.\\!outline{outline-style:var(--tw-outline-style)!important;outline-width:1px!important}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-offset-2{outline-offset:2px}.outline-accent{outline-color:var(--epdf-accent)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,)}.transition-\\[translate\\,height\\]{transition-property:translate,height;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[translate\\]{transition-property:translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[font-variant-emoji\\:text\\]{font-variant-emoji:text}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){.group-hover\\:opacity-100:is(:where(.group):hover *),.group-hover\\/body\\:opacity-100:is(:where(.group\\/body):hover *){opacity:1}}.peer-checked\\:opacity-100:is(:where(.peer):checked~*){opacity:1}.selection\\:underline ::selection{text-decoration-line:underline}.selection\\:underline::selection{text-decoration-line:underline}.placeholder\\:text-fg-muted::placeholder{color:var(--epdf-text-muted)}.first\\:mt-0:first-child{margin-top:calc(var(--spacing)*0)}.open\\:flex:is([open],:popover-open,:open){display:flex}.open\\:grid:is([open],:popover-open,:open){display:grid}.open\\:flex-col:is([open],:popover-open,:open){flex-direction:column}.open\\:justify-end:is([open],:popover-open,:open){justify-content:flex-end}.checked\\:border-accent:checked{border-color:var(--epdf-accent)}.checked\\:bg-accent:checked{background-color:var(--epdf-accent)}.focus-within\\:opacity-100:focus-within{opacity:1}@media(hover:hover){.hover\\:border-border:hover{border-color:var(--epdf-border)}.hover\\:border-b-accent:hover{border-bottom-color:var(--epdf-accent)}.hover\\:border-b-fg-muted:hover{border-bottom-color:var(--epdf-text-muted)}.hover\\:bg-accent:hover,.hover\\:bg-accent-hover:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent-hover:hover{background-color:color-mix(in srgb,var(--epdf-accent)80%,black)}}.hover\\:bg-accent\\/20:hover{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-accent\\/20:hover{background-color:color-mix(in oklab,var(--epdf-accent)20%,transparent)}}.hover\\:bg-hover:hover{background-color:var(--epdf-hover)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-transparent:hover{background-color:#0000}.hover\\:text-fg:hover,.hover\\:text-fg-secondary:hover{color:var(--epdf-text)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-fg-secondary:hover{color:color-mix(in srgb,var(--epdf-text)65%,var(--epdf-text-muted))}}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-0:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-accent:hover{--tw-ring-color:var(--epdf-accent)}}.focus\\:border-accent:focus{border-color:var(--epdf-accent)}.focus\\:border-red-400:focus{border-color:var(--color-red-400)}.focus\\:opacity-100:focus{opacity:1}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-accent:focus{--tw-ring-color:var(--epdf-accent)}.focus\\:ring-red-400:focus{--tw-ring-color:var(--color-red-400)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-accent\\/40:focus-visible{background-color:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-accent\\/40:focus-visible{background-color:color-mix(in oklab,var(--epdf-accent)40%,transparent)}}.focus-visible\\:bg-hover:focus-visible{background-color:var(--epdf-hover)}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-accent:focus-visible{--tw-ring-color:var(--epdf-accent)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset:inset}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}:where([data-dragging]) .in-data-dragging\\:transition-none{transition-property:none}.aria-disabled\\:cursor-not-allowed[aria-disabled=true]{cursor:not-allowed}.aria-disabled\\:opacity-40[aria-disabled=true]{opacity:.4}@media(hover:hover){.aria-disabled\\:hover\\:bg-transparent[aria-disabled=true]:hover{background-color:#0000}}.aria-\\[invalid\\=true\\]\\:border-red-600[aria-invalid=true]{border-color:var(--color-red-600)}@media(prefers-reduced-motion:no-preference){.motion-safe\\:animate-spin{animation:var(--animate-spin)}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}.rtl\\:origin-top-right:where(:dir(rtl),[dir=rtl],[dir=rtl] *){transform-origin:100% 0}.rtl\\:-scale-x-100:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-scale-x: -100% ;scale:var(--tw-scale-x)var(--tw-scale-y)}.rtl\\:-rotate-90:where(:dir(rtl),[dir=rtl],[dir=rtl] *){rotate:-90deg}@starting-style{.starting\\:-translate-x-full{--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-x-full{--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:translate-y-full{--tw-translate-y:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.starting\\:opacity-0{opacity:0}}@starting-style{.rtl\\:starting\\:-translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@starting-style{.rtl\\:starting\\:translate-x-full:where(:dir(rtl),[dir=rtl],[dir=rtl] *){--tw-translate-x:100%;translate:var(--tw-translate-x)var(--tw-translate-y)}}@media(forced-colors:active){.forced-colors\\:outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.forced-colors\\:-outline-offset-2{outline-offset:-2px}.forced-colors\\:outline-solid{--tw-outline-style:solid;outline-style:solid}}.float-pill\\:pointer-events-auto>div:has(>[data-epdf-toolbar-item]:not(:empty)){pointer-events:auto}.float-pill\\:rounded-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-radius:calc(var(--epdf-radius)*4/3)}.float-pill\\:border>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-style:var(--tw-border-style);border-width:1px}.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:var(--epdf-border)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:border-border-subtle>div:has(>[data-epdf-toolbar-item]:not(:empty)){border-color:color-mix(in srgb,var(--epdf-border)50%,var(--epdf-surface))}}.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:var(--epdf-surface-raised)}@supports (color:color-mix(in lab,red,red)){.float-pill\\:bg-elevated\\/95>div:has(>[data-epdf-toolbar-item]:not(:empty)){background-color:color-mix(in oklab,var(--epdf-surface-raised)95%,transparent)}}.float-pill\\:p-0\\.5>div:has(>[data-epdf-toolbar-item]:not(:empty)){padding:calc(var(--spacing)*.5)}.float-pill\\:shadow-lg>div:has(>[data-epdf-toolbar-item]:not(:empty)){--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:host{--embedpdf-host-accent:var(--epdf-accent);--embedpdf-host-background:var(--epdf-background);--embedpdf-host-surface:var(--epdf-surface);--embedpdf-host-surface-raised:var(--epdf-surface-raised);--embedpdf-host-text:var(--epdf-text);--embedpdf-host-text-muted:var(--epdf-text-muted);--embedpdf-host-border:var(--epdf-border);--embedpdf-host-hover:var(--epdf-hover);--embedpdf-host-canvas:var(--epdf-canvas);--embedpdf-host-page-background:var(--epdf-page-background);--embedpdf-host-page-shadow:var(--epdf-page-shadow);--embedpdf-host-tooltip:var(--epdf-tooltip);--embedpdf-host-tooltip-text:var(--epdf-tooltip-text);--embedpdf-host-radius:var(--epdf-radius);--embedpdf-host-font:var(--epdf-font);--embedpdf-host-scrollbar-thumb:var(--epdf-scrollbar-thumb);--embedpdf-host-toolbar-surface:var(--epdf-toolbar-surface);--embedpdf-host-toolbar-border:var(--epdf-toolbar-border);--embedpdf-host-toolbar-active:var(--epdf-toolbar-active)}:root,[data-embedpdf-root]{--epdf-accent:var(--embedpdf-host-accent,#3b82f6);--epdf-background:var(--embedpdf-host-background,#f3f4f6);--epdf-surface:var(--embedpdf-host-surface,#fff);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#fff);--epdf-text:var(--embedpdf-host-text,#111827);--epdf-text-muted:var(--embedpdf-host-text-muted,#6b7280);--epdf-border:var(--embedpdf-host-border,#d1d5db);--epdf-hover:var(--embedpdf-host-hover,#f3f4f6);--epdf-canvas:var(--embedpdf-host-canvas,#f3f4f6);--epdf-page-background:var(--embedpdf-host-page-background,#fff);--epdf-page-shadow:var(--embedpdf-host-page-shadow,0 6px 18px #0000002e);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-radius:var(--embedpdf-host-radius,6px);--epdf-font:var(--embedpdf-host-font,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)35%,transparent))}}:root,[data-embedpdf-root]{--epdf-toolbar-surface:var(--embedpdf-host-toolbar-surface,var(--epdf-surface-raised));--epdf-toolbar-border:var(--embedpdf-host-toolbar-border,var(--epdf-border));--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,var(--epdf-hover))}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--epdf-toolbar-active:var(--embedpdf-host-toolbar-active,color-mix(in srgb,var(--epdf-hover)90%,var(--epdf-text)))}}:root,[data-embedpdf-root]{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){:root,[data-embedpdf-root]{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)8%,var(--epdf-surface))}}.dark{--epdf-accent:var(--embedpdf-host-accent,#60a5fa);--epdf-background:var(--embedpdf-host-background,#111827);--epdf-surface:var(--embedpdf-host-surface,#1f2937);--epdf-surface-raised:var(--embedpdf-host-surface-raised,#1f2937);--epdf-text:var(--embedpdf-host-text,#f9fafb);--epdf-text-muted:var(--embedpdf-host-text-muted,#9ca3af);--epdf-border:var(--embedpdf-host-border,#4b5563);--epdf-hover:var(--embedpdf-host-hover,#374151);--epdf-canvas:var(--embedpdf-host-canvas,#0d1117);--epdf-tooltip:var(--embedpdf-host-tooltip,var(--epdf-text));--epdf-tooltip-text:var(--embedpdf-host-tooltip-text,var(--epdf-surface));--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,var(--epdf-text))}@supports (color:color-mix(in lab,red,red)){.dark{--epdf-scrollbar-thumb:var(--embedpdf-host-scrollbar-thumb,color-mix(in srgb,var(--epdf-text)28%,transparent))}}.dark{--embedpdf-accent-tint:var(--epdf-accent)}@supports (color:color-mix(in lab,red,red)){.dark{--embedpdf-accent-tint:color-mix(in srgb,var(--epdf-accent)25%,var(--epdf-surface))}}html,body,#root{height:100%;margin:0}body{font-family:var(--epdf-font);color:var(--epdf-text);background:var(--epdf-background)}[data-measure-layer]{pointer-events:none}[data-embedpdf-scrollbar-thumb]{transition:background .15s}[data-embedpdf-scrollbar-thumb]:hover,[data-embedpdf-scrollbar][data-dragging] [data-embedpdf-scrollbar-thumb]{background:var(--epdf-text-muted)}[data-epdf-fills-window]:popover-open{border:0;width:auto;max-width:none;height:auto;max-height:none;margin:0;padding:0;position:fixed;inset:0}[data-touch] [role=toolbar] button,[data-touch] [role=tab],[data-touch] [data-epdf-panel-header] button,[data-touch] [role=menu] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox]){min-height:44px}[data-touch] [role=toolbar] button,[data-touch] [data-epdf-panel-header] button{min-width:44px}[data-touch] :is(input,textarea,select){font-size:16px}[data-float] [data-bar]{transition:opacity .15s}[data-float] [data-idle-hidden]{opacity:0;transition:opacity .5s}[data-idle-hidden] *{pointer-events:none}@media(prefers-reduced-motion:reduce){[data-float] [data-bar]{transition:none}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}';
function lr(e) {
  const t = new CSSStyleSheet();
  return t.replaceSync(e), t;
}
let gl = null;
function fu() {
  return gl ?? (gl = lr(K_)), gl;
}
const Rr = Symbol.for("@embedpdf/viewer/placed-components");
function ra(e) {
  const t = e;
  return t[Rr] || Object.defineProperty(t, Rr, { value: M2() }), t[Rr];
}
function j_(e) {
  for (let t = e.parentNode; t; )
    if (t instanceof ShadowRoot) t = t.host;
    else {
      if (t instanceof Element && t.localName === "embedpdf-viewer") return t;
      t = t.parentNode;
    }
  return null;
}
const H_ = ":host{display:inline-flex;vertical-align:middle}:host([hidden]){display:none}";
let bl = null;
const U_ = () => (bl ?? (bl = [fu(), lr(H_)]), bl), mu = typeof HTMLElement > "u" ? class {
} : HTMLElement, De = (e, t) => e.getAttribute(t);
function Qe(e, t, n) {
  n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
const hi = (e) => e.hasAttribute("active"), hu = (e, t) => {
  e.toggleAttribute("active", !!t);
};
var lt, _t;
class gi extends mu {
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
    I(this, _t) || (le(this, _t, this.attachShadow({ mode: "open", delegatesFocus: this.focusable })), I(this, _t).adoptedStyleSheets = U_()), this.focusable && !this.hasAttribute("tabindex") && (this.tabIndex = 0), le(this, lt, j_(this)), this.changed();
  }
  disconnectedCallback() {
    I(this, lt) && ra(I(this, lt)).remove(this), le(this, lt, null);
  }
  attributeChangedCallback() {
    this.changed();
  }
  /** Tells the viewer what this element says now. */
  changed() {
    I(this, lt) && I(this, _t) && ra(I(this, lt)).place(this.describe(I(this, _t)));
  }
}
lt = new WeakMap(), _t = new WeakMap();
const bi = class bi extends gi {
  /** The command it is, by id. */
  get command() {
    return De(this, "command");
  }
  set command(t) {
    Qe(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(t) {
    Qe(this, "icon", t);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return De(this, "label");
  }
  set label(t) {
    Qe(this, "label", t);
  }
  /** Shown pressed: the `active` attribute, there or not. */
  get active() {
    return hi(this);
  }
  set active(t) {
    hu(this, t);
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
bi.observedAttributes = ["command", "icon", "label", "active"];
let aa = bi;
class G_ extends mu {
  /** The command it is, by id. */
  get command() {
    return De(this, "command");
  }
  set command(t) {
    Qe(this, "command", t);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(t) {
    Qe(this, "icon", t);
  }
  /** Shown checked: the `active` attribute, there or not. */
  get active() {
    return hi(this);
  }
  set active(t) {
    hu(this, t);
  }
}
var en;
const vi = class vi extends gi {
  constructor() {
    super(...arguments);
    he(this, en, null);
  }
  /** Its icon, by name: the viewer's or one of yours. */
  get icon() {
    return De(this, "icon");
  }
  set icon(n) {
    Qe(this, "icon", n);
  }
  /** Its name, for its tooltip and screen readers. */
  get label() {
    return De(this, "label");
  }
  set label(n) {
    Qe(this, "label", n);
  }
  connectedCallback() {
    I(this, en) ?? le(this, en, new MutationObserver(() => this.changed())), I(this, en).observe(this, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["command", "icon", "active"]
    }), super.connectedCallback();
  }
  disconnectedCallback() {
    I(this, en)?.disconnect(), super.disconnectedCallback();
  }
  describe(n) {
    const o = [...this.children].filter((r) => r.localName === "epdf-menu-item").map(
      (r) => ({
        command: De(r, "command"),
        icon: De(r, "icon"),
        label: r.textContent?.trim() ?? "",
        active: hi(r),
        select: () => r.dispatchEvent(new CustomEvent("select", { bubbles: !0 }))
      })
    );
    return { kind: "menu", host: this, root: n, icon: this.icon, label: this.label, items: o };
  }
};
en = new WeakMap(), vi.observedAttributes = ["icon", "label"];
let ia = vi;
const wi = class wi extends gi {
  get focusable() {
    return !1;
  }
  /** The icon, by name: the viewer's or one of yours. */
  get name() {
    return De(this, "name");
  }
  set name(t) {
    Qe(this, "name", t);
  }
  /** Its width and height in px; null for a toolbar button's. */
  get size() {
    const t = Number.parseFloat(De(this, "size") ?? "");
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  set size(t) {
    Qe(this, "size", t == null ? null : String(t));
  }
  /** What it shows, for screen readers; without one, they skip it. */
  get label() {
    return De(this, "label");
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
let sa = wi;
if (typeof customElements < "u") {
  const e = [
    ["epdf-button", aa],
    ["epdf-menu", ia],
    ["epdf-menu-item", G_],
    ["epdf-icon", sa]
  ];
  for (const [t, n] of e)
    customElements.get(t) || customElements.define(t, n);
}
const gu = "data-embedpdf-root", la = `[${gu}]`, W_ = `:host{display:block;height:100%}${la}{all:initial;visibility:inherit;pointer-events:inherit;display:block;position:relative;isolation:isolate;contain:layout;box-sizing:border-box;height:100%;font-family:var(--epdf-font);font-size:16px;line-height:1.5;color:var(--epdf-text);color-scheme:light;tab-size:4;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent}${la}.dark{color-scheme:dark}`;
let vl = null;
const V_ = () => (vl ?? (vl = [lr(W_), fu()]), vl);
function q_(e) {
  const t = e.engine;
  if (typeof t == "function") return { engine: t };
  if (t && typeof t.open == "function") return { engine: t };
  const n = Io.defaultEngineProvider;
  if (!n)
    throw new Error(
      "[embedpdf] no engine: this build has no default engine. Pass one in the config (`engine: () => yourEngine()`), or import '@embedpdf/viewer' (which bundles the bundled local engine) instead of '@embedpdf/viewer/core'."
    );
  return n(t);
}
function Y_(e) {
  try {
    for (const t of e.commands ?? [])
      t.icon && !(t.icon in ed) && !(e.icons && t.icon in e.icons) && console.warn(`[embedpdf] command "${t.id}": unknown icon "${t.icon}"`);
  } catch (t) {
    console.warn("[embedpdf] invalid config:", t);
  }
}
const X_ = typeof HTMLElement > "u" ? class {
} : HTMLElement, Z_ = [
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
], J_ = "data-epdf-wrapped";
var Rt, xt, je, Re, Ve, In, Rn, ct, Dt, kt, $t, Ro, Dn, q, Ge, ca, bu, da, Do, $o, zo, ua, vu, wu, pa, wo;
const Fo = class Fo extends X_ {
  constructor() {
    super(...arguments);
    he(this, q);
    he(this, Rt, null);
    he(this, xt, null);
    he(this, je, null);
    /** The config the running viewer shows, and the props it renders with. */
    he(this, Re, null);
    he(this, Ve, null);
    /** What the running viewer's door makes of a `src` (`DoorEngine.sourceOf`). */
    he(this, In, (n) => n);
    /** Whether the running viewer's door keeps a document open under a new `src` (`DoorEngine.follows`). */
    he(this, Rn);
    he(this, ct, null);
    he(this, Dt, null);
    /** A changed `src` waits for the end of the task that changed it. */
    he(this, kt, !1);
    /** The ids of `src` documents still closing, which a new one must not take. */
    he(this, $t, /* @__PURE__ */ new Set());
    /**
     * How the viewer downloads a URL: the shown config's `fetch`, read at each download, so a new
     * one needs no new viewer.
     */
    he(this, Ro, (n, o) => (I(this, Re)?.fetch ?? globalThis.fetch)(n, o));
    /**
     * The `sync` the viewer gets for the config's: one connection per order, whose `connect` is
     * the latest one given, so a connection written again at every render is no change to the
     * viewer.
     */
    he(this, Dn, Il());
    /** The viewer is live: `src` opens, then `epdf:ready` and the config's `onReady` say so. */
    he(this, Do, (n) => {
      le(this, ct, n), pe(this, q, ua).call(this), this.dispatchEvent(new CustomEvent("epdf:ready", { detail: { viewer: n } })), I(this, Re)?.onReady?.(n);
    });
    /** The active document changed: `epdf:documentchange` and the config's `onDocumentChange`. */
    he(this, $o, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:documentchange", { detail: { documentId: n } })), I(this, Re)?.onDocumentChange?.(n);
    });
    /** The user resized a panel: `epdf:panelresize` and the config's `onPanelResize`. */
    he(this, zo, (n) => {
      this.dispatchEvent(new CustomEvent("epdf:panelresize", { detail: n })), I(this, Re)?.onPanelResize?.(n);
    });
  }
  /**
   * The config, over the declarative attributes. Set on a running viewer, the
   * live keys change in place and any other change builds a new viewer.
   */
  set config(n) {
    le(this, Rt, n), pe(this, q, ca).call(this);
  }
  get config() {
    return F_(B_(this), I(this, Rt));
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
    return I(this, ct);
  }
  connectedCallback() {
    for (const n of Z_) {
      if (!Object.prototype.hasOwnProperty.call(this, n)) continue;
      const o = Reflect.get(this, n);
      Reflect.deleteProperty(this, n), Reflect.set(this, n, o);
    }
    this.hasAttribute(J_) && I(this, Rt) === null || queueMicrotask(() => {
      this.isConnected && !I(this, je) && pe(this, q, wo).call(this);
    });
  }
  disconnectedCallback() {
    pe(this, q, da).call(this);
  }
  attributeChangedCallback() {
    I(this, je) && pe(this, q, ca).call(this);
  }
};
Rt = new WeakMap(), xt = new WeakMap(), je = new WeakMap(), Re = new WeakMap(), Ve = new WeakMap(), In = new WeakMap(), Rn = new WeakMap(), ct = new WeakMap(), Dt = new WeakMap(), kt = new WeakMap(), $t = new WeakMap(), Ro = new WeakMap(), Dn = new WeakMap(), q = new WeakSet(), Ge = function(n) {
  this.config = { ...I(this, Rt), ...n };
}, /** Show the current config: in place when only live keys changed, else on a new viewer. */
ca = function() {
  if (!this.isConnected) return;
  const n = I(this, Re);
  if (!I(this, je) || !n) {
    pe(this, q, wo).call(this);
    return;
  }
  const o = this.config, r = L_(n, o);
  if (r.length === 0) return;
  if (!r.every(N_)) {
    pe(this, q, wo).call(this);
    return;
  }
  le(this, Re, o), r.includes("theme") && pe(this, q, pa).call(this, o.theme);
  const a = I(this, Dn).call(this, o.sync), s = (l) => l === "src" || l === "fetch" || l === "sync" && a === I(this, Ve).sync;
  if (!r.every(s)) {
    const { theme: l, locale: d, features: c, disable: p, readOnly: f, appState: u } = o;
    le(this, Ve, { ...I(this, Ve), theme: l, locale: d, features: c, disable: p, readOnly: f, sync: a, appState: u }), I(this, je).render(Ae(ml, I(this, Ve)));
  }
  r.includes("src") && pe(this, q, bu).call(this);
}, /**
 * Show `src` once the changes made in this task are in. A wrapper sets the element's keys one
 * by one, `src` among them, and its document opens with what was set with it.
 */
bu = function() {
  I(this, kt) || (le(this, kt, !0), queueMicrotask(() => {
    I(this, kt) && pe(this, q, ua).call(this);
  }));
}, da = function() {
  le(this, ct, null), le(this, kt, !1), le(this, Dt, null), I(this, $t).clear(), le(this, Re, null), le(this, Ve, null), I(this, je)?.unmount(), le(this, je, null);
}, Do = new WeakMap(), $o = new WeakMap(), zo = new WeakMap(), /**
 * Open the document `src` names in the place of the one the previous `src` opened, which
 * closes. `documents` takes over from `src` when the config has them.
 */
ua = function() {
  var p;
  le(this, kt, !1);
  const n = I(this, ct), o = I(this, Re);
  if (!n || !o || o.documents) return;
  const { documents: r } = n, a = I(this, Dt);
  if (a && o.src != null && ((p = I(this, Rn)) != null && p.call(this, a.input, o.src))) return;
  le(this, Dt, null);
  const s = a && r.has(a.id) ? a.id : a?.reserved, l = s ? r.getOrder().indexOf(s) : -1;
  let d = () => {
  };
  const c = new Promise((f) => d = f);
  if (o.src != null && pe(this, q, vu).call(this, o.src, l, a ? c : void 0), a) {
    const f = a.id;
    I(this, $t).add(f);
    const u = /* @__PURE__ */ new Set([a.reserved, f]), m = () => {
      I(this, $t).delete(f), d();
    };
    Promise.all([...u].map((g) => r.close(g))).then(() => a.opened).then((g) => g !== null && !u.has(g) ? r.close(g) : void 0).then(m, m);
  }
}, /** Open `src` as the `src` document, at `position` in the tabs, once `after` settles. */
vu = function(n, o, r) {
  const { documents: a } = I(this, ct), s = I(this, In).call(this, n), l = pe(this, q, wu).call(this, s), { source: d, name: c } = oa(s, l, r), p = new Set(a.getOrder()), f = a.open(d, c !== void 0 ? { name: c } : {}), u = a.getOrder().find((h) => !p.has(h)), m = f.then(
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
  le(this, Dt, g), m.then((h) => {
    h !== null && (g.id = h);
  }), o >= 0 && a.move(u, o);
}, /** The id `src` asks for, or with a number after it while a document still has it. */
wu = function(n) {
  const o = pu(n), r = (s) => I(this, $t).has(s) || !!I(this, ct)?.documents.has(s);
  let a = o;
  for (let s = 2; r(a); s++) a = `${o}#${s}`;
  return a;
}, /** The chrome's sheets, and the theme's tokens after them, so they win over its defaults. */
pa = function(n) {
  const o = rw(n, la);
  this.shadowRoot.adoptedStyleSheets = [...V_(), ...o ? [lr(o)] : []];
}, wo = function() {
  if (!this.shadowRoot) {
    const g = this.attachShadow({ mode: "open" });
    le(this, xt, document.createElement("div")), I(this, xt).setAttribute(gu, ""), g.appendChild(I(this, xt));
  }
  pe(this, q, da).call(this);
  const n = this.config;
  Y_(n);
  const {
    src: o,
    documents: r,
    engine: a,
    theme: s,
    fetch: l,
    sync: d,
    ...c
  } = n;
  pe(this, q, pa).call(this, s), le(this, Re, n);
  const { engine: p, sourceOf: f = (g) => g, follows: u, plugins: m } = q_(n);
  le(this, In, f), le(this, Rn, u), le(this, Ve, {
    engine: p,
    initialDocuments: r && z_(r, f, (g) => console.warn(`[embedpdf] ${g}`)),
    fetch: I(this, Ro),
    sync: I(this, Dn).call(this, d),
    theme: s,
    themeTarget: I(this, xt),
    // The viewer's own components among the children (`<epdf-button>`, `<epdf-menu>`).
    components: ra(this),
    ...c,
    plugins: I_(m, c.plugins),
    // The element's own, which call the config's after its events.
    onReady: I(this, Do),
    onDocumentChange: I(this, $o),
    onPanelResize: I(this, zo)
  }), le(this, je, ng(I(this, xt))), I(this, je).render(Ae(ml, I(this, Ve)));
}, Fo.observedAttributes = ["src", "locale", "theme"], Fo.defaultEngineProvider = null;
let Io = Fo;
typeof customElements < "u" && !customElements.get("embedpdf-viewer") && customElements.define("embedpdf-viewer", Io);
function pk(e) {
  const { target: t, ...n } = e, o = typeof t == "string" ? document.querySelector(t) : t;
  if (!o) throw new Error(`[embedpdf] init: target not found: ${String(t)}`);
  const r = document.createElement("embedpdf-viewer");
  return r.config = n, o.appendChild(r), r;
}
export {
  Vv as $,
  k as A,
  H as B,
  Me as C,
  Vb as D,
  Io as E,
  pt as F,
  rv as G,
  av as H,
  ed as I,
  Oe as J,
  sk as K,
  Ee as L,
  ir as M,
  tk as N,
  kb as O,
  G as P,
  oi as Q,
  ov as R,
  D as S,
  gd as T,
  Sb as U,
  xe as V,
  nr as W,
  Ug as X,
  gb as Y,
  de as Z,
  ee as _,
  aa as a,
  se as a0,
  Fa as a1,
  Qc as a2,
  _b as a3,
  Ic as a4,
  Co as a5,
  rt as a6,
  vd as a7,
  O0 as a8,
  S0 as a9,
  Da as aA,
  on as aB,
  Zo as aC,
  Po as aD,
  jc as aE,
  P0 as aa,
  xb as ab,
  nk as ac,
  ik as ad,
  rk as ae,
  ok as af,
  eo as ag,
  Xx as ah,
  Hg as ai,
  ck as aj,
  lk as ak,
  Vr as al,
  nt as am,
  R as an,
  Zx as ao,
  Oc as ap,
  bg as aq,
  ss as ar,
  Mv as as,
  Ne as at,
  tt as au,
  dk as av,
  Qo as aw,
  cw as ax,
  Jo as ay,
  Sv as az,
  sa as b,
  ia as c,
  G_ as d,
  Ss as e,
  Nv as f,
  ut as g,
  mb as h,
  pk as i,
  Jx as j,
  C as k,
  i as l,
  J as m,
  ye as n,
  gw as o,
  N0 as p,
  F as q,
  ze as r,
  uk as s,
  fw as t,
  te as u,
  T as v,
  ak as w,
  Xg as x,
  Qx as y,
  ek as z
};
//# sourceMappingURL=init-WPfMlir7.js.map

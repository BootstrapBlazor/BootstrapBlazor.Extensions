var Rt = Object.defineProperty;
var Ot = (e, t, n) => t in e ? Rt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var N = (e, t, n) => Ot(e, typeof t != "symbol" ? t + "" : t, n);
import { b7 as M, by as et, C as q, bz as $t, b8 as he, t as L, b9 as $, bA as R, bB as O, bg as Se, bC as Dt, bD as Et, bE as Pt, b6 as Ae, bF as Bt, bG as D, bd as k, bH as Vt, bI as z, bJ as I, bK as Nt, bL as Ut, bM as Kt, bN as Mt, bO as Lt, bP as Ft, bQ as jt, bR as _t, bS as qt, bT as zt, bU as Ht, bV as Wt, bW as Gt, bX as B, bY as Yt, bZ as Re, b_ as Oe, b$ as Xt, c0 as Qt, c1 as Jt, f as ne, c2 as Zt, c3 as en, c4 as tn, c5 as nn, c6 as sn, c7 as rn, O as an, c8 as tt, c9 as on, ca as cn, bs as un, bq as dn, cb as ln, cc as fn } from "./wasm-url-asset-CRJPhqvi.js";
import { aQ as ei, cd as ti, ce as ni, cf as si, cg as ii, ch as ri, ci as ai, cj as oi, ck as ci, cl as ui, cm as di, cn as li, co as fi, cp as hi, cq as mi, cr as gi } from "./wasm-url-asset-CRJPhqvi.js";
import { r as hn, c as mn, v as gn, d as pn, a as nt, b as wn } from "./timestamp-Dn5X0H06.js";
import { d as yn, a as vn, e as $e, r as kn, c as bn } from "./splice-CgmX2oGH.js";
function Ie(e) {
  return new Uint8Array(e.signature.getValue());
}
async function j(e) {
  const t = M();
  let n, s;
  try {
    n = et(e.token, "tst-info", { certificates: e.certificates }), s = hn(n.eContent);
  } catch (h) {
    return { verdict: "unsupported", problem: "unreadable", detail: h instanceof q ? h.message : String(h), info: null, token: null };
  }
  const i = $t(n), r = (h, f, p) => ({ verdict: h, problem: f, detail: p, info: s, token: i }), { stamped: a } = e;
  if (a.kind === "digest" && s.imprintAlgorithm !== a.algorithm)
    return r(
      "invalid",
      "imprint-algorithm",
      `the token stamps a ${s.imprintAlgorithm} digest, not the ${a.algorithm} digest it was given`
    );
  const o = a.kind === "digest" ? a.digest : a.kind === "digest-with" ? await a.digest(s.imprintAlgorithm) : new Uint8Array(
    await t.digest(
      he[s.imprintAlgorithm],
      L(a.bytes)
    )
  );
  if (!$(s.imprint, o))
    return r("invalid", "imprint", "the token's message imprint is not the stamped digest");
  const c = new Uint8Array(
    await t.digest(he[n.digestAlgorithm], L(n.eContent))
  );
  if (!$(c, n.messageDigest))
    return r(
      "invalid",
      "message-digest",
      "the token's message digest does not cover its TSTInfo"
    );
  if (!i)
    return r(
      "unsupported",
      "no-certificate",
      "the token's authority certificate is not carried by the token or by the signature it is in"
    );
  const d = await mn(i);
  if (d === "invalid")
    return r(
      "invalid",
      "binding",
      "the token's certificate binding names another certificate than the one that signed it"
    );
  const u = await gn(i);
  return u === "invalid" ? r("invalid", "signature", "the token signature does not verify") : u === "unsupported" ? r(
    "unsupported",
    "unsupported-algorithm",
    "the token's signature algorithm is not supported"
  ) : d === "absent" ? r(
    "unsupported",
    "no-binding",
    "the token does not bind its authority's certificate, which RFC 3161 requires"
  ) : d === "unsupported" ? r(
    "unsupported",
    "unsupported-algorithm",
    "the token's certificate binding uses a hash that is not supported"
  ) : { verdict: "valid", problem: null, detail: null, info: s, token: i };
}
function _(e, t) {
  return new R(
    O.SignatureRefused,
    `signing refused (${e}): ${t}`,
    { details: { reason: e } }
  );
}
const Sn = 8192, An = 16384, In = 10240, Tn = 64, De = 4096, Q = 4 * 1024 * 1024;
function Cn(e) {
  const { key: t, profile: n, timestampAuthority: s } = e, i = t.kind === "cms" ? Ee(t) : n === "timestamp" ? void 0 : xn(t, n), r = s ? Ee(s) : void 0, a = e.contentsSizeBytes;
  if (t.kind === "raw" && i !== void 0) {
    const u = st(i);
    if (a !== void 0 && i > a)
      throw _(
        "too-large",
        `the key's signature takes up to ${i} bytes and ${a} were asked for: ${u}`
      );
    if (i > Q)
      throw _(
        "too-large",
        `the key's signature takes up to ${i} bytes: ${u}`
      );
  }
  if (a !== void 0) return a;
  const o = s ? An : void 0;
  if (i === void 0) return o;
  const c = s ? i + (r ?? In) + Tn : i, d = Math.min(Q, it(c));
  return d > (o ?? Sn) ? d : o;
}
function st(e) {
  const t = it(e);
  return t > Q ? "that is more than a signature may reserve" : `pass \`contentsSizeBytes: ${t}\``;
}
function it(e) {
  return Math.ceil(e / De) * De;
}
function Ee(e) {
  const t = e.maxCmsBytes;
  if (t !== void 0) {
    if (!Number.isInteger(t) || t < 1 || t > Q)
      throw new R(
        O.InvalidArg,
        `maxCmsBytes must be a whole number of bytes from 1 to ${Q}`,
        { details: { field: "maxCmsBytes" } }
      );
    return t;
  }
}
function xn(e, t) {
  const n = Rn(e);
  if (n !== void 0)
    return pn({
      hash: e.hash,
      profile: t,
      signer: e,
      signatureLength: n,
      signingTime: t === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
    });
}
function Rn(e) {
  const t = e.certificateChain[0];
  if (!t) return;
  const n = Se.fromBER(L(t)).subjectPublicKeyInfo.parsedKey;
  if (n instanceof Dt) {
    const s = n.modulus.valueBlock.valueHexView;
    return s[0] === 0 ? s.byteLength - 1 : s.byteLength;
  }
  if (n instanceof Et) {
    const s = Pt.find(n.namedCurve);
    return s ? s.size * 2 : void 0;
  }
}
async function On(e) {
  const { cms: t, prepared: n, profile: s } = e;
  if (t.byteLength > n.contentsSizeBytes)
    return {
      ok: !1,
      reason: "too-large",
      detail: `the signature is ${t.byteLength} bytes and ${n.contentsSizeBytes} were reserved: ${st(t.byteLength)}`
    };
  if (s === "timestamp") return $n(t, n);
  let i;
  try {
    i = Ae(t);
  } catch (c) {
    return {
      ok: !1,
      reason: "malformed",
      detail: c instanceof q ? c.message : String(c)
    };
  }
  const r = i.parsed;
  if (r.digestAlgorithm !== n.algorithm)
    return {
      ok: !1,
      reason: "algorithm-mismatch",
      detail: `the CMS digests with ${r.digestAlgorithm}, the document was prepared with ${n.algorithm}`
    };
  if (!$(r.messageDigest, n.digest))
    return {
      ok: !1,
      reason: "digest-mismatch",
      detail: "the CMS message digest is not the prepared digest"
    };
  if (s === "cades-b") {
    if (!r.signingCertificateV2)
      return {
        ok: !1,
        reason: "profile-violation",
        detail: "CAdES requires the ESS signing-certificate-v2 attribute"
      };
    if (r.signingTime)
      return {
        ok: !1,
        reason: "profile-violation",
        detail: "PAdES forbids the CMS signing-time attribute"
      };
  }
  const a = await nt(i);
  if (a !== "valid")
    return {
      ok: !1,
      reason: "signature-invalid",
      detail: a === "unsupported" ? "the signature or its certificate binding uses an algorithm that is not supported" : "the signature does not verify"
    };
  const o = Ie(i.signerInfo);
  for (const c of i.timestampTokens) {
    const d = await j({
      token: c,
      stamped: { kind: "bytes", bytes: o },
      certificates: i.certificates
    });
    if (d.verdict === "invalid")
      return {
        ok: !1,
        reason: d.problem === "imprint" ? "digest-mismatch" : "signature-invalid",
        detail: `the signature's timestamp does not belong to it: ${d.detail}`
      };
  }
  return { ok: !0 };
}
async function $n(e, t) {
  const n = await j({
    token: e,
    stamped: { kind: "digest", digest: t.digest, algorithm: t.algorithm }
  });
  if (n.verdict === "valid") return { ok: !0 };
  switch (n.problem) {
    case "unreadable":
      return { ok: !1, reason: "malformed", detail: n.detail };
    case "no-certificate":
      return {
        ok: !1,
        reason: "malformed",
        detail: "the token does not carry its authority's certificate"
      };
    case "imprint-algorithm":
      return {
        ok: !1,
        reason: "algorithm-mismatch",
        detail: `the token stamps a ${n.info.imprintAlgorithm} digest, the document was prepared with ${t.algorithm}`
      };
    case "imprint":
      return {
        ok: !1,
        reason: "digest-mismatch",
        detail: "the token's message imprint is not the prepared digest"
      };
    default:
      return { ok: !1, reason: "signature-invalid", detail: n.detail };
  }
}
const H = 1e3, Pe = 50, Be = 1e3;
class oe extends Error {
}
class ce {
  constructor() {
    N(this, "results", /* @__PURE__ */ new Map());
    N(this, "made", 0);
  }
  /**
   * Does `issuer`'s key verify `certificate`'s signature? Throws {@link SearchLimitReached} when
   * this is a new check and the limit is spent.
   */
  signedBy(t, n) {
    const s = `${Pn(t)}:${En(n)}`;
    let i = this.results.get(s);
    if (!i) {
      if (this.made >= Be)
        throw new oe(
          `more than ${Be} certificate signatures would have to be checked: too many to check`
        );
      this.made++, i = t.verify(n).catch(() => !1), this.results.set(s, i);
    }
    return i;
  }
}
class me {
  constructor(t, n = /* @__PURE__ */ new Set()) {
    N(this, "position", /* @__PURE__ */ new Map());
    N(this, "bySubject", /* @__PURE__ */ new Map());
    N(this, "byKeyIdentifier", /* @__PURE__ */ new Map());
    this.certificates = t, this.anchors = n, t.forEach((s, i) => {
      if (this.position.has(s)) return;
      this.position.set(s, i), ge(this.bySubject, Y(s.subject), s);
      const r = Ke(s);
      r !== null && ge(this.byKeyIdentifier, r, s);
    });
  }
  /** The certificates whose subject is `name`, in the order offered. */
  named(t) {
    return this.bySubject.get(Y(t)) ?? [];
  }
  /** `certificate`, and every offered certificate reached up from it by issuer name. */
  reachedFrom(t) {
    const n = /* @__PURE__ */ new Set([t]), s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const r = Y(i.issuer);
      if (!s.has(r)) {
        s.add(r);
        for (const a of this.bySubject.get(r) ?? []) n.add(a);
      }
    }
    return n;
  }
  /**
   * The certificates that could have issued `certificate`, in the order offered, before any
   * signature is checked. When it names its issuer's key identifier, a certificate that states
   * its own is one when the two agree, whatever its name, and one that states none is one when
   * its subject is the issuer's name. When it names its issuer only by that issuer's own issuer
   * and serial number, none is. Otherwise, one is when its subject is the issuer's name. Throws
   * {@link SearchLimitReached} when the file offers more than {@link MAX_ISSUER_CANDIDATES}.
   */
  couldHaveIssued(t) {
    const n = Bn(t);
    if (n === "issuer-and-serial") return [];
    const s = this.named(t.issuer).filter(
      (a) => n === null || Ke(a) === null
    );
    if (n === null) return this.withinLimit(t, s);
    const i = this.byKeyIdentifier.get(n) ?? [], r = [.../* @__PURE__ */ new Set([...s, ...i])].sort(
      (a, o) => this.position.get(a) - this.position.get(o)
    );
    return this.withinLimit(t, r);
  }
  /**
   * The certificates named as `certificate`'s issuer, in the order offered. Throws
   * {@link SearchLimitReached} when the file offers more than {@link MAX_ISSUER_CANDIDATES}.
   */
  namedAsIssuerOf(t) {
    return this.withinLimit(t, this.named(t.issuer));
  }
  withinLimit(t, n) {
    if (n.filter((i) => !this.anchors.has(i)).length > Pe)
      throw new oe(
        `more than ${Pe} certificates could have issued "${J(t)}": too many to check`
      );
    return n;
  }
}
class ue {
  constructor(t) {
    /** The certificates each one issued, the inverse of `issuers`. */
    N(this, "issued", /* @__PURE__ */ new Map());
    this.issuers = t;
    for (const [n, s] of t)
      for (const i of s) ge(this.issued, i, n);
  }
  /**
   * Every certificate reachable up from `target` among `offered`. Throws
   * {@link SearchLimitReached} when a certificate has more than {@link MAX_ISSUER_CANDIDATES}
   * that could have issued it, or when the checks' limit is spent.
   */
  static async of(t, n, s) {
    const i = /* @__PURE__ */ new Map(), r = [t];
    for (; r.length > 0; ) {
      const a = r.pop();
      if (i.has(a)) continue;
      if (await Te(a, s)) {
        i.set(a, []);
        continue;
      }
      const o = [];
      for (const c of n.couldHaveIssued(a))
        Me(c, a) || await s.signedBy(a, c) && o.push(c);
      i.set(a, o), r.push(...o);
    }
    return new ue(i);
  }
  /**
   * The path from `target` to `anchor`, as each certificate's next one: at every step the first
   * issuer, in the order offered, that is one step closer to the anchor, and the anchor itself
   * for the last step. Empty when no path leads there.
   */
  pathTo(t, n) {
    const s = this.stepsTo(n), i = /* @__PURE__ */ new Map();
    let r = t, a = s.get(r);
    for (; a !== void 0 && a > 0; ) {
      const o = a, c = o === 1 ? n : this.issuers.get(r).find((d) => s.get(d) === o - 1);
      i.set(r, c), r = c, a = o - 1;
    }
    return i;
  }
  /** How many issuers up `anchor` is, for each certificate of the graph that leads to it. */
  stepsTo(t) {
    const n = /* @__PURE__ */ new Map(), s = [...this.issuers.keys()].filter((i) => Me(i, t));
    for (const i of s) n.set(i, 0);
    for (let i = 0; i < s.length; i++) {
      const r = s[i];
      for (const a of this.issued.get(r) ?? [])
        n.has(a) || (n.set(a, n.get(r) + 1), s.push(a));
    }
    return n;
  }
}
async function Te(e, t) {
  return rt(e.issuer, e.subject) && t.signedBy(e, e);
}
function rt(e, t) {
  return Y(e) === Y(t);
}
function J(e) {
  return z(I(e)) ?? "a certificate without a common name";
}
const Dn = new Set(
  [
    Nt,
    Ut,
    Kt,
    Mt,
    Lt,
    Ft,
    jt,
    _t,
    qt,
    zt,
    Ht,
    Wt
  ].map((e) => e.blockName())
), Ve = /* @__PURE__ */ new WeakMap();
function Y(e) {
  let t = Ve.get(e);
  return t === void 0 && (t = JSON.stringify(
    e.typesAndValues.map(
      ({ type: n, value: s }) => Dn.has(s.constructor.blockName()) ? [n, "text", Bt(String(s.valueBlock.value)).normalize("NFC")] : [n, "bytes", D(new Uint8Array(s.valueBeforeDecodeView))]
    )
  ), Ve.set(e, t)), t;
}
const Ne = /* @__PURE__ */ new WeakMap();
function En(e) {
  let t = Ne.get(e);
  return t === void 0 && (t = D(new Uint8Array(e.subjectPublicKeyInfo.toSchema().toBER(!1))), Ne.set(e, t)), t;
}
const Ue = /* @__PURE__ */ new WeakMap();
function Pn(e) {
  let t = Ue.get(e);
  return t === void 0 && (t = D(I(e)), Ue.set(e, t)), t;
}
function Ke(e) {
  const n = e.extensions?.find(
    (s) => s.extnID === k.subjectKeyIdentifier && s.parsedValue
  )?.parsedValue;
  return n ? D(new Uint8Array(n.valueBlock.valueHexView)) : null;
}
function Bn(e) {
  const n = e.extensions?.find(
    (s) => s.extnID === k.authorityKeyIdentifier && s.parsedValue instanceof Vt
  )?.parsedValue;
  return n ? n.keyIdentifier ? D(new Uint8Array(n.keyIdentifier.valueBlock.valueHexView)) : n.authorityCertIssuer ? "issuer-and-serial" : null : null;
}
function Me(e, t) {
  const n = Le(e), s = Le(t);
  if (n.byteLength !== s.byteLength) return !1;
  for (let i = 0; i < n.byteLength; i++) if (n[i] !== s[i]) return !1;
  return !0;
}
function Le(e) {
  return e.tbsView.byteLength === 0 && (e.tbsView = new Uint8Array(e.encodeTBS().toBER())), e.tbsView;
}
function ge(e, t, n) {
  const s = e.get(t);
  s ? s.push(n) : e.set(t, [n]);
}
async function _s(e, t, n = { kind: "now" }) {
  const s = await at(e, t, n, []);
  return {
    status: s.status,
    ...s.reason !== void 0 ? { reason: s.reason } : {},
    ...s.path ? { path: s.path } : {},
    ...s.withoutIssuer && s.paths.length === 0 ? { withoutIssuer: s.withoutIssuer } : {},
    ...s.problem ? { problem: s.problem } : {},
    ...s.trustedThrough ? { trustedThrough: s.trustedThrough } : {},
    gaps: s.gaps
  };
}
async function at(e, t, n, s, i = new ce(), r = {}, a = "signatures") {
  if (!t) return se("no trust anchors configured");
  M();
  let o;
  try {
    o = e instanceof Uint8Array ? Ae(e) : e;
  } catch (d) {
    if (!t.trustAnchors) {
      const u = await Qt(t, a);
      if (u.unconfigured !== null) return se(u.unconfigured);
      if (u.missing.length) return lt(u.missing);
    }
    return pe("other", d.message, []);
  }
  const c = o.signerCertificate;
  return dt({
    target: c,
    candidates: [...o.certificates, ...s],
    trust: t,
    trustCheck: r,
    at: U(n),
    atKind: n.kind,
    use: a,
    checks: i,
    refusal: () => {
      const d = Kn(c);
      return d ? { problem: "not-for-signing", reason: d } : null;
    }
  });
}
async function ot(e) {
  const { token: t, trust: n, genTime: s } = e;
  if (!n) return se("no trust anchors configured");
  M();
  const i = t.signerCertificate, r = e.at ?? { kind: "now" };
  return dt({
    target: i,
    candidates: [...t.certificates, ...e.certificates ?? []],
    trust: n,
    trustCheck: e.trustCheck ?? {},
    at: U(r),
    atKind: r.kind,
    use: "timestamps",
    stampedAt: s,
    checks: e.checks ?? new ce(),
    refusal: () => {
      if (r.kind === "timestamp" && s > U(r))
        return {
          problem: "outside-dates",
          reason: "the token is dated after the proof that covers it"
        };
      const a = Nn(i);
      return a ? { problem: "not-for-timestamping", reason: a } : ut(i, s) ? null : {
        problem: "outside-dates",
        reason: "the token is dated outside its authority certificate's validity"
      };
    }
  });
}
function U(e) {
  return e.kind === "now" ? /* @__PURE__ */ new Date() : new Date(ct(e));
}
function Vn(e) {
  if (e.kind === "now") return { kind: "now" };
  const t = ct(e);
  return { kind: "timestamp", stampedAt: t, genTime: t, tokenVerified: !0 };
}
function ct(e) {
  return e.stampedAt === void 0 ? e.genTime : e.stampedAt;
}
function ut(e, t) {
  return e.notBefore.value <= t && t <= e.notAfter.value;
}
function Nn(e) {
  const t = e.extensions?.find(
    (s) => s.extnID === k.extendedKeyUsage
  );
  if (!t)
    return "the authority's certificate has no extended key usage, so it is not made for timestamping";
  const n = t.parsedValue?.keyPurposes ?? [];
  return n.includes(k.timeStamping) ? n.length > 1 ? "the authority's certificate allows other uses besides timestamping" : t.critical ? null : "the authority's certificate does not mark its timestamping purpose as critical" : "the authority's certificate does not allow timestamping";
}
const Un = [
  k.documentSigning,
  k.adobeAuthenticDocuments,
  k.microsoftDocumentSigning,
  k.emailProtection,
  k.anyExtendedKeyUsage
];
function Kn(e) {
  const t = e.extensions?.find((s) => s.extnID === k.keyUsage);
  if (t) {
    const s = t.parsedValue?.valueBlock.valueHexView;
    if (s === void 0 || s.length === 0 || (s[0] & 192) === 0)
      return "the signer's certificate has a key usage that doesn't allow signing";
  }
  const n = e.extensions?.find(
    (s) => s.extnID === k.extendedKeyUsage
  );
  return n && !(n.parsedValue?.keyPurposes ?? []).some((i) => Un.includes(i)) ? "the signer's certificate has an extended key usage that doesn't include signing documents" : null;
}
const Fe = {
  "none-configured": 0,
  "source-unavailable": 0,
  "source-out-of-date": 0,
  "no-path": 1,
  other: 2,
  "not-for-signing": 2,
  "not-for-timestamping": 2,
  "outside-dates": 3,
  "outside-limits": 4
};
async function dt(e) {
  const { target: t, at: n, use: s, checks: i } = e, r = I(t), a = fe(r, e.candidates);
  if (a.length > H)
    return X(
      `more than ${H} certificates are offered for its path: too many to check`,
      []
    );
  const o = await Jt(e.trust, {
    use: s,
    at: n.toISOString(),
    atKind: e.atKind,
    check: e.trustCheck,
    certificate: r,
    candidates: a.map(I)
  });
  if (o.unconfigured !== null) return se(o.unconfigured);
  const c = [...o.missing], d = o.candidates?.length ? fe(r, [...a, ...qn(o.candidates)]) : a;
  if (d.length > H)
    return X(
      `more than ${H} certificates are offered for its path: too many to check`,
      c
    );
  const u = [];
  for (const S of o.anchors)
    try {
      u.push({ anchor: S, certificate: B(S.certificate) });
    } catch (P) {
      c.push({
        source: S.source,
        reason: "not-understood",
        detail: `an anchor is not a certificate that can be read: ${P.message}`
      });
    }
  const h = [];
  for (const S of o.restrictions ?? [])
    try {
      h.push({
        anchor: S,
        certificate: B(S.certificate)
      });
    } catch (P) {
      c.push({
        source: S.source,
        reason: "not-understood",
        detail: `a certificate it limits paths through can't be read: ${P.message}`
      });
    }
  const f = _e(u), p = h.length ? _e([...u, ...h]) : f, m = u.map(({ certificate: S }) => S), y = new me([...m, ...d]), l = y.reachedFrom(t), g = m.filter((S) => l.has(S)).sort((S, P) => yn(I(S), I(P))), b = new me(
    fe(r, [...d, ...g]),
    new Set(g)
  );
  let w;
  const v = /* @__PURE__ */ new Map(), A = [], E = [];
  try {
    for (const { anchor: S, certificate: P } of u) {
      if (!$(S.certificate, r) && !l.has(P)) continue;
      const Ce = D(S.certificate);
      let V = v.get(Ce);
      if (V || (V = await Mn({
        target: t,
        targetDer: r,
        offered: b,
        anchor: P,
        at: n,
        use: s,
        checks: i,
        graph: () => w ?? (w = ue.of(t, b, i))
      }), v.set(Ce, V)), !V.held) {
        E.push(V);
        continue;
      }
      let G = ee(S, V.chain, s, n) ?? je(p, V.chain, s, n);
      const Z = e.stampedAt;
      if (!G && Z && (f.get(ie(P)).some(
        (xe) => $(xe.certificate, S.certificate) && !ee(xe, V.chain, s, Z)
      ) || (G = ee(S, V.chain, s, Z)), G ?? (G = je(p, V.chain, s, Z))), G) {
        E.push({ held: !1, problem: "outside-limits", reason: G });
        continue;
      }
      A.push({ path: V.path, asked: V.asked, source: S.source });
    }
  } catch (S) {
    if (S instanceof oe) return X(S.message, ze(c));
    throw S;
  }
  const T = ze(c), C = e.refusal?.();
  if (A.length > 0) {
    if (C) return pe(C.problem, C.reason, T, A);
    const S = A.some((P) => P.asked === null);
    return {
      status: "trusted",
      path: A[0].path,
      problem: null,
      trustedThrough: A[0].source,
      gaps: T,
      paths: A,
      ...S ? { withoutIssuer: r } : {}
    };
  }
  const x = E.reduce(
    (S, P) => !S || Fe[P.problem] > Fe[S.problem] ? P : S,
    null
  ), K = !x || x.problem === "no-path" ? Gn(t, new Set(m), y) : null, de = K ? { withoutIssuer: I(K) } : {};
  if (C)
    return {
      ...pe(C.problem, C.reason, T),
      ...s !== "timestamps" ? de : {}
    };
  if (T.length > 0) return { ...lt(T), ...de };
  const le = v.get(D(r));
  return {
    status: "untrusted",
    reason: K && le && !le.held ? le.reason : K ? `no certificate was found that issued "${J(K)}"` : x?.reason ?? "the certificate does not lead to one you trust",
    problem: x?.problem ?? "no-path",
    trustedThrough: null,
    gaps: [],
    paths: [],
    ...de
  };
}
function lt(e) {
  const t = e.every((n) => n.reason === "out-of-date");
  return {
    status: "unknown",
    reason: `nothing that answered vouches for it, and ${e.map(zn).join("; ")}`,
    problem: t ? "source-out-of-date" : "source-unavailable",
    trustedThrough: null,
    gaps: e,
    paths: []
  };
}
function X(e, t = []) {
  return { status: "unknown", reason: e, problem: "other", trustedThrough: null, gaps: t, paths: [] };
}
function se(e) {
  return {
    status: "unknown",
    reason: e,
    problem: "none-configured",
    trustedThrough: null,
    gaps: [],
    paths: []
  };
}
function pe(e, t, n, s = []) {
  return {
    status: "untrusted",
    reason: t,
    problem: e,
    trustedThrough: null,
    gaps: n,
    paths: s
  };
}
async function Mn(e) {
  const { target: t, targetDer: n, anchor: s, at: i, checks: r } = e;
  if (!$(I(s), n)) {
    const o = await e.graph();
    return ft({ target: t, anchor: s, next: o.pathTo(t, s), at: i });
  }
  const a = e.use !== "timestamps";
  return a && !await Te(t, r) ? {
    held: !1,
    problem: "no-path",
    reason: `"${J(t)}" is trusted without the certificate that issued it, so nobody could say whether it was withdrawn: trust its issuer, with this certificate as its signer`
  } : ut(t, i) ? a ? {
    held: !0,
    path: [n, n],
    chain: [t, t],
    asked: [n, n]
  } : {
    held: !0,
    path: [n],
    chain: [t],
    asked: await Ln(t, n, e.offered, r)
  } : {
    held: !1,
    problem: "outside-dates",
    reason: `the ${a ? "signer's" : "authority's"} certificate is not valid at the time it is judged`
  };
}
async function Ln(e, t, n, s) {
  if (await Te(e, s)) return [t];
  for (const i of n.namedAsIssuerOf(e))
    if (await s.signedBy(e, i)) return [t, I(i)];
  return null;
}
function ee(e, t, n, s) {
  const i = `"${e.source.name}"`, r = t[0];
  if (!e.uses.includes(n)) return `${i} is not trusted for ${n}`;
  if (e.signers) {
    const a = I(r);
    if (!e.signers.some((o) => $(o, a)))
      return `${i} vouches only for the certificates it names, and "${J(r)}" is not one of them`;
  }
  return e.policies && !jn(e.policies, e.policiesOn ?? "path", t) ? `"${J(r)}" was not issued under a policy ${i} accepts` : e.periods && !e.periods.some((a) => _n(a, s)) ? `${i} did not count at ${s.toISOString()}` : null;
}
function je(e, t, n, s) {
  const i = ie(t[t.length - 1]);
  for (let r = 0; r < t.length - 1; r++) {
    const a = ie(t[r]);
    if (a === i) continue;
    const o = e.get(a);
    if (!o) continue;
    const c = t.slice(0, r + 1);
    for (const d of o) {
      const u = ee(d, c, n, s);
      if (u) return u;
    }
  }
  return null;
}
function _e(e) {
  const t = /* @__PURE__ */ new Map();
  for (const { anchor: n, certificate: s } of e) {
    const i = ie(s), r = t.get(i);
    r ? r.push(n) : t.set(i, [n]);
  }
  return t;
}
function ie(e) {
  return D(
    new Uint8Array(e.subjectPublicKeyInfo.subjectPublicKey.valueBlock.valueHexView)
  );
}
const Fn = "2.5.29.32.0";
function jn(e, t, n) {
  const s = t === "path" ? n.slice(1, -1) : [];
  return e.some(
    (i) => qe(n[0]).includes(i) && s.every((r) => {
      const a = qe(r);
      return a.includes(i) || a.includes(Fn);
    })
  );
}
function qe(e) {
  return e.extensions?.find(
    (s) => s.extnID === k.certificatePolicies
  )?.parsedValue?.certificatePolicies.map((s) => s.policyIdentifier) ?? [];
}
function _n(e, t) {
  const n = Date.parse(e.from), s = e.until === null ? 1 / 0 : Date.parse(e.until);
  return n <= t.getTime() && t.getTime() < s;
}
function qn(e) {
  const t = [];
  for (const n of e)
    try {
      t.push(B(n));
    } catch {
    }
  return t;
}
function fe(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const i = I(s), r = D(i);
    !$(i, e) && !n.has(r) && n.set(r, s);
  }
  return [...n.values()];
}
function ze(e) {
  const t = /* @__PURE__ */ new Set();
  return e.filter((n) => {
    const s = JSON.stringify([n.source.kind, n.source.name, n.reason, n.detail]);
    return t.has(s) ? !1 : (t.add(s), !0);
  });
}
function zn(e) {
  return `"${e.source.name}" could not answer (${e.reason}${e.detail ? `: ${e.detail}` : ""})`;
}
function Hn(e, t) {
  return e === 8 ? "outside-dates" : e === 9 || e === 10 || e === 60 || e === 97 || t.includes("No valid certificate paths") ? "no-path" : "other";
}
async function ft(e) {
  const { target: t, anchor: n, next: s, at: i } = e, r = I(t);
  try {
    const a = [...s.values()].filter((h) => h !== n), c = await new Xt({
      certs: [...a, t],
      trustedCerts: [n],
      checkDate: i,
      findIssuer: async (h) => {
        const f = s.get(h);
        return f ? [f] : [];
      }
    }).verify();
    if (!c.result) {
      const h = c.resultMessage || `chain validation code ${c.resultCode}`;
      return { held: !1, problem: Hn(c.resultCode, h), reason: h };
    }
    const d = c.certificatePath ?? [];
    if (d.length === 0 || !$(I(d[0]), r))
      return {
        held: !1,
        problem: "other",
        reason: "the validated path does not begin with the certificate that signed"
      };
    const u = d.map(I);
    return { held: !0, path: u, chain: d, asked: u };
  } catch (a) {
    return { held: !1, problem: "other", reason: a.message };
  }
}
async function qs(e) {
  if (M(), !Gt(e.at)) return null;
  let t, n;
  const s = [];
  try {
    if (t = B(e.certificate), $(e.certificate, e.anchor)) return [e.certificate];
    n = Wn(B(e.anchor));
    for (const o of e.intermediates ?? [])
      $(o, e.certificate) || $(o, e.anchor) || s.push(B(o));
  } catch {
    return null;
  }
  if (s.length > H)
    throw new oe(`more than ${H} intermediate certificates`);
  const i = new me([...s, n], /* @__PURE__ */ new Set([n])), r = await ue.of(t, i, new ce()), a = await ft({
    target: t,
    anchor: n,
    next: r.pathTo(t, n),
    at: new Date(e.at)
  });
  return a.held ? [...a.path.slice(0, -1), e.anchor] : null;
}
function Wn(e) {
  const t = e.extensions?.find(
    (s) => s.extnID === k.subjectKeyIdentifier
  ), n = new Se({
    version: 2,
    serialNumber: e.serialNumber,
    signature: e.signature,
    issuer: e.subject,
    subject: e.subject,
    notBefore: new Re({ type: 1, value: new Date(Date.UTC(1950, 0, 1)) }),
    notAfter: new Re({ type: 1, value: new Date(Date.UTC(9999, 11, 31, 23, 59, 59)) }),
    subjectPublicKeyInfo: e.subjectPublicKeyInfo,
    extensions: [
      new Yt({
        extnID: k.basicConstraints,
        critical: !0,
        extnValue: new Oe({ cA: !0 }).toSchema().toBER(!1),
        parsedValue: new Oe({ cA: !0 })
      }),
      ...t ? [t] : []
    ],
    signatureAlgorithm: e.signatureAlgorithm,
    signatureValue: e.signatureValue
  });
  return n.tbsView = new Uint8Array(n.encodeTBS().toBER(!1)), n;
}
function Gn(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  let i = e;
  for (; !s.has(i); ) {
    if (s.add(i), t.has(i) || rt(i.issuer, i.subject)) return null;
    const r = n.named(i.issuer)[0];
    if (!r) return i;
    i = r;
  }
  return null;
}
const Yn = new Uint8Array([
  6,
  11,
  42,
  134,
  72,
  134,
  247,
  13,
  1,
  9,
  16,
  2,
  14
]);
async function Xn(e) {
  const { cms: t, authority: n } = e;
  let s;
  try {
    s = et(t);
  } catch (c) {
    throw _("malformed", c instanceof q ? c.message : String(c));
  }
  if (s.timestampTokens.length > 0)
    throw new R(
      O.InvalidArg,
      "the signature already carries a timestamp, from the service that signed it; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  const i = n.hash ?? "sha256", r = new Uint8Array(
    await M().digest(
      he[i],
      L(Ie(s.signerInfo))
    )
  ), a = await n.sign({ digest: r, algorithm: i, subFilter: "ETSI.RFC3161" }), o = await j({
    token: a,
    stamped: { kind: "digest", digest: r, algorithm: i },
    certificates: s.certificates
  });
  if (o.verdict !== "valid")
    throw _(Jn(o.problem), `the timestamp: ${Zn(o)}`);
  e.trust && await ht(o, e.trust, s.certificates);
  try {
    return vn(t, Qn(a));
  } catch (c) {
    throw _("malformed", c instanceof q ? c.message : String(c));
  }
}
async function ht(e, t, n = []) {
  const s = await ot({
    token: e.token,
    certificates: n,
    trust: t,
    genTime: e.info.genTime
  });
  if (s.status === "trusted") return;
  const i = z(e.token.parsed.signerCertificate);
  throw new R(
    O.SignatureRefused,
    `the timestamp's authority${i ? ` ("${i}")` : ""} isn't trusted: ${s.reason ?? "no path to a timestamp anchor"}. Add its root to \`timestampAnchors\``,
    { details: { trust: s.status, trustReason: s.reason ?? null } }
  );
}
function Qn(e) {
  return $e(
    48,
    new Uint8Array([...Yn, ...$e(49, e)])
  );
}
function Jn(e) {
  switch (e) {
    case "unreadable":
      return "malformed";
    case "imprint":
      return "digest-mismatch";
    case "imprint-algorithm":
      return "algorithm-mismatch";
    default:
      return "signature-invalid";
  }
}
function Zn(e) {
  return e.problem === "unreadable" ? `\`timestampAuthority\` didn't return an RFC 3161 token (${e.detail}): is it a signing service?` : e.detail;
}
function mt(e) {
  switch (e) {
    case "adbe.pkcs7.detached":
      return "pkcs7";
    case "ETSI.CAdES.detached":
      return "cades-b";
    case "ETSI.RFC3161":
      return "timestamp";
    default:
      throw new R(
        O.InvalidArg,
        `unknown subFilter '${String(e)}'`,
        {
          details: { field: "subFilter" }
        }
      );
  }
}
async function zs(e, t) {
  const { key: n, timestampAuthority: s, timestampTrust: i, afterPrepare: r, ...a } = t, o = a.kind === "timestamp";
  if (o && n.kind !== "cms")
    throw new R(
      O.InvalidArg,
      "a document timestamp needs a timestamp authority: a CMS key that returns an RFC 3161 token",
      { details: { field: "key" } }
    );
  gt(o, s, i);
  const c = o ? "ETSI.RFC3161" : a.subFilter ?? "ETSI.CAdES.detached", d = mt(c), u = Cn({
    key: n,
    profile: d,
    timestampAuthority: s,
    contentsSizeBytes: a.contentsSizeBytes
  }), h = await e.signatures.prepare({
    ...a,
    ...o ? {} : { subFilter: c },
    digest: a.digest ?? n.hash ?? "sha256",
    ...u !== void 0 ? { contentsSizeBytes: u } : {}
  });
  try {
    await r?.(h);
    const f = await es(n, h, c, d);
    return await pt(e, { prepared: h, cms: f, timestampAuthority: s, timestampTrust: i });
  } catch (f) {
    throw await e.signatures.cancel(h.signingId).catch(() => {
    }), f;
  }
}
async function Hs(e, t) {
  gt(
    t.prepared.subFilter === "ETSI.RFC3161",
    t.timestampAuthority,
    t.timestampTrust
  );
  try {
    return await pt(e, t);
  } catch (n) {
    throw R.is(n, O.SignatureRefused) ? new R(
      O.SignatureRefused,
      `${n.message}. The signing stays prepared, and this CMS will be refused again: cancel it and prepare again`,
      { details: n.details, cause: n }
    ) : n;
  }
}
function gt(e, t, n) {
  if (e && t)
    throw new R(
      O.InvalidArg,
      "a document timestamp is already a timestamp; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  if (n && !t && !e)
    throw new R(
      O.InvalidArg,
      "`timestampTrust` judges a timestamp's authority; pass `timestampAuthority` too",
      { details: { field: "timestampTrust" } }
    );
}
async function pt(e, t) {
  const { prepared: n, timestampAuthority: s } = t, i = mt(n.subFilter), r = async (o) => {
    const c = await On({ cms: o, prepared: n, profile: i });
    if (!c.ok) throw _(c.reason, c.detail);
  };
  let a = t.cms;
  if (await r(a), i === "timestamp" && t.timestampTrust) {
    const o = await j({
      token: a,
      stamped: { kind: "digest", digest: n.digest, algorithm: n.algorithm }
    });
    if (o.verdict !== "valid") throw _("malformed", "the timestamp token");
    await ht(o, t.timestampTrust);
  }
  return s && (a = await Xn({
    cms: a,
    authority: s,
    trust: t.timestampTrust
  }), await r(a)), e.signatures.complete({
    signingId: n.signingId,
    cms: a,
    expectedVersion: n.expectedVersion
  });
}
async function es(e, t, n, s) {
  if (e.kind === "cms")
    return e.sign({ digest: t.digest, algorithm: t.algorithm, subFilter: n });
  if (s === "timestamp")
    throw new R(O.InvalidArg, "a raw key cannot make a timestamp token");
  return wn({
    digest: t.digest,
    hash: t.algorithm,
    profile: s,
    signer: e,
    signingTime: s === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
  });
}
const ts = 6;
function He(e) {
  const t = { ocsp: [], crl: [], issuer: [] }, n = (r) => e.extensions?.find((a) => a.extnID === r)?.parsedValue, s = n(k.authorityInfoAccess);
  for (const r of s?.accessDescriptions ?? []) {
    const a = We(r.accessLocation);
    a && (r.accessMethod === k.accessOcsp && t.ocsp.push(a), r.accessMethod === k.accessIssuers && t.issuer.push(a));
  }
  const i = n(k.crlDistributionPoints);
  for (const r of i?.distributionPoints ?? []) {
    if (r.reasons || r.cRLIssuer) continue;
    const a = Array.isArray(r.distributionPoint) ? r.distributionPoint : [];
    for (const o of a) {
      const c = We(o);
      c && t.crl.push(c);
    }
  }
  return t;
}
function ns(e) {
  const t = (r) => e.extensions?.find((a) => a.extnID === r);
  if (t(k.basicConstraints)?.parsedValue?.cA) return !1;
  if (t(k.validityAssuredShortTerm)) return !0;
  if (!t(k.noRevAvail)) return !1;
  const s = t(k.authorityInfoAccess)?.parsedValue;
  return !(t(k.crlDistributionPoints) !== void 0 || t(k.freshestCrl) !== void 0 || (s?.accessDescriptions ?? []).some(
    (r) => r.accessMethod === k.accessOcsp
  ));
}
function We(e) {
  return e.type !== ts || typeof e.value != "string" ? null : /^https?:\/\//i.test(e.value) ? e.value : null;
}
const wt = {
  0: "unspecified",
  1: "key-compromise",
  2: "ca-compromise",
  3: "affiliation-changed",
  4: "superseded",
  5: "cessation-of-operation",
  6: "certificate-hold",
  8: "remove-from-crl",
  9: "privilege-withdrawn",
  10: "aa-compromise"
};
async function yt(e) {
  M();
  const { answer: t, certificate: n, issuer: s } = e, i = (r, a) => ({
    says: "nothing",
    kind: t.kind,
    problem: r,
    detail: a
  });
  if (!n.issuer.isEqual(s.subject))
    return i("other-certificate", "the certificate was not issued by the issuer given");
  try {
    return t.kind === "ocsp" ? await is(t.der, n, s, i) : await cs(t.der, n, s, i);
  } catch (r) {
    return i("unreadable", r.message);
  }
}
const ss = {
  1: "malformed request",
  2: "internal error",
  3: "try later",
  5: "a signed request is required",
  6: "unauthorized"
};
async function is(e, t, n, s) {
  const i = M(), r = ne(L(e));
  if (r.offset === -1) return s("unreadable", "the OCSP response is not valid DER");
  const a = new Zt({ schema: r.result }), o = a.responseStatus.valueBlock.valueDec;
  if (o !== 0)
    return s(
      "not-successful",
      `the responder answered "${ss[o] ?? `status ${o}`}"`
    );
  const c = a.responseBytes;
  if (!c) return s("unreadable", "the OCSP response carries no answer");
  if (c.responseType !== k.ocspBasic)
    return s("unsupported", `OCSP response type ${c.responseType}`);
  const d = ne(c.response.valueBlock.valueHexView);
  if (d.offset === -1) return s("unreadable", "the OCSP answer is not valid DER");
  const u = new en({ schema: d.result }), h = u.tbsResponseData;
  let f = null, p = null;
  for (const w of h.responses) {
    const v = i.getAlgorithmByOID(w.certID.hashAlgorithm.algorithmId, !1);
    if (!("name" in v) || typeof v.name != "string") {
      p = w.certID.hashAlgorithm.algorithmId;
      continue;
    }
    const A = new tn();
    if (await A.createForCertificate(t, {
      hashAlgorithm: v.name,
      issuerCertificate: n
    }), w.certID.isEqual(A)) {
      f = w;
      break;
    }
  }
  if (!f)
    return p ? s("unsupported", `the answer identifies its certificate with hash ${p}`) : s("other-certificate", "the OCSP response is about another certificate");
  const m = await rs(h.responderID, [n, ...u.certs ?? []]);
  if (!m)
    return s("wrong-signer", "the responder's certificate is not in the response");
  const y = as(m, n);
  if (!y) {
    const w = await os(m, n, h.producedAt);
    if (w) return s("wrong-signer", w);
  }
  const l = await vt(
    h.tbsView,
    u.signature,
    m.subjectPublicKeyInfo,
    u.signatureAlgorithm
  );
  if (l === "unsupported")
    return s(
      "unsupported",
      `signature algorithm ${u.signatureAlgorithm.algorithmId} of the OCSP response`
    );
  if (l === "invalid")
    return s("signature", "the OCSP response's signature does not verify");
  const g = {
    kind: "ocsp",
    thisUpdate: f.thisUpdate,
    nextUpdate: f.nextUpdate ?? null,
    responder: y ? null : I(m)
  }, b = f.certStatus;
  switch (b.idBlock.tagNumber) {
    case 0:
      return { says: "good", ...g };
    case 1: {
      const [w, v] = b.valueBlock.value;
      if (!(w instanceof nn))
        return s("unreadable", "the OCSP response names no revocation time");
      const A = v?.valueBlock.value[0]?.valueBlock.valueDec;
      return {
        says: "revoked",
        revokedAt: w.toDate(),
        reason: A === void 0 ? null : wt[A] ?? null,
        ...g
      };
    }
    default:
      return s("unknown-status", "the responder does not know the certificate");
  }
}
async function rs(e, t) {
  const n = M();
  for (const s of t)
    if (e instanceof rn) {
      if (s.subject.isEqual(e)) return s;
    } else if (e instanceof an) {
      const i = s.subjectPublicKeyInfo.subjectPublicKey.valueBlock.valueHexView, r = new Uint8Array(await n.digest("SHA-1", L(i)));
      if ($(r, new Uint8Array(e.valueBlock.valueHexView))) return s;
    }
  return null;
}
function as(e, t) {
  return $(I(e), I(t));
}
async function os(e, t, n) {
  if (!e.issuer.isEqual(t.subject))
    return "the responder's certificate was not issued by the certificate's issuer";
  let s = !1;
  try {
    s = await e.verify(t);
  } catch {
    s = !1;
  }
  return s ? (e.extensions?.find(
    (a) => a.extnID === k.extendedKeyUsage
  )?.parsedValue?.keyPurposes ?? []).includes(k.ocspSigning) ? n < e.notBefore.value || n > e.notAfter.value ? "the responder's certificate was outside its dates when it answered" : null : "the responder's certificate is not made for answering about certificates" : "the responder's certificate is not signed by the certificate's issuer";
}
async function cs(e, t, n, s) {
  const i = ne(L(e));
  if (i.offset === -1) return s("unreadable", "the CRL is not valid DER");
  const r = new sn({ schema: i.result });
  if (!r.issuer.isEqual(n.subject))
    return s("other-certificate", "the CRL is not from the certificate's issuer");
  for (const f of r.crlExtensions?.extensions ?? []) {
    if (f.extnID === k.deltaCrlIndicator)
      return s("delta-crl", "the CRL lists only what changed since another list");
    if (f.extnID === k.issuingDistributionPoint) {
      const p = f.parsedValue;
      if (!p) return s("unreadable", "the CRL's scope cannot be read");
      if (p.indirectCRL)
        return s("indirect-crl", "the CRL lists certificates of other issuers");
      const m = ds(t);
      if (p.onlyContainsAttributeCerts || p.onlyContainsUserCerts && m || p.onlyContainsCACerts && !m || p.onlySomeReasons !== void 0)
        return s("out-of-scope", "the CRL does not cover this kind of certificate");
    } else if (f.critical && !us.has(f.extnID))
      return s("unsupported", `critical CRL extension ${f.extnID}`);
  }
  if (!ls(n))
    return s("wrong-signer", "the issuer's certificate is not made for signing CRLs");
  const a = await vt(
    r.tbsView,
    r.signatureValue,
    n.subjectPublicKeyInfo,
    r.signatureAlgorithm
  );
  if (a === "unsupported")
    return s("unsupported", `signature algorithm ${r.signatureAlgorithm.algorithmId}`);
  if (a === "invalid") return s("signature", "the CRL's signature does not verify");
  const o = {
    kind: "crl",
    thisUpdate: r.thisUpdate.value,
    nextUpdate: r.nextUpdate?.value ?? null,
    responder: null
  }, c = Ge(t.serialNumber), d = (r.revokedCertificates ?? []).find(
    (f) => $(Ge(f.userCertificate), c)
  );
  if (!d) return { says: "good", ...o };
  const h = d.crlEntryExtensions?.extensions.find(
    (f) => f.extnID === k.crlReason
  )?.parsedValue?.valueBlock.valueDec;
  return {
    says: "revoked",
    revokedAt: d.revocationDate.value,
    reason: h === void 0 ? null : wt[h] ?? null,
    ...o
  };
}
const us = /* @__PURE__ */ new Set([
  k.crlNumber,
  k.authorityKeyIdentifier,
  k.authorityInfoAccess,
  k.freshestCrl
]);
function ds(e) {
  return e.extensions?.find(
    (n) => n.extnID === k.basicConstraints
  )?.parsedValue?.cA === !0;
}
function ls(e) {
  const t = e.extensions?.find((s) => s.extnID === k.keyUsage);
  if (!t) return !0;
  const n = t.parsedValue?.valueBlock.valueHexView;
  return n !== void 0 && n.length > 0 && (n[0] & 2) !== 0;
}
function Ge(e) {
  const t = new Uint8Array(e.valueBlock.valueHexView);
  let n = 0;
  for (; n < t.length - 1 && t[n] === 0; ) n++;
  return t.subarray(n);
}
async function vt(e, t, n, s) {
  try {
    return await M().verifyWithPublicKey(
      L(e),
      t,
      n,
      s
    ) ? "valid" : "invalid";
  } catch (i) {
    const r = i.message ?? "";
    return /unsupported|unknown|not supported|not implemented|incorrect/i.test(r) ? "unsupported" : "invalid";
  }
}
const fs = 300 * 1e3;
function hs(e, t) {
  const n = t.getTime();
  let s = null, i = null;
  for (const r of e) {
    if (r.says === "nothing") continue;
    if (r.says === "revoked") {
      r.revokedAt.getTime() <= n ? (!i || r.revokedAt < i.revokedAt) && (i = r) : s ?? (s = r);
      continue;
    }
    const a = r.thisUpdate.getTime(), o = r.nextUpdate ? r.nextUpdate.getTime() : a + fs;
    (a >= n || n <= o) && (s ?? (s = r));
  }
  return i ? { status: "revoked", answer: i } : s ? { status: "good", answer: s } : { status: "unknown", answer: null };
}
class we {
  /** A store too large to read leaves every path unchecked, even if the CMS carries a chain. */
  constructor(t = null) {
    N(this, "certificateByDer", /* @__PURE__ */ new Map());
    N(this, "answerByDer", /* @__PURE__ */ new Map());
    /** What each answer says about one certificate, in the order the answers were offered. */
    N(this, "checked", /* @__PURE__ */ new Map());
    /**
     * Whether one certificate's signature holds under another's key, as paths are searched: each
     * pair is checked once for every signature, timestamp and pass of one validation, within one
     * limit.
     */
    N(this, "checks", new ce());
    this.storeLimit = t;
  }
  /** Every certificate offered, each once. */
  get certificates() {
    return [...this.certificateByDer.values()].map((t) => t.certificate);
  }
  /**
   * Offer a certificate. Bytes that are not a certificate are left out, and false comes back.
   * `inFile` is false for one that came from outside the file.
   */
  addCertificate(t, n = !0) {
    try {
      const s = t instanceof Uint8Array ? t : I(t), i = D(s);
      return this.certificateByDer.has(i) || this.certificateByDer.set(i, {
        certificate: t instanceof Uint8Array ? B(t) : t,
        inFile: n
      }), !0;
    } catch {
      return !1;
    }
  }
  /**
   * Offer an answer as it was stored or sent. It is checked when it is asked about a
   * certificate. `inFile` is false for one that came from outside the file.
   */
  addAnswer(t, n, s = !0) {
    const i = `${t}:${D(n)}`;
    let r = this.answerByDer.get(i);
    return r || (r = { kind: t, der: n, inFile: s }, this.answerByDer.set(i, r)), r;
  }
  /** Offer what a CMS carries itself: its certificates and its answers. */
  addCarried(t, n) {
    for (const s of t) this.addCertificate(s);
    for (const s of n.ocspResponses) this.addAnswer("ocsp", s);
    for (const s of n.crls) this.addAnswer("crl", s);
  }
  /**
   * What each answer says about `certificate`, which `issuer` issued. Each answer is checked
   * once, also when more answers are offered between two calls.
   */
  async checksFor(t, n) {
    const s = `${D(I(t))}:${D(I(n))}`, i = [...this.answerByDer.values()], r = this.checked.get(s) ?? [];
    for (let o = r.length; o < i.length; o++)
      r.push(yt({ answer: i[o], certificate: t, issuer: n }));
    this.checked.set(s, r);
    const a = await Promise.all(r);
    return i.map((o, c) => ({ answer: o, check: a[c] }));
  }
}
async function ye(e, t) {
  const n = new we();
  if (typeof e.signatures?.getValidationInfo != "function") return n;
  try {
    const s = await e.signatures.getValidationInfo();
    for (const i of s.certificates) n.addCertificate(i);
    for (const i of s.ocspResponses) n.addAnswer("ocsp", i);
    for (const i of s.crls) n.addAnswer("crl", i);
  } catch (s) {
    if (t === "validate" && R.is(s, O.PayloadTooLarge))
      return new we(s.message);
    if (!R.is(s, O.NotImplemented)) throw s;
  }
  return n;
}
async function ms(e, t, n, s = "anywhere") {
  const i = t.filter((o, c) => c === 0 || !$(o, t[c - 1])), r = i.map(B), a = [];
  for (let o = 0; o + 1 < r.length; o++) {
    if (ns(r[o])) continue;
    const c = (await e.checksFor(r[o], r[o + 1])).filter(
      (u) => s === "anywhere" || u.answer.inFile
    ), d = hs(
      c.map((u) => u.check),
      n
    );
    a.push({
      certificate: i[o],
      name: z(i[o]),
      issuer: i[o + 1],
      evidence: c.find((u) => u.check === d.answer)?.answer ?? null,
      ...d
    });
  }
  return a;
}
async function F(e, t, n, s = "anywhere") {
  const i = [];
  for (const c of t)
    i.push(c.asked ? await ms(e, c.asked, n, s) : null);
  const r = i.findIndex((c) => c?.some((d) => d.status === "revoked")), a = i.findIndex((c) => c?.every((d) => d.status === "good")), o = r >= 0 ? r : a >= 0 ? a : 0;
  return {
    path: t[o] ?? null,
    rows: i[o] ?? null,
    all: i.flatMap((c) => c ?? [])
  };
}
function gs(e, t) {
  const n = (r) => `"${r.name ?? "a certificate without a name"}"`, s = e.find((r) => r.status === "revoked");
  if (s) {
    const r = s.answer, a = r?.says === "revoked" ? ` on ${r.revokedAt.toISOString()}` : "", o = r?.says === "revoked" && r.reason ? ` (${r.reason})` : "";
    return { status: "revoked", reason: `${n(s)} was withdrawn${a}${o}` };
  }
  const i = e.find((r) => r.status === "unknown");
  return i ? { status: "unknown", reason: `no answer about ${n(i)} speaks for ${t}` } : { status: "good", reason: null };
}
const ve = { kind: "now" }, W = { kind: "earliest-timestamp" };
async function re(e, t, n, s, i) {
  const r = s.kind === "earliest-timestamp", a = [], o = [], c = /* @__PURE__ */ new Map(), d = [...e].sort(
    (u, h) => (h.signature.revisionIndex ?? -1) - (u.signature.revisionIndex ?? -1)
  );
  for (const u of d) {
    const { revisionIndex: h, byteRange: f } = u.signature;
    let p = null;
    if (r && h !== null && f) {
      const T = f[2] + f[3];
      for (const C of o)
        C.revision <= h || C.prefix < T || (!p || C.time.genTime < p.genTime) && (p = C.time);
    }
    if (u.kind === "timestamp") {
      const T = p ? be(p.genTime) : ve, C = u.token ? await ke(u.token, t, p, n, i) : null, x = C?.verdict ?? null, K = C && u.integrity === "valid" ? Ye(C) : null;
      K && h !== null && f && f[0] === 0 && (a.push({ ...K, revisionIndex: h }), o.push({ time: K, revision: h, prefix: f[1] })), c.set(u, {
        trust: x?.trust ?? "unknown",
        trustReason: x?.trustReason ?? void 0,
        trustProblem: x ? x.trustProblem : "other",
        trustedThrough: x?.trustedThrough ?? null,
        trustGaps: x ? [...x.trustGaps] : [],
        validationTime: T,
        path: C?.path ?? null,
        held: C?.held ?? [],
        revocation: x?.revocation ?? "unknown",
        revocationAnswered: x?.revocationAnswered ?? !1,
        revocationReason: x?.revocationReason ?? void 0,
        timestamp: x,
        reliesOn: K,
        // A sound token over these bytes whose authority isn't trusted proves no time to you.
        withoutTime: x && u.integrity === "valid" && x.cryptography === "valid" ? "untrusted" : "no-timestamp",
        timestampPath: null,
        timestampHeld: [],
        withoutIssuer: C?.withoutIssuer ? [C.withoutIssuer] : []
      });
      continue;
    }
    const m = [];
    for (const T of u.tokens)
      m.push(
        await ke(T, t, p, n, i, u.internal?.certificates)
      );
    const y = As(m), l = (y ?? m[0])?.verdict ?? null, g = y ? Ye(y) : null, b = r ? g && p ? g.genTime <= p.genTime ? g : p : g ?? p : null, w = r ? b ? be(b.genTime) : ve : Vn(s);
    let v;
    n.storeLimit !== null ? v = X(n.storeLimit) : u.internal ? v = await at(
      u.internal,
      t,
      w,
      n.certificates,
      n.checks,
      i,
      u.certification ? "certification" : "signatures"
    ) : v = { status: "unknown", problem: "other", trustedThrough: null, gaps: [], paths: [] };
    const A = v.paths.length > 0 ? kt(await F(n, v.paths, U(w)), w) : { status: "unknown", answered: !1, reason: n.storeLimit ?? ws }, E = {
      trust: v.status,
      trustReason: v.reason,
      trustProblem: v.problem,
      trustedThrough: v.trustedThrough,
      trustGaps: v.gaps,
      validationTime: w,
      path: v.status === "trusted" ? v.path ?? null : null,
      held: v.paths,
      revocation: A.status,
      revocationAnswered: A.answered,
      revocationReason: A.reason ?? void 0,
      timestamp: l,
      reliesOn: b,
      withoutTime: "no-timestamp",
      timestampPath: (y ?? m[0])?.path ?? null,
      timestampHeld: (y ?? m[0])?.held ?? [],
      withoutIssuer: [
        ...v.withoutIssuer ? [v.withoutIssuer] : [],
        ...m.flatMap((T) => T.withoutIssuer ? [T.withoutIssuer] : [])
      ]
    };
    c.set(u, E), h !== null && f && f[0] === 0 && g && g === b && await ps(u, E, g, n) && o.push({ time: g, revision: h, prefix: f[1] });
  }
  return { judgements: c, documentTimestamps: a };
}
async function ps(e, t, n, s) {
  const { internal: i, integrity: r, cryptography: a } = e;
  if (!i || r !== "valid" || a !== "valid" || i.digestAlgorithm === "sha1" || !i.bindings.some((d) => d.version === 2 && d.algorithm && d.algorithm !== "sha1") || !t.timestamp || !n.revocationChecked || Date.parse(n.genTime) > Date.now() || t.trust !== "trusted" || t.revocation !== "good")
    return !1;
  const o = await F(
    s,
    t.held,
    U(t.validationTime),
    "file"
  ), c = await F(
    s,
    n.held,
    U(t.timestamp.validationTime),
    "file"
  );
  return !!o.rows?.every((d) => d.status === "good") && !!c.rows?.every((d) => d.status === "good");
}
const ws = "the signer is not trusted, so there is no issuer to check an answer against";
function kt(e, t) {
  return e.rows ? {
    ...gs(e.rows, ys(t)),
    answered: e.rows.some((s) => s.evidence !== null)
  } : {
    status: "unknown",
    answered: !1,
    reason: `"${e.path ? z(e.path.path[0]) ?? "a certificate without a name" : "a certificate without a name"}" is trusted as it is, and the certificate that issued it isn't at hand, so nobody was asked whether it was withdrawn`
  };
}
function bt(e, t, n, s, i) {
  return {
    kind: e.kind,
    revisionIndex: e.signature.revisionIndex,
    subject: e.cms ? z(e.cms.signerCertificate) : null,
    reliesOn: t.reliesOn,
    withoutTime: t.withoutTime,
    signer: {
      trusted: t.trust === "trusted",
      path: t.path,
      held: t.held
    },
    documentTimestamps: n,
    pool: s,
    answersFrom: i
  };
}
function ys(e) {
  return e.kind === "now" ? "now" : e.stampedAt;
}
function Ye(e) {
  const { verdict: t, path: n, held: s } = e;
  return t.summary !== "valid" || !n ? null : {
    genTime: t.stampedAt,
    revocationChecked: e.revocationChecked,
    path: n,
    held: s,
    authorityCertificate: t.authorityCertificate
  };
}
async function St(e, t, n, s, i = async (r) => e.signatures.analyze({ since: { signatureIndex: r.index } })) {
  const r = {
    signature: n,
    kind: n.kind,
    integrity: "indeterminate",
    cryptography: "unsupported",
    internal: null,
    cms: null,
    tokens: [],
    token: null,
    certification: !1
  };
  if (!t.chainValid || n.coverage === "malformed")
    return r.integrity = t.chainValid ? "invalid" : "indeterminate", r;
  n.kind === "signature" && (r.certification = await vs(t, n, i));
  const a = n.kind === "timestamp" ? await bs(e, n, r) : await ks(e, n, r);
  a.internal && s.addCarried(a.internal.certificates, a.internal.revocation);
  for (const o of [...a.tokens, ...a.token ? [a.token] : []])
    o.token && s.addCarried(o.token.certificates, o.token.revocation);
  return a;
}
async function vs(e, t, n) {
  if (t.revisionIndex === e.revisions.length - 1)
    return t.catalogCertification && t.docMdp !== null;
  if (t.revisionIndex !== null)
    try {
      const { restrictions: s } = await n(t);
      return s.some((i) => i.source === "docmdp" && i.own);
    } catch {
    }
  return t.docMdp !== null;
}
async function ks(e, t, n) {
  let s;
  try {
    const r = await e.signatures.getContents(t.field);
    s = Ae(r), n.cms = s.parsed;
    const a = await e.signatures.getDigest(t.field, s.digestAlgorithm), o = $(a, s.messageDigest);
    n.integrity = t.coverage === "whole-revision" && o ? "valid" : "invalid";
  } catch (r) {
    return n.integrity = r instanceof q && r.reason === "unsupported" ? "indeterminate" : "invalid", r instanceof q || (n.integrity = "indeterminate"), n;
  }
  n.internal = s, n.cryptography = await nt(s);
  const i = Ie(s.signerInfo);
  for (const r of s.timestampTokens)
    n.tokens.push(
      await j({
        token: r,
        stamped: { kind: "bytes", bytes: i },
        certificates: s.certificates
      })
    );
  return n;
}
async function bs(e, t, n) {
  let s;
  try {
    s = await e.signatures.getContents(t.field);
  } catch {
    return n;
  }
  const i = await j({
    token: s,
    stamped: {
      kind: "digest-with",
      digest: (a) => e.signatures.getDigest(t.field, a)
    }
  }).catch(() => null);
  if (!i || (n.token = i, n.cms = i.token?.parsed ?? null, i.problem === "unreadable")) return n;
  const r = i.problem !== "imprint";
  return n.integrity = t.coverage === "whole-revision" && r ? "valid" : "invalid", n.cryptography = r ? i.verdict : (await j({
    token: s,
    stamped: {
      kind: "digest",
      digest: i.info.imprint,
      algorithm: i.info.imprintAlgorithm
    }
  })).verdict, n;
}
async function ke(e, t, n, s, i, r = []) {
  const a = n ? be(n.genTime) : ve, o = e.info ? e.info.genTime.toISOString() : null, c = e.token ? e.token.parsed.signerCertificate : null;
  let d = {
    status: "unknown",
    reason: e.detail ?? void 0,
    problem: "other",
    trustedThrough: null,
    gaps: [],
    paths: []
  };
  s.storeLimit !== null ? d = X(s.storeLimit) : e.token && e.info && (d = await ot({
    token: e.token,
    certificates: [...r, ...s.certificates],
    trust: t,
    trustCheck: i,
    at: a,
    genTime: e.info.genTime,
    checks: s.checks
  }));
  const u = d.status, h = u === "trusted" ? d.path ?? null : null, f = u === "trusted" ? d.paths : [], p = d.withoutIssuer ?? null, m = h ? kt(await F(s, f, U(a)), a) : {
    status: "unknown",
    answered: !1,
    reason: s.storeLimit ?? "the authority is not trusted, so there is no issuer to check an answer against"
  }, y = u === "trusted" && m.status === "revoked", l = e.verdict === "valid" && !y && o !== null && c !== null, g = l ? u === "trusted" ? "valid" : "valid-untrusted" : e.verdict === "invalid" || y ? "invalid" : "indeterminate", b = m.status === "good" && (n?.revocationChecked ?? !0), w = {
    cryptography: e.verdict,
    trust: u,
    trustReason: d.reason ?? null,
    trustProblem: d.problem,
    trustedThrough: d.trustedThrough,
    trustGaps: d.gaps,
    path: h,
    validationTime: a,
    revocation: m.status,
    revocationAnswered: m.answered,
    revocationReason: m.reason,
    authorityName: c ? z(c) : null,
    qualification: await Ss(
      t,
      i,
      e,
      a,
      r,
      s,
      g,
      b ? "good" : "unknown"
    )
  };
  return l ? {
    verdict: {
      ...w,
      summary: g,
      stampedAt: o,
      authorityCertificate: c
    },
    revocationChecked: b,
    path: h,
    held: f,
    withoutIssuer: p
  } : {
    verdict: {
      ...w,
      summary: g,
      stampedAt: o,
      authorityCertificate: c
    },
    revocationChecked: b,
    path: h,
    held: f,
    withoutIssuer: p
  };
}
async function Ss(e, t, n, s, i, r, a, o) {
  if (!e?.qualification || !n.token || !n.info) return null;
  const c = n.token.parsed.signerCertificate, d = [...n.token.certificates, ...i, ...r.certificates].map(I).filter((h) => !$(h, c)), u = await tt(e, {
    use: "timestamps",
    at: U(s).toISOString(),
    atKind: s.kind,
    check: t,
    certificate: c,
    candidates: d,
    stampedAt: n.info.genTime.toISOString()
  });
  return u?.use === "timestamps" ? on(u, a, o) : null;
}
function be(e) {
  return { kind: "timestamp", stampedAt: e, genTime: e, tokenVerified: !0 };
}
function As(e) {
  let t = null;
  for (const n of e)
    n.verdict.summary === "valid" && (!t || n.verdict.stampedAt < t.verdict.stampedAt) && (t = n);
  return t;
}
async function At(e) {
  const t = e.revisionIndex === null ? [] : e.documentTimestamps.filter((m) => m.revisionIndex > e.revisionIndex), n = (m) => m.reduce(
    (y, l) => !y || l.genTime > y.genTime ? l : y,
    null
  ), s = n(t)?.genTime ?? null, i = (m, y, l = []) => ({
    verdict: {
      enabled: !1,
      provenAt: m,
      expiresAt: null,
      documentTimestampedAt: s,
      missing: y.map(({ certificate: g, reason: b }) => ({ certificate: g, reason: b }))
    },
    rows: l,
    gaps: y
  }), r = e.reliesOn;
  if (!r)
    return i(null, [{ certificate: e.subject, reason: e.withoutTime, der: null }]);
  if (e.kind === "signature" && (!e.signer.trusted || !e.signer.path))
    return i(r.genTime, [
      { certificate: e.subject, reason: "untrusted", der: null }
    ]);
  const a = new Date(r.genTime), o = [], c = async (m) => {
    const y = await F(e.pool, m, a, e.answersFrom);
    if (y.rows) return y.rows;
    const l = y.path?.path[0] ?? null;
    return l && o.push({ certificate: z(l), reason: "no-answer", der: l }), [];
  }, d = [
    ...e.kind === "signature" ? await c(e.signer.held) : [],
    ...await c(r.held)
  ], u = /* @__PURE__ */ new Set(), h = d.filter((m) => {
    const y = D(m.certificate);
    return u.has(y) ? !1 : (u.add(y), !0);
  }), f = [
    ...h.filter((m) => m.status !== "good").map((m) => ({
      certificate: m.name,
      reason: m.status === "revoked" ? "revoked" : "no-answer",
      der: m.certificate
    })),
    ...o
  ];
  if (f.length > 0) return i(r.genTime, f, h);
  const p = n([r, ...t]);
  return {
    verdict: {
      enabled: !0,
      provenAt: r.genTime,
      expiresAt: B(p.authorityCertificate).notAfter.value.toISOString(),
      documentTimestampedAt: s,
      missing: []
    },
    rows: h,
    gaps: []
  };
}
const Is = ["invalid", "indeterminate", "valid-untrusted", "valid"], Xe = (e) => Is.indexOf(e);
function te(e) {
  return e.reduce((t, n) => Xe(n) < Xe(t) ? n : t);
}
const It = (e) => e === "valid" || e === "valid-untrusted";
function Ts(e, t) {
  return e === "invalid" && t !== "invalid" && It(t) ? t : te([e, t]);
}
const Cs = [
  "invalid",
  "indeterminate",
  "invalid-once-saved",
  "valid-untrusted",
  "valid"
];
function Qe(e) {
  const t = e.shownSummary, n = e.invalidationPredicted && It(t) ? "invalid-once-saved" : t;
  return Cs.indexOf(n);
}
const ae = (e) => e.signature.revisionIndex;
function xs(e, t) {
  const [n, s] = [ae(e), ae(t)];
  return n !== null && (s === null || n < s);
}
function Rs(e, t) {
  const [n, s] = [ae(e), ae(t)];
  return n === null ? s === null : s === null || n > s;
}
function Ws(e) {
  const t = e[0];
  if (!t) return null;
  let n = t, s = t;
  for (const a of e.slice(1)) {
    const o = Qe(a), c = Qe(n);
    (o < c || o === c && xs(a, n)) && (n = a), Rs(a, s) && (s = a);
  }
  const i = te(e.map((a) => a.summary)), r = te(e.map((a) => a.persistedSummary));
  return {
    summary: i,
    persistedSummary: r,
    shownSummary: te(e.map((a) => a.shownSummary)),
    invalidationPredicted: i === "invalid" && r !== "invalid",
    decidedBy: n,
    coverage: {
      last: s,
      complete: s.signature.revisionIndex !== null && s.modifications.verdict === "unchanged" && !s.modifications.laterRevisions
    },
    certification: e.find((a) => a.signature.catalogCertification) ?? null
  };
}
async function Os(e, t) {
  M();
  const n = new cn();
  return await n.createForCertificate(e, {
    hashAlgorithm: "SHA-1",
    issuerCertificate: t
  }), new Uint8Array(n.toSchema(!0).toBER(!1));
}
const Tt = 1024 * 1024, $s = 8;
async function Ct(e) {
  const { readings: t, trust: n, pool: s, source: i, maxCrlBytes: r } = e, a = /* @__PURE__ */ new Map();
  if (!n) return a;
  const o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), d = async (f, p) => {
    try {
      return await i.fetch(f);
    } catch (m) {
      const y = R.is(m, O.Network);
      return p({
        detail: m.message,
        // No answer came. Whoever reports it needs the address that was asked.
        network: y ? new R(O.Network, m.message, {
          details: { ...m.details, source: f.url },
          cause: m
        }) : R.is(m) ? null : new R(
          O.Network,
          `${f.url} did not answer: ${m.message}`,
          { details: { source: f.url }, cause: m }
        )
      }), null;
    }
  }, u = async (f) => {
    const p = D(f.certificate);
    if (o.has(p)) return !1;
    if (o.add(p), !i)
      return a.set(p, { detail: "no `revocation` source was given to ask with", network: null }), !1;
    const m = B(f.certificate), y = B(f.issuer), l = He(m);
    let g = null;
    const b = (v) => {
      g?.network || (g = v);
    }, w = [];
    for (const v of l.ocsp)
      w.push({ kind: "ocsp", url: v, body: await Os(m, y) });
    for (const v of l.crl) w.push({ kind: "crl", url: v });
    if (w.length === 0)
      return a.set(p, { detail: "the certificate names no address to ask at", network: null }), !1;
    for (const v of w) {
      const A = await d(v, b);
      if (!A) continue;
      if (v.kind === "crl" && A.byteLength > r) {
        b({
          detail: `the list at ${v.url} is ${A.byteLength} bytes, over maxCrlBytes (${r})`,
          network: null
        });
        continue;
      }
      const E = v.kind === "ocsp" ? "ocsp" : "crl", T = await yt({ answer: { kind: E, der: A }, certificate: m, issuer: y });
      if (T.says === "nothing") {
        b({
          detail: `the answer from ${v.url} says nothing: ${T.detail}`,
          network: null
        });
        continue;
      }
      return s.addAnswer(E, A, !1), a.delete(p), !0;
    }
    return g && a.set(p, g), !1;
  }, h = async (f) => {
    const p = D(f);
    if (c.has(p) || !i) return !1;
    c.add(p);
    const m = s.certificates.length;
    for (const y of He(B(f)).issuer) {
      const l = await d({ kind: "issuer", url: y }, () => {
      });
      if (l) {
        for (const g of Es(l)) s.addCertificate(g, !1);
        if (s.certificates.length > m) return !0;
      }
    }
    return !1;
  };
  for (let f = 0; f < $s; f++) {
    let p = !1;
    for (const m of e.times) {
      const y = await re(t, n, s, m, e.trustCheck);
      for (const l of t) {
        if (e.wanted && !e.wanted(l)) continue;
        const g = y.judgements.get(l);
        for (const w of g.withoutIssuer)
          await h(w) && (p = !0);
        const b = await Ds(
          l,
          g,
          s,
          m.kind === "earliest-timestamp"
        );
        for (const w of b)
          w.status === "unknown" && await u(w) && (p = !0);
      }
    }
    if (!p) break;
  }
  return a;
}
async function Ds(e, t, n, s) {
  const i = [];
  if (t.held.length > 0 && i.push(
    ...(await F(n, t.held, U(t.validationTime))).all
  ), e.kind === "signature" && t.timestampPath && t.timestamp && i.push(
    ...(await F(
      n,
      t.timestampHeld,
      U(t.timestamp.validationTime)
    )).all
  ), s && t.reliesOn) {
    const r = t.reliesOn;
    i.push(...(await F(n, r.held, new Date(r.genTime))).all);
  }
  return i;
}
function Es(e) {
  try {
    return [B(e)];
  } catch {
  }
  try {
    const t = ne(L(e));
    if (t.offset === -1) return [];
    const n = new un({ schema: t.result });
    return (new dn({ schema: n.content }).certificates ?? []).filter(
      (i) => i instanceof Se
    );
  } catch {
    return [];
  }
}
async function Gs(e, t = {}) {
  return xt(e, t);
}
async function xt(e, t, n, s) {
  if (!e.signatures) throw new Error("this engine does not implement signatures");
  const i = await e.signatures.list(), r = t.trust ?? null, a = n ?? await ye(e, "validate"), o = t.until ?? "persisted", c = /* @__PURE__ */ new Map(), d = (l, g) => {
    const b = `${l.index} ${g}`;
    let w = c.get(b);
    return w || (w = Promise.resolve(
      e.signatures.analyze({ since: { signatureIndex: l.index }, until: g })
    ), w.catch(() => {
    }), c.set(b, w)), w;
  }, u = [];
  for (const l of i.signatures)
    l.signed && u.push(
      await St(e, i, l, a, (g) => d(g, o))
    );
  const h = t.validationTime ?? W, f = {};
  t.revocation && r && a.storeLimit === null && await Ct({
    readings: u,
    trust: r,
    trustCheck: f,
    pool: a,
    source: t.revocation,
    maxCrlBytes: Tt,
    times: h.kind === "earliest-timestamp" ? [W] : [W, h]
  });
  const p = await re(u, r, a, W, f), m = h.kind === "earliest-timestamp" ? p : await re(u, r, a, h, f), y = [];
  for (const l of u) {
    const g = m.judgements.get(l), b = p.judgements.get(l), w = await Je(i, l.signature, o, d), v = w.basis === "working-copy" ? await Je(i, l.signature, "persisted", d) : w, A = (x) => l.integrity === "invalid" || l.cryptography === "invalid" || x === "forbidden" ? "invalid" : l.integrity === "indeterminate" || l.cryptography === "unsupported" || x === "indeterminate" ? "indeterminate" : g.revocation === "revoked" ? "invalid" : g.trust === "trusted" ? "valid" : "valid-untrusted", E = A(w.verdict), T = A(v.verdict), C = await At(
      bt(l, b, p.documentTimestamps, a, "file")
    );
    s?.(l, C), y.push({
      signature: l.signature,
      integrity: l.integrity,
      cryptography: l.cryptography,
      trust: g.trust,
      trustReason: g.trustReason,
      trustProblem: g.trustProblem,
      trustedThrough: g.trustedThrough,
      trustGaps: g.trustGaps,
      path: g.path,
      signerName: l.cms ? ln(l.cms.signerCertificate) : null,
      validationTime: g.validationTime,
      revocation: g.revocation,
      revocationAnswered: g.revocationAnswered,
      ...g.revocationReason ? { revocationReason: g.revocationReason } : {},
      modifications: w,
      summary: E,
      persistedSummary: T,
      invalidationPredicted: E === "invalid" && T !== "invalid",
      shownSummary: Ts(E, T),
      cms: l.cms,
      timestamp: g.timestamp,
      longTerm: C.verdict,
      qualification: await Ps(r, f, l, g, a, [
        E,
        T
      ])
    });
  }
  return y;
}
async function Ps(e, t, n, s, i, r) {
  if (!e?.qualification || n.kind === "timestamp" || !n.internal) return null;
  const a = I(n.internal.signerCertificate), o = [...n.internal.certificates, ...i.certificates].map(I).filter((h) => !$(h, a)), c = await tt(e, {
    use: "signatures",
    at: U(s.validationTime).toISOString(),
    atKind: s.validationTime.kind,
    check: t,
    certificate: a,
    candidates: o,
    stampedAt: null
  });
  if (c?.use !== "signatures") return null;
  const { reliesOn: d, revocation: u } = s;
  return fn(
    c,
    r,
    d && !d.revocationChecked ? "unknown" : u
  );
}
async function Ys(e) {
  const t = await j({
    token: e.token,
    stamped: { kind: "digest", digest: e.digest, algorithm: e.algorithm }
  }), n = new we();
  return t.token && n.addCarried(t.token.certificates, t.token.revocation), (await ke(t, e.trust ?? null, null, n, {})).verdict;
}
async function Je(e, t, n, s) {
  if (t.revisionIndex === null)
    return {
      verdict: "indeterminate",
      detail: "the signature seals no whole revision",
      basis: "persisted"
    };
  if (n === "persisted" && t.revisionIndex === e.revisions.length - 1)
    return { verdict: "unchanged", basis: "persisted" };
  try {
    const i = await s(t, n), r = i.current.primary, a = r && r.verdict === "forbidden" ? `object ${r.objectNumber}, ${r.rule}${r.detail ? `: ${r.detail}` : ""}` : r && r.verdict === "incomplete" ? `object ${r.objectNumber}: ${r.detail ?? "incomplete evidence"}` : void 0;
    return {
      verdict: i.current.verdict,
      detail: a,
      basis: i.basis.source,
      ...i.later.revisionCount > 0 ? { laterRevisions: i.later.revisionCount } : {},
      ...i.later.undoneObjectNumbers.length > 0 ? { undone: !0 } : {}
    };
  } catch (i) {
    return {
      verdict: "indeterminate",
      detail: `analysis failed: ${i.message}`,
      basis: "persisted"
    };
  }
}
const Bs = { "P-256": 32, "P-384": 48, "P-521": 66 };
function Xs(e, t) {
  const n = Bs[t], s = (a) => new R(O.InvalidArg, `not a DER ECDSA signature: ${a}`, {
    details: { field: "der" }
  });
  let i;
  try {
    const a = kn(e, 0, e.byteLength);
    if (a.tag !== 48) throw s("it is not a sequence");
    i = bn(e, a);
  } catch (a) {
    throw a instanceof q ? s("it does not parse") : a;
  }
  if (i.length !== 2 || i.some((a) => a.tag !== 2))
    throw s("it does not hold two integers");
  const r = new Uint8Array(n * 2);
  return i.forEach((a, o) => {
    let c = a.contentStart;
    for (; c < a.contentEnd - 1 && e[c] === 0; ) c++;
    const d = a.contentEnd - c;
    if (d > n) throw s(`a number is ${d} bytes, ${t} takes ${n}`);
    r.set(e.subarray(c, a.contentEnd), (o + 1) * n - d);
  }), r;
}
async function Qs(e, t) {
  if (!e.signatures) throw new Error("this engine does not implement signatures");
  if (!t?.trust)
    throw new R(
      O.InvalidArg,
      "addValidationInfo() needs `trust`: the answers kept are the ones for paths you trust",
      { details: { field: "trust" } }
    );
  const { trust: n } = t;
  await e.signatures.addValidationInfo({});
  const s = await e.signatures.list(), i = await ye(e, "collect"), r = [];
  for (const l of s.signatures)
    l.signed && r.push(await St(e, s, l, i));
  const a = Vs(r, t.fields);
  for (const l of t.known?.certificates ?? []) i.addCertificate(l, !1);
  for (const l of t.known?.ocspResponses ?? []) i.addAnswer("ocsp", l, !1);
  for (const l of t.known?.crls ?? []) i.addAnswer("crl", l, !1);
  const o = {}, c = await Ct({
    readings: r,
    wanted: (l) => a.has(l),
    trust: n,
    trustCheck: o,
    pool: i,
    source: t.revocation ?? null,
    maxCrlBytes: t.maxCrlBytes ?? Tt,
    times: [W]
  }), d = await re(r, n, i, W, o), u = {
    certificates: /* @__PURE__ */ new Map(),
    ocspResponses: /* @__PURE__ */ new Map(),
    crls: /* @__PURE__ */ new Map()
  }, h = (l, g) => l.set(D(g), g);
  for (const l of r) {
    if (!a.has(l)) continue;
    const g = d.judgements.get(l), b = await At(
      // With what is about to be stored: what a reader will find afterwards.
      bt(l, g, d.documentTimestamps, i, "anywhere")
    );
    if (!b.verdict.enabled && !t.partial)
      throw Ze(l, b, c);
    for (const w of [g.path, g.reliesOn?.path])
      for (const v of w ?? []) h(u.certificates, v);
    for (const w of b.rows)
      h(u.certificates, w.certificate), h(u.certificates, w.issuer), w.evidence && !w.evidence.inFile && h(w.evidence.kind === "ocsp" ? u.ocspResponses : u.crls, w.evidence.der), w.answer && w.answer.says !== "nothing" && w.answer.responder && h(u.certificates, w.answer.responder);
  }
  const f = await ye(e, "collect");
  for (const l of u.certificates.values()) f.addCertificate(l);
  for (const l of u.ocspResponses.values()) f.addAnswer("ocsp", l);
  for (const l of u.crls.values()) f.addAnswer("crl", l);
  const p = new Set([...a].map((l) => l.signature.index)), m = await xt(e, { trust: n }, f, (l, g) => {
    if (!t.partial && p.has(l.signature.index) && !g.verdict.enabled)
      throw Ze(l, g, c);
  });
  let y = { certificates: 0, ocspResponses: 0, crls: 0 };
  return u.certificates.size + u.ocspResponses.size + u.crls.size > 0 && (y = (await e.signatures.addValidationInfo({
    certificates: [...u.certificates.values()],
    ocspResponses: [...u.ocspResponses.values()],
    crls: [...u.crls.values()]
  })).added), { added: y, verdicts: m };
}
function Vs(e, t) {
  if (!t) return new Set(e);
  const n = /* @__PURE__ */ new Set();
  for (const s of t) {
    const i = e.find(
      ({ signature: r }) => s.kind === "fqn" ? r.fieldName === s.name : r.field.kind === "objectNumber" && r.field.objectNumber === s.objectNumber
    );
    if (!i)
      throw new R(
        O.NotFound,
        `no signature in field ${s.kind === "fqn" ? `"${s.name}"` : `object ${s.objectNumber}`}`,
        { details: { field: "fields" } }
      );
    n.add(i);
  }
  return n;
}
function Ze(e, t, n) {
  const s = t.gaps[0], i = e.signature.fieldName, r = s.der ? n.get(D(s.der)) : void 0;
  if (s.reason === "no-answer" && r?.network) return r.network;
  const a = s.certificate ? `"${s.certificate}"` : "a certificate", o = {
    "no-timestamp": `the signature in "${i}" has no timestamp you trust, so no time is proven to judge its certificates at`,
    untrusted: `${a} does not lead to a certificate in \`trust\``,
    revoked: `${a} was withdrawn by the time of the signature's timestamp`,
    "no-answer": `no answer that checks out says ${a} was good at the signature's timestamp${r ? `: ${r.detail}` : ""}`
  };
  return new R(
    O.SignatureRefused,
    `validation data not added: ${o[s.reason]}`,
    { details: { reason: s.reason, certificate: s.certificate, field: i } }
  );
}
export {
  q as CmsError,
  Qs as addValidationInfo,
  Xn as attachSignatureTimestamp,
  wn as buildDetachedCms,
  z as certificateCommonName,
  ei as certificateSubject,
  ti as combineTrust,
  Hs as completeSignature,
  ni as createTestCertificateAuthority,
  si as createTestSigner,
  ii as createTestTimestampAuthority,
  Ws as documentVerdict,
  Xs as ecdsaRawFromDer,
  ri as generateSigningKeyPair,
  ai as httpRevocationSource,
  oi as httpTimestampAuthority,
  ci as indexedDbKeyStore,
  ui as memoryKeyStore,
  di as parseDetachedCms,
  li as personalSigner,
  mt as profileFor,
  fi as remoteSigner,
  hi as selfSignedCertificate,
  zs as sign,
  mi as trustedCertificates,
  qs as validateCertificatePath,
  _s as validateChain,
  Gs as validateSignatures,
  nt as verifyCmsSignature,
  On as verifyForCompletion,
  Ys as verifyTimestampToken,
  gi as webCryptoSigner
};
//# sourceMappingURL=index-27wc_jFE.js.map

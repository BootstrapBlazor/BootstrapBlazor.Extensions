var Rt = Object.defineProperty;
var Ot = (e, t, n) => t in e ? Rt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var N = (e, t, n) => Ot(e, typeof t != "symbol" ? t + "" : t, n);
import { b9 as K, bE as et, C as z, bF as $t, ba as he, t as L, bb as $, bx as x, by as O, bl as Se, bG as Dt, bH as Et, bI as Pt, b8 as Ae, bJ as Bt, bK as D, bf as k, bL as Vt, bM as q, bN as I, bO as Nt, bP as Mt, bQ as Ut, bR as Kt, bS as Lt, bT as Ft, bU as jt, bV as _t, bW as zt, bX as qt, bY as Ht, bZ as Wt, b_ as Gt, b$ as B, c0 as Yt, c1 as Re, c2 as Oe, c3 as Xt, c4 as Qt, c5 as Jt, bg as Zt, c6 as en, c7 as $e, f as ne, c8 as tn, c9 as nn, ca as sn, cb as rn, cc as an, cd as on, O as cn, ce as tt, cf as un, cg as dn, bw as ln, bu as fn, ch as hn, ci as mn, r as gn, c as pn } from "./wasm-url-asset-8CA_KhYU.js";
import { cj as ti, aS as ni, ck as si, cl as ii, cm as ri, cn as ai, co as oi, cp as ci, cq as ui, cr as di, cs as li, ct as fi, cu as hi, cv as mi, cw as gi, cx as pi, cy as wi, cz as yi, cA as vi, cB as ki, cC as bi, cD as Si } from "./wasm-url-asset-8CA_KhYU.js";
import { r as wn, c as yn, v as vn, d as kn, a as nt, b as bn, e as Sn } from "./timestamp-HhAs6tc6.js";
import { f as Ii } from "./timestamp-HhAs6tc6.js";
function Ie(e) {
  return new Uint8Array(e.signature.getValue());
}
async function j(e) {
  const t = K();
  let n, s;
  try {
    n = et(e.token, "tst-info", { certificates: e.certificates }), s = wn(n.eContent);
  } catch (h) {
    return { verdict: "unsupported", problem: "unreadable", detail: h instanceof z ? h.message : String(h), info: null, token: null };
  }
  const r = $t(n), i = (h, f, p) => ({ verdict: h, problem: f, detail: p, info: s, token: r }), { stamped: a } = e;
  if (a.kind === "digest" && s.imprintAlgorithm !== a.algorithm)
    return i(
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
    return i("invalid", "imprint", "the token's message imprint is not the stamped digest");
  const c = new Uint8Array(
    await t.digest(he[n.digestAlgorithm], L(n.eContent))
  );
  if (!$(c, n.messageDigest))
    return i(
      "invalid",
      "message-digest",
      "the token's message digest does not cover its TSTInfo"
    );
  if (!r)
    return i(
      "unsupported",
      "no-certificate",
      "the token's authority certificate is not carried by the token or by the signature it is in"
    );
  const d = await yn(r);
  if (d === "invalid")
    return i(
      "invalid",
      "binding",
      "the token's certificate binding names another certificate than the one that signed it"
    );
  const u = await vn(r);
  return u === "invalid" ? i("invalid", "signature", "the token signature does not verify") : u === "unsupported" ? i(
    "unsupported",
    "unsupported-algorithm",
    "the token's signature algorithm is not supported"
  ) : d === "absent" ? i(
    "unsupported",
    "no-binding",
    "the token does not bind its authority's certificate, which RFC 3161 requires"
  ) : d === "unsupported" ? i(
    "unsupported",
    "unsupported-algorithm",
    "the token's certificate binding uses a hash that is not supported"
  ) : { verdict: "valid", problem: null, detail: null, info: s, token: r };
}
function _(e, t) {
  return new x(
    O.SignatureRefused,
    `signing refused (${e}): ${t}`,
    { details: { reason: e } }
  );
}
const An = 8192, In = 16384, Tn = 10240, Cn = 64, De = 4096, Q = 4 * 1024 * 1024;
function xn(e) {
  const { key: t, claims: n, profile: s, timestampAuthority: r } = e, i = t.kind === "cms" ? Ee(t) : s === "timestamp" ? void 0 : Rn(t, n, s), a = r ? Ee(r) : void 0, o = e.contentsSizeBytes;
  if (t.kind === "raw" && i !== void 0) {
    const h = st(i);
    if (o !== void 0 && i > o)
      throw _(
        "too-large",
        `the key's signature takes up to ${i} bytes and ${o} were asked for: ${h}`
      );
    if (i > Q)
      throw _(
        "too-large",
        `the key's signature takes up to ${i} bytes: ${h}`
      );
  }
  if (o !== void 0) return o;
  const c = r ? In : void 0;
  if (i === void 0) return c;
  const d = r ? i + (a ?? Tn) + Cn : i, u = Math.min(Q, it(d));
  return u > (c ?? An) ? u : c;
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
      throw new x(
        O.InvalidArg,
        `maxCmsBytes must be a whole number of bytes from 1 to ${Q}`,
        { details: { field: "maxCmsBytes" } }
      );
    return t;
  }
}
function Rn(e, t, n) {
  const s = On(e);
  if (s !== void 0)
    return kn({
      hash: e.hash,
      profile: n,
      signer: e,
      claims: t,
      signatureLength: s,
      signingTime: n === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
    });
}
function On(e) {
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
async function $n(e) {
  const { cms: t, prepared: n, profile: s } = e;
  if (t.byteLength > n.contentsSizeBytes)
    return {
      ok: !1,
      reason: "too-large",
      detail: `the signature is ${t.byteLength} bytes and ${n.contentsSizeBytes} were reserved: ${st(t.byteLength)}`
    };
  if (s === "timestamp") return Dn(t, n);
  let r;
  try {
    r = Ae(t);
  } catch (c) {
    return {
      ok: !1,
      reason: "malformed",
      detail: c instanceof z ? c.message : String(c)
    };
  }
  const i = r.parsed;
  if (i.digestAlgorithm !== n.algorithm)
    return {
      ok: !1,
      reason: "algorithm-mismatch",
      detail: `the CMS digests with ${i.digestAlgorithm}, the document was prepared with ${n.algorithm}`
    };
  if (!$(i.messageDigest, n.digest))
    return {
      ok: !1,
      reason: "digest-mismatch",
      detail: "the CMS message digest is not the prepared digest"
    };
  if (s === "cades-b") {
    if (!i.signingCertificateV2)
      return {
        ok: !1,
        reason: "profile-violation",
        detail: "CAdES requires the ESS signing-certificate-v2 attribute"
      };
    if (i.signingTime)
      return {
        ok: !1,
        reason: "profile-violation",
        detail: "PAdES forbids the CMS signing-time attribute"
      };
  }
  const a = await nt(r);
  if (a !== "valid")
    return {
      ok: !1,
      reason: "signature-invalid",
      detail: a === "unsupported" ? "the signature or its certificate binding uses an algorithm that is not supported" : "the signature does not verify"
    };
  const o = Ie(r.signerInfo);
  for (const c of r.timestampTokens) {
    const d = await j({
      token: c,
      stamped: { kind: "bytes", bytes: o },
      certificates: r.certificates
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
async function Dn(e, t) {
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
    const s = `${Bn(t)}:${Pn(n)}`;
    let r = this.results.get(s);
    if (!r) {
      if (this.made >= Be)
        throw new oe(
          `more than ${Be} certificate signatures would have to be checked: too many to check`
        );
      this.made++, r = t.verify(n).catch(() => !1), this.results.set(s, r);
    }
    return r;
  }
}
class me {
  constructor(t, n = /* @__PURE__ */ new Set()) {
    N(this, "position", /* @__PURE__ */ new Map());
    N(this, "bySubject", /* @__PURE__ */ new Map());
    N(this, "byKeyIdentifier", /* @__PURE__ */ new Map());
    this.certificates = t, this.anchors = n, t.forEach((s, r) => {
      if (this.position.has(s)) return;
      this.position.set(s, r), ge(this.bySubject, Y(s.subject), s);
      const i = Ue(s);
      i !== null && ge(this.byKeyIdentifier, i, s);
    });
  }
  /** The certificates whose subject is `name`, in the order offered. */
  named(t) {
    return this.bySubject.get(Y(t)) ?? [];
  }
  /** `certificate`, and every offered certificate reached up from it by issuer name. */
  reachedFrom(t) {
    const n = /* @__PURE__ */ new Set([t]), s = /* @__PURE__ */ new Set();
    for (const r of n) {
      const i = Y(r.issuer);
      if (!s.has(i)) {
        s.add(i);
        for (const a of this.bySubject.get(i) ?? []) n.add(a);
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
    const n = Vn(t);
    if (n === "issuer-and-serial") return [];
    const s = this.named(t.issuer).filter(
      (a) => n === null || Ue(a) === null
    );
    if (n === null) return this.withinLimit(t, s);
    const r = this.byKeyIdentifier.get(n) ?? [], i = [.../* @__PURE__ */ new Set([...s, ...r])].sort(
      (a, o) => this.position.get(a) - this.position.get(o)
    );
    return this.withinLimit(t, i);
  }
  /**
   * The certificates named as `certificate`'s issuer, in the order offered. Throws
   * {@link SearchLimitReached} when the file offers more than {@link MAX_ISSUER_CANDIDATES}.
   */
  namedAsIssuerOf(t) {
    return this.withinLimit(t, this.named(t.issuer));
  }
  withinLimit(t, n) {
    if (n.filter((r) => !this.anchors.has(r)).length > Pe)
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
      for (const r of s) ge(this.issued, r, n);
  }
  /**
   * Every certificate reachable up from `target` among `offered`. Throws
   * {@link SearchLimitReached} when a certificate has more than {@link MAX_ISSUER_CANDIDATES}
   * that could have issued it, or when the checks' limit is spent.
   */
  static async of(t, n, s) {
    const r = /* @__PURE__ */ new Map(), i = [t];
    for (; i.length > 0; ) {
      const a = i.pop();
      if (r.has(a)) continue;
      if (await Te(a, s)) {
        r.set(a, []);
        continue;
      }
      const o = [];
      for (const c of n.couldHaveIssued(a))
        Ke(c, a) || await s.signedBy(a, c) && o.push(c);
      r.set(a, o), i.push(...o);
    }
    return new ue(r);
  }
  /**
   * The path from `target` to `anchor`, as each certificate's next one: at every step the first
   * issuer, in the order offered, that is one step closer to the anchor, and the anchor itself
   * for the last step. Empty when no path leads there.
   */
  pathTo(t, n) {
    const s = this.stepsTo(n), r = /* @__PURE__ */ new Map();
    let i = t, a = s.get(i);
    for (; a !== void 0 && a > 0; ) {
      const o = a, c = o === 1 ? n : this.issuers.get(i).find((d) => s.get(d) === o - 1);
      r.set(i, c), i = c, a = o - 1;
    }
    return r;
  }
  /** How many issuers up `anchor` is, for each certificate of the graph that leads to it. */
  stepsTo(t) {
    const n = /* @__PURE__ */ new Map(), s = [...this.issuers.keys()].filter((r) => Ke(r, t));
    for (const r of s) n.set(r, 0);
    for (let r = 0; r < s.length; r++) {
      const i = s[r];
      for (const a of this.issued.get(i) ?? [])
        n.has(a) || (n.set(a, n.get(i) + 1), s.push(a));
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
  return q(I(e)) ?? "a certificate without a common name";
}
const En = new Set(
  [
    Nt,
    Mt,
    Ut,
    Kt,
    Lt,
    Ft,
    jt,
    _t,
    zt,
    qt,
    Ht,
    Wt
  ].map((e) => e.blockName())
), Ve = /* @__PURE__ */ new WeakMap();
function Y(e) {
  let t = Ve.get(e);
  return t === void 0 && (t = JSON.stringify(
    e.typesAndValues.map(
      ({ type: n, value: s }) => En.has(s.constructor.blockName()) ? [n, "text", Bt(String(s.valueBlock.value)).normalize("NFC")] : [n, "bytes", D(new Uint8Array(s.valueBeforeDecodeView))]
    )
  ), Ve.set(e, t)), t;
}
const Ne = /* @__PURE__ */ new WeakMap();
function Pn(e) {
  let t = Ne.get(e);
  return t === void 0 && (t = D(new Uint8Array(e.subjectPublicKeyInfo.toSchema().toBER(!1))), Ne.set(e, t)), t;
}
const Me = /* @__PURE__ */ new WeakMap();
function Bn(e) {
  let t = Me.get(e);
  return t === void 0 && (t = D(I(e)), Me.set(e, t)), t;
}
function Ue(e) {
  const n = e.extensions?.find(
    (s) => s.extnID === k.subjectKeyIdentifier && s.parsedValue
  )?.parsedValue;
  return n ? D(new Uint8Array(n.valueBlock.valueHexView)) : null;
}
function Vn(e) {
  const n = e.extensions?.find(
    (s) => s.extnID === k.authorityKeyIdentifier && s.parsedValue instanceof Vt
  )?.parsedValue;
  return n ? n.keyIdentifier ? D(new Uint8Array(n.keyIdentifier.valueBlock.valueHexView)) : n.authorityCertIssuer ? "issuer-and-serial" : null : null;
}
function Ke(e, t) {
  const n = Le(e), s = Le(t);
  if (n.byteLength !== s.byteLength) return !1;
  for (let r = 0; r < n.byteLength; r++) if (n[r] !== s[r]) return !1;
  return !0;
}
function Le(e) {
  return e.tbsView.byteLength === 0 && (e.tbsView = new Uint8Array(e.encodeTBS().toBER())), e.tbsView;
}
function ge(e, t, n) {
  const s = e.get(t);
  s ? s.push(n) : e.set(t, [n]);
}
async function zs(e, t, n = { kind: "now" }) {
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
async function at(e, t, n, s, r = new ce(), i = {}, a = "signatures") {
  if (!t) return se("no trust anchors configured");
  K();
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
    trustCheck: i,
    at: M(n),
    atKind: n.kind,
    use: a,
    checks: r,
    refusal: () => {
      const d = Kn(c);
      return d ? { problem: "not-for-signing", reason: d } : null;
    }
  });
}
async function ot(e) {
  const { token: t, trust: n, genTime: s } = e;
  if (!n) return se("no trust anchors configured");
  K();
  const r = t.signerCertificate, i = e.at ?? { kind: "now" };
  return dt({
    target: r,
    candidates: [...t.certificates, ...e.certificates ?? []],
    trust: n,
    trustCheck: e.trustCheck ?? {},
    at: M(i),
    atKind: i.kind,
    use: "timestamps",
    stampedAt: s,
    checks: e.checks ?? new ce(),
    refusal: () => {
      if (i.kind === "timestamp" && s > M(i))
        return {
          problem: "outside-dates",
          reason: "the token is dated after the proof that covers it"
        };
      const a = Mn(r);
      return a ? { problem: "not-for-timestamping", reason: a } : ut(r, s) ? null : {
        problem: "outside-dates",
        reason: "the token is dated outside its authority certificate's validity"
      };
    }
  });
}
function M(e) {
  return e.kind === "now" ? /* @__PURE__ */ new Date() : new Date(ct(e));
}
function Nn(e) {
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
function Mn(e) {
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
  return n && !(n.parsedValue?.keyPurposes ?? []).some((r) => Un.includes(r)) ? "the signer's certificate has an extended key usage that doesn't include signing documents" : null;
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
  const { target: t, at: n, use: s, checks: r } = e, i = I(t), a = fe(i, e.candidates);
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
    certificate: i,
    candidates: a.map(I)
  });
  if (o.unconfigured !== null) return se(o.unconfigured);
  const c = [...o.missing], d = o.candidates?.length ? fe(i, [...a, ...qn(o.candidates)]) : a;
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
  const f = _e(u), p = h.length ? _e([...u, ...h]) : f, m = u.map(({ certificate: S }) => S), y = new me([...m, ...d]), l = y.reachedFrom(t), g = m.filter((S) => l.has(S)).sort((S, P) => Zt(I(S), I(P))), b = new me(
    fe(i, [...d, ...g]),
    new Set(g)
  );
  let w;
  const v = /* @__PURE__ */ new Map(), A = [], E = [];
  try {
    for (const { anchor: S, certificate: P } of u) {
      if (!$(S.certificate, i) && !l.has(P)) continue;
      const Ce = D(S.certificate);
      let V = v.get(Ce);
      if (V || (V = await Ln({
        target: t,
        targetDer: i,
        offered: b,
        anchor: P,
        at: n,
        use: s,
        checks: r,
        graph: () => w ?? (w = ue.of(t, b, r))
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
    if (S instanceof oe) return X(S.message, qe(c));
    throw S;
  }
  const T = qe(c), C = e.refusal?.();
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
      ...S ? { withoutIssuer: i } : {}
    };
  }
  const R = E.reduce(
    (S, P) => !S || Fe[P.problem] > Fe[S.problem] ? P : S,
    null
  ), U = !R || R.problem === "no-path" ? Yn(t, new Set(m), y) : null, de = U ? { withoutIssuer: I(U) } : {};
  if (C)
    return {
      ...pe(C.problem, C.reason, T),
      ...s !== "timestamps" ? de : {}
    };
  if (T.length > 0) return { ...lt(T), ...de };
  const le = v.get(D(i));
  return {
    status: "untrusted",
    reason: U && le && !le.held ? le.reason : U ? `no certificate was found that issued "${J(U)}"` : R?.reason ?? "the certificate does not lead to one you trust",
    problem: R?.problem ?? "no-path",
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
    reason: `nothing that answered vouches for it, and ${e.map(Hn).join("; ")}`,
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
async function Ln(e) {
  const { target: t, targetDer: n, anchor: s, at: r, checks: i } = e;
  if (!$(I(s), n)) {
    const o = await e.graph();
    return ft({ target: t, anchor: s, next: o.pathTo(t, s), at: r });
  }
  const a = e.use !== "timestamps";
  return a && !await Te(t, i) ? {
    held: !1,
    problem: "no-path",
    reason: `"${J(t)}" is trusted without the certificate that issued it, so nobody could say whether it was withdrawn: trust its issuer, with this certificate as its signer`
  } : ut(t, r) ? a ? {
    held: !0,
    path: [n, n],
    chain: [t, t],
    asked: [n, n]
  } : {
    held: !0,
    path: [n],
    chain: [t],
    asked: await Fn(t, n, e.offered, i)
  } : {
    held: !1,
    problem: "outside-dates",
    reason: `the ${a ? "signer's" : "authority's"} certificate is not valid at the time it is judged`
  };
}
async function Fn(e, t, n, s) {
  if (await Te(e, s)) return [t];
  for (const r of n.namedAsIssuerOf(e))
    if (await s.signedBy(e, r)) return [t, I(r)];
  return null;
}
function ee(e, t, n, s) {
  const r = `"${e.source.name}"`, i = t[0];
  if (!e.uses.includes(n)) return `${r} is not trusted for ${n}`;
  if (e.signers) {
    const a = I(i);
    if (!e.signers.some((o) => $(o, a)))
      return `${r} vouches only for the certificates it names, and "${J(i)}" is not one of them`;
  }
  return e.policies && !_n(e.policies, e.policiesOn ?? "path", t) ? `"${J(i)}" was not issued under a policy ${r} accepts` : e.periods && !e.periods.some((a) => zn(a, s)) ? `${r} did not count at ${s.toISOString()}` : null;
}
function je(e, t, n, s) {
  const r = ie(t[t.length - 1]);
  for (let i = 0; i < t.length - 1; i++) {
    const a = ie(t[i]);
    if (a === r) continue;
    const o = e.get(a);
    if (!o) continue;
    const c = t.slice(0, i + 1);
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
    const r = ie(s), i = t.get(r);
    i ? i.push(n) : t.set(r, [n]);
  }
  return t;
}
function ie(e) {
  return D(
    new Uint8Array(e.subjectPublicKeyInfo.subjectPublicKey.valueBlock.valueHexView)
  );
}
const jn = "2.5.29.32.0";
function _n(e, t, n) {
  const s = t === "path" ? n.slice(1, -1) : [];
  return e.some(
    (r) => ze(n[0]).includes(r) && s.every((i) => {
      const a = ze(i);
      return a.includes(r) || a.includes(jn);
    })
  );
}
function ze(e) {
  return e.extensions?.find(
    (s) => s.extnID === k.certificatePolicies
  )?.parsedValue?.certificatePolicies.map((s) => s.policyIdentifier) ?? [];
}
function zn(e, t) {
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
    const r = I(s), i = D(r);
    !$(r, e) && !n.has(i) && n.set(i, s);
  }
  return [...n.values()];
}
function qe(e) {
  const t = /* @__PURE__ */ new Set();
  return e.filter((n) => {
    const s = JSON.stringify([n.source.kind, n.source.name, n.reason, n.detail]);
    return t.has(s) ? !1 : (t.add(s), !0);
  });
}
function Hn(e) {
  return `"${e.source.name}" could not answer (${e.reason}${e.detail ? `: ${e.detail}` : ""})`;
}
function Wn(e, t) {
  return e === 8 ? "outside-dates" : e === 9 || e === 10 || e === 60 || e === 97 || t.includes("No valid certificate paths") ? "no-path" : "other";
}
async function ft(e) {
  const { target: t, anchor: n, next: s, at: r } = e, i = I(t);
  try {
    const a = [...s.values()].filter((h) => h !== n), c = await new Xt({
      certs: [...a, t],
      trustedCerts: [n],
      checkDate: r,
      findIssuer: async (h) => {
        const f = s.get(h);
        return f ? [f] : [];
      }
    }).verify();
    if (!c.result) {
      const h = c.resultMessage || `chain validation code ${c.resultCode}`;
      return { held: !1, problem: Wn(c.resultCode, h), reason: h };
    }
    const d = c.certificatePath ?? [];
    if (d.length === 0 || !$(I(d[0]), i))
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
  if (K(), !Gt(e.at)) return null;
  let t, n;
  const s = [];
  try {
    if (t = B(e.certificate), $(e.certificate, e.anchor)) return [e.certificate];
    n = Gn(B(e.anchor));
    for (const o of e.intermediates ?? [])
      $(o, e.certificate) || $(o, e.anchor) || s.push(B(o));
  } catch {
    return null;
  }
  if (s.length > H)
    throw new oe(`more than ${H} intermediate certificates`);
  const r = new me([...s, n], /* @__PURE__ */ new Set([n])), i = await ue.of(t, r, new ce()), a = await ft({
    target: t,
    anchor: n,
    next: i.pathTo(t, n),
    at: new Date(e.at)
  });
  return a.held ? [...a.path.slice(0, -1), e.anchor] : null;
}
function Gn(e) {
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
function Yn(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  let r = e;
  for (; !s.has(r); ) {
    if (s.add(r), t.has(r) || rt(r.issuer, r.subject)) return null;
    const i = n.named(r.issuer)[0];
    if (!i) return r;
    r = i;
  }
  return null;
}
const Xn = new Uint8Array([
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
async function Qn(e) {
  const { cms: t, authority: n } = e;
  let s;
  try {
    s = et(t);
  } catch (c) {
    throw _("malformed", c instanceof z ? c.message : String(c));
  }
  if (s.timestampTokens.length > 0)
    throw new x(
      O.InvalidArg,
      "the signature already carries a timestamp, from the service that signed it; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  const r = n.hash ?? "sha256", i = new Uint8Array(
    await K().digest(
      he[r],
      L(Ie(s.signerInfo))
    )
  ), a = await n.sign({ digest: i, algorithm: r, subFilter: "ETSI.RFC3161" }), o = await j({
    token: a,
    stamped: { kind: "digest", digest: i, algorithm: r },
    certificates: s.certificates
  });
  if (o.verdict !== "valid")
    throw _(Zn(o.problem), `the timestamp: ${es(o)}`);
  e.trust && await ht(o, e.trust, s.certificates);
  try {
    return en(t, Jn(a));
  } catch (c) {
    throw _("malformed", c instanceof z ? c.message : String(c));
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
  const r = q(e.token.parsed.signerCertificate);
  throw new x(
    O.SignatureRefused,
    `the timestamp's authority${r ? ` ("${r}")` : ""} isn't trusted: ${s.reason ?? "no path to a timestamp anchor"}. Add its root to \`timestampAnchors\``,
    { details: { trust: s.status, trustReason: s.reason ?? null } }
  );
}
function Jn(e) {
  return $e(
    48,
    new Uint8Array([...Xn, ...$e(49, e)])
  );
}
function Zn(e) {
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
function es(e) {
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
      throw new x(
        O.InvalidArg,
        `unknown subFilter '${String(e)}'`,
        {
          details: { field: "subFilter" }
        }
      );
  }
}
async function Hs(e, t) {
  const { key: n, timestampAuthority: s, timestampTrust: r, afterPrepare: i, ...a } = t, o = a.kind === "timestamp";
  if (o && n.kind !== "cms")
    throw new x(
      O.InvalidArg,
      "a document timestamp needs a timestamp authority: a CMS key that returns an RFC 3161 token",
      { details: { field: "key" } }
    );
  gt(o, s, r);
  const c = o ? "ETSI.RFC3161" : a.subFilter ?? "ETSI.CAdES.detached", d = mt(c), u = ts(n, d), h = xn({
    key: n,
    claims: u,
    profile: d,
    timestampAuthority: s,
    contentsSizeBytes: a.contentsSizeBytes
  }), f = await e.signatures.prepare({
    ...a,
    ...o ? {} : { subFilter: c },
    digest: a.digest ?? n.hash ?? "sha256",
    ...h !== void 0 ? { contentsSizeBytes: h } : {}
  });
  try {
    await i?.(f);
    const p = await ns(n, u, f, c, d);
    return await pt(e, { prepared: f, cms: p, timestampAuthority: s, timestampTrust: r });
  } catch (p) {
    throw await e.signatures.cancel(f.signingId).catch(() => {
    }), p;
  }
}
async function Ws(e, t) {
  gt(
    t.prepared.subFilter === "ETSI.RFC3161",
    t.timestampAuthority,
    t.timestampTrust
  );
  try {
    return await pt(e, t);
  } catch (n) {
    throw x.is(n, O.SignatureRefused) ? new x(
      O.SignatureRefused,
      `${n.message}. The signing stays prepared, and this CMS will be refused again: cancel it and prepare again`,
      { details: n.details, cause: n }
    ) : n;
  }
}
function ts(e, t) {
  if (e.kind === "raw")
    return t === "timestamp" ? null : bn(e.claimedAttributes, t);
  const { claimedAttributes: n } = e;
  if (!n?.length) return null;
  throw new x(
    O.InvalidArg,
    "a CMS key returns a finished signature, so `claimedAttributes` can only be stated where that is built",
    { details: { field: "claimedAttributes" } }
  );
}
function gt(e, t, n) {
  if (e && t)
    throw new x(
      O.InvalidArg,
      "a document timestamp is already a timestamp; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  if (n && !t && !e)
    throw new x(
      O.InvalidArg,
      "`timestampTrust` judges a timestamp's authority; pass `timestampAuthority` too",
      { details: { field: "timestampTrust" } }
    );
}
async function pt(e, t) {
  const { prepared: n, timestampAuthority: s } = t, r = mt(n.subFilter), i = async (o) => {
    const c = await $n({ cms: o, prepared: n, profile: r });
    if (!c.ok) throw _(c.reason, c.detail);
  };
  let a = t.cms;
  if (await i(a), r === "timestamp" && t.timestampTrust) {
    const o = await j({
      token: a,
      stamped: { kind: "digest", digest: n.digest, algorithm: n.algorithm }
    });
    if (o.verdict !== "valid") throw _("malformed", "the timestamp token");
    await ht(o, t.timestampTrust);
  }
  return s && (a = await Qn({
    cms: a,
    authority: s,
    trust: t.timestampTrust
  }), await i(a)), e.signatures.complete({
    signingId: n.signingId,
    cms: a,
    expectedVersion: n.expectedVersion
  });
}
async function ns(e, t, n, s, r) {
  if (e.kind === "cms")
    return e.sign({ digest: n.digest, algorithm: n.algorithm, subFilter: s });
  if (r === "timestamp")
    throw new x(O.InvalidArg, "a raw key cannot make a timestamp token");
  return Sn(t, {
    digest: n.digest,
    hash: n.algorithm,
    profile: r,
    signer: e,
    signingTime: r === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
  });
}
const ss = 6;
function He(e) {
  const t = { ocsp: [], crl: [], issuer: [] }, n = (i) => e.extensions?.find((a) => a.extnID === i)?.parsedValue, s = n(k.authorityInfoAccess);
  for (const i of s?.accessDescriptions ?? []) {
    const a = We(i.accessLocation);
    a && (i.accessMethod === k.accessOcsp && t.ocsp.push(a), i.accessMethod === k.accessIssuers && t.issuer.push(a));
  }
  const r = n(k.crlDistributionPoints);
  for (const i of r?.distributionPoints ?? []) {
    if (i.reasons || i.cRLIssuer) continue;
    const a = Array.isArray(i.distributionPoint) ? i.distributionPoint : [];
    for (const o of a) {
      const c = We(o);
      c && t.crl.push(c);
    }
  }
  return t;
}
function is(e) {
  const t = (i) => e.extensions?.find((a) => a.extnID === i);
  if (t(k.basicConstraints)?.parsedValue?.cA) return !1;
  if (t(k.validityAssuredShortTerm)) return !0;
  if (!t(k.noRevAvail)) return !1;
  const s = t(k.authorityInfoAccess)?.parsedValue;
  return !(t(k.crlDistributionPoints) !== void 0 || t(k.freshestCrl) !== void 0 || (s?.accessDescriptions ?? []).some(
    (i) => i.accessMethod === k.accessOcsp
  ));
}
function We(e) {
  return e.type !== ss || typeof e.value != "string" ? null : /^https?:\/\//i.test(e.value) ? e.value : null;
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
  K();
  const { answer: t, certificate: n, issuer: s } = e, r = (i, a) => ({
    says: "nothing",
    kind: t.kind,
    problem: i,
    detail: a
  });
  if (!n.issuer.isEqual(s.subject))
    return r("other-certificate", "the certificate was not issued by the issuer given");
  try {
    return t.kind === "ocsp" ? await as(t.der, n, s, r) : await ds(t.der, n, s, r);
  } catch (i) {
    return r("unreadable", i.message);
  }
}
const rs = {
  1: "malformed request",
  2: "internal error",
  3: "try later",
  5: "a signed request is required",
  6: "unauthorized"
};
async function as(e, t, n, s) {
  const r = K(), i = ne(L(e));
  if (i.offset === -1) return s("unreadable", "the OCSP response is not valid DER");
  const a = new tn({ schema: i.result }), o = a.responseStatus.valueBlock.valueDec;
  if (o !== 0)
    return s(
      "not-successful",
      `the responder answered "${rs[o] ?? `status ${o}`}"`
    );
  const c = a.responseBytes;
  if (!c) return s("unreadable", "the OCSP response carries no answer");
  if (c.responseType !== k.ocspBasic)
    return s("unsupported", `OCSP response type ${c.responseType}`);
  const d = ne(c.response.valueBlock.valueHexView);
  if (d.offset === -1) return s("unreadable", "the OCSP answer is not valid DER");
  const u = new nn({ schema: d.result }), h = u.tbsResponseData;
  let f = null, p = null;
  for (const w of h.responses) {
    const v = r.getAlgorithmByOID(w.certID.hashAlgorithm.algorithmId, !1);
    if (!("name" in v) || typeof v.name != "string") {
      p = w.certID.hashAlgorithm.algorithmId;
      continue;
    }
    const A = new sn();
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
  const m = await os(h.responderID, [n, ...u.certs ?? []]);
  if (!m)
    return s("wrong-signer", "the responder's certificate is not in the response");
  const y = cs(m, n);
  if (!y) {
    const w = await us(m, n, h.producedAt);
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
      if (!(w instanceof rn))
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
async function os(e, t) {
  const n = K();
  for (const s of t)
    if (e instanceof on) {
      if (s.subject.isEqual(e)) return s;
    } else if (e instanceof cn) {
      const r = s.subjectPublicKeyInfo.subjectPublicKey.valueBlock.valueHexView, i = new Uint8Array(await n.digest("SHA-1", L(r)));
      if ($(i, new Uint8Array(e.valueBlock.valueHexView))) return s;
    }
  return null;
}
function cs(e, t) {
  return $(I(e), I(t));
}
async function us(e, t, n) {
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
async function ds(e, t, n, s) {
  const r = ne(L(e));
  if (r.offset === -1) return s("unreadable", "the CRL is not valid DER");
  const i = new an({ schema: r.result });
  if (!i.issuer.isEqual(n.subject))
    return s("other-certificate", "the CRL is not from the certificate's issuer");
  for (const f of i.crlExtensions?.extensions ?? []) {
    if (f.extnID === k.deltaCrlIndicator)
      return s("delta-crl", "the CRL lists only what changed since another list");
    if (f.extnID === k.issuingDistributionPoint) {
      const p = f.parsedValue;
      if (!p) return s("unreadable", "the CRL's scope cannot be read");
      if (p.indirectCRL)
        return s("indirect-crl", "the CRL lists certificates of other issuers");
      const m = fs(t);
      if (p.onlyContainsAttributeCerts || p.onlyContainsUserCerts && m || p.onlyContainsCACerts && !m || p.onlySomeReasons !== void 0)
        return s("out-of-scope", "the CRL does not cover this kind of certificate");
    } else if (f.critical && !ls.has(f.extnID))
      return s("unsupported", `critical CRL extension ${f.extnID}`);
  }
  if (!hs(n))
    return s("wrong-signer", "the issuer's certificate is not made for signing CRLs");
  const a = await vt(
    i.tbsView,
    i.signatureValue,
    n.subjectPublicKeyInfo,
    i.signatureAlgorithm
  );
  if (a === "unsupported")
    return s("unsupported", `signature algorithm ${i.signatureAlgorithm.algorithmId}`);
  if (a === "invalid") return s("signature", "the CRL's signature does not verify");
  const o = {
    kind: "crl",
    thisUpdate: i.thisUpdate.value,
    nextUpdate: i.nextUpdate?.value ?? null,
    responder: null
  }, c = Ge(t.serialNumber), d = (i.revokedCertificates ?? []).find(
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
const ls = /* @__PURE__ */ new Set([
  k.crlNumber,
  k.authorityKeyIdentifier,
  k.authorityInfoAccess,
  k.freshestCrl
]);
function fs(e) {
  return e.extensions?.find(
    (n) => n.extnID === k.basicConstraints
  )?.parsedValue?.cA === !0;
}
function hs(e) {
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
    return await K().verifyWithPublicKey(
      L(e),
      t,
      n,
      s
    ) ? "valid" : "invalid";
  } catch (r) {
    const i = r.message ?? "";
    return /unsupported|unknown|not supported|not implemented|incorrect/i.test(i) ? "unsupported" : "invalid";
  }
}
const ms = 300 * 1e3;
function gs(e, t) {
  const n = t.getTime();
  let s = null, r = null;
  for (const i of e) {
    if (i.says === "nothing") continue;
    if (i.says === "revoked") {
      i.revokedAt.getTime() <= n ? (!r || i.revokedAt < r.revokedAt) && (r = i) : s ?? (s = i);
      continue;
    }
    const a = i.thisUpdate.getTime(), o = i.nextUpdate ? i.nextUpdate.getTime() : a + ms;
    (a >= n || n <= o) && (s ?? (s = i));
  }
  return r ? { status: "revoked", answer: r } : s ? { status: "good", answer: s } : { status: "unknown", answer: null };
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
      const s = t instanceof Uint8Array ? t : I(t), r = D(s);
      return this.certificateByDer.has(r) || this.certificateByDer.set(r, {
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
    const r = `${t}:${D(n)}`;
    let i = this.answerByDer.get(r);
    return i || (i = { kind: t, der: n, inFile: s }, this.answerByDer.set(r, i)), i;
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
    const s = `${D(I(t))}:${D(I(n))}`, r = [...this.answerByDer.values()], i = this.checked.get(s) ?? [];
    for (let o = i.length; o < r.length; o++)
      i.push(yt({ answer: r[o], certificate: t, issuer: n }));
    this.checked.set(s, i);
    const a = await Promise.all(i);
    return r.map((o, c) => ({ answer: o, check: a[c] }));
  }
}
async function ye(e, t) {
  const n = new we();
  if (typeof e.signatures?.getValidationInfo != "function") return n;
  try {
    const s = await e.signatures.getValidationInfo();
    for (const r of s.certificates) n.addCertificate(r);
    for (const r of s.ocspResponses) n.addAnswer("ocsp", r);
    for (const r of s.crls) n.addAnswer("crl", r);
  } catch (s) {
    if (t === "validate" && x.is(s, O.PayloadTooLarge))
      return new we(s.message);
    if (!x.is(s, O.NotImplemented)) throw s;
  }
  return n;
}
async function ps(e, t, n, s = "anywhere") {
  const r = t.filter((o, c) => c === 0 || !$(o, t[c - 1])), i = r.map(B), a = [];
  for (let o = 0; o + 1 < i.length; o++) {
    if (is(i[o])) continue;
    const c = (await e.checksFor(i[o], i[o + 1])).filter(
      (u) => s === "anywhere" || u.answer.inFile
    ), d = gs(
      c.map((u) => u.check),
      n
    );
    a.push({
      certificate: r[o],
      name: q(r[o]),
      issuer: r[o + 1],
      evidence: c.find((u) => u.check === d.answer)?.answer ?? null,
      ...d
    });
  }
  return a;
}
async function F(e, t, n, s = "anywhere") {
  const r = [];
  for (const c of t)
    r.push(c.asked ? await ps(e, c.asked, n, s) : null);
  const i = r.findIndex((c) => c?.some((d) => d.status === "revoked")), a = r.findIndex((c) => c?.every((d) => d.status === "good")), o = i >= 0 ? i : a >= 0 ? a : 0;
  return {
    path: t[o] ?? null,
    rows: r[o] ?? null,
    all: r.flatMap((c) => c ?? [])
  };
}
function ws(e, t) {
  const n = (i) => `"${i.name ?? "a certificate without a name"}"`, s = e.find((i) => i.status === "revoked");
  if (s) {
    const i = s.answer, a = i?.says === "revoked" ? ` on ${i.revokedAt.toISOString()}` : "", o = i?.says === "revoked" && i.reason ? ` (${i.reason})` : "";
    return { status: "revoked", reason: `${n(s)} was withdrawn${a}${o}` };
  }
  const r = e.find((i) => i.status === "unknown");
  return r ? { status: "unknown", reason: `no answer about ${n(r)} speaks for ${t}` } : { status: "good", reason: null };
}
const ve = { kind: "now" }, W = { kind: "earliest-timestamp" };
async function re(e, t, n, s, r) {
  const i = s.kind === "earliest-timestamp", a = [], o = [], c = /* @__PURE__ */ new Map(), d = [...e].sort(
    (u, h) => (h.signature.revisionIndex ?? -1) - (u.signature.revisionIndex ?? -1)
  );
  for (const u of d) {
    const { revisionIndex: h, byteRange: f } = u.signature;
    let p = null;
    if (i && h !== null && f) {
      const T = f[2] + f[3];
      for (const C of o)
        C.revision <= h || C.prefix < T || (!p || C.time.genTime < p.genTime) && (p = C.time);
    }
    if (u.kind === "timestamp") {
      const T = p ? be(p.genTime) : ve, C = u.token ? await ke(u.token, t, p, n, r) : null, R = C?.verdict ?? null, U = C && u.integrity === "valid" ? Ye(C) : null;
      U && h !== null && f && f[0] === 0 && (a.push({ ...U, revisionIndex: h }), o.push({ time: U, revision: h, prefix: f[1] })), c.set(u, {
        trust: R?.trust ?? "unknown",
        trustReason: R?.trustReason ?? void 0,
        trustProblem: R ? R.trustProblem : "other",
        trustedThrough: R?.trustedThrough ?? null,
        trustGaps: R ? [...R.trustGaps] : [],
        validationTime: T,
        path: C?.path ?? null,
        held: C?.held ?? [],
        revocation: R?.revocation ?? "unknown",
        revocationAnswered: R?.revocationAnswered ?? !1,
        revocationReason: R?.revocationReason ?? void 0,
        timestamp: R,
        reliesOn: U,
        // A sound token over these bytes whose authority isn't trusted proves no time to you.
        withoutTime: R && u.integrity === "valid" && R.cryptography === "valid" ? "untrusted" : "no-timestamp",
        timestampPath: null,
        timestampHeld: [],
        withoutIssuer: C?.withoutIssuer ? [C.withoutIssuer] : []
      });
      continue;
    }
    const m = [];
    for (const T of u.tokens)
      m.push(
        await ke(T, t, p, n, r, u.internal?.certificates)
      );
    const y = Ts(m), l = (y ?? m[0])?.verdict ?? null, g = y ? Ye(y) : null, b = i ? g && p ? g.genTime <= p.genTime ? g : p : g ?? p : null, w = i ? b ? be(b.genTime) : ve : Nn(s);
    let v;
    n.storeLimit !== null ? v = X(n.storeLimit) : u.internal ? v = await at(
      u.internal,
      t,
      w,
      n.certificates,
      n.checks,
      r,
      u.certification ? "certification" : "signatures"
    ) : v = { status: "unknown", problem: "other", trustedThrough: null, gaps: [], paths: [] };
    const A = v.paths.length > 0 ? kt(await F(n, v.paths, M(w)), w) : { status: "unknown", answered: !1, reason: n.storeLimit ?? vs }, E = {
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
    c.set(u, E), h !== null && f && f[0] === 0 && g && g === b && await ys(u, E, g, n) && o.push({ time: g, revision: h, prefix: f[1] });
  }
  return { judgements: c, documentTimestamps: a };
}
async function ys(e, t, n, s) {
  const { internal: r, integrity: i, cryptography: a } = e;
  if (!r || i !== "valid" || a !== "valid" || r.digestAlgorithm === "sha1" || !r.bindings.some((d) => d.version === 2 && d.algorithm && d.algorithm !== "sha1") || !t.timestamp || !n.revocationChecked || Date.parse(n.genTime) > Date.now() || t.trust !== "trusted" || t.revocation !== "good")
    return !1;
  const o = await F(
    s,
    t.held,
    M(t.validationTime),
    "file"
  ), c = await F(
    s,
    n.held,
    M(t.timestamp.validationTime),
    "file"
  );
  return !!o.rows?.every((d) => d.status === "good") && !!c.rows?.every((d) => d.status === "good");
}
const vs = "the signer is not trusted, so there is no issuer to check an answer against";
function kt(e, t) {
  return e.rows ? {
    ...ws(e.rows, ks(t)),
    answered: e.rows.some((s) => s.evidence !== null)
  } : {
    status: "unknown",
    answered: !1,
    reason: `"${e.path ? q(e.path.path[0]) ?? "a certificate without a name" : "a certificate without a name"}" is trusted as it is, and the certificate that issued it isn't at hand, so nobody was asked whether it was withdrawn`
  };
}
function bt(e, t, n, s, r) {
  return {
    kind: e.kind,
    revisionIndex: e.signature.revisionIndex,
    subject: e.cms ? q(e.cms.signerCertificate) : null,
    reliesOn: t.reliesOn,
    withoutTime: t.withoutTime,
    signer: {
      trusted: t.trust === "trusted",
      path: t.path,
      held: t.held
    },
    documentTimestamps: n,
    pool: s,
    answersFrom: r
  };
}
function ks(e) {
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
async function St(e, t, n, s, r = async (i) => e.signatures.analyze({ since: { signatureIndex: i.index } })) {
  const i = {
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
    return i.integrity = t.chainValid ? "invalid" : "indeterminate", i;
  n.kind === "signature" && (i.certification = await bs(t, n, r));
  const a = n.kind === "timestamp" ? await As(e, n, i) : await Ss(e, n, i);
  a.internal && s.addCarried(a.internal.certificates, a.internal.revocation);
  for (const o of [...a.tokens, ...a.token ? [a.token] : []])
    o.token && s.addCarried(o.token.certificates, o.token.revocation);
  return a;
}
async function bs(e, t, n) {
  if (t.revisionIndex === e.revisions.length - 1)
    return t.catalogCertification && t.docMdp !== null;
  if (t.revisionIndex !== null)
    try {
      const { restrictions: s } = await n(t);
      return s.some((r) => r.source === "docmdp" && r.own);
    } catch {
    }
  return t.docMdp !== null;
}
async function Ss(e, t, n) {
  let s;
  try {
    const i = await e.signatures.getContents(t.field);
    s = Ae(i), n.cms = s.parsed;
    const a = await e.signatures.getDigest(t.field, s.digestAlgorithm), o = $(a, s.messageDigest);
    n.integrity = t.coverage === "whole-revision" && o ? "valid" : "invalid";
  } catch (i) {
    return n.integrity = i instanceof z && i.reason === "unsupported" ? "indeterminate" : "invalid", i instanceof z || (n.integrity = "indeterminate"), n;
  }
  n.internal = s, n.cryptography = await nt(s);
  const r = Ie(s.signerInfo);
  for (const i of s.timestampTokens)
    n.tokens.push(
      await j({
        token: i,
        stamped: { kind: "bytes", bytes: r },
        certificates: s.certificates
      })
    );
  return n;
}
async function As(e, t, n) {
  let s;
  try {
    s = await e.signatures.getContents(t.field);
  } catch {
    return n;
  }
  const r = await j({
    token: s,
    stamped: {
      kind: "digest-with",
      digest: (a) => e.signatures.getDigest(t.field, a)
    }
  }).catch(() => null);
  if (!r || (n.token = r, n.cms = r.token?.parsed ?? null, r.problem === "unreadable")) return n;
  const i = r.problem !== "imprint";
  return n.integrity = t.coverage === "whole-revision" && i ? "valid" : "invalid", n.cryptography = i ? r.verdict : (await j({
    token: s,
    stamped: {
      kind: "digest",
      digest: r.info.imprint,
      algorithm: r.info.imprintAlgorithm
    }
  })).verdict, n;
}
async function ke(e, t, n, s, r, i = []) {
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
    certificates: [...i, ...s.certificates],
    trust: t,
    trustCheck: r,
    at: a,
    genTime: e.info.genTime,
    checks: s.checks
  }));
  const u = d.status, h = u === "trusted" ? d.path ?? null : null, f = u === "trusted" ? d.paths : [], p = d.withoutIssuer ?? null, m = h ? kt(await F(s, f, M(a)), a) : {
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
    authorityName: c ? q(c) : null,
    qualification: await Is(
      t,
      r,
      e,
      a,
      i,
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
async function Is(e, t, n, s, r, i, a, o) {
  if (!e?.qualification || !n.token || !n.info) return null;
  const c = n.token.parsed.signerCertificate, d = [...n.token.certificates, ...r, ...i.certificates].map(I).filter((h) => !$(h, c)), u = await tt(e, {
    use: "timestamps",
    at: M(s).toISOString(),
    atKind: s.kind,
    check: t,
    certificate: c,
    candidates: d,
    stampedAt: n.info.genTime.toISOString()
  });
  return u?.use === "timestamps" ? un(u, a, o) : null;
}
function be(e) {
  return { kind: "timestamp", stampedAt: e, genTime: e, tokenVerified: !0 };
}
function Ts(e) {
  let t = null;
  for (const n of e)
    n.verdict.summary === "valid" && (!t || n.verdict.stampedAt < t.verdict.stampedAt) && (t = n);
  return t;
}
async function At(e) {
  const t = e.revisionIndex === null ? [] : e.documentTimestamps.filter((m) => m.revisionIndex > e.revisionIndex), n = (m) => m.reduce(
    (y, l) => !y || l.genTime > y.genTime ? l : y,
    null
  ), s = n(t)?.genTime ?? null, r = (m, y, l = []) => ({
    verdict: {
      enabled: !1,
      provenAt: m,
      expiresAt: null,
      documentTimestampedAt: s,
      missing: y.map(({ certificate: g, reason: b }) => ({ certificate: g, reason: b }))
    },
    rows: l,
    gaps: y
  }), i = e.reliesOn;
  if (!i)
    return r(null, [{ certificate: e.subject, reason: e.withoutTime, der: null }]);
  if (e.kind === "signature" && (!e.signer.trusted || !e.signer.path))
    return r(i.genTime, [
      { certificate: e.subject, reason: "untrusted", der: null }
    ]);
  const a = new Date(i.genTime), o = [], c = async (m) => {
    const y = await F(e.pool, m, a, e.answersFrom);
    if (y.rows) return y.rows;
    const l = y.path?.path[0] ?? null;
    return l && o.push({ certificate: q(l), reason: "no-answer", der: l }), [];
  }, d = [
    ...e.kind === "signature" ? await c(e.signer.held) : [],
    ...await c(i.held)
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
  if (f.length > 0) return r(i.genTime, f, h);
  const p = n([i, ...t]);
  return {
    verdict: {
      enabled: !0,
      provenAt: i.genTime,
      expiresAt: B(p.authorityCertificate).notAfter.value.toISOString(),
      documentTimestampedAt: s,
      missing: []
    },
    rows: h,
    gaps: []
  };
}
const Cs = ["invalid", "indeterminate", "valid-untrusted", "valid"], Xe = (e) => Cs.indexOf(e);
function te(e) {
  return e.reduce((t, n) => Xe(n) < Xe(t) ? n : t);
}
const It = (e) => e === "valid" || e === "valid-untrusted";
function xs(e, t) {
  return e === "invalid" && t !== "invalid" && It(t) ? t : te([e, t]);
}
const Rs = [
  "invalid",
  "indeterminate",
  "invalid-once-saved",
  "valid-untrusted",
  "valid"
];
function Qe(e) {
  const t = e.shownSummary, n = e.invalidationPredicted && It(t) ? "invalid-once-saved" : t;
  return Rs.indexOf(n);
}
const ae = (e) => e.signature.revisionIndex;
function Os(e, t) {
  const [n, s] = [ae(e), ae(t)];
  return n !== null && (s === null || n < s);
}
function $s(e, t) {
  const [n, s] = [ae(e), ae(t)];
  return n === null ? s === null : s === null || n > s;
}
function Gs(e) {
  const t = e[0];
  if (!t) return null;
  let n = t, s = t;
  for (const a of e.slice(1)) {
    const o = Qe(a), c = Qe(n);
    (o < c || o === c && Os(a, n)) && (n = a), $s(a, s) && (s = a);
  }
  const r = te(e.map((a) => a.summary)), i = te(e.map((a) => a.persistedSummary));
  return {
    summary: r,
    persistedSummary: i,
    shownSummary: te(e.map((a) => a.shownSummary)),
    invalidationPredicted: r === "invalid" && i !== "invalid",
    decidedBy: n,
    coverage: {
      last: s,
      complete: s.signature.revisionIndex !== null && s.modifications.verdict === "unchanged" && !s.modifications.laterRevisions
    },
    certification: e.find((a) => a.signature.catalogCertification) ?? null
  };
}
async function Ds(e, t) {
  K();
  const n = new dn();
  return await n.createForCertificate(e, {
    hashAlgorithm: "SHA-1",
    issuerCertificate: t
  }), new Uint8Array(n.toSchema(!0).toBER(!1));
}
const Tt = 1024 * 1024, Es = 8;
async function Ct(e) {
  const { readings: t, trust: n, pool: s, source: r, maxCrlBytes: i } = e, a = /* @__PURE__ */ new Map();
  if (!n) return a;
  const o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), d = async (f, p) => {
    try {
      return await r.fetch(f);
    } catch (m) {
      const y = x.is(m, O.Network);
      return p({
        detail: m.message,
        // No answer came. Whoever reports it needs the address that was asked.
        network: y ? new x(O.Network, m.message, {
          details: { ...m.details, source: f.url },
          cause: m
        }) : x.is(m) ? null : new x(
          O.Network,
          `${f.url} did not answer: ${m.message}`,
          { details: { source: f.url }, cause: m }
        )
      }), null;
    }
  }, u = async (f) => {
    const p = D(f.certificate);
    if (o.has(p)) return !1;
    if (o.add(p), !r)
      return a.set(p, { detail: "no `revocation` source was given to ask with", network: null }), !1;
    const m = B(f.certificate), y = B(f.issuer), l = He(m);
    let g = null;
    const b = (v) => {
      g?.network || (g = v);
    }, w = [];
    for (const v of l.ocsp)
      w.push({ kind: "ocsp", url: v, body: await Ds(m, y) });
    for (const v of l.crl) w.push({ kind: "crl", url: v });
    if (w.length === 0)
      return a.set(p, { detail: "the certificate names no address to ask at", network: null }), !1;
    for (const v of w) {
      const A = await d(v, b);
      if (!A) continue;
      if (v.kind === "crl" && A.byteLength > i) {
        b({
          detail: `the list at ${v.url} is ${A.byteLength} bytes, over maxCrlBytes (${i})`,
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
    if (c.has(p) || !r) return !1;
    c.add(p);
    const m = s.certificates.length;
    for (const y of He(B(f)).issuer) {
      const l = await d({ kind: "issuer", url: y }, () => {
      });
      if (l) {
        for (const g of Bs(l)) s.addCertificate(g, !1);
        if (s.certificates.length > m) return !0;
      }
    }
    return !1;
  };
  for (let f = 0; f < Es; f++) {
    let p = !1;
    for (const m of e.times) {
      const y = await re(t, n, s, m, e.trustCheck);
      for (const l of t) {
        if (e.wanted && !e.wanted(l)) continue;
        const g = y.judgements.get(l);
        for (const w of g.withoutIssuer)
          await h(w) && (p = !0);
        const b = await Ps(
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
async function Ps(e, t, n, s) {
  const r = [];
  if (t.held.length > 0 && r.push(
    ...(await F(n, t.held, M(t.validationTime))).all
  ), e.kind === "signature" && t.timestampPath && t.timestamp && r.push(
    ...(await F(
      n,
      t.timestampHeld,
      M(t.timestamp.validationTime)
    )).all
  ), s && t.reliesOn) {
    const i = t.reliesOn;
    r.push(...(await F(n, i.held, new Date(i.genTime))).all);
  }
  return r;
}
function Bs(e) {
  try {
    return [B(e)];
  } catch {
  }
  try {
    const t = ne(L(e));
    if (t.offset === -1) return [];
    const n = new ln({ schema: t.result });
    return (new fn({ schema: n.content }).certificates ?? []).filter(
      (r) => r instanceof Se
    );
  } catch {
    return [];
  }
}
async function Ys(e, t = {}) {
  return xt(e, t);
}
async function xt(e, t, n, s) {
  if (!e.signatures) throw new Error("this engine does not implement signatures");
  const r = await e.signatures.list(), i = t.trust ?? null, a = n ?? await ye(e, "validate"), o = t.until ?? "persisted", c = /* @__PURE__ */ new Map(), d = (l, g) => {
    const b = `${l.index} ${g}`;
    let w = c.get(b);
    return w || (w = Promise.resolve(
      e.signatures.analyze({ since: { signatureIndex: l.index }, until: g })
    ), w.catch(() => {
    }), c.set(b, w)), w;
  }, u = [];
  for (const l of r.signatures)
    l.signed && u.push(
      await St(e, r, l, a, (g) => d(g, o))
    );
  const h = t.validationTime ?? W, f = {};
  t.revocation && i && a.storeLimit === null && await Ct({
    readings: u,
    trust: i,
    trustCheck: f,
    pool: a,
    source: t.revocation,
    maxCrlBytes: Tt,
    times: h.kind === "earliest-timestamp" ? [W] : [W, h]
  });
  const p = await re(u, i, a, W, f), m = h.kind === "earliest-timestamp" ? p : await re(u, i, a, h, f), y = [];
  for (const l of u) {
    const g = m.judgements.get(l), b = p.judgements.get(l), w = await Je(r, l.signature, o, d), v = w.basis === "working-copy" ? await Je(r, l.signature, "persisted", d) : w, A = (R) => l.integrity === "invalid" || l.cryptography === "invalid" || R === "forbidden" ? "invalid" : l.integrity === "indeterminate" || l.cryptography === "unsupported" || R === "indeterminate" ? "indeterminate" : g.revocation === "revoked" ? "invalid" : g.trust === "trusted" ? "valid" : "valid-untrusted", E = A(w.verdict), T = A(v.verdict), C = await At(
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
      signerName: l.cms ? hn(l.cms.signerCertificate) : null,
      validationTime: g.validationTime,
      revocation: g.revocation,
      revocationAnswered: g.revocationAnswered,
      ...g.revocationReason ? { revocationReason: g.revocationReason } : {},
      modifications: w,
      summary: E,
      persistedSummary: T,
      invalidationPredicted: E === "invalid" && T !== "invalid",
      shownSummary: xs(E, T),
      cms: l.cms,
      timestamp: g.timestamp,
      longTerm: C.verdict,
      qualification: await Vs(i, f, l, g, a, [
        E,
        T
      ])
    });
  }
  return y;
}
async function Vs(e, t, n, s, r, i) {
  if (!e?.qualification || n.kind === "timestamp" || !n.internal) return null;
  const a = I(n.internal.signerCertificate), o = [...n.internal.certificates, ...r.certificates].map(I).filter((h) => !$(h, a)), c = await tt(e, {
    use: "signatures",
    at: M(s.validationTime).toISOString(),
    atKind: s.validationTime.kind,
    check: t,
    certificate: a,
    candidates: o,
    stampedAt: null
  });
  if (c?.use !== "signatures") return null;
  const { reliesOn: d, revocation: u } = s;
  return mn(
    c,
    i,
    d && !d.revocationChecked ? "unknown" : u
  );
}
async function Xs(e) {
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
    const r = await s(t, n), i = r.current.primary, a = i && i.verdict === "forbidden" ? `object ${i.objectNumber}, ${i.rule}${i.detail ? `: ${i.detail}` : ""}` : i && i.verdict === "incomplete" ? `object ${i.objectNumber}: ${i.detail ?? "incomplete evidence"}` : void 0;
    return {
      verdict: r.current.verdict,
      detail: a,
      basis: r.basis.source,
      ...r.later.revisionCount > 0 ? { laterRevisions: r.later.revisionCount } : {},
      ...r.later.undoneObjectNumbers.length > 0 ? { undone: !0 } : {}
    };
  } catch (r) {
    return {
      verdict: "indeterminate",
      detail: `analysis failed: ${r.message}`,
      basis: "persisted"
    };
  }
}
const Ns = { "P-256": 32, "P-384": 48, "P-521": 66 };
function Qs(e, t) {
  const n = Ns[t], s = (a) => new x(O.InvalidArg, `not a DER ECDSA signature: ${a}`, {
    details: { field: "der" }
  });
  let r;
  try {
    const a = gn(e, 0, e.byteLength);
    if (a.tag !== 48) throw s("it is not a sequence");
    r = pn(e, a);
  } catch (a) {
    throw a instanceof z ? s("it does not parse") : a;
  }
  if (r.length !== 2 || r.some((a) => a.tag !== 2))
    throw s("it does not hold two integers");
  const i = new Uint8Array(n * 2);
  return r.forEach((a, o) => {
    let c = a.contentStart;
    for (; c < a.contentEnd - 1 && e[c] === 0; ) c++;
    const d = a.contentEnd - c;
    if (d > n) throw s(`a number is ${d} bytes, ${t} takes ${n}`);
    i.set(e.subarray(c, a.contentEnd), (o + 1) * n - d);
  }), i;
}
async function Js(e, t) {
  if (!e.signatures) throw new Error("this engine does not implement signatures");
  if (!t?.trust)
    throw new x(
      O.InvalidArg,
      "addValidationInfo() needs `trust`: the answers kept are the ones for paths you trust",
      { details: { field: "trust" } }
    );
  const { trust: n } = t;
  await e.signatures.addValidationInfo({});
  const s = await e.signatures.list(), r = await ye(e, "collect"), i = [];
  for (const l of s.signatures)
    l.signed && i.push(await St(e, s, l, r));
  const a = Ms(i, t.fields);
  for (const l of t.known?.certificates ?? []) r.addCertificate(l, !1);
  for (const l of t.known?.ocspResponses ?? []) r.addAnswer("ocsp", l, !1);
  for (const l of t.known?.crls ?? []) r.addAnswer("crl", l, !1);
  const o = {}, c = await Ct({
    readings: i,
    wanted: (l) => a.has(l),
    trust: n,
    trustCheck: o,
    pool: r,
    source: t.revocation ?? null,
    maxCrlBytes: t.maxCrlBytes ?? Tt,
    times: [W]
  }), d = await re(i, n, r, W, o), u = {
    certificates: /* @__PURE__ */ new Map(),
    ocspResponses: /* @__PURE__ */ new Map(),
    crls: /* @__PURE__ */ new Map()
  }, h = (l, g) => l.set(D(g), g);
  for (const l of i) {
    if (!a.has(l)) continue;
    const g = d.judgements.get(l), b = await At(
      // With what is about to be stored: what a reader will find afterwards.
      bt(l, g, d.documentTimestamps, r, "anywhere")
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
function Ms(e, t) {
  if (!t) return new Set(e);
  const n = /* @__PURE__ */ new Set();
  for (const s of t) {
    const r = e.find(
      ({ signature: i }) => s.kind === "fqn" ? i.fieldName === s.name : i.field.kind === "objectNumber" && i.field.objectNumber === s.objectNumber
    );
    if (!r)
      throw new x(
        O.NotFound,
        `no signature in field ${s.kind === "fqn" ? `"${s.name}"` : `object ${s.objectNumber}`}`,
        { details: { field: "fields" } }
      );
    n.add(r);
  }
  return n;
}
function Ze(e, t, n) {
  const s = t.gaps[0], r = e.signature.fieldName, i = s.der ? n.get(D(s.der)) : void 0;
  if (s.reason === "no-answer" && i?.network) return i.network;
  const a = s.certificate ? `"${s.certificate}"` : "a certificate", o = {
    "no-timestamp": `the signature in "${r}" has no timestamp you trust, so no time is proven to judge its certificates at`,
    untrusted: `${a} does not lead to a certificate in \`trust\``,
    revoked: `${a} was withdrawn by the time of the signature's timestamp`,
    "no-answer": `no answer that checks out says ${a} was good at the signature's timestamp${i ? `: ${i.detail}` : ""}`
  };
  return new x(
    O.SignatureRefused,
    `validation data not added: ${o[s.reason]}`,
    { details: { reason: s.reason, certificate: s.certificate, field: r } }
  );
}
export {
  z as CmsError,
  ti as EMAIL_ADDRESS_OID,
  Js as addValidationInfo,
  Qn as attachSignatureTimestamp,
  Ii as buildDetachedCms,
  q as certificateCommonName,
  ni as certificateSubject,
  si as claimedBytes,
  ii as claimedBytesOf,
  ri as claimedEmailAddress,
  ai as claimedText,
  oi as claimedTextOf,
  ci as combineTrust,
  Ws as completeSignature,
  ui as createTestCertificateAuthority,
  di as createTestSigner,
  li as createTestTimestampAuthority,
  Gs as documentVerdict,
  Qs as ecdsaRawFromDer,
  fi as generateSigningKeyPair,
  hi as httpRevocationSource,
  mi as httpTimestampAuthority,
  gi as indexedDbKeyStore,
  pi as memoryKeyStore,
  wi as parseDetachedCms,
  yi as personalSigner,
  mt as profileFor,
  vi as remoteSigner,
  ki as selfSignedCertificate,
  Hs as sign,
  bi as trustedCertificates,
  qs as validateCertificatePath,
  zs as validateChain,
  Ys as validateSignatures,
  nt as verifyCmsSignature,
  $n as verifyForCompletion,
  Xs as verifyTimestampToken,
  Si as webCryptoSigner
};
//# sourceMappingURL=index-CzUhoJN3.js.map

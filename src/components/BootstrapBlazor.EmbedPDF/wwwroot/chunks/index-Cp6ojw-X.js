var $e = Object.defineProperty;
var Ee = (t, e, n) => e in t ? $e(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var F = (t, e, n) => Ee(t, typeof e != "symbol" ? e + "" : e, n);
import { readCmsParts as ie, withSignerCertificate as De, parseCmsInternal as H, certDer as C, certificateFromDer as E } from "./parse-BNZey3Fv.js";
import { parseDetachedCms as dn } from "./parse-BNZey3Fv.js";
import { r as Oe, c as Be, v as Pe, d as Ve, a as re, b as Ne } from "./timestamp-YjVubp40.js";
import { aR as $, b0 as K, t as x, b8 as T, bz as k, bA as b, aS as ae, bB as Ue, bC as Me, bD as Fe, bE as R, bF as je, aW as v, f as L, bG as Le, bH as ze, bI as _e, b5 as Ke, bJ as qe, bK as He, O as We, bL as Ge, b1 as Xe, b2 as Ye } from "./wasm-url-asset-Dc0HnHB_.js";
import { bM as fn, bN as mn, bO as hn, bP as gn, bQ as pn, bR as wn, bS as vn, bT as yn, bU as kn, bV as bn, bW as An } from "./wasm-url-asset-Dc0HnHB_.js";
import { C as P } from "./error-CbfoSMwv.js";
import { certificateCommonName as M } from "./self-signed-BsJCIg7s.js";
import { selfSignedCertificate as Tn } from "./self-signed-BsJCIg7s.js";
import { a as Je, e as Y, r as Qe, c as Ze } from "./splice-DZQMGiQI.js";
function W(t) {
  return new Uint8Array(t.signature.getValue());
}
async function D(t) {
  const e = $();
  let n, s;
  try {
    n = ie(t.token, "tst-info", { certificates: t.certificates }), s = Oe(n.eContent);
  } catch (m) {
    return { verdict: "unsupported", problem: "unreadable", detail: m instanceof P ? m.message : String(m), info: null, token: null };
  }
  const r = De(n), i = (m, f, d) => ({ verdict: m, problem: f, detail: d, info: s, token: r }), { stamped: a } = t;
  if (a.kind === "digest" && s.imprintAlgorithm !== a.algorithm)
    return i(
      "invalid",
      "imprint-algorithm",
      `the token stamps a ${s.imprintAlgorithm} digest, not the ${a.algorithm} digest it was given`
    );
  const c = a.kind === "digest" ? a.digest : a.kind === "digest-with" ? await a.digest(s.imprintAlgorithm) : new Uint8Array(
    await e.digest(
      K[s.imprintAlgorithm],
      x(a.bytes)
    )
  );
  if (!T(s.imprint, c))
    return i("invalid", "imprint", "the token's message imprint is not the stamped digest");
  const u = new Uint8Array(
    await e.digest(K[n.digestAlgorithm], x(n.eContent))
  );
  if (!T(u, n.messageDigest))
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
  const o = await Be(r);
  if (o === "invalid")
    return i(
      "invalid",
      "binding",
      "the token's certificate binding names another certificate than the one that signed it"
    );
  const l = await Pe(r);
  return l === "invalid" ? i("invalid", "signature", "the token signature does not verify") : l === "unsupported" ? i(
    "unsupported",
    "unsupported-algorithm",
    "the token's signature algorithm is not supported"
  ) : o === "absent" ? i(
    "unsupported",
    "no-binding",
    "the token does not bind its authority's certificate, which RFC 3161 requires"
  ) : o === "unsupported" ? i(
    "unsupported",
    "unsupported-algorithm",
    "the token's certificate binding uses a hash that is not supported"
  ) : { verdict: "valid", problem: null, detail: null, info: s, token: r };
}
function O(t, e) {
  return new k(
    b.SignatureRefused,
    `signing refused (${t}): ${e}`,
    { details: { reason: t } }
  );
}
const et = 8192, tt = 16384, nt = 10240, st = 64, J = 4096, U = 4 * 1024 * 1024;
function it(t) {
  const { key: e, profile: n, timestampAuthority: s } = t, r = e.kind === "cms" ? Q(e) : n === "timestamp" ? void 0 : rt(e, n), i = s ? Q(s) : void 0, a = t.contentsSizeBytes;
  if (e.kind === "raw" && r !== void 0) {
    const l = oe(r);
    if (a !== void 0 && r > a)
      throw O(
        "too-large",
        `the key's signature takes up to ${r} bytes and ${a} were asked for: ${l}`
      );
    if (r > U)
      throw O(
        "too-large",
        `the key's signature takes up to ${r} bytes: ${l}`
      );
  }
  if (a !== void 0) return a;
  const c = s ? tt : void 0;
  if (r === void 0) return c;
  const u = s ? r + (i ?? nt) + st : r, o = Math.min(U, ce(u));
  return o > (c ?? et) ? o : c;
}
function oe(t) {
  const e = ce(t);
  return e > U ? "that is more than a signature may reserve" : `pass \`contentsSizeBytes: ${e}\``;
}
function ce(t) {
  return Math.ceil(t / J) * J;
}
function Q(t) {
  const e = t.maxCmsBytes;
  if (e !== void 0) {
    if (!Number.isInteger(e) || e < 1 || e > U)
      throw new k(
        b.InvalidArg,
        `maxCmsBytes must be a whole number of bytes from 1 to ${U}`,
        { details: { field: "maxCmsBytes" } }
      );
    return e;
  }
}
function rt(t, e) {
  const n = at(t);
  if (n !== void 0)
    return Ve({
      hash: t.hash,
      profile: e,
      signer: t,
      signatureLength: n,
      signingTime: e === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
    });
}
function at(t) {
  const e = t.certificateChain[0];
  if (!e) return;
  const n = ae.fromBER(x(e)).subjectPublicKeyInfo.parsedKey;
  if (n instanceof Ue) {
    const s = n.modulus.valueBlock.valueHexView;
    return s[0] === 0 ? s.byteLength - 1 : s.byteLength;
  }
  if (n instanceof Me) {
    const s = Fe.find(n.namedCurve);
    return s ? s.size * 2 : void 0;
  }
}
async function ot(t) {
  const { cms: e, prepared: n, profile: s } = t;
  if (e.byteLength > n.contentsSizeBytes)
    return {
      ok: !1,
      reason: "too-large",
      detail: `the signature is ${e.byteLength} bytes and ${n.contentsSizeBytes} were reserved: ${oe(e.byteLength)}`
    };
  if (s === "timestamp") return ct(e, n);
  let r;
  try {
    r = H(e);
  } catch (u) {
    return {
      ok: !1,
      reason: "malformed",
      detail: u instanceof P ? u.message : String(u)
    };
  }
  const i = r.parsed;
  if (i.digestAlgorithm !== n.algorithm)
    return {
      ok: !1,
      reason: "algorithm-mismatch",
      detail: `the CMS digests with ${i.digestAlgorithm}, the document was prepared with ${n.algorithm}`
    };
  if (!T(i.messageDigest, n.digest))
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
  const a = await re(r);
  if (a !== "valid")
    return {
      ok: !1,
      reason: "signature-invalid",
      detail: a === "unsupported" ? "the signature or its certificate binding uses an algorithm that is not supported" : "the signature does not verify"
    };
  const c = W(r.signerInfo);
  for (const u of r.timestampTokens) {
    const o = await D({
      token: u,
      stamped: { kind: "bytes", bytes: c },
      certificates: r.certificates
    });
    if (o.verdict === "invalid")
      return {
        ok: !1,
        reason: o.problem === "imprint" ? "digest-mismatch" : "signature-invalid",
        detail: `the signature's timestamp does not belong to it: ${o.detail}`
      };
  }
  return { ok: !0 };
}
async function ct(t, e) {
  const n = await D({
    token: t,
    stamped: { kind: "digest", digest: e.digest, algorithm: e.algorithm }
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
        detail: `the token stamps a ${n.info.imprintAlgorithm} digest, the document was prepared with ${e.algorithm}`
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
async function tn(t, e, n = { kind: "now" }) {
  return ue(t, e, n, []);
}
async function ue(t, e, n, s) {
  if (!e) return { status: "unknown", reason: "no trust anchors configured" };
  const r = await e.anchors();
  if (r.length === 0) return { status: "unknown", reason: "no trust anchors configured" };
  $();
  let i;
  try {
    i = t instanceof Uint8Array ? H(t) : t;
  } catch (a) {
    return { status: "untrusted", reason: a.message };
  }
  return fe({
    target: i.signerCertificate,
    candidates: [...i.certificates, ...s],
    anchors: r,
    at: N(n)
  });
}
async function de(t) {
  const { token: e, trust: n, genTime: s } = t;
  if (!n) return { status: "unknown", reason: "no trust anchors configured" };
  const r = n.timestampAnchors ? await n.timestampAnchors() : await n.anchors();
  if (r.length === 0)
    return {
      status: "unknown",
      reason: n.timestampAnchors ? "no timestamp anchors configured" : "no trust anchors configured"
    };
  $();
  const i = e.signerCertificate, a = dt(i);
  if (a) return { status: "untrusted", reason: a };
  if (!Z(i, s))
    return {
      status: "untrusted",
      reason: "the token is dated outside its authority certificate's validity"
    };
  const c = N(t.at ?? { kind: "now" }), u = C(i);
  return r.some((o) => T(o, u)) ? Z(i, c) ? { status: "trusted", path: [u] } : {
    status: "untrusted",
    reason: "the authority's certificate is not valid at the time it is judged"
  } : fe({
    target: i,
    candidates: [...e.certificates, ...t.certificates ?? []],
    anchors: r,
    at: c
  });
}
function N(t) {
  return t.kind === "now" ? /* @__PURE__ */ new Date() : new Date(le(t));
}
function ut(t) {
  if (t.kind === "now") return { kind: "now" };
  const e = le(t);
  return { kind: "timestamp", stampedAt: e, genTime: e, tokenVerified: !0 };
}
function le(t) {
  return t.stampedAt === void 0 ? t.genTime : t.stampedAt;
}
function Z(t, e) {
  return t.notBefore.value <= e && e <= t.notAfter.value;
}
function dt(t) {
  const e = t.extensions?.find(
    (s) => s.extnID === v.extendedKeyUsage
  );
  if (!e)
    return "the authority's certificate has no extended key usage, so it is not made for timestamping";
  const n = e.parsedValue?.keyPurposes ?? [];
  return n.includes(v.timeStamping) ? n.length > 1 ? "the authority's certificate allows other uses besides timestamping" : e.critical ? null : "the authority's certificate does not mark its timestamping purpose as critical" : "the authority's certificate does not allow timestamping";
}
async function fe(t) {
  const { target: e, at: n } = t, s = C(e), r = (u) => T(u, s), i = /* @__PURE__ */ new Map();
  for (const u of t.candidates) {
    const o = C(u), l = R(o);
    !r(o) && !i.has(l) && i.set(l, u);
  }
  const a = [...i.values()], c = t.anchors.some(r);
  try {
    const u = t.anchors.filter((d) => !r(d)).map(E), o = c ? [...u, e] : u, m = await new je({
      certs: c ? [e] : [...a, e],
      trustedCerts: o,
      checkDate: n,
      findIssuer: lt(e)
    }).verify();
    if (!m.result) {
      const d = mt(e, o, a);
      return {
        status: "untrusted",
        reason: d ? `no certificate was found that issued "${ht(d)}"` : m.resultMessage || `chain validation code ${m.resultCode}`,
        ...d ? { withoutIssuer: C(d) } : {}
      };
    }
    const f = m.certificatePath ?? [];
    return f.length === 0 || !r(C(f[0])) ? {
      status: "untrusted",
      reason: "the validated path does not begin with the certificate that signed"
    } : { status: "trusted", path: f.map(C) };
  } catch (u) {
    return { status: "untrusted", reason: u.message };
  }
}
function lt(t) {
  let e;
  return async (n, s, r) => {
    e ?? (e = ft(t, s, r));
    const { issuers: i, steps: a } = await e, c = a.get(n);
    return c === void 0 ? [] : (i.get(n) ?? []).filter((u) => a.get(u) === c - 1);
  };
}
async function ft(t, e, n) {
  const s = (u) => e.trustedCerts.some((o) => T(o.tbsView, u.tbsView)), r = /* @__PURE__ */ new Map(), i = [t];
  for (; i.length > 0; ) {
    const u = i.pop();
    if (r.has(u)) continue;
    const l = (s(u) ? [] : await e.defaultFindIssuer(u, e, n)).filter((m) => !T(m.tbsView, u.tbsView));
    r.set(u, l), i.push(...l);
  }
  const a = /* @__PURE__ */ new Map();
  let c = [...r.keys()].filter(s);
  for (let u = 0; c.length > 0; u++) {
    for (const o of c) a.set(o, u);
    c = [...r].filter(
      ([o, l]) => !a.has(o) && l.some((m) => a.has(m))
    ).map(([o]) => o);
  }
  return { issuers: r, steps: a };
}
function mt(t, e, n) {
  const s = [...e, ...n], r = /* @__PURE__ */ new Set();
  let i = t;
  for (; !r.has(i); ) {
    if (r.add(i), e.includes(i) || i.issuer.isEqual(i.subject)) return null;
    const a = s.find((c) => c.subject.isEqual(i.issuer));
    if (!a) return i;
    i = a;
  }
  return null;
}
function ht(t) {
  return M(C(t)) ?? "a certificate without a common name";
}
const gt = new Uint8Array([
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
async function pt(t) {
  const { cms: e, authority: n } = t;
  let s;
  try {
    s = ie(e);
  } catch (u) {
    throw O("malformed", u instanceof P ? u.message : String(u));
  }
  if (s.timestampTokens.length > 0)
    throw new k(
      b.InvalidArg,
      "the signature already carries a timestamp, from the service that signed it; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  const r = n.hash ?? "sha256", i = new Uint8Array(
    await $().digest(
      K[r],
      x(W(s.signerInfo))
    )
  ), a = await n.sign({ digest: i, algorithm: r, subFilter: "ETSI.RFC3161" }), c = await D({
    token: a,
    stamped: { kind: "digest", digest: i, algorithm: r },
    certificates: s.certificates
  });
  if (c.verdict !== "valid")
    throw O(vt(c.problem), `the timestamp: ${yt(c)}`);
  t.trust && await me(c, t.trust, s.certificates);
  try {
    return Je(e, wt(a));
  } catch (u) {
    throw O("malformed", u instanceof P ? u.message : String(u));
  }
}
async function me(t, e, n = []) {
  const s = await de({
    token: t.token,
    certificates: n,
    trust: e,
    genTime: t.info.genTime
  });
  if (s.status === "trusted") return;
  const r = M(t.token.parsed.signerCertificate);
  throw new k(
    b.SignatureRefused,
    `the timestamp's authority${r ? ` ("${r}")` : ""} isn't trusted: ${s.reason ?? "no path to a timestamp anchor"}. Add its root to \`timestampAnchors\``,
    { details: { trust: s.status, trustReason: s.reason ?? null } }
  );
}
function wt(t) {
  return Y(
    48,
    new Uint8Array([...gt, ...Y(49, t)])
  );
}
function vt(t) {
  switch (t) {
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
function yt(t) {
  return t.problem === "unreadable" ? `\`timestampAuthority\` didn't return an RFC 3161 token (${t.detail}): is it a signing service?` : t.detail;
}
function he(t) {
  switch (t) {
    case "adbe.pkcs7.detached":
      return "pkcs7";
    case "ETSI.CAdES.detached":
      return "cades-b";
    case "ETSI.RFC3161":
      return "timestamp";
    default:
      throw new k(
        b.InvalidArg,
        `unknown subFilter '${String(t)}'`,
        {
          details: { field: "subFilter" }
        }
      );
  }
}
async function nn(t, e) {
  const { key: n, timestampAuthority: s, timestampTrust: r, afterPrepare: i, ...a } = e, c = a.kind === "timestamp";
  if (c && n.kind !== "cms")
    throw new k(
      b.InvalidArg,
      "a document timestamp needs a timestamp authority: a CMS key that returns an RFC 3161 token",
      { details: { field: "key" } }
    );
  ge(c, s, r);
  const u = c ? "ETSI.RFC3161" : a.subFilter ?? "ETSI.CAdES.detached", o = he(u), l = it({
    key: n,
    profile: o,
    timestampAuthority: s,
    contentsSizeBytes: a.contentsSizeBytes
  }), m = await t.signatures.prepare({
    ...a,
    ...c ? {} : { subFilter: u },
    digest: a.digest ?? n.hash ?? "sha256",
    ...l !== void 0 ? { contentsSizeBytes: l } : {}
  });
  try {
    await i?.(m);
    const f = await kt(n, m, u, o);
    return await pe(t, { prepared: m, cms: f, timestampAuthority: s, timestampTrust: r });
  } catch (f) {
    throw await t.signatures.cancel(m.signingId).catch(() => {
    }), f;
  }
}
async function sn(t, e) {
  ge(
    e.prepared.subFilter === "ETSI.RFC3161",
    e.timestampAuthority,
    e.timestampTrust
  );
  try {
    return await pe(t, e);
  } catch (n) {
    throw k.is(n, b.SignatureRefused) ? new k(
      b.SignatureRefused,
      `${n.message}. The signing stays prepared, and this CMS will be refused again: cancel it and prepare again`,
      { details: n.details, cause: n }
    ) : n;
  }
}
function ge(t, e, n) {
  if (t && e)
    throw new k(
      b.InvalidArg,
      "a document timestamp is already a timestamp; leave out `timestampAuthority`",
      { details: { field: "timestampAuthority" } }
    );
  if (n && !e && !t)
    throw new k(
      b.InvalidArg,
      "`timestampTrust` judges a timestamp's authority; pass `timestampAuthority` too",
      { details: { field: "timestampTrust" } }
    );
}
async function pe(t, e) {
  const { prepared: n, timestampAuthority: s } = e, r = he(n.subFilter), i = async (c) => {
    const u = await ot({ cms: c, prepared: n, profile: r });
    if (!u.ok) throw O(u.reason, u.detail);
  };
  let a = e.cms;
  if (await i(a), r === "timestamp" && e.timestampTrust) {
    const c = await D({
      token: a,
      stamped: { kind: "digest", digest: n.digest, algorithm: n.algorithm }
    });
    if (c.verdict !== "valid") throw O("malformed", "the timestamp token");
    await me(c, e.timestampTrust);
  }
  return s && (a = await pt({
    cms: a,
    authority: s,
    trust: e.timestampTrust
  }), await i(a)), t.signatures.complete({
    signingId: n.signingId,
    cms: a,
    expectedVersion: n.expectedVersion
  });
}
async function kt(t, e, n, s) {
  if (t.kind === "cms")
    return t.sign({ digest: e.digest, algorithm: e.algorithm, subFilter: n });
  if (s === "timestamp")
    throw new k(b.InvalidArg, "a raw key cannot make a timestamp token");
  return Ne({
    digest: e.digest,
    hash: e.algorithm,
    profile: s,
    signer: t,
    signingTime: s === "pkcs7" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
  });
}
const bt = 6;
function ee(t) {
  const e = { ocsp: [], crl: [], issuer: [] }, n = (i) => t.extensions?.find((a) => a.extnID === i)?.parsedValue, s = n(v.authorityInfoAccess);
  for (const i of s?.accessDescriptions ?? []) {
    const a = te(i.accessLocation);
    a && (i.accessMethod === v.accessOcsp && e.ocsp.push(a), i.accessMethod === v.accessIssuers && e.issuer.push(a));
  }
  const r = n(v.crlDistributionPoints);
  for (const i of r?.distributionPoints ?? []) {
    if (i.reasons || i.cRLIssuer) continue;
    const a = Array.isArray(i.distributionPoint) ? i.distributionPoint : [];
    for (const c of a) {
      const u = te(c);
      u && e.crl.push(u);
    }
  }
  return e;
}
function At(t) {
  const e = (i) => t.extensions?.find((a) => a.extnID === i);
  if (e(v.basicConstraints)?.parsedValue?.cA) return !1;
  if (e(v.validityAssuredShortTerm)) return !0;
  if (!e(v.noRevAvail)) return !1;
  const s = e(v.authorityInfoAccess)?.parsedValue;
  return !(e(v.crlDistributionPoints) !== void 0 || e(v.freshestCrl) !== void 0 || (s?.accessDescriptions ?? []).some(
    (i) => i.accessMethod === v.accessOcsp
  ));
}
function te(t) {
  return t.type !== bt || typeof t.value != "string" ? null : /^https?:\/\//i.test(t.value) ? t.value : null;
}
const we = {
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
async function ve(t) {
  $();
  const { answer: e, certificate: n, issuer: s } = t, r = (i, a) => ({
    says: "nothing",
    kind: e.kind,
    problem: i,
    detail: a
  });
  if (!n.issuer.isEqual(s.subject))
    return r("other-certificate", "the certificate was not issued by the issuer given");
  try {
    return e.kind === "ocsp" ? await Tt(e.der, n, s, r) : await xt(e.der, n, s, r);
  } catch (i) {
    return r("unreadable", i.message);
  }
}
const Ct = {
  1: "malformed request",
  2: "internal error",
  3: "try later",
  5: "a signed request is required",
  6: "unauthorized"
};
async function Tt(t, e, n, s) {
  const r = $(), i = L(x(t));
  if (i.offset === -1) return s("unreadable", "the OCSP response is not valid DER");
  const a = new Le({ schema: i.result }), c = a.responseStatus.valueBlock.valueDec;
  if (c !== 0)
    return s(
      "not-successful",
      `the responder answered "${Ct[c] ?? `status ${c}`}"`
    );
  const u = a.responseBytes;
  if (!u) return s("unreadable", "the OCSP response carries no answer");
  if (u.responseType !== v.ocspBasic)
    return s("unsupported", `OCSP response type ${u.responseType}`);
  const o = L(u.response.valueBlock.valueHexView);
  if (o.offset === -1) return s("unreadable", "the OCSP answer is not valid DER");
  const l = new ze({ schema: o.result }), m = l.tbsResponseData;
  let f = null, d = null;
  for (const w of m.responses) {
    const A = r.getAlgorithmByOID(w.certID.hashAlgorithm.algorithmId, !1);
    if (!("name" in A) || typeof A.name != "string") {
      d = w.certID.hashAlgorithm.algorithmId;
      continue;
    }
    const I = new _e();
    if (await I.createForCertificate(e, {
      hashAlgorithm: A.name,
      issuerCertificate: n
    }), w.certID.isEqual(I)) {
      f = w;
      break;
    }
  }
  if (!f)
    return d ? s("unsupported", `the answer identifies its certificate with hash ${d}`) : s("other-certificate", "the OCSP response is about another certificate");
  const h = await St(m.responderID, [n, ...l.certs ?? []]);
  if (!h)
    return s("wrong-signer", "the responder's certificate is not in the response");
  const g = It(h, n);
  if (!g) {
    const w = await Rt(h, n, m.producedAt);
    if (w) return s("wrong-signer", w);
  }
  const p = await ye(
    m.tbsView,
    l.signature,
    h.subjectPublicKeyInfo,
    l.signatureAlgorithm
  );
  if (p === "unsupported")
    return s(
      "unsupported",
      `signature algorithm ${l.signatureAlgorithm.algorithmId} of the OCSP response`
    );
  if (p === "invalid")
    return s("signature", "the OCSP response's signature does not verify");
  const y = {
    kind: "ocsp",
    thisUpdate: f.thisUpdate,
    nextUpdate: f.nextUpdate ?? null,
    responder: g ? null : C(h)
  }, S = f.certStatus;
  switch (S.idBlock.tagNumber) {
    case 0:
      return { says: "good", ...y };
    case 1: {
      const [w, A] = S.valueBlock.value;
      if (!(w instanceof Ke))
        return s("unreadable", "the OCSP response names no revocation time");
      const I = A?.valueBlock.value[0]?.valueBlock.valueDec;
      return {
        says: "revoked",
        revokedAt: w.toDate(),
        reason: I === void 0 ? null : we[I] ?? null,
        ...y
      };
    }
    default:
      return s("unknown-status", "the responder does not know the certificate");
  }
}
async function St(t, e) {
  const n = $();
  for (const s of e)
    if (t instanceof He) {
      if (s.subject.isEqual(t)) return s;
    } else if (t instanceof We) {
      const r = s.subjectPublicKeyInfo.subjectPublicKey.valueBlock.valueHexView, i = new Uint8Array(await n.digest("SHA-1", x(r)));
      if (T(i, new Uint8Array(t.valueBlock.valueHexView))) return s;
    }
  return null;
}
function It(t, e) {
  return T(C(t), C(e));
}
async function Rt(t, e, n) {
  if (!t.issuer.isEqual(e.subject))
    return "the responder's certificate was not issued by the certificate's issuer";
  let s = !1;
  try {
    s = await t.verify(e);
  } catch {
    s = !1;
  }
  return s ? (t.extensions?.find(
    (a) => a.extnID === v.extendedKeyUsage
  )?.parsedValue?.keyPurposes ?? []).includes(v.ocspSigning) ? n < t.notBefore.value || n > t.notAfter.value ? "the responder's certificate was outside its dates when it answered" : null : "the responder's certificate is not made for answering about certificates" : "the responder's certificate is not signed by the certificate's issuer";
}
async function xt(t, e, n, s) {
  const r = L(x(t));
  if (r.offset === -1) return s("unreadable", "the CRL is not valid DER");
  const i = new qe({ schema: r.result });
  if (!i.issuer.isEqual(n.subject))
    return s("other-certificate", "the CRL is not from the certificate's issuer");
  for (const f of i.crlExtensions?.extensions ?? []) {
    if (f.extnID === v.deltaCrlIndicator)
      return s("delta-crl", "the CRL lists only what changed since another list");
    if (f.extnID === v.issuingDistributionPoint) {
      const d = f.parsedValue;
      if (!d) return s("unreadable", "the CRL's scope cannot be read");
      if (d.indirectCRL)
        return s("indirect-crl", "the CRL lists certificates of other issuers");
      const h = Et(e);
      if (d.onlyContainsAttributeCerts || d.onlyContainsUserCerts && h || d.onlyContainsCACerts && !h || d.onlySomeReasons !== void 0)
        return s("out-of-scope", "the CRL does not cover this kind of certificate");
    } else if (f.critical && !$t.has(f.extnID))
      return s("unsupported", `critical CRL extension ${f.extnID}`);
  }
  if (!Dt(n))
    return s("wrong-signer", "the issuer's certificate is not made for signing CRLs");
  const a = await ye(
    i.tbsView,
    i.signatureValue,
    n.subjectPublicKeyInfo,
    i.signatureAlgorithm
  );
  if (a === "unsupported")
    return s("unsupported", `signature algorithm ${i.signatureAlgorithm.algorithmId}`);
  if (a === "invalid") return s("signature", "the CRL's signature does not verify");
  const c = {
    kind: "crl",
    thisUpdate: i.thisUpdate.value,
    nextUpdate: i.nextUpdate?.value ?? null,
    responder: null
  }, u = ne(e.serialNumber), o = (i.revokedCertificates ?? []).find(
    (f) => T(ne(f.userCertificate), u)
  );
  if (!o) return { says: "good", ...c };
  const m = o.crlEntryExtensions?.extensions.find(
    (f) => f.extnID === v.crlReason
  )?.parsedValue?.valueBlock.valueDec;
  return {
    says: "revoked",
    revokedAt: o.revocationDate.value,
    reason: m === void 0 ? null : we[m] ?? null,
    ...c
  };
}
const $t = /* @__PURE__ */ new Set([
  v.crlNumber,
  v.authorityKeyIdentifier,
  v.authorityInfoAccess,
  v.freshestCrl
]);
function Et(t) {
  return t.extensions?.find(
    (n) => n.extnID === v.basicConstraints
  )?.parsedValue?.cA === !0;
}
function Dt(t) {
  const e = t.extensions?.find((s) => s.extnID === v.keyUsage);
  if (!e) return !0;
  const n = e.parsedValue?.valueBlock.valueHexView;
  return n !== void 0 && n.length > 0 && (n[0] & 2) !== 0;
}
function ne(t) {
  const e = new Uint8Array(t.valueBlock.valueHexView);
  let n = 0;
  for (; n < e.length - 1 && e[n] === 0; ) n++;
  return e.subarray(n);
}
async function ye(t, e, n, s) {
  try {
    return await $().verifyWithPublicKey(
      x(t),
      e,
      n,
      s
    ) ? "valid" : "invalid";
  } catch (r) {
    const i = r.message ?? "";
    return /unsupported|unknown|not supported|not implemented|incorrect/i.test(i) ? "unsupported" : "invalid";
  }
}
const Ot = 300 * 1e3;
function Bt(t, e) {
  const n = e.getTime();
  let s = null, r = null;
  for (const i of t) {
    if (i.says === "nothing") continue;
    if (i.says === "revoked") {
      i.revokedAt.getTime() <= n ? (!r || i.revokedAt < r.revokedAt) && (r = i) : s ?? (s = i);
      continue;
    }
    const a = i.thisUpdate.getTime(), c = i.nextUpdate ? i.nextUpdate.getTime() : a + Ot;
    (a >= n || n <= c) && (s ?? (s = i));
  }
  return r ? { status: "revoked", answer: r } : s ? { status: "good", answer: s } : { status: "unknown", answer: null };
}
class ke {
  constructor() {
    F(this, "certificateByDer", /* @__PURE__ */ new Map());
    F(this, "answerByDer", /* @__PURE__ */ new Map());
    /** What each answer says about one certificate, in the order the answers were offered. */
    F(this, "checked", /* @__PURE__ */ new Map());
  }
  /** Every certificate offered, each once. */
  get certificates() {
    return [...this.certificateByDer.values()].map((e) => e.certificate);
  }
  /**
   * Offer a certificate. Bytes that are not a certificate are left out, and false comes back.
   * `inFile` is false for one that came from outside the file.
   */
  addCertificate(e, n = !0) {
    try {
      const s = e instanceof Uint8Array ? e : C(e), r = R(s);
      return this.certificateByDer.has(r) || this.certificateByDer.set(r, {
        certificate: e instanceof Uint8Array ? E(e) : e,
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
  addAnswer(e, n, s = !0) {
    const r = `${e}:${R(n)}`;
    let i = this.answerByDer.get(r);
    return i || (i = { kind: e, der: n, inFile: s }, this.answerByDer.set(r, i)), i;
  }
  /** Offer what a CMS carries itself: its certificates and its answers. */
  addCarried(e, n) {
    for (const s of e) this.addCertificate(s);
    for (const s of n.ocspResponses) this.addAnswer("ocsp", s);
    for (const s of n.crls) this.addAnswer("crl", s);
  }
  /**
   * What each answer says about `certificate`, which `issuer` issued. Each answer is checked
   * once, also when more answers are offered between two calls.
   */
  async checksFor(e, n) {
    const s = `${R(C(e))}:${R(C(n))}`, r = [...this.answerByDer.values()], i = this.checked.get(s) ?? [];
    for (let c = i.length; c < r.length; c++)
      i.push(ve({ answer: r[c], certificate: e, issuer: n }));
    this.checked.set(s, i);
    const a = await Promise.all(i);
    return r.map((c, u) => ({ answer: c, check: a[u] }));
  }
}
async function be(t) {
  const e = new ke();
  if (typeof t.signatures?.getValidationInfo != "function") return e;
  try {
    const n = await t.signatures.getValidationInfo();
    for (const s of n.certificates) e.addCertificate(s);
    for (const s of n.ocspResponses) e.addAnswer("ocsp", s);
    for (const s of n.crls) e.addAnswer("crl", s);
  } catch (n) {
    if (!k.is(n, b.NotImplemented)) throw n;
  }
  return e;
}
async function B(t, e, n, s = "anywhere") {
  const r = e.filter((c, u) => u === 0 || !T(c, e[u - 1])), i = r.map(E), a = [];
  for (let c = 0; c + 1 < i.length; c++) {
    if (At(i[c])) continue;
    const u = (await t.checksFor(i[c], i[c + 1])).filter(
      (l) => s === "anywhere" || l.answer.inFile
    ), o = Bt(
      u.map((l) => l.check),
      n
    );
    a.push({
      certificate: r[c],
      name: M(r[c]),
      issuer: r[c + 1],
      evidence: u.find((l) => l.check === o.answer)?.answer ?? null,
      ...o
    });
  }
  return a;
}
function Ae(t, e) {
  const n = (i) => `"${i.name ?? "a certificate without a name"}"`, s = t.find((i) => i.status === "revoked");
  if (s) {
    const i = s.answer, a = i?.says === "revoked" ? ` on ${i.revokedAt.toISOString()}` : "", c = i?.says === "revoked" && i.reason ? ` (${i.reason})` : "";
    return { status: "revoked", reason: `${n(s)} was withdrawn${a}${c}` };
  }
  const r = t.find((i) => i.status === "unknown");
  return r ? { status: "unknown", reason: `no answer about ${n(r)} speaks for ${e}` } : { status: "good", reason: null };
}
const j = { kind: "now" }, V = { kind: "earliest-timestamp" };
async function z(t, e, n, s) {
  const r = s.kind === "earliest-timestamp", i = [], a = (o) => !r || o === null ? null : i.filter((l) => l.revisionIndex > o).reduce(
    (l, m) => !l || m.genTime < l.genTime ? m : l,
    null
  ), c = /* @__PURE__ */ new Map(), u = t.filter((o) => o.kind === "timestamp").sort((o, l) => (l.signature.revisionIndex ?? -1) - (o.signature.revisionIndex ?? -1));
  for (const o of u) {
    const l = a(o.signature.revisionIndex), m = l ? _(l.genTime) : j, f = o.token ? await q(o.token, e, m, n) : null, d = f?.verdict ?? null, h = o.signature.revisionIndex, g = f && o.integrity === "valid" ? se(f) : null;
    g && h !== null && i.push({ ...g, revisionIndex: h }), c.set(o, {
      trust: d?.trust ?? "unknown",
      trustReason: d?.trustReason ?? void 0,
      validationTime: m,
      path: f?.path ?? null,
      revocation: d?.revocation ?? "unknown",
      revocationReason: d?.revocationReason ?? void 0,
      timestamp: d,
      reliesOn: g,
      // A sound token over these bytes whose authority isn't trusted proves no time to you.
      withoutTime: d && o.integrity === "valid" && d.cryptography === "valid" ? "untrusted" : "no-timestamp",
      timestampPath: null,
      withoutIssuer: f?.withoutIssuer ? [f.withoutIssuer] : []
    });
  }
  for (const o of t) {
    if (o.kind === "timestamp") continue;
    const l = a(o.signature.revisionIndex), m = [];
    for (const w of o.tokens)
      m.push(
        await q(
          w,
          e,
          l ? _(l.genTime) : j,
          n,
          o.internal?.certificates
        )
      );
    const f = Ut(m), d = (f ?? m[0])?.verdict ?? null, h = f ? se(f) : null, g = r ? h && l ? h.genTime <= l.genTime ? h : l : h ?? l : null, p = r ? g ? _(g.genTime) : j : ut(s), y = o.internal ? await ue(o.internal, e, p, n.certificates) : {
      status: "unknown",
      reason: void 0,
      path: void 0,
      withoutIssuer: void 0
    }, S = y.status === "trusted" && y.path ? Ae(await B(n, y.path, N(p)), Te(p)) : { status: "unknown", reason: Pt };
    c.set(o, {
      trust: y.status,
      trustReason: y.reason,
      validationTime: p,
      path: y.status === "trusted" ? y.path ?? null : null,
      revocation: S.status,
      revocationReason: S.reason ?? void 0,
      timestamp: d,
      reliesOn: g,
      withoutTime: "no-timestamp",
      timestampPath: (f ?? m[0])?.path ?? null,
      withoutIssuer: [
        ...y.withoutIssuer ? [y.withoutIssuer] : [],
        ...m.flatMap((w) => w.withoutIssuer ? [w.withoutIssuer] : [])
      ]
    });
  }
  return { judgements: c, documentTimestamps: i };
}
const Pt = "the signer is not trusted, so there is no issuer to check an answer against";
function Ce(t, e, n, s, r) {
  return {
    kind: t.kind,
    revisionIndex: t.signature.revisionIndex,
    subject: t.cms ? M(t.cms.signerCertificate) : null,
    reliesOn: e.reliesOn,
    withoutTime: e.withoutTime,
    signer: { trusted: e.trust === "trusted", path: e.path },
    documentTimestamps: n,
    pool: s,
    answersFrom: r
  };
}
function Te(t) {
  return t.kind === "now" ? "now" : t.stampedAt;
}
function se(t) {
  const { verdict: e, path: n } = t;
  return e.summary !== "valid" || !n ? null : { genTime: e.stampedAt, path: n, authorityCertificate: e.authorityCertificate };
}
async function Se(t, e, n, s) {
  const r = {
    signature: n,
    kind: n.kind,
    integrity: "indeterminate",
    cryptography: "unsupported",
    internal: null,
    cms: null,
    tokens: [],
    token: null
  };
  if (!e.chainValid || n.coverage === "malformed")
    return r.integrity = e.chainValid ? "invalid" : "indeterminate", r;
  const i = n.kind === "timestamp" ? await Nt(t, n, r) : await Vt(t, n, r);
  i.internal && s.addCarried(i.internal.certificates, i.internal.revocation);
  for (const a of [...i.tokens, ...i.token ? [i.token] : []])
    a.token && s.addCarried(a.token.certificates, a.token.revocation);
  return i;
}
async function Vt(t, e, n) {
  let s;
  try {
    const i = await t.signatures.getContents(e.field);
    s = H(i), n.cms = s.parsed;
    const a = await t.signatures.getDigest(e.field, s.digestAlgorithm), c = T(a, s.messageDigest);
    n.integrity = e.coverage === "whole-revision" && c ? "valid" : "invalid";
  } catch (i) {
    return n.integrity = i instanceof P && i.reason === "unsupported" ? "indeterminate" : "invalid", i instanceof P || (n.integrity = "indeterminate"), n;
  }
  n.internal = s, n.cryptography = await re(s);
  const r = W(s.signerInfo);
  for (const i of s.timestampTokens)
    n.tokens.push(
      await D({
        token: i,
        stamped: { kind: "bytes", bytes: r },
        certificates: s.certificates
      })
    );
  return n;
}
async function Nt(t, e, n) {
  let s;
  try {
    s = await t.signatures.getContents(e.field);
  } catch {
    return n;
  }
  const r = await D({
    token: s,
    stamped: {
      kind: "digest-with",
      digest: (a) => t.signatures.getDigest(e.field, a)
    }
  }).catch(() => null);
  if (!r || (n.token = r, n.cms = r.token?.parsed ?? null, r.problem === "unreadable")) return n;
  const i = r.problem !== "imprint";
  return n.integrity = e.coverage === "whole-revision" && i ? "valid" : "invalid", n.cryptography = i ? r.verdict : (await D({
    token: s,
    stamped: {
      kind: "digest",
      digest: r.info.imprint,
      algorithm: r.info.imprintAlgorithm
    }
  })).verdict, n;
}
async function q(t, e, n, s, r = []) {
  const i = t.info ? t.info.genTime.toISOString() : null, a = t.token ? t.token.parsed.signerCertificate : null;
  let c = "unknown", u = t.detail, o = null, l = null;
  if (t.token && t.info) {
    const h = await de({
      token: t.token,
      certificates: [...r, ...s.certificates],
      trust: e,
      at: n,
      genTime: t.info.genTime
    });
    c = h.status, u = h.reason ?? null, o = h.status === "trusted" ? h.path ?? null : null, l = h.withoutIssuer ?? null;
  }
  const m = o ? Ae(await B(s, o, N(n)), Te(n)) : {
    status: "unknown",
    reason: "the authority is not trusted, so there is no issuer to check an answer against"
  }, f = {
    cryptography: t.verdict,
    trust: c,
    trustReason: u,
    validationTime: n,
    revocation: m.status,
    revocationReason: m.reason,
    authorityName: a ? M(a) : null
  }, d = c === "trusted" && m.status === "revoked";
  return t.verdict === "valid" && !d && i !== null && a !== null ? {
    verdict: {
      ...f,
      summary: c === "trusted" ? "valid" : "valid-untrusted",
      stampedAt: i,
      authorityCertificate: a
    },
    path: o,
    withoutIssuer: l
  } : {
    verdict: {
      ...f,
      summary: t.verdict === "invalid" || d ? "invalid" : "indeterminate",
      stampedAt: i,
      authorityCertificate: a
    },
    path: o,
    withoutIssuer: l
  };
}
function _(t) {
  return { kind: "timestamp", stampedAt: t, genTime: t, tokenVerified: !0 };
}
function Ut(t) {
  let e = null;
  for (const n of t)
    n.verdict.summary === "valid" && (!e || n.verdict.stampedAt < e.verdict.stampedAt) && (e = n);
  return e;
}
async function Mt(t) {
  return (await Ie(t)).verdict;
}
async function Ie(t) {
  const e = t.revisionIndex === null ? [] : t.documentTimestamps.filter((f) => f.revisionIndex > t.revisionIndex), n = (f) => f.reduce(
    (d, h) => !d || h.genTime > d.genTime ? h : d,
    null
  ), s = n(e)?.genTime ?? null, r = (f, d, h = []) => ({
    verdict: {
      enabled: !1,
      provenAt: f,
      expiresAt: null,
      documentTimestampedAt: s,
      missing: d.map(({ certificate: g, reason: p }) => ({ certificate: g, reason: p }))
    },
    rows: h,
    gaps: d
  }), i = t.reliesOn;
  if (!i)
    return r(null, [{ certificate: t.subject, reason: t.withoutTime, der: null }]);
  if (t.kind === "signature" && (!t.signer.trusted || !t.signer.path))
    return r(i.genTime, [
      { certificate: t.subject, reason: "untrusted", der: null }
    ]);
  const a = new Date(i.genTime), c = [
    ...t.kind === "signature" ? await B(t.pool, t.signer.path, a, t.answersFrom) : [],
    ...await B(t.pool, i.path, a, t.answersFrom)
  ], u = /* @__PURE__ */ new Set(), o = c.filter((f) => {
    const d = R(f.certificate);
    return u.has(d) ? !1 : (u.add(d), !0);
  }), l = o.filter((f) => f.status !== "good").map((f) => ({
    certificate: f.name,
    reason: f.status === "revoked" ? "revoked" : "no-answer",
    der: f.certificate
  }));
  if (l.length > 0) return r(i.genTime, l, o);
  const m = n([i, ...e]);
  return {
    verdict: {
      enabled: !0,
      provenAt: i.genTime,
      expiresAt: E(m.authorityCertificate).notAfter.value.toISOString(),
      documentTimestampedAt: s,
      missing: []
    },
    rows: o,
    gaps: []
  };
}
async function Ft(t, e) {
  $();
  const n = new Ge();
  return await n.createForCertificate(t, {
    hashAlgorithm: "SHA-1",
    issuerCertificate: e
  }), new Uint8Array(n.toSchema(!0).toBER(!1));
}
const Re = 1024 * 1024, jt = 8;
async function xe(t) {
  const { readings: e, trust: n, pool: s, source: r, maxCrlBytes: i } = t, a = /* @__PURE__ */ new Map();
  if (!n) return a;
  const c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), o = async (f, d) => {
    try {
      return await r.fetch(f);
    } catch (h) {
      const g = k.is(h, b.Network);
      return d({
        detail: h.message,
        // No answer came. Whoever reports it needs the address that was asked.
        network: g ? new k(b.Network, h.message, {
          details: { ...h.details, source: f.url },
          cause: h
        }) : k.is(h) ? null : new k(
          b.Network,
          `${f.url} did not answer: ${h.message}`,
          { details: { source: f.url }, cause: h }
        )
      }), null;
    }
  }, l = async (f) => {
    const d = R(f.certificate);
    if (c.has(d)) return !1;
    if (c.add(d), !r)
      return a.set(d, { detail: "no `revocation` source was given to ask with", network: null }), !1;
    const h = E(f.certificate), g = E(f.issuer), p = ee(h);
    let y = null;
    const S = (A) => {
      y?.network || (y = A);
    }, w = [];
    for (const A of p.ocsp)
      w.push({ kind: "ocsp", url: A, body: await Ft(h, g) });
    for (const A of p.crl) w.push({ kind: "crl", url: A });
    if (w.length === 0)
      return a.set(d, { detail: "the certificate names no address to ask at", network: null }), !1;
    for (const A of w) {
      const I = await o(A, S);
      if (!I) continue;
      if (A.kind === "crl" && I.byteLength > i) {
        S({
          detail: `the list at ${A.url} is ${I.byteLength} bytes, over maxCrlBytes (${i})`,
          network: null
        });
        continue;
      }
      const G = A.kind === "ocsp" ? "ocsp" : "crl", X = await ve({ answer: { kind: G, der: I }, certificate: h, issuer: g });
      if (X.says === "nothing") {
        S({
          detail: `the answer from ${A.url} says nothing: ${X.detail}`,
          network: null
        });
        continue;
      }
      return s.addAnswer(G, I, !1), a.delete(d), !0;
    }
    return y && a.set(d, y), !1;
  }, m = async (f) => {
    const d = R(f);
    if (u.has(d) || !r) return !1;
    u.add(d);
    const h = s.certificates.length;
    for (const g of ee(E(f)).issuer) {
      const p = await o({ kind: "issuer", url: g }, () => {
      });
      if (p) {
        for (const y of zt(p)) s.addCertificate(y, !1);
        if (s.certificates.length > h) return !0;
      }
    }
    return !1;
  };
  for (let f = 0; f < jt; f++) {
    let d = !1;
    for (const h of t.times) {
      const g = await z(e, n, s, h);
      for (const p of e) {
        if (t.wanted && !t.wanted(p)) continue;
        const y = g.judgements.get(p);
        for (const w of y.withoutIssuer)
          await m(w) && (d = !0);
        const S = await Lt(
          p,
          y,
          s,
          h.kind === "earliest-timestamp"
        );
        for (const w of S)
          w.status === "unknown" && await l(w) && (d = !0);
      }
    }
    if (!d) break;
  }
  return a;
}
async function Lt(t, e, n, s) {
  const r = [];
  if (e.path && r.push(...await B(n, e.path, N(e.validationTime))), t.kind === "signature" && e.timestampPath && e.timestamp && r.push(
    ...await B(
      n,
      e.timestampPath,
      N(e.timestamp.validationTime)
    )
  ), s && e.reliesOn) {
    const i = e.reliesOn;
    r.push(...await B(n, i.path, new Date(i.genTime)));
  }
  return r;
}
function zt(t) {
  try {
    return [E(t)];
  } catch {
  }
  try {
    const e = L(x(t));
    if (e.offset === -1) return [];
    const n = new Xe({ schema: e.result });
    return (new Ye({ schema: n.content }).certificates ?? []).filter(
      (r) => r instanceof ae
    );
  } catch {
    return [];
  }
}
async function _t(t, e = {}) {
  if (!t.signatures) throw new Error("this engine does not implement signatures");
  const n = await t.signatures.list(), s = e.trust ?? null, r = await be(t), i = [];
  for (const l of n.signatures)
    l.signed && i.push(await Se(t, n, l, r));
  const a = e.validationTime ?? V;
  e.revocation && s && await xe({
    readings: i,
    trust: s,
    pool: r,
    source: e.revocation,
    maxCrlBytes: Re,
    times: a.kind === "earliest-timestamp" ? [V] : [V, a]
  });
  const c = await z(i, s, r, V), u = a.kind === "earliest-timestamp" ? c : await z(i, s, r, a), o = [];
  for (const l of i) {
    const m = u.judgements.get(l), f = c.judgements.get(l), d = await Kt(
      t,
      n,
      l.signature,
      e.until ?? "persisted"
    ), h = m.trust === "trusted" && m.revocation === "revoked";
    let g;
    l.integrity === "invalid" || l.cryptography === "invalid" || d.verdict === "forbidden" ? g = "invalid" : l.integrity === "indeterminate" || l.cryptography === "unsupported" || d.verdict === "indeterminate" ? g = "indeterminate" : h ? g = "invalid" : g = m.trust === "trusted" ? "valid" : "valid-untrusted", o.push({
      signature: l.signature,
      integrity: l.integrity,
      cryptography: l.cryptography,
      trust: m.trust,
      trustReason: m.trustReason,
      validationTime: m.validationTime,
      revocation: m.revocation,
      ...m.revocationReason ? { revocationReason: m.revocationReason } : {},
      modifications: d,
      summary: g,
      cms: l.cms,
      timestamp: m.timestamp,
      longTerm: await Mt(
        // What the file holds: an answer that was only asked for is not in it.
        Ce(l, f, c.documentTimestamps, r, "file")
      )
    });
  }
  return o;
}
async function rn(t) {
  const e = await D({
    token: t.token,
    stamped: { kind: "digest", digest: t.digest, algorithm: t.algorithm }
  }), n = new ke();
  return e.token && n.addCarried(e.token.certificates, e.token.revocation), (await q(e, t.trust ?? null, j, n)).verdict;
}
async function Kt(t, e, n, s) {
  if (n.revisionIndex === null)
    return {
      verdict: "indeterminate",
      detail: "the signature seals no whole revision",
      basis: "persisted"
    };
  if (s === "persisted" && n.revisionIndex === e.revisions.length - 1)
    return { verdict: "unchanged", basis: "persisted" };
  try {
    const r = await t.signatures.analyze({
      since: { signatureIndex: n.index },
      until: s
    }), i = r.current.primary, a = i && i.verdict === "forbidden" ? `object ${i.objectNumber}, ${i.rule}${i.detail ? `: ${i.detail}` : ""}` : i && i.verdict === "incomplete" ? `object ${i.objectNumber}: ${i.detail ?? "incomplete evidence"}` : void 0;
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
const qt = { "P-256": 32, "P-384": 48, "P-521": 66 };
function an(t, e) {
  const n = qt[e], s = (a) => new k(b.InvalidArg, `not a DER ECDSA signature: ${a}`, {
    details: { field: "der" }
  });
  let r;
  try {
    const a = Qe(t, 0, t.byteLength);
    if (a.tag !== 48) throw s("it is not a sequence");
    r = Ze(t, a);
  } catch (a) {
    throw a instanceof P ? s("it does not parse") : a;
  }
  if (r.length !== 2 || r.some((a) => a.tag !== 2))
    throw s("it does not hold two integers");
  const i = new Uint8Array(n * 2);
  return r.forEach((a, c) => {
    let u = a.contentStart;
    for (; u < a.contentEnd - 1 && t[u] === 0; ) u++;
    const o = a.contentEnd - u;
    if (o > n) throw s(`a number is ${o} bytes, ${e} takes ${n}`);
    i.set(t.subarray(u, a.contentEnd), (c + 1) * n - o);
  }), i;
}
async function on(t, e) {
  if (!t.signatures) throw new Error("this engine does not implement signatures");
  if (!e?.trust)
    throw new k(
      b.InvalidArg,
      "addValidationInfo() needs `trust`: the answers kept are the ones for paths you trust",
      { details: { field: "trust" } }
    );
  const { trust: n } = e;
  await t.signatures.addValidationInfo({});
  const s = await t.signatures.list(), r = await be(t), i = [];
  for (const d of s.signatures)
    d.signed && i.push(await Se(t, s, d, r));
  const a = Ht(i, e.fields);
  for (const d of e.known?.certificates ?? []) r.addCertificate(d, !1);
  for (const d of e.known?.ocspResponses ?? []) r.addAnswer("ocsp", d, !1);
  for (const d of e.known?.crls ?? []) r.addAnswer("crl", d, !1);
  const c = await xe({
    readings: i,
    wanted: (d) => a.has(d),
    trust: n,
    pool: r,
    source: e.revocation ?? null,
    maxCrlBytes: e.maxCrlBytes ?? Re,
    times: [V]
  }), u = await z(i, n, r, V), o = {
    certificates: /* @__PURE__ */ new Map(),
    ocspResponses: /* @__PURE__ */ new Map(),
    crls: /* @__PURE__ */ new Map()
  }, l = (d, h) => d.set(R(h), h);
  for (const d of i) {
    if (!a.has(d)) continue;
    const h = u.judgements.get(d), g = await Ie(
      // With what is about to be stored: what a reader will find afterwards.
      Ce(d, h, u.documentTimestamps, r, "anywhere")
    );
    if (!g.verdict.enabled && !e.partial)
      throw Wt(d, g, c);
    for (const p of [h.path, h.reliesOn?.path])
      for (const y of p ?? []) l(o.certificates, y);
    for (const p of g.rows)
      p.evidence && !p.evidence.inFile && l(p.evidence.kind === "ocsp" ? o.ocspResponses : o.crls, p.evidence.der), p.answer && p.answer.says !== "nothing" && p.answer.responder && l(o.certificates, p.answer.responder);
  }
  let m = { certificates: 0, ocspResponses: 0, crls: 0 };
  o.certificates.size + o.ocspResponses.size + o.crls.size > 0 && (m = (await t.signatures.addValidationInfo({
    certificates: [...o.certificates.values()],
    ocspResponses: [...o.ocspResponses.values()],
    crls: [...o.crls.values()]
  })).added);
  const f = await _t(t, { trust: n });
  if (!e.partial)
    for (const d of i) {
      if (!a.has(d)) continue;
      const h = f.find((g) => g.signature.index === d.signature.index);
      if (!h?.longTerm.enabled)
        throw new k(
          b.Unknown,
          `the validation data was stored, and the signature in "${d.signature.fieldName}" still does not read as complete`,
          { details: { field: d.signature.fieldName, missing: h?.longTerm.missing } }
        );
    }
  return { added: m, verdicts: f };
}
function Ht(t, e) {
  if (!e) return new Set(t);
  const n = /* @__PURE__ */ new Set();
  for (const s of e) {
    const r = t.find(
      ({ signature: i }) => s.kind === "fqn" ? i.fieldName === s.name : i.field.kind === "objectNumber" && i.field.objectNumber === s.objectNumber
    );
    if (!r)
      throw new k(
        b.NotFound,
        `no signature in field ${s.kind === "fqn" ? `"${s.name}"` : `object ${s.objectNumber}`}`,
        { details: { field: "fields" } }
      );
    n.add(r);
  }
  return n;
}
function Wt(t, e, n) {
  const s = e.gaps[0], r = t.signature.fieldName, i = s.der ? n.get(R(s.der)) : void 0;
  if (s.reason === "no-answer" && i?.network) return i.network;
  const a = s.certificate ? `"${s.certificate}"` : "a certificate", c = {
    "no-timestamp": `the signature in "${r}" has no timestamp you trust, so no time is proven to judge its certificates at`,
    untrusted: `${a} does not lead to a certificate in \`trust\``,
    revoked: `${a} was withdrawn by the time of the signature's timestamp`,
    "no-answer": `no answer that checks out says ${a} was good at the signature's timestamp${i ? `: ${i.detail}` : ""}`
  };
  return new k(
    b.SignatureRefused,
    `validation data not added: ${c[s.reason]}`,
    { details: { reason: s.reason, certificate: s.certificate, field: r } }
  );
}
export {
  P as CmsError,
  on as addValidationInfo,
  pt as attachSignatureTimestamp,
  Ne as buildDetachedCms,
  M as certificateCommonName,
  sn as completeSignature,
  fn as createTestCertificateAuthority,
  mn as createTestSigner,
  hn as createTestTimestampAuthority,
  an as ecdsaRawFromDer,
  gn as generateSigningKeyPair,
  pn as httpRevocationSource,
  wn as httpTimestampAuthority,
  vn as indexedDbKeyStore,
  yn as memoryKeyStore,
  dn as parseDetachedCms,
  kn as personalSigner,
  he as profileFor,
  bn as remoteSigner,
  Tn as selfSignedCertificate,
  nn as sign,
  tn as validateChain,
  _t as validateSignatures,
  re as verifyCmsSignature,
  ot as verifyForCompletion,
  rn as verifyTimestampToken,
  An as webCryptoSigner
};
//# sourceMappingURL=index-Cp6ojw-X.js.map

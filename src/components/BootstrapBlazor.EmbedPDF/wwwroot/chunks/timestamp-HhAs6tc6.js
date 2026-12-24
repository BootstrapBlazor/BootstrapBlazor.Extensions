import { b7 as z, b8 as K, C as f, b9 as b, ba as A, t as o, bb as p, A as h, bc as E, a as w, bd as Y, be as u, bf as s, bg as F, bh as Z, bi as J, bj as Q, f as T, bk as l, bl as H, bm as D, O as g, bn as X, bo as B, bp as R, bq as N, br as m, bs as P, bt as U, bu as x, bv as k, bw as O, bx as ee, by as te, bz as _, I as ne, M as ae, bA as se, bB as re } from "./wasm-url-asset-8CA_KhYU.js";
function v(e) {
  const t = new z({
    value: (e.signedAttrs?.attributes ?? []).map((n) => n.toSchema())
  });
  return new Uint8Array(t.toBER(!1));
}
async function ue(e) {
  let t;
  try {
    t = e instanceof Uint8Array ? K(e) : e;
  } catch (r) {
    return r instanceof f && r.reason === "unsupported" ? "unsupported" : "invalid";
  }
  const n = await ie(t);
  if (n === "invalid") return "invalid";
  const a = await oe(t);
  return a !== "valid" ? a : n === "unsupported" ? "unsupported" : "valid";
}
async function ie(e) {
  if (e.bindings.length === 0) return "absent";
  const t = b();
  let n = !1;
  for (const a of e.bindings) {
    if (!a.algorithm) continue;
    const r = new Uint8Array(
      await t.digest(
        A[a.algorithm],
        o(e.parsed.signerCertificate)
      )
    );
    if (!p(r, a.certHash)) return "invalid";
    n = !0;
  }
  return n ? "valid" : "unsupported";
}
async function oe(e) {
  const t = b(), { signerInfo: n, signerCertificate: a, digestAlgorithm: r } = e;
  try {
    return await t.verifyWithPublicKey(
      o(v(n)),
      n.signature,
      a.subjectPublicKeyInfo,
      n.signatureAlgorithm,
      A[r]
    ) ? "valid" : "invalid";
  } catch (i) {
    const c = i.message ?? "";
    return /unsupported|unknown|not supported|not implemented/i.test(c) ? "unsupported" : "invalid";
  }
}
function L(e) {
  const t = e.map((n) => ({ attribute: n, der: new Uint8Array(n.toSchema().toBER(!1)) })).sort((n, a) => F(n.der, a.der)).map(({ attribute: n }) => n);
  return new Z({ type: 0, attributes: t });
}
async function de(e) {
  return ce(he(e.signer.claimedAttributes, e.profile), e);
}
async function ce(e, t) {
  const n = b();
  if (t.digest.byteLength !== u[t.hash])
    throw new Error(
      `digest is ${t.digest.byteLength} bytes; ${t.hash} needs ${u[t.hash]}`
    );
  if (t.signer.hash !== t.hash)
    throw new Error(
      `the signer hashes with ${t.signer.hash}, the document was prepared with ${t.hash}`
    );
  const a = t.profile === "cades-b" && t.signer.certificateChain[0] ? new Uint8Array(
    await n.digest("SHA-256", o(t.signer.certificateChain[0]))
  ) : null, r = $({ ...t, claims: e, certificateHash: a }), i = await t.signer.sign(v(r.signerInfo));
  return r.withSignature(i);
}
function fe(e) {
  return $({
    ...e,
    digest: new Uint8Array(u[e.hash]),
    certificateHash: e.profile === "cades-b" ? new Uint8Array(32) : null
  }).withSignature(new Uint8Array(e.signatureLength).fill(255)).byteLength;
}
function $(e) {
  if (e.signer.certificateChain.length === 0)
    throw new Error("the signer carries no certificate");
  const t = e.signer.certificateChain.map(
    (c) => H.fromBER(o(c))
  ), n = t[0], a = [
    new l({
      type: s.contentType,
      values: [new D({ value: s.data })]
    }),
    new l({
      type: s.messageDigest,
      values: [new g({ valueHex: o(e.digest) })]
    })
  ];
  if (e.profile === "pkcs7" && e.signingTime && a.push(
    new l({
      type: s.signingTime,
      values: [X(new Date(e.signingTime))]
    })
  ), e.profile === "cades-b" && e.certificateHash) {
    const c = new B({
      issuer: new R({
        names: [new N({ type: 4, value: n.issuer })]
      }),
      serialNumber: n.serialNumber
    }), d = new m({
      value: [
        new g({ valueHex: o(e.certificateHash) }),
        c.toSchema()
      ]
    });
    a.push(
      new l({
        type: s.signingCertificateV2,
        values: [new m({ value: [new m({ value: [d] })] })]
      })
    );
  }
  e.claims && a.push(e.claims);
  const r = new h({ algorithmId: w[e.hash] }), i = new P({
    version: 1,
    sid: new U({
      issuer: n.issuer,
      serialNumber: n.serialNumber
    }),
    digestAlgorithm: r,
    signedAttrs: L(a),
    signatureAlgorithm: M(e.signer.algorithm, e.hash)
  });
  return {
    signerInfo: i,
    withSignature(c) {
      i.signature = new g({
        valueHex: G(e.signer.algorithm, c)
      });
      const d = new x({
        version: 1,
        digestAlgorithms: [r],
        encapContentInfo: new k({ eContentType: s.data }),
        certificates: t,
        signerInfos: [i]
      }), y = new O({
        contentType: s.signedData,
        content: d.toSchema(!0)
      });
      return new Uint8Array(y.toSchema().toBER(!1));
    }
  };
}
function he(e, t) {
  const n = Q(e);
  if (!n) return null;
  const a = (c) => new ee(te.InvalidArg, c, {
    details: { field: "claimedAttributes" }
  });
  if (t !== "cades-b")
    throw a("`claimedAttributes` need the subFilter 'ETSI.CAdES.detached'");
  const r = T(o(n)), i = r.offset === -1 ? null : new l({ schema: r.result });
  if (!i || !p(new Uint8Array(i.toSchema().toBER(!1)), n))
    throw a("a value in `claimedAttributes` has a type that cannot be written");
  return i;
}
function G(e, t) {
  return e === "ECDSA" ? J(o(t)) : o(t);
}
function M(e, t) {
  switch (e) {
    case "RSA-PKCS1-v1_5":
      return new h({
        algorithmId: {
          sha256: s.sha256WithRsa,
          sha384: s.sha384WithRsa,
          sha512: s.sha512WithRsa
        }[t],
        algorithmParams: new E()
      });
    case "ECDSA":
      return new h({
        algorithmId: { sha256: s.ecdsaSha256, sha384: s.ecdsaSha384, sha512: s.ecdsaSha512 }[t]
      });
    case "RSA-PSS": {
      const n = new h({
        algorithmId: w[t],
        algorithmParams: new E()
      }), a = new Y({
        hashAlgorithm: n,
        maskGenAlgorithm: new h({
          algorithmId: s.mgf1,
          algorithmParams: n.toSchema()
        }),
        saltLength: u[t]
      });
      return new h({
        algorithmId: s.rsaPss,
        algorithmParams: a.toSchema()
      });
    }
  }
}
function ge(e) {
  const t = T(o(e));
  if (t.offset === -1) throw new f("malformed", "TSTInfo is not valid BER");
  let n;
  try {
    n = new _({ schema: t.result });
  } catch (r) {
    throw new f("malformed", `TSTInfo does not parse: ${r.message}`);
  }
  const a = re[n.messageImprint.hashAlgorithm.algorithmId];
  if (!a)
    throw new f(
      "unsupported",
      `message imprint algorithm ${n.messageImprint.hashAlgorithm.algorithmId}`
    );
  return {
    imprintAlgorithm: a,
    imprint: new Uint8Array(n.messageImprint.hashedMessage.valueBlock.valueHexView),
    genTime: n.genTime,
    policy: n.policy,
    nonce: n.nonce ? j(n.nonce.valueBlock.valueHexView) : null
  };
}
function j(e) {
  let t = 0;
  for (; t < e.byteLength - 1 && e[t] === 0; ) t++;
  return new Uint8Array(e.subarray(t));
}
async function le(e) {
  const t = b();
  if (e.digest.byteLength !== u[e.hash])
    throw new Error(
      `digest is ${e.digest.byteLength} bytes; ${e.hash} needs ${u[e.hash]}`
    );
  const n = H.fromBER(
    o(e.authority.certificateChain[0])
  ), r = new _({
    version: 1,
    policy: "1.3.6.1.4.1.57264.1.1",
    messageImprint: new ae({
      hashAlgorithm: new h({ algorithmId: w[e.hash] }),
      hashedMessage: new g({ valueHex: o(e.digest) })
    }),
    serialNumber: new ne({ valueHex: o(se()) }),
    genTime: e.genTime ?? /* @__PURE__ */ new Date()
  }).toSchema().toBER(!1), i = await t.digest(A[e.authority.hash], r), c = await t.digest(
    "SHA-256",
    o(e.authority.certificateChain[0])
  ), d = new B({
    issuer: new R({
      names: [new N({ type: 4, value: n.issuer })]
    }),
    serialNumber: n.serialNumber
  }), y = [
    new l({
      type: s.contentType,
      values: [new D({ value: s.tstInfo })]
    }),
    new l({
      type: s.messageDigest,
      values: [new g({ valueHex: i })]
    }),
    new l({
      type: s.signingCertificateV2,
      values: [
        new m({
          value: [
            new m({
              value: [
                new m({
                  value: [new g({ valueHex: c }), d.toSchema()]
                })
              ]
            })
          ]
        })
      ]
    })
  ], I = new h({
    algorithmId: w[e.authority.hash]
  }), S = new P({
    version: 1,
    sid: new U({
      issuer: n.issuer,
      serialNumber: n.serialNumber
    }),
    digestAlgorithm: I,
    signedAttrs: L(y),
    signatureAlgorithm: M(e.authority.algorithm, e.authority.hash)
  }), V = await e.authority.sign(v(S));
  S.signature = new g({
    valueHex: G(e.authority.algorithm, V)
  });
  const C = new k({ eContentType: s.tstInfo });
  C.eContent = new g({ valueHex: r });
  const W = new x({
    version: 3,
    digestAlgorithms: [I],
    encapContentInfo: C,
    certificates: [n],
    signerInfos: [S]
  }), q = new O({
    contentType: s.signedData,
    content: W.toSchema(!0)
  });
  return new Uint8Array(q.toSchema().toBER(!1));
}
const we = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildTimestampToken: le,
  readTimestampInfo: ge,
  withoutLeadingZeros: j
}, Symbol.toStringTag, { value: "Module" }));
export {
  ue as a,
  he as b,
  ie as c,
  fe as d,
  ce as e,
  de as f,
  ge as r,
  we as t,
  oe as v
};
//# sourceMappingURL=timestamp-HhAs6tc6.js.map

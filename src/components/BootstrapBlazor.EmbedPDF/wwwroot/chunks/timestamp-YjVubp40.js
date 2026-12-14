import { bj as V, aR as b, b0 as v, t as i, b8 as q, A as c, bk as p, a as w, bl as K, bm as u, aW as s, bn as Y, bo as z, aS as T, bp as l, b6 as E, O as g, bq as F, br as H, bs as D, bt as R, b9 as m, bu as B, b7 as N, b2 as P, bv as U, b1 as x, bw as k, I as Z, M as J, aT as Q, f as X, b3 as ee } from "./wasm-url-asset-Dc0HnHB_.js";
import { d as te } from "./splice-DZQMGiQI.js";
import { parseCmsInternal as ne } from "./parse-BNZey3Fv.js";
import { C as f } from "./error-CbfoSMwv.js";
function I(e) {
  const n = new V({
    value: (e.signedAttrs?.attributes ?? []).map((t) => t.toSchema())
  });
  return new Uint8Array(n.toBER(!1));
}
async function le(e) {
  let n;
  try {
    n = e instanceof Uint8Array ? ne(e) : e;
  } catch (r) {
    return r instanceof f && r.reason === "unsupported" ? "unsupported" : "invalid";
  }
  const t = await ae(n);
  if (t === "invalid") return "invalid";
  const a = await se(n);
  return a !== "valid" ? a : t === "unsupported" ? "unsupported" : "valid";
}
async function ae(e) {
  if (e.bindings.length === 0) return "absent";
  const n = b();
  let t = !1;
  for (const a of e.bindings) {
    if (!a.algorithm) continue;
    const r = new Uint8Array(
      await n.digest(
        v[a.algorithm],
        i(e.parsed.signerCertificate)
      )
    );
    if (!q(r, a.certHash)) return "invalid";
    t = !0;
  }
  return t ? "valid" : "unsupported";
}
async function se(e) {
  const n = b(), { signerInfo: t, signerCertificate: a, digestAlgorithm: r } = e;
  try {
    return await n.verifyWithPublicKey(
      i(I(t)),
      t.signature,
      a.subjectPublicKeyInfo,
      t.signatureAlgorithm,
      v[r]
    ) ? "valid" : "invalid";
  } catch (h) {
    const o = h.message ?? "";
    return /unsupported|unknown|not supported|not implemented/i.test(o) ? "unsupported" : "invalid";
  }
}
function O(e) {
  const n = e.map((t) => ({ attribute: t, der: new Uint8Array(t.toSchema().toBER(!1)) })).sort((t, a) => te(t.der, a.der)).map(({ attribute: t }) => t);
  return new Y({ type: 0, attributes: n });
}
async function me(e) {
  const n = b();
  if (e.digest.byteLength !== u[e.hash])
    throw new Error(
      `digest is ${e.digest.byteLength} bytes; ${e.hash} needs ${u[e.hash]}`
    );
  if (e.signer.hash !== e.hash)
    throw new Error(
      `the signer hashes with ${e.signer.hash}, the document was prepared with ${e.hash}`
    );
  const t = e.profile === "cades-b" && e.signer.certificateChain[0] ? new Uint8Array(
    await n.digest("SHA-256", i(e.signer.certificateChain[0]))
  ) : null, a = _({ ...e, certificateHash: t }), r = await e.signer.sign(I(a.signerInfo));
  return a.withSignature(r);
}
function ue(e) {
  return _({
    ...e,
    digest: new Uint8Array(u[e.hash]),
    certificateHash: e.profile === "cades-b" ? new Uint8Array(32) : null
  }).withSignature(new Uint8Array(e.signatureLength).fill(255)).byteLength;
}
function _(e) {
  if (e.signer.certificateChain.length === 0)
    throw new Error("the signer carries no certificate");
  const n = e.signer.certificateChain.map(
    (o) => T.fromBER(i(o))
  ), t = n[0], a = [
    new l({
      type: s.contentType,
      values: [new E({ value: s.data })]
    }),
    new l({
      type: s.messageDigest,
      values: [new g({ valueHex: i(e.digest) })]
    })
  ];
  if (e.profile === "pkcs7" && e.signingTime && a.push(
    new l({
      type: s.signingTime,
      values: [F(new Date(e.signingTime))]
    })
  ), e.profile === "cades-b" && e.certificateHash) {
    const o = new H({
      issuer: new D({
        names: [new R({ type: 4, value: t.issuer })]
      }),
      serialNumber: t.serialNumber
    }), d = new m({
      value: [
        new g({ valueHex: i(e.certificateHash) }),
        o.toSchema()
      ]
    });
    a.push(
      new l({
        type: s.signingCertificateV2,
        values: [new m({ value: [new m({ value: [d] })] })]
      })
    );
  }
  const r = new c({ algorithmId: w[e.hash] }), h = new B({
    version: 1,
    sid: new N({
      issuer: t.issuer,
      serialNumber: t.serialNumber
    }),
    digestAlgorithm: r,
    signedAttrs: O(a),
    signatureAlgorithm: $(e.signer.algorithm, e.hash)
  });
  return {
    signerInfo: h,
    withSignature(o) {
      h.signature = new g({
        valueHex: L(e.signer.algorithm, o)
      });
      const d = new P({
        version: 1,
        digestAlgorithms: [r],
        encapContentInfo: new U({ eContentType: s.data }),
        certificates: n,
        signerInfos: [h]
      }), y = new x({
        contentType: s.signedData,
        content: d.toSchema(!0)
      });
      return new Uint8Array(y.toSchema().toBER(!1));
    }
  };
}
function L(e, n) {
  return e === "ECDSA" ? z(i(n)) : i(n);
}
function $(e, n) {
  switch (e) {
    case "RSA-PKCS1-v1_5":
      return new c({
        algorithmId: {
          sha256: s.sha256WithRsa,
          sha384: s.sha384WithRsa,
          sha512: s.sha512WithRsa
        }[n],
        algorithmParams: new p()
      });
    case "ECDSA":
      return new c({
        algorithmId: { sha256: s.ecdsaSha256, sha384: s.ecdsaSha384, sha512: s.ecdsaSha512 }[n]
      });
    case "RSA-PSS": {
      const t = new c({
        algorithmId: w[n],
        algorithmParams: new p()
      }), a = new K({
        hashAlgorithm: t,
        maskGenAlgorithm: new c({
          algorithmId: s.mgf1,
          algorithmParams: t.toSchema()
        }),
        saltLength: u[n]
      });
      return new c({
        algorithmId: s.rsaPss,
        algorithmParams: a.toSchema()
      });
    }
  }
}
function re(e) {
  const n = X(i(e));
  if (n.offset === -1) throw new f("malformed", "TSTInfo is not valid BER");
  let t;
  try {
    t = new k({ schema: n.result });
  } catch (r) {
    throw new f("malformed", `TSTInfo does not parse: ${r.message}`);
  }
  const a = ee[t.messageImprint.hashAlgorithm.algorithmId];
  if (!a)
    throw new f(
      "unsupported",
      `message imprint algorithm ${t.messageImprint.hashAlgorithm.algorithmId}`
    );
  return {
    imprintAlgorithm: a,
    imprint: new Uint8Array(t.messageImprint.hashedMessage.valueBlock.valueHexView),
    genTime: t.genTime,
    policy: t.policy,
    nonce: t.nonce ? G(t.nonce.valueBlock.valueHexView) : null
  };
}
function G(e) {
  let n = 0;
  for (; n < e.byteLength - 1 && e[n] === 0; ) n++;
  return new Uint8Array(e.subarray(n));
}
async function ie(e) {
  const n = b();
  if (e.digest.byteLength !== u[e.hash])
    throw new Error(
      `digest is ${e.digest.byteLength} bytes; ${e.hash} needs ${u[e.hash]}`
    );
  const t = T.fromBER(
    i(e.authority.certificateChain[0])
  ), r = new k({
    version: 1,
    policy: "1.3.6.1.4.1.57264.1.1",
    messageImprint: new J({
      hashAlgorithm: new c({ algorithmId: w[e.hash] }),
      hashedMessage: new g({ valueHex: i(e.digest) })
    }),
    serialNumber: new Z({ valueHex: i(Q()) }),
    genTime: e.genTime ?? /* @__PURE__ */ new Date()
  }).toSchema().toBER(!1), h = await n.digest(v[e.authority.hash], r), o = await n.digest(
    "SHA-256",
    i(e.authority.certificateChain[0])
  ), d = new H({
    issuer: new D({
      names: [new R({ type: 4, value: t.issuer })]
    }),
    serialNumber: t.serialNumber
  }), y = [
    new l({
      type: s.contentType,
      values: [new E({ value: s.tstInfo })]
    }),
    new l({
      type: s.messageDigest,
      values: [new g({ valueHex: h })]
    }),
    new l({
      type: s.signingCertificateV2,
      values: [
        new m({
          value: [
            new m({
              value: [
                new m({
                  value: [new g({ valueHex: o }), d.toSchema()]
                })
              ]
            })
          ]
        })
      ]
    })
  ], A = new c({
    algorithmId: w[e.authority.hash]
  }), S = new B({
    version: 1,
    sid: new N({
      issuer: t.issuer,
      serialNumber: t.serialNumber
    }),
    digestAlgorithm: A,
    signedAttrs: O(y),
    signatureAlgorithm: $(e.authority.algorithm, e.authority.hash)
  }), M = await e.authority.sign(I(S));
  S.signature = new g({
    valueHex: L(e.authority.algorithm, M)
  });
  const C = new U({ eContentType: s.tstInfo });
  C.eContent = new g({ valueHex: r });
  const W = new P({
    version: 3,
    digestAlgorithms: [A],
    encapContentInfo: C,
    certificates: [t],
    signerInfos: [S]
  }), j = new x({
    contentType: s.signedData,
    content: W.toSchema(!0)
  });
  return new Uint8Array(j.toSchema().toBER(!1));
}
const de = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildTimestampToken: ie,
  readTimestampInfo: re,
  withoutLeadingZeros: G
}, Symbol.toStringTag, { value: "Module" }));
export {
  le as a,
  me as b,
  ae as c,
  ue as d,
  re as r,
  de as t,
  se as v
};
//# sourceMappingURL=timestamp-YjVubp40.js.map

import { T as c, I as u, M as f, t as o, O as d, A as h, a as g, f as p, b as w, c as I, r as v, C as A } from "./wasm-url-asset-8CA_KhYU.js";
function E(e) {
  const s = new c({
    version: 1,
    messageImprint: new f({
      hashAlgorithm: new h({
        algorithmId: g[e.algorithm]
      }),
      hashedMessage: new d({ valueHex: o(e.digest) })
    }),
    ...e.policy ? { reqPolicy: e.policy } : {},
    nonce: new u({ valueHex: o(e.nonce) }),
    certReq: !0
  });
  return new Uint8Array(s.toSchema().toBER(!1));
}
const R = {
  0: "badAlg",
  2: "badRequest",
  5: "badDataFormat",
  14: "timeNotAvailable",
  15: "unacceptedPolicy",
  16: "unacceptedExtension",
  17: "addInfoNotAvailable",
  25: "systemFailure"
};
function y(e) {
  let s, l;
  try {
    const a = p(o(e));
    if (a.offset === -1) throw new Error("not valid BER");
    s = new w({ schema: a.result });
    const t = I(e, v(e, 0, e.byteLength));
    l = t[1] ? e.slice(t[1].start, t[1].end) : null;
  } catch (a) {
    throw new A(
      "malformed",
      `the reply is not a timestamp response: ${a.message}`
    );
  }
  const r = Number(s.status.status), i = s.status.failInfo;
  let n = null;
  if (i) {
    const a = new Uint8Array(i.valueBlock.valueHexView);
    for (let t = 0; t < a.byteLength * 8 && n === null; t++)
      a[t >> 3] & 128 >> (t & 7) && (n = R[t] ?? `failure ${t}`);
  }
  const m = (s.status.statusStrings ?? []).map((a) => a.valueBlock.value).filter(Boolean).join("; ") || null;
  return { granted: r === 0 || r === 1, status: r, failInfo: n, statusText: m, token: l };
}
export {
  E as buildTimestampRequest,
  y as readTimestampResponse
};
//# sourceMappingURL=timestamp-protocol-a0JwBdxq.js.map

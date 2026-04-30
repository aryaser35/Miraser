export const config = { runtime: "edge" };

// کلیدهای رمزنگاری شده برای هدرها و متغیرها
const _0x_v = {
  t: Buffer.from("VEFSR0VUX0RPTUFJTg==", "base64").toString(),
  m: "manual",
  d: "half",
  e: "x-forwarded-for"
};

const _0x_hx = (s) => Buffer.from(s, "hex").toString();

// لیست سیاه هدرها (Obfuscated)
const _0x_s = new Set(["686f7374", "636f6e6e656374696f6e", "7472616e736665722d656e636f64696e67", "75706772616465"].map(_0x_hx));

export default async function (_0x_req) {
  const _0x_raw = process.env[_0x_v.t] || "";
  const _0x_b = _0x_raw.replace(/\/$/, "");

  if (!_0x_b) return new Response(null, { status: 500 });

  try {
    const _0x_u = _0x_req.url.indexOf("/", 8) === -1 
      ? _0x_b + "/" 
      : _0x_b + _0x_req.url.slice(_0x_req.url.indexOf("/", 8));

    const _0x_h = new Headers();
    let _0x_ip = null;

    _0x_req.headers.forEach((_v, _k) => {
      const _low = _k.toLowerCase();
      if (_0x_s.has(_low) || _low.startsWith("x-vercel-")) return;
      if (_low === "x-real-ip" || _low === _0x_v.e) {
        _0x_ip = _v;
        return;
      }
      _0x_h.set(_k, _v);
    });

    if (_0x_ip) _0x_h.set(_0x_v.e, _0x_ip);

    return await fetch(_0x_u, {
      method: _0x_req.method,
      headers: _0x_h,
      body: !["GET", "HEAD"].includes(_0x_req.method) ? _0x_req.body : undefined,
      duplex: _0x_v.d,
      redirect: _0x_v.m
    });
  } catch (_0x_err) {
    return new Response(null, { status: 502 });
  }
}

import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  I as o,
  L as s,
  M as c,
  N as l,
  O as u,
  P as d,
  R as f,
  S as p,
  T as m,
  _ as h,
  a as g,
  b as _,
  c as v,
  d as y,
  f as b,
  h as x,
  j as S,
  l as C,
  m as w,
  o as T,
  p as E,
  s as ee,
  u as D,
  v as O,
  w as te,
  x as k,
  y as A,
} from "./react.Dxe_2v0O.mjs";
import {
  A as ne,
  B as re,
  C as j,
  D as ie,
  E as M,
  F as ae,
  G as oe,
  H as se,
  I as ce,
  M as le,
  O as ue,
  P as de,
  R as fe,
  S as pe,
  T as N,
  U as me,
  V as P,
  W as F,
  _ as he,
  b as I,
  c as ge,
  d as L,
  f as _e,
  g as R,
  h as ve,
  i as z,
  j as ye,
  k as be,
  l as xe,
  m as Se,
  n as Ce,
  o as we,
  p as Te,
  r as Ee,
  s as De,
  u as Oe,
  v as ke,
  w as Ae,
  x as je,
  y as Me,
} from "./motion.Bjpni4f-.mjs";
function Ne(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Pe(e) {
  return typeof e == `function`;
}
function Fe(e) {
  return typeof e == `boolean`;
}
function B(e) {
  return typeof e == `string`;
}
function V(e) {
  return Number.isFinite(e);
}
function Ie(e) {
  return Array.isArray(e);
}
function H(e) {
  return typeof e == `object` && !!e && !Ie(e);
}
function Le(e) {
  for (let t in e) return !1;
  return !0;
}
function Re(e) {
  return e === void 0;
}
function ze(e) {
  return e === null;
}
function Be(e) {
  return e instanceof Promise;
}
function Ve(e) {
  return `url('${Ne(e)}')`;
}
function He(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${e ? `${e}\n` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:\n${n}` : `.`}`;
}
function U(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Ue(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function We() {
  return W.location.origin === `https://screenshot.framer.invalid`;
}
function Ge(e, t, n = st) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!ct) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) ct = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = ct;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function Ke(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? lt.variable(e) : e === `` ? `""` : e;
}
function qe(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return Je(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return Ye(r);
    case `lower-roman`:
    case `upper-roman`:
      return Ze(r);
    default:
      return Je(r);
  }
}
function Je(e) {
  return String(e).length;
}
function Ye(e) {
  let t = 1;
  for (; Xe(t) < e; ) t++;
  return t;
}
function Xe(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function Ze(e) {
  let t = 0;
  for (let n of ft) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var Qe, $e, et, tt, nt, rt, it, at, W, ot, G, st, ct, lt, ut, dt, ft;
function pt() {
  return (pt = e(() => {
    (o(),
      te(),
      (Qe = () => {}),
      ($e = f !== void 0),
      (et =
        $e &&
        (s.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(s.userAgent))),
      (tt = $e && typeof f.requestIdleCallback == `function`),
      (nt = tt ? f.requestIdleCallback : setTimeout),
      (rt = () => Qe),
      (it = () => !0),
      (at = () => !1),
      (W = $e
        ? f
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (ot = { target: We() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (G = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => ot.target,
        hasRestrictions: () => {
          let e = ot.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (st = /* @__PURE__ */ new Set()),
      (lt = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (U(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${Ke(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            U(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (ut = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (dt = `--max-list-digits`),
      (ft = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function mt(e, t, n) {
  if (_p.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (_p.set(e, t), t))
    .catch((t) => {
      throw (_p.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(Qe), _p.set(e, r));
}
function ht(e, t) {
  $e && (vp.set(e, t), yp.has(e) && mt(e, t, `registered loader ${e}`));
}
function gt() {
  if (!$e) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(bp),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    yp.add(i);
    let a = vp.get(i);
    a
      ? mt(i, a, `registered loader ${i}`)
      : r &&
        mt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function _t(e) {
  return typeof e == `object` && !!e && !w(e) && Sp in e;
}
function vt(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function yt(e, t = `default`, n) {
  n && ht(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !_p.has(n)) return;
      let e = _p.get(n);
      Be(e) ? s(() => e) : (i = vt(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = vt(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = E(function (t, r) {
      if (
        (A(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && xp !== void 0 && xp.add(n), !i)) throw s(e);
      return /* @__PURE__ */ T(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function bt(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function xt(e) {
  return e === null || !(wp in e) ? !1 : typeof e.equals == `function`;
}
function St(e, t) {
  return e === t || (e !== e && t !== t);
}
function Ct(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!St(e[r], t[r])) return !1;
  return !0;
}
function wt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!At(e[r], t[r], !0)) return !1;
  return !0;
}
function Tt(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!St(r, t.get(n))) return !1;
  return !0;
}
function Et(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!At(r, t.get(n), !0)) return !1;
  return !0;
}
function Dt(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function Ot(e, t) {
  let n = Cp(e);
  if (n.length !== Cp(t).length) return !1;
  for (let r of n)
    if (!bt(t, r) || (!(r === `_owner` && bt(e, `$$typeof`) && e.$$typeof) && !St(e[r], t[r])))
      return !1;
  return !0;
}
function kt(e, t) {
  let n = Cp(e);
  if (n.length !== Cp(t).length) return !1;
  for (let r of n)
    if (!bt(t, r) || (!(r === `_owner` && bt(e, `$$typeof`) && e.$$typeof) && !At(e[r], t[r], !0)))
      return !1;
  return !0;
}
function At(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? wt(e, t) : Ct(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? Et(e, t) : Tt(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return Dt(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? xt(e) && xt(t)
        ? e.equals(t)
        : n
          ? kt(e, t)
          : Ot(e, t)
      : !1;
}
function jt(e, t, n = !0) {
  try {
    return At(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function Mt(e) {
  return k.useCallback((t) => e[t], [e]);
}
function Nt({ api: e, children: t }) {
  return /* @__PURE__ */ T(Tp.Provider, { value: e, children: t });
}
function Pt() {
  return k.useContext(Tp);
}
function Ft({ routes: e, children: t }) {
  let n = Mt(e),
    r = S(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ T(Tp.Provider, { value: r, children: t });
}
function It() {
  let e = Pt(),
    n = t(Ep),
    r = n?.routeId ?? e.currentRouteId,
    i = n?.routeId ? n.pathVariables : e.currentPathVariables,
    a = n?.routeId ? void 0 : e.currentCanonicalPathVariables,
    o = r ? e.getRoute?.(r) : void 0;
  return S(() => {
    if (r && o) return { ...o, id: r, pathVariables: i, canonicalPathVariables: a };
  }, [a, r, i, o]);
}
function Lt() {
  let e = It();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function Rt(e) {
  let t = It(),
    n = k.useRef(t);
  !jt(n.current, t) && t && ((n.current = t), e(t));
}
function zt(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function Bt(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Vt(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Mp);
}
function Ht(e) {
  return !(!Number.isInteger(e) || e < 0 || e > jp);
}
function Ut(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Wt(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function Gt(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function Kt(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function qt(e, t, n) {
  return Jt(JSON.parse(e), t, n);
}
function Jt(e, t, n) {
  let r = Kt(Rp, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(Fp(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!Ht(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!Vt(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Yt(e, t, n = `lazy`) {
  switch ((W.__framer_events?.push([e, Xt(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...Zt(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...Zt(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...Zt(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...Zt(e) } })
        );
      break;
    }
  }
}
function Xt(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function Zt({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Qt(e) {
  return B(e) && (e === `` || zp.test(e));
}
function $t() {
  return {
    [Bp.QueryCache]: /* @__PURE__ */ new Map(),
    [Bp.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
  };
}
function en() {
  if (!$e) return;
  if (Vp !== void 0) return Vp;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      Vp = qt(e.text) ?? $t();
    } catch (e) {
      ((Vp = $t()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      nt(() => {
        (e?.remove(), (e = null));
      }),
      Vp
    );
  }
}
function tn(e, t) {
  let n = en();
  return n ? n[e].has(t) : !1;
}
function nn(e, t) {
  let n = en();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function rn(e) {
  return e?.id ?? `default`;
}
function an(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function on(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (Gp.has(n)) return Gp.get(n);
    let r = new qp(n, t);
    return (Gp.set(n, r), r);
  };
}
function sn({ children: e, collectionUtils: t }) {
  let n = S(() => ({ get: on(t) }), [t]);
  return /* @__PURE__ */ T(Kp.Provider, { value: n, children: e });
}
function cn() {
  return t(Kp);
}
function ln(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function un() {
  return s === void 0 ? void 0 : s;
}
function dn() {
  let e = un();
  return e ? Jp.test(e.platform) : !1;
}
function fn() {
  let e = un();
  return e
    ? Yp.test(e.platform)
      ? !0
      : Xp.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function pn() {
  return dn() || fn();
}
function mn() {
  let e = un();
  return e ? Zp.test(e.userAgent) : !1;
}
function hn() {
  let e = un();
  return e ? Qp.test(e.userAgent) && $p.test(e.vendor) && !mn() : !1;
}
function gn() {
  let e = un();
  return e ? em.test(e.userAgent) && tm.test(e.vendor) : !1;
}
function _n() {
  let e = un();
  return e ? nm.test(e.userAgent) : !1;
}
function vn() {
  return typeof document == `object`;
}
function yn() {
  let e = un();
  if (!e) return -1;
  let t = rm.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function bn() {
  let e = un();
  return e ? im.test(e.userAgent) : !1;
}
function xn() {
  return !1;
}
function Sn() {
  let e = un();
  return e && am.test(e.userAgent) ? `tablet` : e && om.test(e.userAgent) ? `phone` : `desktop`;
}
function Cn() {
  return Sn() === `desktop`;
}
function wn(e) {
  return pn() ? e.metaKey : e.ctrlKey;
}
function Tn() {}
async function En() {}
function Dn() {
  if (typeof scheduler < `u`) return scheduler;
}
function On(e, t) {
  let n = e?.priority,
    r = Dn();
  return n === `background`
    ? (t?.() ?? ln(1))
    : r?.yield
      ? r.yield(e).catch(Tn)
      : r?.postTask
        ? r.postTask(Tn, e).catch(Tn)
        : t
          ? t()
          : n === `user-blocking`
            ? um
            : ln(0);
}
function kn(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    vn() && (document.addEventListener(`visibilitychange`, s), f.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, dm),
        e(() => {
          On(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return vn()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : On(a, t);
    return i ? u(o) : o;
  }
  function p(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function m(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? sm : cm),
        s = vn() && document.hidden ? lm : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return p(a, e, o);
  }
  function h(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !vn() && !t ? (n ? void 0 : um) : n ? m(i, r) : d(i);
  }
  return h;
}
function An(e, t = !1) {
  let n = ``;
  if (f !== void 0) {
    if (t) n = f.location.search;
    else {
      let e = f.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? f.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? jn(n, e) : e;
}
function jn(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== mm && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function Mn(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(hm)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !B(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = Be(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = Be(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = Be(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function Nn(e, t) {
  return t ? `/${t}${e}` : e;
}
async function Pn({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await Mn(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = Nn(u.path, t.slug)),
    o && u.path && (u.path = An(u.path, !0)),
    u
  );
}
async function Fn({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(hm)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (B(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function In({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Fn({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function Ln({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await In({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await Pn({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return jt(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function Rn() {
  return k.useContext(vm);
}
function zn() {
  let e = cn(),
    { getRoute: t } = Pt(),
    { activeLocale: n, locales: r } = Rn();
  return u(
    (i, a, o) => {
      if (!i || !t) return;
      let s = t(i),
        { pathVariables: c } = a;
      return Vn(
        s,
        {
          routeId: i,
          pathVariables: c,
          locale: a.locale ?? n ?? void 0,
          locales: r,
          collectionUtils: e,
        },
        o
      );
    },
    [t, e, n, r]
  );
}
function Bn(e, t = !0) {
  let n = zn();
  A(() => {
    if (t && bm) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function Vn(e, t, n = {}) {
  if (!bm || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !_t(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await pm({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Hn(n, e, t, r));
    } catch {}
  }
}
async function Hn(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await Ln({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === Op),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function Un() {
  if (xm) return;
  xm = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (f.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((f.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Yt(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Wn({ children: e, value: t }) {
  return /* @__PURE__ */ T(Sm.Provider, { value: t, children: e });
}
function Gn() {
  return k.useContext(Sm);
}
function Kn(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function qn(e) {
  let t = Cm,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < wm; ) ((n = e.next(t)), r.push(n.value), (t += Cm));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - Cm }
  );
}
function Jn(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Yn(e) {
  let { innerWidth: t, innerHeight: n } = f,
    [r, i] = Jn(e.x),
    [a, o] = Jn(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Xn(e) {
  let [t, n] = Jn(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function Zn(e) {
  let { x: t, y: n } = Yn(e);
  return Math.hypot(Math.max(t, f.innerWidth - t), Math.max(n, f.innerHeight - n));
}
function Qn(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function $n(e) {
  return e ? Dm[e] : void 0;
}
function er(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (tr(t)) {
    let { easing: e, duration: n } = qn(
      ie({ keyframes: [0, 1], ...nr(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = $n(n?.mask?.type),
    o = Qn(n, `start`, e, a),
    s = Qn({ ...Om, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function tr(e) {
  return e.type === `spring`;
}
function nr(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function rr({ exit: e = Am, enter: t }) {
  let n = document.createElement(`style`);
  n.id = km;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += er(`exit`, e)),
    (r += er(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function ir() {
  nt(() => {
    R.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(km);
      e && document.head.removeChild(e);
    });
  });
}
function ar() {
  return !!document.startViewTransition;
}
function or(e) {
  return new Promise((t) => {
    R.render(() => {
      (performance.mark(`framer-vt-style`), rr(e), t());
    });
  });
}
async function sr(e, t, n) {
  if (!ar()) {
    e();
    return;
  }
  if ((await or(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(jm),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), ir());
      })
      .catch(jm),
    r
  );
}
function cr() {
  let e = Gn(),
    t = _(void 0);
  return (
    A(() => {
      t.current &&= (t.current(), void 0);
    }),
    u(
      (n, r, i, a) => {
        let o = Kn(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return sr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function lr(e, t) {
  nt(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function ur(e, t) {
  nt(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function dr(e) {
  nt(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
//! Credit to Astro | MIT License
function fr(e, t, n, r = i) {
  r(() => {
    let t = async (e) => (await pm({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function pr(e) {
  let t = _(/* @__PURE__ */ new Set());
  return (
    fr(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    u(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function mr(e) {
  return H(e) && `routeId` in e;
}
function hr(e = f.history.state) {
  return mr(e) ? e : void 0;
}
function gr(e) {
  return e?.entryId;
}
function _r(e) {
  Pm = e;
}
function vr() {
  return Pm;
}
function yr() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function br(e, t) {
  return xr(e, gr(e) ?? gr(t));
}
function xr(e, t = yr()) {
  return { ...e, entryId: t };
}
function Sr(e, t) {
  (performance.mark(`framer-history-replace`), _r(br(e, hr())), t && lr(t, f.location.href));
  let n =
    !t || t === f.location.href
      ? f.History.prototype.replaceState.bind(f.history)
      : f.history.replaceState.bind(f.history);
  try {
    n(Pm, ``, t);
  } catch {}
}
function Cr(e) {
  (performance.mark(`framer-history-replace`),
    _r(xr(e)),
    History.prototype.replaceState.call(f.history, Pm, ``, void 0));
}
function wr(e, t) {
  (performance.mark(`framer-history-push`), _r(xr(e)), lr(t, f.location.href), Un());
  try {
    f.history.pushState(Pm, ``, t);
  } catch {}
}
function Tr({
  disabled: e,
  routeId: t,
  initialPathVariables: n,
  initialLocaleId: r,
  initialContentLocaleId: a,
  initialCanonicalPathVariables: o,
}) {
  i(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let i = f.location.hash ? f.location.hash.slice(1) : void 0;
    Sr({
      ...hr(),
      routeId: t,
      hash: i,
      pathVariables: n,
      localeId: r,
      contentLocaleId: a,
      canonicalPathVariables: o,
    });
  }, []);
}
function Er(e, t, n) {
  let r = cr(),
    i = pr(`framer-route-change`),
    { onHistoryTraversal: a, usesCustomScrollRestoration: o } = e,
    s = o ? `manual` : `after-transition`,
    c = _(void 0),
    l = u(() => {
      (c.current?.resolve(), (c.current = void 0));
    }, []),
    d = u(
      async ({ state: e }) => {
        if (!mr(e)) return;
        let o = i({ popstate: !0 }),
          c = Bt();
        (o.promise.finally(c), gr(vr()) !== (gr(e) ?? gr(hr())) && a(), _r(e));
        let {
            routeId: u,
            hash: d,
            pathVariables: p,
            localeId: m,
            contentLocaleId: h,
            canonicalPathVariables: g,
          } = e,
          _ = B(d) ? d : f.location.hash ? f.location.hash.slice(1) : void 0,
          v = !1,
          y = () => {
            v ||=
              (n(
                u,
                B(m) ? m : void 0,
                _,
                f.location.pathname + f.location.search + f.location.hash,
                H(p) ? p : void 0,
                h,
                g,
                !0,
                o,
                !1
              ),
              !0);
          },
          b = s === `after-transition`;
        (await Promise.resolve(r(t.current, u, y))
          .then((e) => e?.updateCallbackDone)
          .catch(y)
          .finally(() => {
            b || l();
          }),
          await o.promise,
          b && l(),
          await f.navigation?.transition?.finished.catch(Qe),
          Nm(),
          lr(f.location.href));
      },
      [t, i, a, l, n, r, s]
    ),
    p = u(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        mr(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                c.current = { resolve: e, reject: t };
              }),
                (c.current = void 0));
            },
            scroll: s,
          });
      },
      [s]
    );
  A(
    () => (
      f.addEventListener(`popstate`, d),
      Fm && f.navigation.addEventListener(`navigate`, p),
      () => {
        (f.removeEventListener(`popstate`, d),
          Fm && f.navigation.removeEventListener(`navigate`, p));
      }
    ),
    [d, p]
  );
}
async function Dr(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((f.location.href = f.location.origin + e), !0)
  );
}
function Or() {
  let e = cn();
  return u((t) => kr({ ...t, collectionUtils: e }), [e]);
}
async function kr({ sitePrefix: e, ...t }) {
  let n = await Pn(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!B(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await Dr(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function Ar(e) {
  let t = _(Promise.resolve()),
    n = _(),
    r = u(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return u(
    (e, i, a) => {
      Fm
        ? ((t.current = e),
          (n.current = i),
          f.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), f.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function jr(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`; ) t++;
  for (; n > t && e[n - 1] === `-`; ) n--;
  return e.slice(t, n);
}
function Mr(e) {
  return jr(e.trim().toLowerCase().replace(Im, `-`));
}
function Nr({ children: e, value: t }) {
  return /* @__PURE__ */ T(Rm.Provider, { value: t, children: e });
}
function Pr() {
  return t(Rm);
}
function Fr(e, t) {
  let n = h(() => ({ inputs: t, result: e() }))[0],
    r = _(!0),
    i = _(n),
    a =
      r.current || (t && i.current.inputs && jt(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    A(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function Ir() {
  return f.location.search;
}
function Lr() {
  return ``;
}
function Rr(e) {
  return (
    Bm.add(e),
    f.addEventListener(`popstate`, e),
    () => {
      (Bm.delete(e), f.removeEventListener(`popstate`, e));
    }
  );
}
function zr() {
  for (let e of Bm) e();
}
function Br({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: i }) {
  let a = Pr() === `preview`,
    [o, s] = h({ routeId: n, search: `` });
  a && o.routeId !== n && s({ routeId: n, search: `` });
  let c = o.search,
    d = _(t);
  zm(() => {
    d.current = t;
  }, [t]);
  let p = r(Rr, Ir, Lr),
    m = O(p),
    g = t !== O(t),
    v = a ? c : g ? p : m,
    y = u(
      async (e) => {
        if (a) {
          l(() => {
            s((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let r = i(),
          o = t;
        if ((await pm({ continueAfter: `paint` }), r || i() || d.current !== o)) return;
        let c = hr();
        if (!c) return;
        let u = new URL(f.location.href),
          p = e(u.searchParams).toString();
        u.search = p;
        let m = c.queryParamBackAnchorSearch,
          h = f.location.search.slice(1),
          g = m === void 0 && p !== h,
          _ = m !== void 0 && p === m,
          v = { ...c, queryParamBackAnchorSearch: _ ? void 0 : (m ?? (g ? h : void 0)) },
          y = u.toString();
        (g || _ ? wr(v, y) : Sr(v, y), zr());
      },
      [n, i, a, t]
    ),
    b = Fr(() => ({ urlSearchParams: new URLSearchParams(v), replaceSearchParams: y }), [v, y]);
  return /* @__PURE__ */ T(Vm.Provider, { value: b, children: e });
}
function Vr(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Hr(e),
    [r, i] = Hr(t),
    a = Ur(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Hr(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Ur(e, t) {
  if (e === t || ((e = `/` + Wr(e)), (t = `/` + Wr(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Wm(e, 1 + s);
    if (n !== Wm(t, 1 + s)) break;
    n === Um && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (Wm(t, 1 + s) === Um) return Km(t, 1 + s + 1);
      if (s === 0) return Km(t, 1 + s);
    } else r > a && (Wm(e, 1 + s) === Um ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Wm(e, s) === Um) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${Km(t, 1 + o)}`;
}
function Wr(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Wm(e, o);
    else if (Jm(a)) break;
    else a = Um;
    if (Jm(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Wm(t, t.length - 1) !== Hm || Wm(t, t.length - 2) !== Hm) {
            if (t.length > 2) {
              let e = Gm(t, qm);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = Km(t, 0, e)), (n = t.length - 1 - Gm(t, qm))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${qm}${Km(e, r + 1, o)}`) : (t = Km(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === Hm && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Gr(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || f.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Kr(e, t) {
  let n = e.replace(hm, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function qr(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Kr(i, r);
  }
  if (e.includes(`:`)) return Kr(e, r);
  let i = t.elements?.[e];
  return i ? Kr(i, r) : e;
}
function Jr(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: p,
  }
) {
  let m;
  if ((i && e && (m = qr(i, e, o)), l)) return m ?? ``;
  let h = t ?? `/`;
  (n && d && (h = n[d] ?? h), r && (h = h.replace(hm, (e, t) => String(r[t] || e))));
  let g = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(hm, (e, t) => String(a[t] || e)));
  let _ = !!(h === g && m),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && h !== g;
  if (s) {
    if (Ym.has(h) && f !== void 0) {
      let e = Gr(u);
      g = Vr(f.location.pathname, e + g);
    } else g = Vr(h, g);
  } else g = Nn(g, p);
  let y = _ || v;
  return ((c || y) && (g = An(g, y)), m && (g = `${g}#${m}`), g);
}
function Yr(e) {
  return Xm in e && e[Xm] === 1;
}
function Xr() {
  if (!Zm) return;
  (($m = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  Zm.forEach((n) => t.addEventListener(n, Qm, e));
}
function Zr() {
  return (
    A(() => {
      if (!$m || !Zm) return;
      let e = { capture: !0 },
        t = document.body;
      (Zm.forEach((n) => t.removeEventListener(n, Qm, e)),
        (Zm = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Qr(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function $r(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function ei() {
  ((J = new eh()), J.render.markStart());
}
function ti() {
  (c(() => {
    J?.useInsertionEffects.markRouterStart();
  }, []),
    i(() => {
      J?.useLayoutEffects.markRouterStart();
    }, []),
    A(() => {
      J?.useEffects.markRouterStart();
    }, []));
}
function ni() {
  (c(() => {
    (J?.render.markEnd(), J?.useInsertionEffects.markStart());
  }, []),
    i(() => {
      (J?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? R.read(() => {
              (J?.browserRendering.requestAnimationFrame.markStart(),
                J?.unattributedHydrationOverhead.measure());
            })
          : (th = !0));
    }, []),
    A(() => {
      (J?.useEffects.markStart(),
        J?.browserRendering.hasStarted ||
          (J?.mutationEffects.measure(), J?.useEffects.markAreSynchronous()));
    }, []));
}
function ri() {
  (c(() => {
    J?.useInsertionEffects.markEnd();
  }, []),
    i(() => {
      (J?.useLayoutEffects.markEnd(),
        !(th || document.visibilityState !== `visible`) &&
          R.read(() => {
            (J?.browserRendering.requestAnimationFrame.markEnd(),
              pm().then(() => {
                J?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    A(() => {
      J?.useEffects.markEnd();
    }, []));
}
function ii() {
  return (ni(), null);
}
function ai() {
  return (ri(), null);
}
function oi(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return k.isValidElement(e) ? k.cloneElement(e, n) : /* @__PURE__ */ T(e, { ...n });
}
function si() {
  return ah;
}
function ci(e) {
  if (oh?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      U(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: di(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          U(t, `localizedPath must be defined`);
          let i = di(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    oh = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: oh.pathRoutes,
    paths: oh.paths,
    pathRoutesLocalized: oh.pathRoutesLocalized,
    pathsLocalized: oh.pathsLocalized,
  };
}
function li(e, t, n = !0, r = si()) {
  return ui(e, t, r, n);
}
function ui(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = ci(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = fi(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = fi(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = fi(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = fi(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function di(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function fi(e, t) {
  let n = [],
    r = pi(t).replace(hm, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function pi(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function mi({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: on(a) },
    l = s.find(({ id: e }) => e === Op),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Fn({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error(He(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await Ln({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function hi(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function gi(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = hi(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function _i(e, t) {
  let n = e.toLowerCase(),
    r = gi(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function vi(e) {
  if (f === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in f)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function yi() {
  let e = vi(`abtests`);
  return new URLSearchParams(e?.description);
}
function bi(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function xi(e, t) {
  for (let [n, r] of t) bi(e, n, r);
}
function Si(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function Ci(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function wi(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function Ti(e, t) {
  if ((t && wi(e, t), f === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (xi(e, yi()), Si(e), n);
}
function Ei(e) {
  (A(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    c(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function Di(e, ...t) {
  sh.has(e) || (sh.add(e), console.warn(e, ...t));
}
function Oi(e, t, n) {
  Di(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function ki(e) {
  return (
    typeof e == `object` &&
    !!e &&
    uh in e &&
    e[uh] instanceof Function &&
    dh in e &&
    e[dh] instanceof Function
  );
}
function Ai(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = lh(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ji(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function Mi(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function Ni(e) {
  return Math.round(e * 2) / 2;
}
function Pi(e, t) {
  return { x: e, y: t };
}
function Fi(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Ii(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Li(e) {
  let t = Ri(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Ri(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function zi(e, t, n) {
  return (
    (hh.rgb_r = e / 255),
    (hh.rgb_g = t / 255),
    (hh.rgb_b = n / 255),
    hh.rgbToHsluv(),
    { h: hh.hsluv_h, s: hh.hsluv_s, l: hh.hsluv_l }
  );
}
function Bi(e, t, n, r = 1) {
  return (
    (hh.hsluv_h = e),
    (hh.hsluv_s = t),
    (hh.hsluv_l = n),
    hh.hsluvToRgb(),
    { r: hh.rgb_r * 255, g: hh.rgb_g * 255, b: hh.rgb_b * 255, a: r }
  );
}
function Vi(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Hi(e, t, n) {
  return {
    r: Ii(e) ? Yi(e, 255) * 255 : 0,
    g: Ii(t) ? Yi(t, 255) * 255 : 0,
    b: Ii(n) ? Yi(n, 255) * 255 : 0,
  };
}
function Ui(e, t, n, r) {
  let i = [
    Qi(Math.round(e).toString(16)),
    Qi(Math.round(t).toString(16)),
    Qi(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Wi(e, t, n) {
  let r,
    i,
    a = Yi(e, 255),
    o = Yi(t, 255),
    s = Yi(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Gi(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Ki(e, t, n) {
  let r, i, a;
  if (((e = Yi(e, 360)), (t = Yi(t * 100, 100)), (n = Yi(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Gi(s, o, e + 1 / 3)), (i = Gi(s, o, e)), (a = Gi(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function qi(e, t, n) {
  ((e = Yi(e, 255)), (t = Yi(t, 255)), (n = Yi(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function Ji(e, t, n) {
  ((e = Yi(e, 360) * 6), (t = Yi(t * 100, 100)), (n = Yi(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function Yi(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Xi(e) && (e = `100%`);
    let t = Zi(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Xi(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Zi(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Qi(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function $i(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = ph[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = gh.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = gh.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = gh.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Li(r[2] ?? ``), l: Li(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = gh.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Li(r[2] ?? ``),
              l: Li(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = gh.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Li(r[2] ?? ``), v: Li(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = gh.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Li(r[2] ?? ``),
                  v: Li(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = gh.hex8.exec(t))
                ? {
                    r: ea(r[1] ?? ``),
                    g: ea(r[2] ?? ``),
                    b: ea(r[3] ?? ``),
                    a: ta(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = gh.hex6.exec(t))
                  ? {
                      r: ea(r[1] ?? ``),
                      g: ea(r[2] ?? ``),
                      b: ea(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = gh.hex4.exec(t))
                    ? {
                        r: ea(`${r[1]}${r[1]}`),
                        g: ea(`${r[2]}${r[2]}`),
                        b: ea(`${r[3]}${r[3]}`),
                        a: ta(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = gh.hex3.exec(t))
                      ? {
                          r: ea(`${r[1]}${r[1]}`),
                          g: ea(`${r[2]}${r[2]}`),
                          b: ea(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function ea(e) {
  return parseInt(e, 16);
}
function ta(e) {
  return ea(e) / 255;
}
function na(e) {
  let t = _h.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function ra(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function ia({ r: e, g: t, b: n, a: r }) {
  return { r: ra(e), g: ra(t), b: ra(n), a: r };
}
function aa(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function oa({ r: e, g: t, b: n, a: r }) {
  return { r: aa(e), g: aa(t), b: aa(n), a: r };
}
function sa({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function ca(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function la({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = ca(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function ua(e) {
  return xh(bh(e));
}
function da(e) {
  return yh(vh(e));
}
function fa(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = ha({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = pa(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? ha(e)
              : ga(e)),
    i
  );
}
function pa(e) {
  let t = $i(e);
  if (t) return t.format === `hsl` ? ga(t) : t.format === `hsv` ? ma(t) : ha(t);
}
function ma(e) {
  let t = Ji(e.h, e.s, e.v);
  return { ...Wi(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : _a(e.a) };
}
function ha(e) {
  let t = Hi(e.r, e.g, e.b);
  return { ...Wi(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : _a(e.a) };
}
function ga(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Ii(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Ii(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Ri(e.s)),
    (r = Ii(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Ri(e.l)),
    (i = Ki(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function _a(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function va({ children: e }) {
  if (t(Fh).top) return e;
  let n = _({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    r = _({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    i = _(/* @__PURE__ */ new Set()),
    a = u(({ id: e, name: t, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = i.current,
        s = t ? `byName` : `byId`,
        c = n.current[s][e];
      if (c) return c;
      let l = t || e;
      if (!a && !o.has(l) && (!n.current.byLayoutId[l] || n.current.byLayoutId[l] === l))
        return (
          n.current.count[s][l] === void 0 &&
            ((n.current.count[s][l] = 0), (n.current.byLayoutId[l] = l), (r.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let i = a.length - 1; i >= 0; i--) {
          let c = a[i];
          U(!!c, `duplicatedId must be defined`);
          let l = n.current[s][c],
            d = n.current.byLastId[c];
          if (d && !u) {
            let e = n.current.byLayoutId[d],
              r = !e || e === t;
            d && !o.has(d) && (!t || r) && (u = [d, c]);
          }
          let f = l ? n.current.byLayoutId[l] : void 0,
            p = !f || f === t;
          if (l && !o.has(l) && (!t || p))
            return ((r.current[s][e] = l), (r.current.byLastId[c] = l), o.add(l), l);
        }
      let d = n.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (r.current.byId[e] = d), d);
      if (u) {
        let [t, n] = u;
        return ((r.current[s][e] = t), (r.current.byLastId[n] = t), o.add(t), t);
      }
      let f = n.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (r.current.byId[e] = f), f);
      let p = a?.[0],
        m = t || p || e,
        { layoutId: h, value: g } = ya(m, (n.current.count[s][m] ?? -1) + 1, o);
      if (((n.current.count[s][m] = g), (r.current[s][e] = h), a?.length && !t)) {
        let e = a[a.length - 1];
        if ((e && (r.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (r.current.byPossibleId[t] || (r.current.byPossibleId[t] = h));
          }
      }
      return ((r.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    o = u(() => {
      ((n.current = {
        byId: { ...n.current.byId, ...r.current.byId },
        byLastId: { ...n.current.byLastId, ...r.current.byLastId },
        byPossibleId: { ...n.current.byPossibleId, ...r.current.byPossibleId },
        byName: { ...n.current.byName, ...r.current.byName },
        byLastName: { ...n.current.byLastName, ...r.current.byLastName },
        byLayoutId: { ...n.current.byLayoutId, ...r.current.byLayoutId },
        count: { ...n.current.count, byName: {} },
      }),
        (r.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        i.current.clear());
    }, []),
    s = _({ getLayoutId: a, persistLayoutIdCache: o, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ T(Fh.Provider, { value: s, children: e });
}
function ya(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i); ) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function ba({ enabled: e = !0, ...n }) {
  let r = t(Fh),
    i = S(() => ({ ...r, enabled: e }), [e]);
  return /* @__PURE__ */ T(Fh.Provider, { ...n, value: i });
}
function xa(e) {
  let t = _(null);
  return (t.current === null && (t.current = e()), t.current);
}
function Sa(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${Ca(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ C(`div`, {
    style: Lh,
    children: [
      /* @__PURE__ */ T(`div`, { className: `text`, style: zh, children: r }),
      i && /* @__PURE__ */ T(`div`, { className: `text`, style: Bh, children: i }),
    ],
  });
}
function Ca(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function wa() {
  let e = G.current();
  return e === G.canvas || e === G.export;
}
function Ta() {
  let [e] = h(() => wa());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function Ea(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Da() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Ve(qh.imagePlaceholderSvg),
  };
}
function Oa(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function ka(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Aa(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...Jh,
    objectPosition: ka(e.positionX, e.positionY),
    objectFit: Oa(e.fit),
  };
}
function ja(e) {
  let t = k.useRef(e ? `auto` : `async`),
    n = u((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = u(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = u(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function Ma({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = qh.useImageSource(e, t, n),
    s = Aa(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = ja(a);
  return /* @__PURE__ */ T(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function Na({ image: e, containerSize: t, nodeId: n }) {
  let r = k.useRef(null),
    i = qh.useImageElement(e, t, n),
    a = Aa(e);
  return (
    k.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ T(`div`, { ref: r, style: { display: `contents`, ...Jh } })
  );
}
function Pa({ nodeId: e, image: t, containerSize: n }) {
  let r = k.useRef(null),
    i = qh.useImageSource(t, n, e);
  return (
    k.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Aa(t);
      qh.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ T(`div`, { ref: r, style: { display: `contents`, ...Jh } })
  );
}
function Fa({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (B(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = V(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = Ni(e * (t.pixelWidth / 2)),
        s = qh.useImageSource(t, n);
      ((r = {
        ...Yh,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: ka(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        G.current() === G.canvas
          ? qh.canRenderOptimizedCanvasImage(qh.useImageSource(t))
            ? /* @__PURE__ */ T(Pa, { image: t, ...n })
            : /* @__PURE__ */ T(Na, { image: t, ...n })
          : /* @__PURE__ */ T(Ma, { image: t, avoidAsyncDecoding: G.current() === G.export, ...n });
  }
  let o = a ? Yh : (r ?? { ...Yh, ...Da() });
  return i
    ? /* @__PURE__ */ T(pe.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ T(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Ia(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function La(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...Jh,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ T(pe.div, { style: n }))
    : (Ia(e, n, !1), /* @__PURE__ */ T(pe.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Ra(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function za(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !Zh.isImageObject(t)) return;
  let r = null;
  if (((r = B(n) ? { alt: ``, src: n } : lh.get(t, null)), Zh.isImageObject(r))) return Ra(r, e);
}
function Ba(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Va(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Ha(e) {
  return e != null && typeof e != `boolean` && !Ba(e);
}
function K(e) {
  return Number.isFinite(e);
}
function Ua(e) {
  return (Math.PI / 180) * e;
}
function Wa(e) {
  return Re(e) ? !1 : e === 2 || e === 5;
}
function Ga(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Ka(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return qa(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function qa(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      Ue(e, `unknown constraint key`);
  }
}
function Ja(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Ka(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Ka(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function Ya(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Ka(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Ka(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Xa(e, t, n, r, i) {
  let a = Ya(K(e) ? e : ng, n, r, i),
    o = Ja(K(t) ? t : rg, n, r, i);
  return (
    K(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (K(n.left) && K(n.right)
        ? (o = a / n.aspectRatio)
        : (K(n.top) && K(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Za(e, t) {
  return !K(e) || !K(t) ? null : e + t;
}
function Qa(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function $a(e) {
  return !e._constraints || Qa(e) ? !1 : e._constraints.enabled;
}
function eo(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    K(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    K(n) && K(r) ? { width: n, height: r } : null
  );
}
function to(e) {
  let t = eo(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return K(n) && K(r) ? { x: n, y: r, ...t } : null;
}
function no(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!$a(e) || r) return to(e);
  let i = ro(e),
    a = io(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return tg.toRect(i, o, null, n, null);
}
function ro(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = eg.quickfix({
      left: K(t),
      right: K(n),
      top: K(r),
      bottom: K(i),
      widthType: Ga(c),
      heightType: Ga(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function io(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function ao() {
  return k.useContext(ig).parentSize;
}
function oo(e) {
  return typeof e == `object`;
}
function so(e) {
  return oo(e) ? e.width : e;
}
function co(e) {
  return oo(e) ? e.height : e;
}
function lo(e, t) {
  return /* @__PURE__ */ T(ag, { parentSize: t, children: e });
}
function uo(e) {
  return no(e, ao(), !0);
}
function fo({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function po(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function mo(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? pe[e] : pe.div;
}
function ho() {
  return !1;
}
function go() {
  return We() ? G.preview : G.current();
}
function _o() {
  return (pg ??= import("./chunk.Cr27RyyP.Bc_eRCt_.mjs").then((e) => {
    if (((mg = e.getCombinedCSSRules), vn())) for (let e of mg()) Ge(e, void 0);
    return e;
  }));
}
function vo() {
  return mg ? mg() : (vn() && _o(), []);
}
function yo(e) {
  return ug(e, vo, `framer-lib-combinedCSSRules`);
}
function bo(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function xo(e, t) {
  let n = {};
  return (
    G.current() === G.canvas &&
      bo(n, hg ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function So(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function Co(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = k.Children.map(t, (e) =>
        k.isValidElement(e) ? k.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function wo(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function To(e, { specificLayoutId: n, postfix: r } = {}) {
  let { name: i, layoutIdKey: a, duplicatedFrom: o, __fromCodeComponentNode: s = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = t(Fh);
  return S(() => {
    if (!u) return e.layoutId;
    let t = n || e.layoutId;
    if (!t && (c || !a || s)) return;
    let d = t || l({ id: a, name: i, duplicatedFrom: o });
    if (d) return r ? `${d}-${r}` : d;
  }, [u]);
}
function Eo() {
  let [e, t] = k.useState(0);
  return k.useCallback(() => t((e) => e + 1), []);
}
function Do(e) {
  let t = Eo();
  A(() => {
    let n = e?.current;
    if (n)
      return (
        vg?.observeElementWithCallback(e.current, t),
        () => {
          vg?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Oo(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(ko)
    .map(Ao);
}
function ko(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Ao(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(ko);
  return t ? Ao(t) : e;
}
function jo(e, n, r = () => [], i = {}) {
  let { id: a, visible: o, _needsMeasure: s } = e,
    { skipHook: c = !1 } = i,
    l = t(gg),
    u = G.current() === G.canvas;
  zm(() => {
    !u ||
      l ||
      c ||
      (n.current && a && o && s && qh.queueMeasureRequest(So(a), n.current, r(n.current)));
  });
}
function Mo(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && qh.queueMeasureRequest(So(t.id), t, Oo(t));
}
function No(e) {
  e.willChange = `transform`;
  let t = G.current() === G.canvas;
  xg && t && (e.translateZ = yg);
}
function Po(e) {
  ((e.willChange = `transform`), Fo(e, !0));
}
function Fo(e, t) {
  let n = G.current() === G.canvas;
  if (!xg || !n) return;
  let r = (B(e.transform) && e.transform) || ``;
  t ? r.includes(bg) || (e.transform = r + bg) : (e.transform = r.replace(bg, ``));
}
function Io(e, t, n, r = !0) {
  if (!e) return;
  let i = X(e.style),
    a = n || i[t],
    o = () => {
      Lo(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Lo(e) {
  return B(e) || V(e) || ze(e);
}
function Ro(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function zo(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Ro(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Bo(e, t) {
  let n = [e, t];
  return Tg.test(e) ? e : zo(1e3, Eg, n, () => wg.multiplyAlpha(e, t));
}
function Vo(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Bo(e.value, t) }))
  );
}
function Ho(e, t) {
  let n = 0;
  return (
    Vo(e, t).forEach((e) => {
      n ^= Cg(e.value) ^ e.position;
    }),
    n
  );
}
function Uo(e) {
  return Dg.every((t) => t in e);
}
function Wo(e) {
  return Og.every((t) => t in e);
}
function Go({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || wh(t)
      ? (n.backgroundColor = t)
      : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e))
    : e &&
      ((e = lh.get(e, null)),
      typeof e == `string` || wh(e)
        ? (n.background = e)
        : Ag.isLinearGradient(e)
          ? (n.background = Ag.toCSS(e))
          : Mg.isRadialGradient(e)
            ? (n.background = Mg.toCSS(e))
            : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e)));
}
function q(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Ko(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function qo(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Jo(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    I(n)
      ? (t.cornerShape = ne(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    q(e, `size`, t),
    q(e, `width`, t),
    q(e, `height`, t),
    q(e, `minWidth`, t),
    q(e, `minHeight`, t),
    q(e, `top`, t),
    q(e, `right`, t),
    q(e, `bottom`, t),
    q(e, `left`, t),
    q(e, `position`, t),
    q(e, `overflow`, t),
    q(e, `opacity`, t),
    e._border?.borderWidth || q(e, `border`, t),
    q(e, `borderRadius`, t),
    q(e, `radius`, t, `borderRadius`),
    q(e, `color`, t),
    q(e, `shadow`, t, `boxShadow`),
    q(e, `x`, t),
    q(e, `y`, t),
    q(e, `z`, t),
    q(e, `rotate`, t),
    q(e, `rotateX`, t),
    q(e, `rotateY`, t),
    q(e, `rotateZ`, t),
    q(e, `scale`, t),
    q(e, `scaleX`, t),
    q(e, `scaleY`, t),
    q(e, `skew`, t),
    q(e, `skewX`, t),
    q(e, `skewY`, t),
    q(e, `originX`, t),
    q(e, `originY`, t),
    q(e, `originZ`, t),
    Go(e, t),
    t
  );
}
function Yo(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof X(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function Xo(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (Pg.has(t)) return `pointer`;
}
function Zo(e) {
  return Qo(e) ? !0 : e.style ? !!Qo(e.style) : !1;
}
function Qo(e) {
  return Fg in e && (e[Fg] === `scroll` || e[Fg] === `auto`);
}
function $o(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = N(e.minWidth),
    h = N(e.minHeight),
    g = N(e.maxWidth),
    _ = N(e.maxHeight);
  return {
    top: N(n),
    left: N(t),
    bottom: N(r),
    right: N(i),
    width: N(a),
    height: N(o),
    size: N(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function es(e) {
  let n = t(gg),
    { style: r, _initialStyle: i, __fromCanvasComponent: a, size: o } = e,
    s = $o(e),
    c = uo(s),
    l = {
      display: `block`,
      flex: r?.flex ?? `0 0 auto`,
      userSelect: G.current() === G.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (l.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let u = !Yo(e) && !e.__fromCanvasComponent && !Zo(e),
    d = !e.style || !(`pointerEvents` in e.style);
  u && d && (l.pointerEvents = `none`);
  let f = k.Children.count(e.children) > 0 &&
      k.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    p = Jo(e);
  (o === void 0 && !a && (Ko(p) || (l.width = Ig.width), qo(p) || (l.height = Ig.height)),
    s.minWidth !== void 0 && (l.minWidth = s.minWidth),
    s.minHeight !== void 0 && (l.minHeight = s.minHeight));
  let m = {};
  ($a(s) &&
    c &&
    !fo(e) &&
    (m = { left: c.x, top: c.y, width: c.width, height: c.height, right: void 0, bottom: void 0 }),
    Object.assign(l, f, i, p, m, r),
    Object.assign(l, {
      overflowX: l.overflowX ?? l.overflow,
      overflowY: l.overflowY ?? l.overflow,
      overflow: void 0,
    }),
    Sg.applyWillChange(e, l, !0));
  let h = l;
  l.transform || (h = { x: 0, y: 0, ...l });
  let g = wa();
  return (
    e.positionSticky
      ? (!g || qh.isOnPageCanvas || n) &&
        ((h.position = `sticky`),
        (h.willChange = `transform`),
        (h.top = e.positionStickyTop),
        (h.right = e.positionStickyRight),
        (h.bottom = e.positionStickyBottom),
        (h.left = e.positionStickyLeft))
      : g &&
        (e.positionFixed
          ? (h.position = qh.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (h.position = `absolute`)),
    `rotate` in h && h.rotate === void 0 && delete h.rotate,
    [h, c]
  );
}
function ts(e) {
  let t = {};
  for (let n in e)
    (je(n) || Hh(n)) && !Lg.has(n)
      ? (t[n] = X(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0), typeof X(e)[n] != `boolean` && !e.transition && (t.transition = X(e)[n]));
  return t;
}
function ns(e) {
  return `data-framer-name` in e;
}
function rs(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function is(e) {
  return /* @__PURE__ */ T(pe.div, { layoutId: Bg, style: Ug, children: e.children });
}
function as(e, t) {
  Pe(e) ? e(t) : os(e) && (e.current = t);
}
function os(e) {
  return H(e) && `current` in e;
}
function ss() {
  let e = xa(() => /* @__PURE__ */ new Set()),
    t = xa(() => /* @__PURE__ */ new Map());
  return xa(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function cs(e) {
  let t = _(null),
    n = ss();
  return xa(() => (os(e) ? n(e) : Pe(e) ? n(t, e) : n(t)));
}
function ls(e, t, n) {
  let r = _(),
    i = _();
  (Fr(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function us(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new Wg({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function ds(e, n, r) {
  let i = xa(() => `${r.rootMargin}`),
    a = t(Gg),
    { enabled: o, root: s, rootMargin: c, threshold: l } = r;
  ls(
    e,
    (e) => {
      if (o && e !== null) return us(a, i, e, s, n, c, l);
    },
    [o, n, s, c, l]
  );
}
function fs(e, t, n) {
  let r = k.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = k.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = ms(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  Kg(e, c, { threshold: qg, rootMargin: s, enabled: i ?? !0 });
}
function ps(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, W.innerHeight);
}
function ms({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && ps(t, e) >= r;
}
function hs() {
  return /* @__PURE__ */ new Map();
}
function gs() {
  return xa(hs);
}
function _s(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function vs(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (K(t.originX) && (r.originX = t.originX),
      K(t.originY) && (r.originY = t.originY),
      K(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (K(n.originX) && (r.originX = n.originX),
      K(n.originY) && (r.originY = n.originY),
      K(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function ys(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function bs(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return Q.PushLeft;
    case `left`:
      return Q.PushRight;
    case `bottom`:
      return Q.PushUp;
    case `top`:
      return Q.PushDown;
  }
}
function xs(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return Q.OverlayLeft;
    case `left`:
      return Q.OverlayRight;
    case `bottom`:
      return Q.OverlayUp;
    case `top`:
      return Q.OverlayDown;
  }
}
function Ss(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return Q.FlipLeft;
    case `left`:
      return Q.FlipRight;
    case `bottom`:
      return Q.FlipUp;
    case `top`:
      return Q.FlipDown;
  }
}
function Cs(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return Ts(e, t.transition, t.component);
    case `removeOverlay`:
      return Es(e);
    case `add`:
      return Ds(e, t.key, t.transition, t.component);
    case `remove`:
      return As(e);
    case `update`:
      return ws(e, t.key, t.component);
    case `back`:
      return Os(e);
    case `forward`:
      return ks(e);
    default:
      return;
  }
}
function ws(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function Ts(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Es(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Ds(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? Fs(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Ns(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = js(e, t, c),
    p = Ps(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Os(e) {
  let t = { ...e.containers },
    n = As(e);
  if (n) return ((n.containers = t), n);
}
function ks(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Ds(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function As(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (U(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = Ms(e, r, n),
    u = Ps(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function js(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function Ms(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Ns(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Ps(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Is(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function Fs(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Is(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Ls(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Ls(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Ls(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Ls(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Ls(e, t, n) {
  let r = {},
    i = {};
  return (
    a_.forEach((e) => {
      ((r[e] = t_[e]), (i[e] = { ...n, from: t_[e] }));
    }),
    t &&
      Cp(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${t_[a]}%` : t_[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Rs(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function zs({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function Bs({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : l_;
}
function Vs({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function Hs(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Us(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function Ws(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Gs(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Ks(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function qs(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return l_;
}
function Js(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Ys(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function Xs(e) {
  return k.Children.map(e.component, (t) => {
    if (!Ha(t) || !Va(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? H(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      k.cloneElement(t, n)
    );
  });
}
function Zs(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function Qs(e, t) {
  let n = P(),
    r = de();
  return /* @__PURE__ */ T(c_, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function $s(e) {
  return H(e) && f_ in e;
}
function ec(e) {
  return H(e) || Pe(e);
}
function tc(e) {
  return !!e && p_ in e && e[p_] === !0;
}
function nc(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !$s(e.definition)) return;
        let { definition: t } = e;
        switch (t.kind) {
          case `enum`:
            return B(e.defaultValue) && t.options.includes(e.defaultValue)
              ? e.defaultValue
              : void 0;
          default:
            t.kind;
            return;
        }
      }
      case `boolean`:
        return Fe(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return Re(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return Ie(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return Ie(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = H(e.defaultValue) ? e.defaultValue : {};
        return (H(e.controls) && rc(t, e.controls), t);
      }
      case `array`:
        return Ie(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `ref`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function rc(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!Re(i) || tc(r)) continue;
    let a = nc(r);
    Re(a) || (e[n] = a);
  }
}
function ic(e) {
  if (H(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function ac(e, t) {
  ec(e) && rc(ic(e), t);
}
function oc(e, t) {
  Object.assign(e, { [m_]: t });
}
function sc(e, t, n) {
  (Object.assign(e, { propertyControls: t }), cc(t), ac(e, t), n !== void 0 && oc(e, n));
}
function cc(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      $s(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function lc(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function uc(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function dc(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = uc(e.shadows));
}
function fc(e, t) {
  let n = [];
  (K(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    K(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    K(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    K(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    K(e.invert) && n.push(`invert(${e.invert / 100})`),
    K(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    K(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    K(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...lc(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function pc(e, t) {
  K(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function mc(e, t) {
  (pc(e, t), fc(e, t));
}
function hc(e, t) {
  let n,
    r = (...r) => {
      (W.clearTimeout(n), (n = W.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      W.clearTimeout(n);
    }),
    r
  );
}
function gc(...e) {
  return e.filter(Boolean).join(` `);
}
function _c(e) {
  if (e.startsWith(w_)) return e.substr(T_);
}
function vc(e, t, n) {
  let r = m.map(e, (e) => (w(e) ? a(e, t) : e));
  return n ? r : /* @__PURE__ */ T(v, { children: r });
}
function yc(e) {
  let t = xa(() => bc(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function bc(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = xc(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = xc(t)));
    },
    r = !1;
  function i(i, o) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      m.count(i) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      m.map(i, (e) => {
        if (w(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = Pe(o) ? o(e.props) : o;
          return a(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let o = function (e, t) {
    return /* @__PURE__ */ T(v, { children: i(e, t) });
  };
  return (
    (o.cloneAsArray = i),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: o,
    }
  );
}
function xc(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (as(n, e), as(t, e));
  };
}
function Sc(e, t, n, r, i, a, o, s) {
  let c = k.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !k.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !Ec(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = Tc([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let f = Tc([i, ...d], a);
  f.length && u.unshift({ variants: f });
  let p = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ T(
        D_.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = wc(e, a, r);
    (f.length
      ? (U(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ T(
          `div`,
          { className: `${O_} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : U(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      p.push(d));
  }
  return (
    U(!s || p.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? p : [...p, /* @__PURE__ */ T(`div`, { className: k_ }, `property-overrides-separator`)]
  );
}
function Cc(e) {
  return e.split(`-`)[2];
}
function wc(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${Cc(a)}`);
  }
  return r;
}
function Tc(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function Ec(e, t) {
  for (let n of Object.keys(t)) if (!jt(e[n], t[n], !0)) return !0;
  return !1;
}
function Dc(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Oc(e) {
  return k.forwardRef(({ optimized: t, ...n }, r) => {
    let i = k.useContext(E_),
      a = k.useContext(D_)?.variants,
      o = n[L_];
    o && !vn() && F_.setAll(o, a, t ? n : null, i);
    let s = z_(n);
    return /* @__PURE__ */ T(e, { ref: r, ...n, ...s });
  });
}
function kc(e) {
  return B(e) || Array.isArray(e);
}
function Ac(e) {
  return e in $;
}
function jc(e, t) {
  let n = xa(() => ({ values: V_(t ? e : void 0) }));
  return (
    k.useEffect(() => {
      if (!t)
        for (let e of B_) {
          let t = $[e];
          Re(t) || n.values[e].set(t);
        }
    }, [t, n]),
    n
  );
}
function Mc(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let s = re(),
    c = xa(V_),
    d = _(!1),
    f = G_(),
    p = _(null),
    m = u(async () => {
      if (!i) return;
      let e = n || void 0,
        t = d.current && r === `mirror`,
        a = t ? $ : i,
        o = t ? i : $;
      return (
        (d.current = !d.current),
        (p.current = Promise.all(
          B_.map((t) => {
            if (!(s && t !== `opacity`))
              return (
                c[t].jump(o[t] ?? $[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && Te(c[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, s, c]),
    [g, v] = h(!1),
    y = _(!1),
    b = u(
      async function n() {
        e && y.current && (await m(), await f(t ?? 0), n());
      },
      [m, f, e, t]
    ),
    x = u(() => {
      y.current || ((y.current = !0), l(() => v(!0)), b());
    }, [b]),
    C = u(
      (e = !0) => {
        (B_.forEach((e) => {
          c[e].stop();
        }),
          B_.forEach((e) => {
            c[e].set($[e]);
          }),
          (d.current = !1),
          e && ((y.current = !1), l(() => v(!1))));
      },
      [c]
    ),
    w = e && i,
    T = u(() => {
      document.hidden ? C(!1) : y.current && ((y.current = !1), x());
    }, [x, C]);
  (A(() => {
    if (w)
      return (
        document.addEventListener(`visibilitychange`, T),
        () => {
          document.removeEventListener(`visibilitychange`, T);
        }
      );
  }, [w, T]),
    A(() => {
      (w && a) || (w ? x() : C());
    }, [x, C, a, w]),
    A(() => () => C(), [C]));
  let E = _(!1),
    ee = u(async () => {
      p.current && (await p.current, !E.current && C());
    }, [C]),
    D = u(
      (e) => {
        e.isIntersecting ? ((E.current = !0), x()) : ((E.current = !1), ee());
      },
      [x, ee]
    );
  Kg(o, D, { enabled: w && a });
  let O = g || !a;
  return S(() => ({ values: c, style: w && O ? H_ : U_ }), [w, O, c]);
}
function Nc(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Pc(e, n, r) {
  let { speed: i = 100, offset: a = 0, adjustPosition: o = !1, parallaxTransformEnabled: s } = e,
    c = k.useRef(null),
    l = re(),
    u = k.useCallback(
      (e) => (c.current === null || i === 100 ? 0 : Nc(e, c.current, i, a, o)),
      [i, a, o]
    ),
    { scrollY: d } = se(),
    f = F(d, u),
    p = ce(o && c.current === null ? `hidden` : r),
    m = ce(0),
    h = t(Gg);
  return (
    ls(
      n,
      (e) => {
        if (e === null || !s) return;
        let t = us(h, `undefined`, e, null, (e) => {
          ((c.current = e.boundingClientRect.top),
            R.update(() => {
              (f.set(u(d.get())), o && p.set(r ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [o, s]
    ),
    Rt(() => {
      s && f.set(0);
    }),
    { values: { y: l || !s ? m : f }, style: s ? { ...H_, visibility: p } : U_ }
  );
}
function Fc(e) {
  return typeof e == `object` && !!e;
}
function Ic(e) {
  if (Fc(e)) return e?.transition;
}
function Lc(e, t, n, r, i, a) {
  let o = Ic(e);
  return Promise.all(
    B_.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Fc(e) ? (e?.[s] ?? $[s]) : $[s];
          if ((I(u) && (u = u.get()), !V(u))) return c();
          let d = oe.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (B(i) && !l?.hasAnimated && W.MotionHandoffAnimation) {
            let e = W.MotionHandoffAnimation(i, s, R);
            e && (f = e);
          } else B(i) && W.MotionCancelOptimisedAnimation?.(i, s, R);
          a ? l.set(u) : Te(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function Rc(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  s,
  c,
  l
) {
  let u = r ?? e,
    d = i ?? t,
    f = a ?? n,
    [p, m] = fe(),
    h = _({ lastPresence: !1, lastAnimate: d, hasMounted: !1, running: !1 }),
    g = xa(() => {
      let e = u ?? c;
      if (!H(e)) return { values: V_() };
      let t = {};
      for (let n in e) {
        let r = H(e) ? e[n] : void 0;
        V(r) && (t[n] = r);
      }
      return { values: V_(t) };
    });
  ls(
    o,
    (e) => {
      let { hasMounted: t } = h.current;
      if (t && d) return;
      let n = oe.get(e);
      if (n) {
        Object.assign(h.current, { hasMounted: !0 });
        for (let e in g.values) {
          if (!Ac(e)) continue;
          let t = c?.[e];
          n.setBaseTarget(e, V(t) ? t : $[e]);
        }
      }
    },
    [d]
  );
  let v = re();
  ls(o, (e) => {
    if (!s) {
      m?.();
      return;
    }
    if (e === null) return;
    if (p !== h.current.lastPresence) {
      (Object.assign(h.current, { lastPresence: p }),
        p
          ? u &&
            d &&
            (Object.assign(h.current, { running: !0 }),
            Lc(d, g, v, o, l).then(() => Object.assign(h.current, { running: !1 })))
          : f
            ? (Object.assign(h.current, { running: !0 }),
              Lc(f, g, v, o, l)
                .then(() => Object.assign(h.current, { running: !1 }))
                .then(() => m()))
            : m());
      return;
    }
    let { lastAnimate: t, running: n } = h.current;
    !jt(d, t) &&
      d &&
      (Object.assign(h.current, { lastAnimate: d }),
      Lc(d, g, v, o, l, !n).then(() => Object.assign(h.current, { running: !1 })));
  });
  let y = s && d;
  return S(() => ({ values: g.values, style: y ? H_ : U_ }), [y, g]);
}
function zc(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement; ) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function Bc(e, t = 0, n) {
  let r = [],
    i = [];
  for (let a = e.length; a >= 0; a--) {
    let { ref: o, offset: s } = e[a] ?? {};
    if (!o?.current) continue;
    let c = zc(o.current, document.documentElement) - J_ - (s ?? 0) - t,
      l = o.current?.clientHeight ?? 0,
      u = r[r.length - 1],
      d = Math.max(c + l, 0);
    (r.push(c),
      i.unshift(Math.max(c, 0), u === void 0 ? d : Math.min(d, Math.max(u - 1, 0))),
      n?.(a));
  }
  return i;
}
function Vc(e, t = 0) {
  return e < t ? `up` : `down`;
}
function Hc(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = Lt();
  k.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return M((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = Vc(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < Y_) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function Uc(e, t, n) {
  let r = Bc(e, t),
    i = [...Z_],
    a = r[0];
  if (!V(a)) return Q_;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!V(e)) return Q_;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Wc(e) {
  return {
    x: e?.x ?? $.x,
    y: e?.y ?? $.y,
    scale: e?.scale ?? $.scale,
    opacity: e?.opacity ?? $.opacity,
    transformPerspective: e?.transformPerspective ?? $.transformPerspective,
    rotate: e?.rotate ?? $.rotate,
    rotateX: e?.rotateX ?? $.rotateX,
    rotateY: e?.rotateY ?? $.rotateY,
    skewX: e?.skewX ?? $.skewX,
    skewY: e?.skewY ?? $.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Gc({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return k.useMemo(
    () => ({
      initial: r ?? Wc({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? Wc({ opacity: t }),
      exit: i ?? Wc(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function Kc(e, t) {
  let n = re(),
    r = Gc(e),
    i = e.styleAppearEffectEnabled,
    a = jc(i ? r.initial : r.animate, i),
    o = k.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    s = Lt(),
    c = k.useRef(),
    l = k.useCallback(async ({ transition: i, ...o }, s) => {
      let l = i ?? r.animate.transition ?? e.transition;
      await c.current;
      let u = oe.get(t.current);
      c.current = Promise.all(
        B_.map((e) => {
          s && a.values[e].set(r.initial[e] ?? $[e]);
          let t = o[e] ?? $[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (V(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...l, onComplete: () => r() };
                typeof t == `number` && Te(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    u = e.animateOnce && o.current.lastAppearState === !0;
  fs(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      t
        ? (o.current.scheduledAppearState = e)
        : ((o.current.scheduledAppearState = void 0),
          (o.current.lastAppearState = e),
          n !== e && l(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !u,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let d = e.targets && i && !e.scrollDirection;
  return (
    k.useEffect(() => {
      if (!d) return;
      let t = { initial: !0 },
        n = `initial`;
      return M((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Uc(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let u = be(a.current, s, c);
        if ((e.animateOnce && t[u]) || ((t[u] = !0), n === u)) return;
        n = u;
        let d = X(r)[u];
        d && l(d);
      });
    }, [s, d]),
    Hc(e.scrollDirection, (e) => void l(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    Rt(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of B_) a.values[e].set(r.initial?.[e] ?? $[e]);
    }),
    S(() => ({ values: a.values, style: i ? H_ : U_ }), [i, a])
  );
}
function qc(e, t) {
  let n = k.useRef({});
  k.useEffect(() => {
    if (t !== void 0)
      for (let r of Cp(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = Se({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), R.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function Jc(e, t) {
  let n = tv();
  return {
    inputRange: Bc(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of B_) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function Yc(e) {
  let t = tv();
  for (let { target: n } of e) for (let e of B_) t[e]?.push(n[e]);
  return t;
}
function Xc(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: n,
    spring: r,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = re(),
    c = jc(ev(n, s), t),
    l = !t || !n,
    u = e === `onScrollTarget`,
    d = Lt();
  return (
    i(() => {
      if (!l && u)
        return M((e, { y: t }) => {
          if (!n[0] || (n[0].ref && !n[0].ref.current)) return;
          let { inputRange: r, effectKeyOutputRange: i } = Jc(n, a * t.containerLength);
          if (r.length !== 0)
            for (let e of B_)
              (s && e !== `opacity`) ||
                (r.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(be(t.current, r, i[e])));
        });
    }, [s, u, a, n, l, c]),
    ls(
      o,
      (t) => {
        if (l || u || t === null) return;
        let r = Yc(n);
        return M(
          (e, { y: t }) => {
            for (let e of B_)
              (s && e !== `opacity`) ||
                (nv.length === r[e].length &&
                  r[e][0] !== void 0 &&
                  c.values[e].set(be(t.progress, nv, r[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, n, l]
    ),
    qc(c.values, r),
    Rt(() => {
      if (l) return;
      let e = ev(n, s);
      for (let t of B_) c.values[t].set(e?.[t] ?? $[t]);
    }),
    k.useMemo(() => ({ values: c.values, style: t ? H_ : U_ }), [t, c])
  );
}
function Zc(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function Qc(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = _c(n);
    if (r) {
      for (let i of iv)
        if (rv[i]?.has(r)) {
          t[i][r] = X(e)[n];
          break;
        }
    } else t.forwardedProps[n] = X(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = Zc(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = Zc(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function $c(e) {
  return H(e) && sv in e;
}
function el(e, t) {
  if (!e || !H(e)) return t;
  for (let n in e) {
    let r = e[n];
    I(r) && Ac(n) && V(r.get()) && t[n].push(r);
  }
}
function tl(e) {
  return B(e) || Array.isArray(e);
}
function nl() {
  return k.useContext(lv);
}
function rl(e) {
  let t = To(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function il(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function al() {
  if (f === void 0 || hv)
    return /* @__PURE__ */ T(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw _v;
}
function ol({ children: e }) {
  return t(yv) ? e : /* @__PURE__ */ T(x, { fallback: vv, children: e });
}
function sl() {
  return /* @__PURE__ */ T(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function cl(e, t) {
  if (!$e || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Yt(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function ll(...e) {
  console.error(...e);
}
function ul() {
  return G.current() !== G.canvas;
}
function dl({ getErrorMessage: e, fallback: t, children: n }) {
  return ul()
    ? /* @__PURE__ */ T(fl, {
        fallback: t,
        children: /* @__PURE__ */ T(xv, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function fl({ children: e, fallback: t = bv }) {
  return f === void 0
    ? /* @__PURE__ */ T(x, { fallback: t, children: e })
    : /* @__PURE__ */ T(ol, { children: e });
}
function pl() {
  return /* @__PURE__ */ T(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function ml() {
  return k.useContext(Cv);
}
function hl() {
  let e = ml();
  return k.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0; ) t = t.parent;
    return t;
  }, [e]);
}
function gl({ children: e, scopeId: t, nodeId: n }) {
  let r = ml(),
    i = k.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ T(Cv.Provider, { value: i, children: e });
}
function _l(e, t) {
  return `${wv}${e}:${t}`;
}
function vl(e, t) {
  return bl(`component`, e, t);
}
function yl(e, t) {
  return bl(`override`, e, t);
}
function bl(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${_l(t, n)} → click “Show Layer”.`;
}
function xl(e, t, n, r, i, a) {
  let o = Cl(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function Sl(e, t, n, r) {
  return Cl(e, t, n, r);
}
function Cl(e, t, n, r) {
  return !!(Re(n) || (n === 1 && r && e === t));
}
function wl(e, t, n, r, i, a) {
  let o = ml();
  if (Re(t) || Re(n)) return /* @__PURE__ */ T(Sv, { children: e });
  let { disableCustomCode: s } = pv();
  return s && r
    ? /* @__PURE__ */ T(pl, {})
    : (xl(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ T(dl, {
          getErrorMessage: vl.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ T(gl, { scopeId: t, nodeId: n, children: e })),
      e);
}
function Tl() {
  if (Ev !== void 0 || f === void 0) return;
  let e = W.matchMedia(`(any-hover: hover)`);
  ((Ev = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== Ev) {
        Ev = t;
        for (let e of Dv) e();
      }
    }));
}
function El() {
  return (Tl(), Dl());
}
function Dl() {
  return Ev ?? !1;
}
function Ol(e) {
  return (
    Dv.add(e),
    Tl(),
    () => {
      Dv.delete(e);
    }
  );
}
function kl(e = !1) {
  let [t, n] = h(e);
  return (
    zm(function () {
      function e(e = !0) {
        let t = Dl();
        e ? l(() => n(t)) : n(t);
      }
      let t = Ol(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Al(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function jl(e) {
  return !(!e || e.placement || e.alignment);
}
function Ml(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      Ue(e);
  }
}
function Nl(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Ml(t)}, -100%`;
    case `right`:
      return `0%, ${Ml(t)}`;
    case `bottom`:
      return `${Ml(t)}, 0%`;
    case `left`:
      return `-100%, ${Ml(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Pl(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n; ) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = Fl(n);
  }
}
function Fl(e) {
  let t = e.getAttribute(Pv),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : Fl(n)) : e.parentElement;
}
function Il(e) {
  let { registerCursors: r } = t(Ov),
    a = xa(() => e),
    o = n();
  i(() => r(a, o), [r, a, o]);
}
function Ll(e) {
  return !!(e && typeof e == `object` && Iv in e);
}
function Rl(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function zl() {
  return G.current() === G.canvas;
}
function Bl(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function Vl(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Hl(e, t, n, r) {
  if (B(e)) {
    let i = Bl(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = li(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function Ul(e) {
  return B(e) && e.startsWith(`data:${Uv}`);
}
function Wl(e) {
  if (Ul(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(zv) ? r.get(zv) : void 0,
        a,
        o = r.get(Bv),
        s = r.get(Vv),
        c = r.get(Hv);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function Gl(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Wl(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function Kl(e) {
  if (!Ul(e)) return e;
  let t = Wl(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: ql(i) };
}
function ql(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function Jl(e, n, r, i, a, o) {
  let s = t(Wv),
    c = hl(),
    l = S(() => ({ scopeId: n, nodeId: r, furthestExternalComponent: c }), [n, r, c]),
    d = Pt(),
    f = It(),
    { locales: p } = Rn(),
    h = S(() => {
      let e = Ll(i) ? i : Kl(i);
      if (e) return Hl(e, d, f, p);
    }, [f, i, d, p]),
    g = !!(!zl() && s?.nodeId && l.nodeId),
    _ = u(
      (e) => {
        a.href &&
          (e.preventDefault(),
          e.stopPropagation(),
          wn(e) ? Zl(a.href, ``, `_blank`) : h ? a.navigate?.() : Zl(a.href, a.rel, a.target));
      },
      [a, h]
    ),
    v = u(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), Zl(a.href, ``, `_blank`));
      },
      [a]
    ),
    b = u(
      (e) => {
        a.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          h ? a.navigate?.() : Zl(a.href, a.rel, a.target));
      },
      [a, h]
    );
  ls(
    o,
    (e) => {
      e !== null && g && (e.dataset.hydrated = `true`);
    },
    [g]
  );
  let x = e;
  return (
    g &&
      (m.forEach(e, (e) => {
        Xl(e) &&
          (U(
            Yl(s),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          U(
            Yl(l),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          Rv.collectNestedLink(s, l));
      }),
      (x = m.map(e, (e) => {
        if (!Xl(e)) return e;
        let t = Ql(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: _,
            onAuxClick: v,
            onKeyDown: b,
            as: r.as && Ql(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return y(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ T(Wv.Provider, { value: l, children: x })
  );
}
function Yl(e) {
  return !Re(e?.nodeId);
}
function Xl(e) {
  return w(e) && (Ql(e.type) !== e.type || Ql(e.props.as) !== e.props.as);
}
function Zl(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function Ql(e) {
  return e === `a` ? `span` : Me(e) && ye(e) === `a` ? pe.span : e;
}
function $l(e) {
  Kv = e;
}
function eu() {
  return Kv;
}
function tu(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : tu(e.parentElement, t)
      : null;
}
function nu({ children: e }) {
  return /* @__PURE__ */ T(ol, { children: e });
}
function ru(e) {
  return E(function (t, n) {
    return /* @__PURE__ */ T(nu, { children: /* @__PURE__ */ T(e, { ...t, ref: n }) });
  });
}
function iu(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return ou(e, t, o, s, a, c, l, i, r);
}
function au(e, t, n, r) {
  if (e.routes && e.getRoute && Bl(t))
    try {
      let [i, a] = t.split(`#`, 2);
      U(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      U(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = li(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function ou(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = Jr(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function su() {
  let e = t(Jv),
    n = It()?.pathVariables;
  return e || n;
}
function cu(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(qv)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function lu() {
  return !!vi(`ss-only-routes`);
}
function uu(e) {
  if (f === void 0) return;
  let t = f.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function du(e) {
  return _i(`rewrite`, e)?.description === `external`;
}
function fu() {
  if (!pv().checkServerSideRouter) return !1;
  if (Qv === void 0) {
    let e = lu();
    (($v = !e && gn() && yn() < 16.4), (Qv = e || $v));
  }
  return Qv;
}
function pu(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: du(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === eu() ? `client` : `server` };
}
async function mu(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    ($v &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      (($v = !1), _i(`ss-only-routes`, t.headers.get(`server-timing`)) || (Qv = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return pu(t, e);
}
function hu(e, t) {
  Yv.has(e) && Yv.set(e, t);
}
async function gu(e) {
  await ln(Xv);
  try {
    hu(e, await mu(e));
  } catch {
    Yv.delete(e);
  }
}
async function _u(e) {
  try {
    let t = await mu(e);
    return (hu(e, t), t);
  } catch {
    return (gu(e), { decision: `server` });
  }
}
function vu(e) {
  if (!fu()) return;
  let t = uu(e);
  if (!t || t.origin !== f.location.origin) return;
  let n = t.href;
  Yv.has(n) || Yv.set(n, _u(n));
}
function yu(e) {
  let t = uu(e);
  if (!t) return;
  let n = Yv.get(t.href);
  return n && !Be(n) ? n : void 0;
}
async function bu(e) {
  let t = uu(e);
  if (!t) return;
  let n = Yv.get(t.href);
  if (n) return Be(n) ? Promise.race([n, ln(Zv).then(() => void 0)]) : n;
}
function xu() {
  let e = s.connection || s.mozConnection || s.webkitConnection || {},
    t = s.deviceMemory && s.deviceMemory < ny,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? ry : iy));
  }
  (e.addEventListener?.(`change`, a), a());
  let o = new IntersectionObserver(u, { threshold: ty }),
    c = 0;
  async function l(e, t) {
    if (r) return;
    vu(e.navigationUrl);
    let { id: n, preload: a } = e,
      s = sy.get(n);
    if (!s?.size || oy.has(n)) return;
    if (c >= i) {
      setTimeout(() => l(e, t), ey);
      return;
    }
    (++c, oy.add(n));
    let u = a()?.catch(() => {});
    (o.unobserve(t), ay.delete(t));
    for (let e of s) (o.unobserve(e), ay.delete(e));
    (s.clear(), sy.delete(n), await u, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = ay.get(e);
      if (!n || oy.has(n.id)) {
        (o.unobserve(e), ay.delete(e));
        continue;
      }
      let r = n.id,
        i = sy.get(r),
        a = sy.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : sy.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => l(n, e), ey))
        : (i && i.delete(e), a <= 1 && sy.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!oy.has(n))
      return (
        ay.set(e, { id: n, preload: t, navigationUrl: r }),
        o.observe(e),
        () => {
          (ay.delete(e), o.unobserve(e));
        }
      );
  };
}
function Su(e, t) {
  let n = Bl(e),
    r = {
      href: e === `` || Vl(e, n) ? e : `https://${e}`,
      target: Cu(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = An(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Cu(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function wu(e, t) {
  console.warn(
    He(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Tu(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return wu(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return Be(i) ? i.catch(wu) : i;
  } catch (e) {
    wu(e);
  }
}
function Eu(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Tu(o, r, n);
      Be(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Du() {
  let e = cn();
  return u((t, n, r, i = []) => Eu(t, n, r, e, i), [e]);
}
function Ou({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = cn();
  return u(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = Ll(r) ? r : Kl(r);
      if (!Ll(c))
        return Yt(
          `published_site_click`,
          {
            ...s,
            href: o ? ku(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (B(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (Be(n) ? await n : n) ?? null;
        }
      }
      return Yt(
        `published_site_click`,
        {
          ...s,
          href: o ? ku(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function ku(e) {
  try {
    let t = new URL(e, W.document.baseURI);
    return t.origin === W.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Au(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function ju(e, t, n) {
  return async (r) => {
    let i = wn(r),
      a = tu(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await pm({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Mu(e, t, n) {
  return async (r) => {
    let i = await Nu(t);
    i.decision === `client` ? n(r) : Pu(t ?? e, r, i.redirectUrl);
  };
}
async function Nu(e) {
  return !e || !fu()
    ? { decision: `client` }
    : yu(e) || (vu(e), (await bu(e)) ?? { decision: `server` });
}
async function Pu(e, t, n) {
  (await pm({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    f.location.assign(Fu(e, n)));
}
function Fu(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, f.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function Iu(e) {
  let t = Gr(e);
  if (t && f.location.pathname === t) {
    let e = new URL(f.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return f.location.href;
}
function Lu(e, t, n) {
  if (t || f === void 0) return;
  let r = Iu(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function Ru(e, t, n, r, i, a, o, s) {
  if (!n) return Su(e, r);
  let c = au(t, e, s, o);
  if (!c) return Su(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return Su(e, r);
  let m = Jr(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !et,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Cu(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = Lu(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Mu(m, _, (e) =>
      Au(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: ju(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && cu(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function zu(e, t, n) {
  let r = Bu(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Pe(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Pe(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function Bu(e, t) {
  let n = H(e) ? e : void 0,
    r = n && !Le(n),
    i = t && !Le(t);
  if (r || i) return { ...n, ...t };
}
function Vu(e, t, n) {
  if (!(t && fn())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Hu } : { ...i, onTap: r }) : e;
}
function Hu(e) {
  let t = tu(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function Uu(e, t, n, r, i, a) {
  let o = Ll(e) ? e : Kl(e);
  if (!Ll(o)) return B(e) ? Su(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (Be(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return Jr(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function Wu({ EditorBar: e, fast: n = !1 }) {
  let i = t(uy),
    a = r(rt, n ? py : my, at),
    o = pv(),
    s = S(() => {
      let e = {},
        t;
      for (t in o)
        o.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = o[t]);
      return e;
    }, [o]);
  return !e || !i || !a
    ? null
    : /* @__PURE__ */ T(fy, {
        children: /* @__PURE__ */ T(x, {
          children: /* @__PURE__ */ T(e, { framerSiteId: i, features: s }),
        }),
      });
}
function Gu(e, t) {
  return e.replace(hm, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function Ku({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = _(),
    i = _(),
    a = _(t),
    o = _(null);
  ((a.current = t),
    A(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = h(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? Ju(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? Ju(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && qu(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ T(hy.Provider, { value: s, children: n });
}
async function qu(e, t) {
  if (!Qt(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Yt(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function Ju(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? Gu(r.path, n) : r.path) : ``;
}
function Yu(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function Xu() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((gy = e.timeZone), (_y = e.locale));
}
function Zu({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  wr(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: hr()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function Qu(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = hr();
  wr(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function $u(e, t, n, r) {
  let i = hr();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    wr(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      Jr(t, n)
    ));
}
function ed() {
  return yn() >= 17 ? xy : by;
}
function td(e = sd) {
  let t = (e) => {
    e.persisted && ud();
  };
  gn() && (f.addEventListener(`pageshow`, t), (yy = Date.now() - ed()));
  let n = nd(),
    r = cd(e);
  return function () {
    (f.removeEventListener(`pageshow`, t), n(), r());
  };
}
function nd() {
  let e = f.history.scrollRestoration;
  return (
    (f.history.scrollRestoration = `manual`),
    function () {
      f.history.scrollRestoration = e;
    }
  );
}
function rd(e) {
  return H(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function id() {
  return { x: f.scrollX, y: f.scrollY };
}
function ad() {
  let e = hr();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (rd(t)) return t;
}
function od(e) {
  let t = hr();
  t && (Sr({ ...t, scrollPosition: e }), gn() && (yy = Date.now()));
}
function sd(e, t = !1) {
  let n = ad();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (gn() && !t) {
      let e = ed();
      if (Date.now() - yy < e) return;
    }
    od(e);
  }
}
function cd(e) {
  let t = () => {
      e(id());
    },
    n = () => {
      e(id(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), f.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), f.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in f)) {
    let e = ld(t);
    return function () {
      (i(), e());
    };
  }
  return (
    f.addEventListener(`scrollend`, t),
    function () {
      (i(), f.removeEventListener(`scrollend`, t));
    }
  );
}
function ld(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && gr(hr()) === t && e());
    },
    a = () => {
      let e = gr(hr());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = gn() ? ed() : 100;
      t = f.setTimeout(i, a);
    };
  return (
    f.addEventListener(`scroll`, a),
    function () {
      (f.removeEventListener(`scroll`, a), r());
    }
  );
}
function ud() {
  let e = ad();
  return e ? (f.scrollTo(e.x, e.y), !0) : !1;
}
function dd(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function fd(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (dd(n, t), !0);
}
function pd(e, t, n) {
  n !== `preserve-scroll-position` &&
    R.render(
      () => {
        (n === `restore-scroll-position` && ud()) || fd(e, t) || f.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function md(e, t) {
  R.read(() => {
    f.scrollY === 0 &&
      f.scrollX === 0 &&
      R.render(
        () => {
          ud() || fd(e, t);
        },
        !1,
        !0
      );
  });
}
function hd(e) {
  let t = pv().scrollRestoration,
    n = _(void 0),
    r = _(!1),
    a = !(!t || e),
    o = u(
      (e) => {
        ((n.current = e), a && (r.current = !0));
      },
      [a]
    ),
    s = u((e, t = !1) => {
      r.current || sd(e, t);
    }, []),
    c = u(() => {
      a && (r.current = !0);
    }, [a]),
    l = u(() => n.current !== void 0 || r.current, []),
    d = u((e, t) => {
      let i = n.current;
      i &&
        i.routeId === e &&
        i.remountKey === t &&
        ((n.current = void 0), (r.current = !1), pd(i.hash, i.shouldSmoothScroll, i.behavior));
    }, []);
  return (
    i(() => {
      if (a) return td(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: d,
    }
  );
}
function gd({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { commitNavigationScroll: r, usesCustomScrollRestoration: a } = n;
  return (
    i(() => {
      r(e, t);
    }),
    A(() => {
      a && md(f.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function _d() {
  let [e, t] = k.useState(0);
  return [e, k.useCallback(() => t((e) => e + 1), [])];
}
function vd({ children: e, loadSnippetsModule: t }) {
  return /* @__PURE__ */ T(My.Provider, { value: t, children: e });
}
function yd() {
  return k.useContext(My);
}
function bd(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function xd(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (U(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (U(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      Ue(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Sd(a.createContextualFragment(e), r, i));
}
async function Sd(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Cd(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Sd(r, e, null)));
  }
}
function Cd(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return wd(r, t, n);
}
function wd(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Td(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = Oy), (n = ky));
      break;
    case `bodyEnd`:
      ((t = Ay), (n = jy));
      break;
    case `headStart`:
      ((t = wy), (n = Ty));
      break;
    case `headEnd`:
      ((t = Ey), (n = Dy));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Ed(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = bd(e),
    s = t.nextSibling;
  for (; s && s !== n; ) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Dd(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Td(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Ed(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((Od(t, o), s)) {
      await xd(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = bd(e.id),
      u = `${c}\n${e.code}\n${l}`,
      d = Ad(e.id, n, r, i);
    d ? await xd(u, d, `afterend`) : await xd(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function Od(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t; ) {
    let e = n.nextSibling;
    (kd(n) && n.remove(), (n = e));
  }
}
function kd(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function Ad(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Ed(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function jd() {
  let e = yd();
  return u(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(Sy)?.dataset[Cy] !== void 0;
      if (i && a) return;
      let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(),
        c = await o(t, n, r);
      for (let e in c) {
        let t = e,
          n = c[t],
          r = s[t];
        await Dd(t, n, r);
      }
    },
    [e]
  );
}
function Md(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function Nd({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === Op),
    { path: d } = await Pn({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = Md(d, e));
  let p;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await Pn({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = Md(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (p = d));
  }
  return (
    p && l.push({ href: p, hrefLang: `x-default` }),
    () => {
      (ur(c, f.location.href), dr(l));
    }
  );
}
function Pd({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = cn(),
    l = jd();
  A(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && cl(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ En()
          : Pn({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === Op),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await Nd({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && cl(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function Fd(e) {
  if (!e) return Qe;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function Id(e) {
  let t = Ar(e),
    n = _(void 0),
    r = u(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: u(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = Bt(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(Qe);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let p = f.navigation?.transition;
        u();
        try {
          await p?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || Nm();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function Ld({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: n,
  initialRoute: r,
  notFoundPage: a,
  collectionUtils: o,
  routes: s,
  initialLocaleId: c,
  initialCollectionItemId: p,
  initialContentLocaleIdOverride: m,
  locales: h = Dp,
  initialCanonicalPathVariables: g,
  preserveQueryParams: v = !1,
  LayoutTemplate: y,
  EditorBar: b,
  siteCanonicalURL: x,
  adaptLayoutToTextDirection: w,
}) {
  ti();
  let E = S(() => Ci(s), [s]),
    ee = u((e) => s[E(e)], [s, E]);
  Tr({
    disabled: t,
    routeId: r,
    initialPathVariables: n,
    initialLocaleId: c,
    initialContentLocaleId: m,
    initialCanonicalPathVariables: g,
  });
  let D = cr(),
    [O, te] = _d(),
    k = pr(`framer-route-change`),
    ne = S(() => (!pv().synchronousNavigationOnDesktop || !Cn() ? l : (e) => e()), []),
    re = _(!0),
    j = _(),
    ie = _(0),
    M = _(r),
    ae = _(n),
    oe = _(),
    se = _(c),
    ce = hd(t),
    { isNavigationCommitPending: le, usesCustomScrollRestoration: ue } = ce,
    { startNavigation: de, cancelPendingNavigation: fe } = Id(ue),
    pe = cn(),
    N = ce.scheduleScroll,
    me = se.current,
    P = M.current,
    F = ae.current,
    he = s[P],
    I = he?.path;
  if (!he) throw Error(`Router cannot find route for ${P}`);
  let ge = S(() => h.find(({ id: e }) => e === Op), [h]),
    L = S(() => h.find(({ id: e }) => (me ? e === me : e === "default")) ?? null, [me, h]),
    {
      contentLocale: _e,
      currentCanonicalPathVariables: R,
      pageExistsInCurrentLocale: ve,
      setRouteContentState: z,
    } = zd({
      activeLocale: L,
      currentRoute: he,
      initialCanonicalPathVariables: g,
      initialContentLocaleIdOverride: m,
      locales: h,
      routes: s,
    }),
    ye = L?.textDirection ?? `ltr`,
    be = w ? ye : `ltr`;
  i(() => {
    w && document.documentElement.setAttribute(`dir`, ye);
  }, [ye, w]);
  let xe = L?.code;
  i(() => {
    xe && document.documentElement.setAttribute(`lang`, xe);
  }, [xe]);
  let Se = Or(),
    Ce = S(
      () => ({
        activeLocale: L,
        contentLocale: _e,
        locales: h,
        setLocale: async (e) => {
          let n = ++ie.current,
            r = k({ localized: !0 });
          if ((await pm({ priority: `user-blocking`, continueAfter: `paint` }), n !== ie.current)) {
            r.ignore?.();
            return;
          }
          let i;
          B(e) ? (i = e) : H(e) && (i = e.id);
          let a = h.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = M.current,
            c = s[o];
          if (!c) {
            r.ignore?.();
            return;
          }
          let l = Gr(x);
          try {
            let e = await Se({
              currentLocale: L,
              nextLocale: a,
              route: c,
              routeId: o,
              defaultLocale: ge,
              pathVariables: ae.current,
              preserveQueryParams: v,
              sitePrefix: l,
            });
            if (!e || n !== ie.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && l + e.path,
              { contentLocaleId: s, canonicalPathVariables: u } = await Ln({
                activeLocale: a,
                defaultLocale: ge,
                collectionUtilsCache: pe,
                locales: h,
                pathVariables: e.pathVariables,
                route: c,
                routeId: o,
              });
            if (n !== ie.current) {
              r.ignore?.();
              return;
            }
            ((re.current = !1),
              (se.current = a.id),
              (j.current = i),
              (ae.current = e.pathVariables),
              z(s, u));
            let d = c.path && e.pathVariables ? Gu(c.path, e.pathVariables) : c.path;
            (N({
              routeId: o,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              de(
                () => {
                  D(o, o, () => ne(te));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        Zu({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: s,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [L, ge, _e, t, te, h, v, z, s, N, de, D, k, ne, Se, pe, x]
    ),
    we = u(
      (e, t, n, r, i, a, o, c, l, u, d) => {
        re.current = !1;
        let f = M.current,
          p = s[e],
          m = zt(p, n),
          h = p?.path && i ? Gu(p.path, i) : p?.path;
        ((M.current = e),
          (se.current = t),
          (ae.current = i),
          (oe.current = void 0),
          z(a, o),
          (j.current = r),
          N({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: u ?? !1,
            behavior: c
              ? ue
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          c
            ? (fe(), ne(te))
            : de(
                (t) => {
                  D(f, e, () => ne(te), t);
                },
                l,
                d,
                !0
              ));
      },
      [te, z, s, ue, N, de, D, ne, fe]
    );
  (Er(ce, M, we),
    A(() => {
      if (t) return;
      let e = () => {
        let e = hr(),
          t = f.location.hash === `` ? void 0 : f.location.hash.slice(1);
        (e && zt(s[e.routeId], e.hash) === t) ||
          Cr({
            ...(e ||
              (vr() ?? { routeId: M.current, pathVariables: ae.current, localeId: se.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (f.addEventListener(`hashchange`, e), () => f.removeEventListener(`hashchange`, e));
    }, [t, s]));
  let Te = u(
      async (e, n, r, i, a) => {
        let o = E(e),
          c = s[o],
          l = _t(c?.page) ? c.page.getStatus() : void 0,
          u = l?.hasRendered,
          d = k({ cached: u, preloaded: u ? void 0 : l?.hasLoaded }),
          f = Fd(a);
        if (
          (pm({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await pm({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = c?.path ?? `/`;
          for (let n of t.matchAll(hm)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let p = zt(c, n),
          m = ae.current,
          g = se.current;
        if (
          oe.current === void 0 &&
          Yu({ routeId: M.current, pathVariables: m }, { routeId: o, pathVariables: r })
        ) {
          let e = le();
          if (e) {
            let e = c?.path && r ? Gu(c.path, r) : c?.path;
            N({
              routeId: o,
              remountKey: `${g}${e}`,
              hash: p,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else fe();
          (d.ignore?.(), !e && ue && pd(p, i, `scroll-to-hash-or-top`));
          let a = s[o];
          (!t &&
            a &&
            $u(
              o,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: m,
                pathVariables: r,
                hash: n,
                localeId: g,
                preserveQueryParams: v,
                siteCanonicalURL: x,
              },
              f
            ),
            !e && !ue && pd(p, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!c) return;
        let _ = s[M.current],
          y =
            Gr(x) +
            Jr(c, {
              currentRoutePath: _?.path,
              currentRoutePathLocalized: _?.pathLocalized,
              currentPathVariables: m,
              hash: n,
              pathVariables: r,
              localeId: g,
              localeSlug: h.find(({ id: e }) => e === g)?.slug,
              preserveQueryParams: v,
              relative: !1,
              siteCanonicalURL: x,
            }),
          b = {};
        oe.current = b;
        let { contentLocaleId: S, canonicalPathVariables: C } = await Ln({
          activeLocale: L,
          defaultLocale: ge,
          collectionUtilsCache: pe,
          locales: h,
          pathVariables: r,
          route: c,
          routeId: o,
        });
        oe.current === b &&
          we(
            o,
            g,
            n,
            y,
            r,
            S,
            C,
            !1,
            d,
            i,
            t
              ? void 0
              : () => {
                  (f(),
                    Qu(o, c, {
                      historyPath: y,
                      currentRoutePath: _?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: S,
                      canonicalPathVariables: C,
                      localeId: g,
                    }));
                }
          );
      },
      [fe, E, s, h, we, t, v, x, k, ue, le, N, pe, ge, L]
    ),
    Ee = j.current,
    De = vy(he, P, Ee, F, L, p),
    Oe = re.current;
  Pd({
    activeLocale: L,
    contentLocale: _e,
    currentPathVariables: F,
    currentRoute: he,
    currentRouteId: P,
    isInitialNavigation: Oe,
    locales: h,
    siteCanonicalURL: x,
  });
  let ke = S(
      () => ({
        navigate: Te,
        getRoute: ee,
        currentRouteId: P,
        currentPathVariables: F,
        currentCanonicalPathVariables: R,
        routes: s,
        collectionUtils: o,
        preserveQueryParams: v,
        pageviewEventData: De,
        siteCanonicalURL: x,
        isInitialNavigation: Oe,
      }),
      [Te, ee, P, F, R, s, o, v, x, De, Oe]
    ),
    Ae = I && F ? Gu(I, F) : I,
    je = `${me}${Ae}`,
    Me = xa(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ T(Nt, {
    api: ke,
    children: /* @__PURE__ */ T(vm.Provider, {
      value: Ce,
      children: /* @__PURE__ */ T(ym.Provider, {
        value: be,
        children: /* @__PURE__ */ T(Mv, {
          children: /* @__PURE__ */ T(Br, {
            routerRenderKey: O,
            currentRouteId: P,
            isNavigationCommitPending: ce.isNavigationCommitPending,
            children: /* @__PURE__ */ C(Ku, {
              currentRoutePath: Ae,
              routerAPI: ke,
              children: [
                b && /* @__PURE__ */ T(Wu, { EditorBar: b, fast: !0 }),
                /* @__PURE__ */ T(gv, {
                  children: /* @__PURE__ */ C(ol, {
                    children: [
                      /* @__PURE__ */ T(nh.Start, {}),
                      /* @__PURE__ */ T(gd, {
                        currentRouteId: P,
                        remountKey: je,
                        scrollRestoration: ce,
                      }),
                      /* @__PURE__ */ T(ih, {
                        notFoundPage: a,
                        defaultPageStyle: e,
                        routerRenderKey: O,
                        children: /* @__PURE__ */ T(Rd, {
                          LayoutTemplate: y,
                          webPageId: he?.abTestingVariantId ?? P,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ T(
                              d,
                              { children: ve ? oi(he.page, t ? Me : e) : a && oi(a, e) },
                              je
                            ),
                        }),
                      }),
                      b && /* @__PURE__ */ T(Wu, { EditorBar: b }),
                      /* @__PURE__ */ T(Zr, {}),
                      /* @__PURE__ */ T(nh.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function Rd({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ T(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function zd({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = _(n),
    s = _(r),
    c = s.current,
    l = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    d = S(() => {
      if (!e) return null;
      let n;
      return (
        (n = l
          ? (c ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && Ym.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, c, l, a]),
    f = u((e, t) => {
      ((s.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: d,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: l,
    setRouteContentState: f,
  };
}
function Bd(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function Vd(e) {
  return typeof e == `object` && !!e;
}
function Hd(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!Vd(r)) return;
    r = r[e];
  }
  return r;
}
function Ud(e) {
  return `${e.credentials}:${e.url}`;
}
function Wd(e) {
  return B(e) && !Number.isNaN(Number(e));
}
function Gd(e, t) {
  switch (e) {
    case `string`:
      return B(t) || V(t);
    case `color`:
      return B(t);
    case `boolean`:
      return Fe(t);
    case `number`:
      return V(t) || Wd(t);
    case `link`:
    case `image`:
      return B(t) && Vl(t, !1);
    default:
      return !1;
  }
}
function Kd(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = Hd(e.data, t.resultKeyPath);
  if (Re(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!Gd(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function qd(e) {
  return Math.max(e * 1e3, Py);
}
function Jd(e, t) {
  if (G.current() === G.canvas) return !1;
  let n = qd(t);
  return Date.now() >= e + n;
}
function Yd({ client: e, children: t }) {
  return /* @__PURE__ */ T(By.Provider, { value: e, children: t });
}
function Xd(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    canonicalPathVariables: s,
    routes: c,
    collectionUtils: l,
    serverDatabaseClient: u,
    notFoundPage: d,
    isReducedMotion: f = !1,
    skipAnimations: p = !1,
    includeDataObserver: m = !1,
    localeId: h,
    locales: g,
    preserveQueryParams: _,
    EditorBar: v,
    defaultPageStyle: y,
    disableHistory: b,
    LayoutTemplate: x,
    siteCanonicalURL: S,
    adaptLayoutToTextDirection: C,
    loadSnippetsModule: w,
    initialCollectionItemId: E,
    initialContentLocaleIdOverride: ee,
  } = e;
  if (
    (k.useEffect(() => {
      n || Nh.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ T(Nr, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ T(z, {
        reducedMotion: p ? `always` : f ? `user` : `never`,
        skipAnimations: p,
        children: /* @__PURE__ */ T(sn, {
          collectionUtils: l,
          children: /* @__PURE__ */ T(Yd, {
            client: u,
            children: /* @__PURE__ */ T(zy, {
              children: /* @__PURE__ */ T(uy.Provider, {
                value: a,
                children: /* @__PURE__ */ T(vd, {
                  loadSnippetsModule: w,
                  children: /* @__PURE__ */ T(Ld, {
                    initialRoute: i,
                    initialPathVariables: o,
                    initialCanonicalPathVariables: s,
                    initialLocaleId: h,
                    initialCollectionItemId: E,
                    initialContentLocaleIdOverride: ee,
                    routes: c,
                    collectionUtils: l,
                    notFoundPage: d,
                    locales: g,
                    defaultPageStyle: y ?? { minHeight: `100vh`, width: `auto` },
                    preserveQueryParams: _,
                    EditorBar: v,
                    disableHistory: b,
                    LayoutTemplate: x,
                    siteCanonicalURL: S,
                    adaptLayoutToTextDirection: C,
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = m ? C_ : k.Fragment;
    return /* @__PURE__ */ T(e, {
      children: /* @__PURE__ */ T(Ft, {
        routes: c,
        children: /* @__PURE__ */ T(u_, {
          children: k.isValidElement(t) ? t : k.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function Zd(e, t) {
  let n = Pt(),
    { activeLocale: r } = Rn(),
    i = Du();
  return Fr(() => {
    let t = [],
      a = (e) => {
        if (e)
          return B(e) || Ll(e)
            ? Uu(e, n, void 0, void 0, r, o)
            : Uu(e.href, n, e.implicitPathVariables, e.refKey, r, o);
      };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) throw Promise.allSettled(t);
    return s;
  }, [n, r, i, ...t]);
}
function Qd(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(Re(e) || H(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function $d(e, t, n) {
  return k.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function ef(e) {
  for (let [t, n] of Object.entries(e)) if (W.matchMedia(n).matches) return t;
}
function tf(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && W.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function nf(e, n, r = !0) {
  let i = t(s_),
    a = Ta(),
    o = We(),
    s = vn() && (!a || o),
    c = _(s ? (ef(n) ?? e) : e),
    d = _(r && i ? e : c.current),
    f = Eo(),
    p = ae(),
    m = u(
      (e) => {
        if (e !== c.current || e !== d.current) {
          function t() {
            ((c.current = d.current = e),
              l(() => {
                f();
              }));
          }
          a
            ? t()
            : p(() => {
                t();
              });
        }
      },
      [p, f, a]
    );
  return (
    zm(() => {
      a && m(o ? (ef(n) ?? e) : e);
    }, [e, o, a, n, m]),
    zm(() => {
      r && i === !0 && m(c.current);
    }, []),
    A(() => {
      if (!s || o) return;
      let e = [];
      for (let [t, r] of Object.entries(n)) {
        let n = W.matchMedia(r),
          i = (e) => {
            e.matches && m(t);
          };
        (rf(n, i), e.push([n, i]));
      }
      let t = ef(n);
      return (t && m(t), () => e.forEach(([e, t]) => af(e, t)));
    }, [o, n, m, s]),
    [c.current, d.current]
  );
}
function rf(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function af(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function of(e) {
  setTimeout(e, 1);
}
function sf(e) {
  let t = /* @__PURE__ */ new Set(),
    n = tf(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (cf(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (tt ? W.requestIdleCallback : of)(() => {
    document.querySelector(Hy)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (cf(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    lf(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function cf(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function lf(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function uf(e) {
  return H(e) && Uy in e && e.page !== void 0;
}
function df(e, t) {
  return `${e}-${t}`;
}
function ff(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (U(r !== void 0, `nextVariant should be defined`), r);
}
function pf(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function mf(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function hf(e, t) {
  return t[e] || `framer-v-${e}`;
}
function gf(e, t, n) {
  return e && n.has(e) ? e : t;
}
function _f() {
  let e = _(),
    t = _(),
    n = u(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    A(
      () => () => {
        n();
      },
      [n]
    ),
    u(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function vf() {
  let e = _(),
    n = _(!1),
    r = _(),
    i = t(Gg);
  return (
    A(
      () => () => {
        (e.current?.(), (r.current = void 0), (e.current = void 0));
      },
      []
    ),
    u(
      (t, a) => {
        if (!a?.current || n.current) {
          t();
          return;
        }
        if (((r.current = t), e.current)) return;
        let o = !1;
        e.current = us(i, `undefined`, a.current, null, (e) => {
          ((n.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), n.current && r.current?.());
              })));
        });
      },
      [i]
    )
  );
}
function yf(e) {
  let t = _f(),
    n = vf();
  return u(
    (r, i = !1) => {
      et ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function bf() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (Ky = () => {
        (e(), (t = void 0));
      }));
  });
}
function xf(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (Gy = bf()));
}
function Sf() {
  (performance.mark(`click-received-listener`), (Gy = void 0), Ky?.(), (Ky = void 0));
}
function Cf(e = !1) {
  A(() => {
    e &&
      (document.addEventListener(`pointerup`, xf, !0),
      document.__proto__.addEventListener.call(document, `click`, Sf, !0));
  }, [e]);
}
function wf({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: s,
}) {
  let c = Eo(),
    d = zl(),
    f = xa(() => new Set(i));
  Cf(pv().yieldOnTap);
  let p = yf(s),
    m = _({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: gf(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = u(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = m.current,
          o = gf(e, a, f),
          s = mf(i?.[o], t, n, !1, r);
        return [o, s ? df(o, s) : void 0];
      },
      [f]
    ),
    g = u(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = h(r);
        if (o === e && s === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = s));
        let u = pv().yieldOnTap && m.current.isPressedHasUpdated;
        (u &&
          Gy &&
          (performance.mark(`wait-for-tap-start`),
          await Gy,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          u &&
            (performance.mark(`yield-on-tap-start`),
            await pm({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        d || g || f || _ ? l(c) : p(() => l(c), i);
      },
      [h, c, p]
    ),
    v = u(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !d && pv().disableHoverOnMobile && !El() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, d]
    ),
    y = u(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === Wy ? ff(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    b = u(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => l(c), !0));
    }, [c, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: x,
      gestureVariant: C,
      defaultVariant: w,
      enabledGestures: T,
      isHovered: E,
      isPressed: ee,
      isError: D,
      loadedBaseVariant: O,
    } = m.current,
    te = $d(m.current.baseVariant, m.current.gestureVariant, a);
  return S(() => {
    let e = [];
    x !== w && e.push(x);
    let t = T?.[x]?.loading,
      n = !D && !d && !!t && !O[x],
      r = n ? df(x, `loading`) : C;
    r && e.push(r);
    let i = T?.[x],
      a = { onMouseEnter: () => v({ isHovered: !0 }), onMouseLeave: () => v({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => v({ isPressed: !0 }),
          onTapCancel: () => v({ isPressed: !1 }),
          onTap: () => v({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: x,
        gestureVariant: r,
        isLoading: n,
        transition: pf(m.current.transitions, x),
        setVariant: y,
        setGestureState: v,
        clearLoadingGesture: b,
        addVariantProps: te,
        gestureHandlers: a,
        classNames: gc(hf(x, o), mf(i, E, ee, n, D)),
      }
    );
  }, [x, C, E, ee, O, te, y, w, T, v, b, o]);
}
function Tf(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (pv().disableCustomCode) return e;
  if (!ul()) return Df(e, r, t, n);
  let a = Ef(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = ml();
    if (Sl(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ T(Lm.Provider, {
            value: n,
            children: /* @__PURE__ */ T(dl, {
              getErrorMessage: yl.bind(null, t, n),
              fallback: /* @__PURE__ */ T(e, { ...r, ref: s }),
              children: /* @__PURE__ */ T(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (ll(a.error), ll(yl(t, n)), cl(a.error), !0)),
          /* @__PURE__ */ T(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ T(Lm.Provider, {
        value: n,
        children: /* @__PURE__ */ T(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return k.forwardRef(s);
}
function Ef(e, t, n, r) {
  try {
    return { status: `success`, Component: Df(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Df(e, t, n, r) {
  let i = qy.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), qy.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Of(e) {
  let t = {};
  for (let n in e) (je(n) || Hh(n)) && (t[n] = e[n]);
  return t;
}
function kf(e, t) {
  return Yy && !t
    ? Document.parseHTMLUnsafe(e)
    : ((Jy ??= new DOMParser()), Jy.parseFromString(e, t ?? `text/html`));
}
function Af(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function jf(e, t, n, r) {
  return e.replace(Xy, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Wl(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!uf(f) || !uf(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = zt(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = Kl(u);
    if (!_ || B(_)) return e;
    cu(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(qv, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Vr(m, v)), i + o + `"${Af(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function Mf(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Nf(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function Pf(e, t, n) {
  let r = _([]);
  Mf(r.current, e) ||
    ((r.current = e),
    qh.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && G.current() === G.canvas && e > 0 && Mo(n.current);
    }));
}
function Ff() {
  return { current: null };
}
async function If(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function Lf(e) {
  return e in eb;
}
function Rf(e, t) {
  let n = {};
  for (let r in e) {
    if (!Lf(r)) continue;
    let i = e[r],
      a = eb[r];
    Re(i) || Re(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function zf(e, t = `character`, n, r, i) {
  if (r) {
    let t = Ff();
    return (n.add(t), /* @__PURE__ */ T(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = e.length <= 12;
        return /* @__PURE__ */ C(
          d,
          {
            children: [
              /* @__PURE__ */ T(`span`, {
                style: { whiteSpace: o ? `nowrap` : `unset` },
                children: e.match(tb)?.map((e, t) => {
                  let r = Ff();
                  return (
                    n.add(r),
                    /* @__PURE__ */ T(`span`, { ref: r, style: i, children: e }, e + t)
                  );
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = Ff();
        return (
          n.add(o),
          /* @__PURE__ */ C(
            d,
            {
              children: [
                /* @__PURE__ */ T(`span`, { ref: o, style: i, children: e }),
                a ? null : ` `,
              ],
            },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function Bf(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      Ue(t);
  }
}
function Vf(e) {
  let t = [];
  return (
    V(e.x) && t.push(`translateX(${e.x}px)`),
    V(e.y) && t.push(`translateY(${e.y}px)`),
    V(e.scale) && t.push(`scale(${e.scale})`),
    V(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    V(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    V(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    V(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    V(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function Hf(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Vf(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Vf(n.effect),
              };
      }
    default:
      Ue(i);
  }
}
function Uf(e, t, n) {
  let r = xa(() => /* @__PURE__ */ new Set()),
    i = wa(),
    a = n || !i,
    o = re(),
    s = _({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  s.current.effect = e;
  let c = e?.trigger ?? `onMount`,
    l = e?.target,
    u = e?.threshold;
  A(() => {
    if (!a || n) return;
    s.current.hasMounted = !0;
    function e() {
      let { effect: e } = s.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && s.current.hasAnimatedOnce) ||
        (e?.type === `appear` && s.current.isAnimating)
      )
        return;
      Object.assign(s.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
            c = { current: void 0 };
          return (
            Gf(
              a,
              e.effect,
              r,
              t,
              n,
              i,
              o,
              () => {
                Object.assign(s.current, { isAnimating: !1 });
              },
              c
            ),
            () => c.current?.()
          );
        }
        default:
          Ue(t);
      }
    }
    switch (c) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? he(n, e, { amount: u ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = l?.ref?.current;
        return t
          ? he(t, e, {
              amount: u ?? 0,
              root: document,
              margin: l?.offset ? `${l.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        Ue(c);
    }
  }, [a, r, n, t, l, u, c]);
  let d = !!e,
    f = e ? Bf(e) : void 0;
  return S(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !d)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = s.current,
          c = Hf(a, n || Wf(e, t, i), s.current.effect, o);
        return {
          text: (e) => zf(e, f, r, o, c),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = Ff();
            return (r.add(t), { ref: t, style: { ...e, ...c } });
          },
        };
      },
      play: () => {
        let { effect: e } = s.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Gf(f, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            Ue(t);
        }
      },
    }),
    [a, d, r, n, f]
  );
}
function Wf(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Gf(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = Rf(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Kf(n, u);
      if (
        e === null ||
        (Te(e, l, { ...r, restDelta: 0.001, delay: ue(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Te(e, n, { ...r, restDelta: 0.001, delay: ue(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await If(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (R.read(() => {
          ((e = qf(n)),
            e.length !== 0 &&
              R.update(() => {
                let t = e.map((e, t) =>
                  Te(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Te(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      Ue(e);
  }
}
async function Kf(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await If(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function qf(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function Jf(e) {
  return e.type === d;
}
function Yf(e) {
  return e.type === `br`;
}
function Xf(e, t, n, r, i = {}, o, s = Jf(e) ? -1 : 0) {
  let c = m.toArray(e.props.children);
  Re(n) || (c = c.slice(0, 1));
  let l = !0;
  c = c.map((e) => {
    if (((!w(e) || !Yf(e)) && (l = !1), w(e))) return Xf(e, t, n, r, i, o, s + 1);
    let a = Re(n) ? e : n;
    return B(a) && o ? o.text(a) : a;
  });
  let { "data-preset-tag": u, ...d } = e.props;
  if (B(e.type) || Me(e.type)) {
    let n = ye(e.type) || e.type,
      a = u || n,
      f = B(a) ? t?.[a] : void 0;
    ((d.className = gc(`framer-text`, d.className, f)),
      o && s === 0 && !l && Object.assign(d, o.props(d.style)));
    let p = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (p && h) {
      let e = Zf(c, i);
      d.id = e;
      let t = gc(`framer-text`, h),
        n = /* @__PURE__ */ T(`a`, { href: `#${e}`, className: t, children: c });
      ((d.style = { ...d.style, scrollMarginTop: r }), (c = [n]));
    }
    a === `ol` &&
      (d.style = {
        ...d.style,
        [dt]: $f(d.start ?? 1, m.count(d.children), d.style?.[`--list-style-type`] ?? ``),
      });
  }
  return a(e, d, ...c);
}
function Zf(e, t) {
  let n = Mr(e.map(Qf).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function Qf(e) {
  return B(e) || V(e)
    ? e.toString()
    : w(e)
      ? Qf(e.props.children)
      : Array.isArray(e)
        ? e.map(Qf).join(``)
        : ``;
}
function $f(e, t, n) {
  return qe(Number(e) || 1, t, n);
}
function ep(e) {
  try {
    let t = kf(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function tp(e, t) {
  rp(e, np(t));
}
function np(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function rp(e, t) {
  (ip(e, t),
    Array.from(e.children).forEach((e) => {
      rp(e, t);
    }));
}
function ip(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function ap(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (mb[t[2]] || 1));
}
function op(e) {
  let t = ap(e.getAttribute(`width`)),
    n = ap(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function sp(e, t, n) {
  let r = lp(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function cp(e) {
  return e ? (e.fonts ?? si()) : si();
}
function lp(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    up(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(dp) })
      : t.fonts.push(dp(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function up(e) {
  return gb in e;
}
function dp(e) {
  let t = fp(e) || pp(e) ? e : mp(e);
  return pp(t) ? t : hp(t);
}
function fp(e) {
  return `source` in e;
}
function pp(e) {
  return `cssFamilyName` in e;
}
function mp(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function hp(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${hb}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function gp(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
var _p,
  vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np,
  Pp,
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp,
  Vp,
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm,
  um,
  dm,
  fm,
  pm,
  mm,
  hm,
  gm,
  _m,
  vm,
  ym,
  bm,
  xm,
  Sm,
  Cm,
  wm,
  Tm,
  Em,
  Dm,
  Om,
  km,
  Am,
  jm,
  Mm,
  Nm,
  Pm,
  Fm,
  Im,
  Lm,
  Rm,
  zm,
  Bm,
  Vm,
  Hm,
  Um,
  Wm,
  Gm,
  Km,
  qm,
  Jm,
  Ym,
  Xm,
  Zm,
  Qm,
  $m,
  eh,
  J,
  th,
  nh,
  rh,
  ih,
  ah,
  oh,
  sh,
  ch,
  lh,
  uh,
  dh,
  fh,
  ph,
  mh,
  hh,
  gh,
  _h,
  vh,
  yh,
  bh,
  xh,
  Sh,
  Ch,
  Y,
  wh,
  Th,
  Eh,
  Dh,
  Oh,
  kh,
  Ah,
  jh,
  Mh,
  Nh,
  Ph,
  Fh,
  Ih,
  Lh,
  Rh,
  zh,
  Bh,
  X,
  Vh,
  Hh,
  Uh,
  Wh,
  Gh,
  Kh,
  qh,
  Jh,
  Yh,
  Xh,
  Zh,
  Qh,
  Z,
  $h,
  eg,
  tg,
  ng,
  rg,
  ig,
  ag,
  og,
  sg,
  cg,
  lg,
  ug,
  dg,
  fg,
  pg,
  mg,
  hg,
  gg,
  _g,
  vg,
  yg,
  bg,
  xg,
  Sg,
  Cg,
  wg,
  Tg,
  Eg,
  Dg,
  Og,
  kg,
  Ag,
  jg,
  Mg,
  Ng,
  Pg,
  Fg,
  Ig,
  Lg,
  Rg,
  zg,
  Bg,
  Vg,
  Hg,
  Ug,
  Wg,
  Gg,
  Kg,
  qg,
  Jg,
  Yg,
  Xg,
  Zg,
  Qg,
  $g,
  e_,
  t_,
  n_,
  r_,
  Q,
  i_,
  a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  $,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb;
function _b() {
  return (_b = e(() => {
    (o(),
      ke(),
      pt(),
      te(),
      ee(),
      g(),
      (_p = /* @__PURE__ */ new Map()),
      (vp = /* @__PURE__ */ new Map()),
      (yp = /* @__PURE__ */ new Set()),
      (bp = `:`),
      (xp = $e ? void 0 : /* @__PURE__ */ new Set()),
      (Sp = `preload`),
      (Cp = Object.keys),
      (wp = `equals`),
      (Tp = /* @__PURE__ */ k.createContext({})),
      (Ep = /* @__PURE__ */ k.createContext({})),
      (Dp = []),
      (Op = `default`),
      (kp = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (Ap = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = kp.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && ht(t, e));
        }
        then(e, t) {
          return this.promiseState === kp.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === kp.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== kp.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && xp !== void 0 && xp.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = kp.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = kp.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && _p.has(this.cacheHash) ? _p.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!Be(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === kp.Fulfilled) return this.value;
          throw this.promiseState === kp.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (jp = 2 ** 32 - 1),
      (Mp = jp - 1),
      (Np = typeof Uint8Array.fromBase64 == `function`),
      (Pp = typeof process == `object` && process.versions?.node !== void 0),
      (Fp = Np ? Ut : Pp ? Wt : Gt),
      (Ip = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (Lp =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (Rp = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            Ip.call(t);
          } catch (e) {
            if (!Lp) throw e;
            Lp.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[Mp] = void 0), delete t[Mp], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (zp = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (Bp = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (Hp = class {
        payload = $t();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (Up = $e ? void 0 : new Hp()),
      (Wp = Bp.CollectionUtilsCache),
      (Gp = /* @__PURE__ */ new WeakMap()),
      (Kp = /* @__PURE__ */ D(void 0)),
      (qp = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new Ap(async () => {
              try {
                let t = await e();
                return (U(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(He(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = rn(n),
            i = an(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (Up !== void 0) {
              if (Be(e)) return e.then((e) => (Up.set(Wp, i, e), e));
              Up.set(Wp, i, e);
            }
            return e;
          }
          if (tn(Wp, i)) {
            let e = nn(Wp, i);
            return (this.cacheMap.set(i, new Ap(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = Be(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error(He(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (Up !== void 0 && Up.set(Wp, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new Ap(async () => {
            try {
              let e = Be(s) ? await s : s;
              return (Up !== void 0 && Up.set(Wp, i, e), e);
            } catch (e) {
              console.error(He(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (Jp = /Mac/u),
      (Yp = /iPhone|iPod|iPad/iu),
      (Xp = /MacIntel/iu),
      (Zp = /Edg\//u),
      (Qp = /Chrome/u),
      ($p = /Google Inc/u),
      (em = /Safari/u),
      (tm = /Apple Computer/u),
      (nm = /Firefox\/\d+\.\d+$/u),
      (rm = /Version\/([\d.]+)/u),
      (im = /FramerX/u),
      (am = /tablet|iPad|Nexus 9/iu),
      (om = /mobi/iu),
      (sm = 1e3 / 60),
      (cm = 40),
      (lm = 500),
      (um = /* @__PURE__ */ Promise.resolve()),
      (dm = 100),
      (fm = (e) => {
        R.read(e, !1, !0);
      }),
      (pm = /* @__PURE__ */ kn(fm)),
      (mm = `framer_variant`),
      (hm = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (gm = async () => {}),
      (_m = { contentLocale: null, activeLocale: null, locales: [], setLocale: gm }),
      (vm = /* @__PURE__ */ (() => {
        let e = k.createContext(_m);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (ym = /* @__PURE__ */ (() => {
        let e = k.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (bm = !et),
      (xm = !1),
      (Sm = /* @__PURE__ */ k.createContext({ global: void 0, routes: {} })),
      (Cm = 10),
      (wm = 1e4),
      (Tm = (e) => `--view-transition-${e}`),
      (Em = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${Tm(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${Tm(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${Tm(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (Dm = {
        circle: {
          makeKeyframe: (e, t) => `${Tm(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${Tm(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${Zn(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${Tm(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: Em,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Xn(e.x)} ${Xn(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Jn(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${Tm(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${Tm(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Tm(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${Tm(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${Tm(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Tm(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (Om = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (km = `view-transition-styles`),
      (Am = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (jm = () => {}),
      (Nm = () => {
        let e = document.title;
        e &&
          (document.ariaNotify
            ? document.ariaNotify(e, { priority: `high` })
            : (Mm ||
                ((Mm = document.createElement(`div`)),
                Mm.setAttribute(`aria-live`, `assertive`),
                Mm.setAttribute(`aria-atomic`, `true`),
                (Mm.style.position = `absolute`),
                (Mm.style.transform = `scale(0)`),
                document.body.append(Mm)),
              setTimeout(() => {
                Mm.textContent = e;
              }, 60)));
      }),
      (Fm =
        $e &&
        typeof f.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (s === void 0) return !1;
            let e = s.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !gn()),
      (Im = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Lm = /* @__PURE__ */ k.createContext(null)),
      (Rm = /* @__PURE__ */ (() => {
        let e = D(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (zm = typeof document < `u` ? i : A),
      (Bm = /* @__PURE__ */ new Set()),
      (Vm = /* @__PURE__ */ (() => {
        let e = D({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Hm = 46),
      (Um = 47),
      (Wm = (e, t) => e.charCodeAt(t)),
      (Gm = (e, t) => e.lastIndexOf(t)),
      (Km = (e, t, n) => e.slice(t, n)),
      (qm = `/`),
      (Jm = (e) => e === Um),
      (Ym = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Xm = `__f_replay`),
      (Zm =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (Qm = (e) => {
        e.target?.closest?.(`#main`) &&
          (Yr(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      ($m = !1),
      (eh = class {
        markRenderStart = Qr(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Qr(() => {
          (performance.mark(`framer-hydration-render-end`),
            $r(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Qr(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Qr(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Qr(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            $r(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Qr(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Qr(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Qr(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            $r(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Qr(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Qr(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Qr(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Qr(() => {
          (performance.mark(`framer-hydration-effects-end`),
            $r(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Qr(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Qr(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            $r(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Qr(() => {
          (performance.mark(`framer-hydration-first-paint`),
            $r(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            $r(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Qr(() => {
          $r(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Qr(() => {
          $r(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (th = !1),
      (nh = { Start: ii, End: ai }),
      (rh = class extends Error {}),
      (ih = class extends b {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof rh)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return oi(e, t);
        }
      }),
      (ah = /* @__PURE__ */ Object.freeze([])),
      (sh = /* @__PURE__ */ new Set()),
      (ch = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (lh = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Oi(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            ki(e) ? e : new fh(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : ki(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = ki(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (uh = `onUpdate`),
      (dh = `finishTransaction`),
      (fh = class {
        value;
        observers = new ch();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (ki(e)) return Ai(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (ki(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: Mi(e.x, t.x), y: Mi(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(e) {
          let t = Pi.centroid(e),
            n = /* @__PURE__ */ new Map();
          for (let r = 0; r < e.length; r++) {
            let i = e[r];
            i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
          }
          return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((Pi ||= {})),
      (ph = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (mh = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (mh.hexChars = `0123456789abcdef`),
      (mh.refY = 1),
      (mh.refU = 0.19783000664283),
      (mh.refV = 0.46831999493879),
      (mh.kappa = 903.2962962),
      (mh.epsilon = 0.0088564516),
      (mh.m_r0 = 3.240969941904521),
      (mh.m_r1 = -1.537383177570093),
      (mh.m_r2 = -0.498610760293),
      (mh.m_g0 = -0.96924363628087),
      (mh.m_g1 = 1.87596750150772),
      (mh.m_g2 = 0.041555057407175),
      (mh.m_b0 = 0.055630079696993),
      (mh.m_b1 = -0.20397695888897),
      (mh.m_b2 = 1.056971514242878),
      (hh = /* @__PURE__ */ new mh()),
      (gh = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (_h =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (vh = (e) => {
        let { r: t, g: n, b: r, a: i } = ia(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (yh = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        oa({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (bh = (e) => {
        let { r: t, g: n, b: r, a: i } = ia(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (xh = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        oa({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (Sh = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return sa(this);
        }
        rgb() {
          return da(this);
        }
        hsl() {
          return Wi(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(la(t));
            case `srgb`:
              return new e(ua(la(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            ua({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = Y(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = na(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!B(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (Ch = /* @__PURE__ */ new Map()),
      (Y = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = Ch.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (Ch.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = fa(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && $i(e) !== !1),
          (e.isColorObject = (e) =>
            H(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Ui(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && Sh.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...zi(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = qi(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = qi(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Ui(e.r, e.g, e.b, !0);
            for (let e of Object.keys(ph)) if (ph[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Fi(i, [0, 1], [t.r, r.r], a),
                g: Fi(i, [0, 1], [t.g, r.g], a),
                b: Fi(i, [0, 1], [t.b, r.b], a),
                a: Fi(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Fi(i, [0, 1], [u, u + f], a),
                s: Fi(i, [0, 1], [c.s, l.s], a),
                l: Fi(i, [0, 1], [c.l, l.l], a),
                a: Fi(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(Bi(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Wi(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (wh = (e) => e instanceof De),
      (Th = /* @__PURE__ */ L((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (Eh = Th().EventEmitter),
      (Dh = class {
        _emitter = new Eh();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (Oh = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (kh = W.requestAnimationFrame || Oh),
      (Ah = (e) => kh(e)),
      (jh = 1 / 60),
      (Mh = class extends Dh {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          jh = e;
        }
        static get TimeStep() {
          return jh;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), Ah(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * jh;
        }
        tick = () => {
          this._started &&
            (Ah(this.tick),
            this.emit(`update`, this._frame, jh),
            this.emit(`render`, this._frame, jh),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (Nh = /* @__PURE__ */ new Mh()),
      (Ph = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      _e({
        borderTopWidth: Ph(`y`),
        borderLeftWidth: Ph(`x`),
        borderRightWidth: Ph(`x`),
        borderBottomWidth: Ph(`y`),
      }),
      (Fh = /* @__PURE__ */ k.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (Ih = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Lh = {
        ...Ih,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (Rh = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (zh = { ...Rh, fontWeight: 500 }),
      (Bh = {
        ...Rh,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (X = (e) => e),
      (Vh =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (Hh = /* #__PURE__ */ Ea(
        (e) =>
          Vh.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (Uh = (e) => () => {
        Di(e);
      }),
      (Wh = () => () => {}),
      (Gh = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = qh.useImageSource(e, t, n);
          return S(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (Kh = !1),
      (qh = /* @__PURE__ */ new Proxy(Gh, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Wh()
              : Uh(
                  Kh
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (Jh = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (Yh = { position: `absolute`, ...Jh, top: 0, right: 0, bottom: 0, left: 0 }),
      (Xh = `src`),
      (Zh = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && Xh in e;
        },
      }),
      (Qh = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = Ua(Pi.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Pi(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Pi.distance(e.a, e.b)),
          e
        );
      })()),
      (Z = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Z.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ji(e.x, t),
          y: ji(e.y, t),
          width: ji(e.width, t),
          height: ji(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Z.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Z.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Pi.distance(t, n), height: Pi.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Z.minX)), y: Math.min(...e.map(Z.minY)) },
            n = { x: Math.max(...e.map(Z.maxX)), y: Math.max(...e.map(Z.maxY)) };
          return Z.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Z.minX(e), y: Z.minY(e) },
          { x: Z.minX(e), y: Z.maxY(e) },
          { x: Z.maxX(e), y: Z.minY(e) },
          { x: Z.maxX(e), y: Z.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Z.minX(e) ||
            t.x > Z.maxX(e) ||
            t.y < Z.minY(e) ||
            t.y > Z.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Z.points(t)) if (!Z.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Z.maxX(e) || Z.maxX(t) <= e.x || t.y >= Z.maxY(e) || Z.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Z.maxX(e),
            r = Z.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Z.maxY(e),
            r = Z.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => Z.intersects(t, e)),
        isEqual: (e, t) => Z.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Z.maxX(e) && (n = t.x - Z.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Z.maxY(e) && (r = t.y - Z.maxY(e)),
            Pi.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Z.minX(e), y: Z.minY(e) },
            r = { x: Z.minX(t), y: Z.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Z.minX(e),
            r = Z.minY(e),
            i = Z.maxX(e),
            a = Z.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Z.cornerPoints(e);
          return [Qh(t, n), Qh(n, r), Qh(r, i), Qh(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  Ue(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              Ue(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  Ue(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              Ue(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = Z.center(e),
            r = Qh(t, n),
            i = Z.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && Qh.intersection(r, t, !0)) {
              let n = $h[e];
              return (U(n, () => `Invalid edge name: ${JSON.stringify($h)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          U(r, `Rect array is empty`);
          let i = Z.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            U(o);
            let s = Z.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      ($h = [`top`, `right`, `bottom`, `left`]),
      (eg = {
        quickfix: (e) => (
          (Wa(e.widthType) || Wa(e.heightType)) && (e.aspectRatio = null),
          K(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Wa(e.widthType) || K(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Wa(e.heightType) || K(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (tg = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = eg.quickfix({
              left: K(t) || ki(t),
              right: K(n) || ki(n),
              top: K(r) || ki(r),
              bottom: K(i) || ki(i),
              widthType: Ga(a),
              heightType: Ga(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = lh.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = lh.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? lh.getNumber(t) : null,
              right: d.right ? lh.getNumber(n) : null,
              top: d.top ? lh.getNumber(r) : null,
              bottom: d.bottom ? lh.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? lh.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? lh.getNumber(t?.sizing.height) : null,
            c = Za(e.left, e.right);
          if (o && K(c)) i = o - c;
          else if (n && Wa(e.widthType)) i = n.width;
          else if (K(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                Ue(e.widthType);
            }
          let l = Za(e.top, e.bottom);
          if (s && K(l)) a = s - l;
          else if (n && Wa(e.heightType)) a = n.height;
          else if (K(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                Ue(e.heightType);
            }
          return Xa(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = tg.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? lh.getNumber(l.width) : null,
            d = l ? lh.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Z.pixelAligned(f) : f;
        },
      }),
      (ng = 200),
      (rg = 200),
      (ig = /* @__PURE__ */ k.createContext({ parentSize: 0 })),
      (ag = (e) => {
        let t = ao(),
          { parentSize: n, children: r } = e,
          i = k.useMemo(() => ({ parentSize: n }), [so(n), co(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ T(ig.Provider, { value: i, children: r });
      }),
      (og = /* @__PURE__ */ k.createContext(void 0)),
      (sg = `style[data-framer-css-ssr-minified]`),
      (cg = /* #__PURE__ */ (() => {
        if (!vn()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(sg)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (lg = `data-framer-css-ssr`),
      (ug = (e, t, n) => (
        ho() &&
          n !== void 0 &&
          !Pe(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        k.forwardRef((r, i) => {
          let { sheet: a, cache: o } = k.useContext(og) ?? {},
            s = n;
          if (!vn()) {
            Pe(t) && (t = t(go(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            fg.add(e, s);
          }
          return (
            c(() => {
              (s && cg.has(s)) ||
                (Pe(t)
                  ? t(go(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && Ge(e, a, o));
            }, []),
            /* @__PURE__ */ T(e, { ...r, ref: i })
          );
        })
      )),
      (dg = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (fg = /* @__PURE__ */ new dg()),
      (hg = /* @__PURE__ */ hn()),
      (gg = /* @__PURE__ */ k.createContext(!1)),
      (_g = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (vg = vn() ? new _g() : void 0),
      (yg = `0.000001px`),
      (bg = ` translateZ(${yg})`),
      (xg = bn() || gn() || xn()),
      (Sg = /* @__PURE__ */ (() => {
        class e extends b {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? No(t) : Po(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !jt(this.props, e);
          }
          componentDidUpdate(e) {
            X(this.props).clip &&
              X(this.props).radius === 0 &&
              X(e).radius !== 0 &&
              Io(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (Cg = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (wg = {
        hueRotate: (e, t) => Y.toHslString(Y.hueRotate(Y(e), t)),
        setAlpha: (e, t) => Y.toRgbString(Y.alpha(Y(e), t)),
        getAlpha: (e) => {
          let t = $i(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => Y.toRgbString(Y.multiplyAlpha(Y(e), t)),
        toHexValue: (e) => Y.toHex(Y(e)).toUpperCase(),
        toHex: (e) => Y.toHexString(Y(e)).toUpperCase(),
        toRgb: (e) => Y.toRgb(Y(e)),
        toRgbString: (e) => Y.toRgbString(Y(e)),
        toHSV: (e) => Y.toHsv(Y(e)),
        toHSL: (e) => Y.toHsl(Y(e)),
        toHslString: (e) => Y.toHslString(Y(e)),
        toHsvString: (e) => Y.toHsvString(Y(e)),
        hsvToHSLString: (e) => Y.toHslString(Y(Vi(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => Y.toHex(Y(Vi(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => Y.toHexString(Y(Vi(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => Y.toRgbString(Y(Vi(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => Vi(e.h, e.s, e.v),
        rgbaToString: (e) => Y.toRgbString(Y(e)),
        rgbToHexValue: (e) => Y.toHex(Y(e)),
        rgbToHexString: (e) => Y.toHexString(Y(e)),
        hslToString: (e) => Y.toHslString(Y(e)),
        hslToRgbString: (e) => Y.toRgbString(Y(e)),
        toColorPickerSquare: (e) => Y.toRgbString(Y({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => Y(e).isValid !== !1,
        equals: (e, t) =>
          Y.isP3String(e) || Y.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = Y(e)),
              typeof t == `string` && (t = Y(t)),
              Y.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = Y(e);
          return t.a === 1 ? Y.toHexString(t) : Y.toRgbString(t);
        },
        toFormatString: (e) => (Y.isP3String(e) ? e : Y.toRgbString(Y(e))),
      }),
      (Tg = /var\(.+\)/u),
      (Eg = /* @__PURE__ */ new Map()),
      (Dg = [`stops`]),
      (Og = [`start`, `end`]),
      (kg = [`angle`, `alpha`]),
      (Ag = {
        isLinearGradient: (e) => H(e) && kg.every((t) => t in e) && (Wo(e) || Uo(e)),
        hash: (e) => e.angle ^ Ho(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Vo(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (jg = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (Mg = {
        isRadialGradient: (e) => H(e) && jg.every((t) => t in e) && (Wo(e) || Uo(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ Ho(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Vo(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Ng = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (Pg = /* @__PURE__ */ new Set([...Ng, ...Ng.map((e) => `${e}Capture`)])),
      (Fg = `overflow`),
      (Ig = { x: 0, y: 0, width: 200, height: 200 }),
      (Lg = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Rg = /* @__PURE__ */ E(function (e, n) {
        let { name: r, center: i, border: a, _border: o, __portal: s } = e,
          { props: c, children: l } = Co(e),
          u = ts(c),
          d = To(e),
          f = Xo(e),
          p = _(null),
          m = n ?? p,
          h = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": f,
            "data-framer-highlight": f === `pointer` || void 0,
            "data-layoutid": d,
            "data-framer-offset-parent-id": X(e)[`data-framer-offset-parent-id`],
          };
        !ns(e) && r && (X(h)[`data-framer-name`] = r);
        let [g, y] = es(c),
          b = $o(c),
          x = fo(b),
          S = i && !(y && !x && $a(b)) ? i : void 0;
        (S ? (u.transformTemplate ||= wo(i)) : (u.transformTemplate ||= void 0),
          Object.assign(h, xo(S, c.style)),
          jo(e, m));
        let w = za(e),
          E = rs(c, b, y, t(gg)),
          ee = lo(
            /* @__PURE__ */ C(v, {
              children: [
                w
                  ? /* @__PURE__ */ T(Fa, {
                      alt: e.alt ?? ``,
                      image: w,
                      containerSize: y ?? void 0,
                      nodeId: e.id && So(e.id),
                      layoutId: d,
                    })
                  : null,
                l,
                /* @__PURE__ */ T(La, { ...o, border: a, layoutId: d }),
              ],
            }),
            E
          ),
          D = mo(e.as),
          O = po(w);
        return (
          e.fitImageDimension &&
            O &&
            ((g[e.fitImageDimension] = `auto`), (g.aspectRatio = O.width / O.height)),
          /* @__PURE__ */ C(D, { ...h, ...u, layoutId: d, style: g, ref: m, children: [ee, s] })
        );
      })),
      (zg = /* @__PURE__ */ yo(
        /* @__PURE__ */ E(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ T(Rg, { ...e, ref: t }) : null;
        })
      )),
      (Bg = `__LAYOUT_TREE_ROOT`),
      (Vg = /* @__PURE__ */ k.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (Hg = class extends b {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ T(Vg.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Ug = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Wg = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (Gg = /* @__PURE__ */ D(/* @__PURE__ */ new Map())),
      (Kg = typeof IntersectionObserver > `u` ? Qe : ds),
      (qg = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (Jg = /* @__PURE__ */ k.createContext(null)),
      (Yg = class extends b {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ T(xe.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (Xg = (e) => {
        let t = k.useContext(Vg);
        return /* @__PURE__ */ T(Yg, { ...e, sharedLayoutContext: t });
      }),
      (Zg = /* @__PURE__ */ k.createContext(!0)),
      (Qg = /* @__PURE__ */ D({ register: () => {}, deregister: () => {} })),
      ($g = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = gs(),
          i = u(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = u(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = _({ register: i, deregister: a }).current;
        return (
          A(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Pe(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ T(Qg.Provider, { value: o, children: n })
        );
      }),
      (e_ = /* @__PURE__ */ k.memo(function ({
        isLayeredContainer: e,
        isCurrent: n,
        isPrevious: r,
        isOverlayed: i = !1,
        visible: a,
        transitionProps: o,
        children: s,
        backdropColor: c,
        onTapBackdrop: l,
        backfaceVisible: u,
        exitBackfaceVisible: d,
        animation: f,
        exitAnimation: p,
        instant: m,
        initialProps: h,
        exitProps: g,
        position: v = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: y,
        index: b,
        areMagicMotionLayersPresent: x,
        id: S,
        isInitial: w,
      }) {
        let E = le(),
          ee = t(ge),
          { persistLayoutIdCache: D } = t(Fh),
          O = _({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: vs({}, h, o),
          }),
          te = _(null),
          k = ee !== null && !ee.isPresent;
        (n && O.current.wasCurrent === void 0 && D(),
          A(() => {
            if (e || !E) return;
            if (k) {
              O.current = { ...O.current, wasBeingRemoved: k };
              return;
            }
            let { wasPrevious: t, wasCurrent: i } = O.current,
              a = (n && !i) || (!k && O.current.wasBeingRemoved && n),
              s = r && !t,
              c = vs(O.current.origins, h, o),
              l = O.current.wasReset;
            (a || s
              ? (E.stop(), E.start({ zIndex: b, ...c, ...o }), (l = !1))
              : l === !1 && (E.stop(), E.set({ zIndex: b, ...t_, opacity: 0 }), (l = !0)),
              (O.current = {
                wasCurrent: !!n,
                wasPrevious: !!r,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [n, r, k]));
        let ne = m ? { type: !1 } : `velocity` in f ? { ...f, velocity: 0 } : f,
          re = m ? { type: !1 } : p || f,
          j = { ...v };
        ((j.left === void 0 || j.right === void 0) && (j.width = `auto`),
          (j.top === void 0 || j.bottom === void 0) && (j.height = `auto`));
        let ie = (ys(o) || ys(h)) && (e || n || r) ? 1200 : void 0,
          M = { ...t_, ...O.current.origins },
          ae = e
            ? {
                initial: { ...M, ...h },
                animate: { ...M, ...o, transition: ne },
                exit: { ...M, ...g, transition: f },
              }
            : { animate: E, exit: { ...M, ...g, transition: re } },
          oe = !(k || x === !1),
          se = !!n && oe,
          ce = n && w;
        return /* @__PURE__ */ C(zg, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || k || (n && y) ? b : void 0,
            pointerEvents: void 0,
            visibility: a ? `visible` : `hidden`,
            perspective: ie,
          },
          children: [
            e &&
              /* @__PURE__ */ T(zg, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: f,
                initial: { opacity: m && a ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: c || `transparent`,
                onTap: k ? void 0 : l,
              }),
            /* @__PURE__ */ T(zg, {
              ...j,
              ...ae,
              transition: {
                default: ne,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: k ? d : u,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!n,
              style: { pointerEvents: void 0, opacity: ce || e || (n && y) ? 1 : 0 },
              "data-is-present": oe ? void 0 : !1,
              ref: te,
              children: /* @__PURE__ */ T(Jg.Provider, {
                value: te,
                children: /* @__PURE__ */ T(Zg.Provider, {
                  value: se,
                  children: /* @__PURE__ */ T($g, {
                    isCurrent: se,
                    isOverlayed: i,
                    children: /* @__PURE__ */ T(Xg, {
                      isLead: n,
                      animatesLayout: !!y,
                      transition: ne,
                      isExiting: !oe,
                      isOverlayed: i,
                      id: S,
                      children: s,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, _s)),
      (t_ = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (n_ = class {
        warning = () => {
          Di(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (r_ = /* @__PURE__ */ D(/* @__PURE__ */ new n_())),
      (Q = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (i_ = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (a_ = /* @__PURE__ */ Cp(t_)),
      (o_ = /* @__PURE__ */ k.createContext(void 0)),
      (s_ = /* @__PURE__ */ k.createContext(void 0)),
      (c_ = /* @__PURE__ */ (() => {
        class e extends b {
          #e = null;
          state = i_();
          static defaultProps = { enabled: !0 };
          static contextType = o_;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Ha(t) || !Va(t)) return;
            let n = { ...Q.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = Cs(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Ha(t) || !Va(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, Q.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = Cs(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Ha(e) || !Va(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, Q.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, Q.Fade, t);
          }
          push(e, t) {
            this.#i(e, bs(t), t);
          }
          modal(e, t) {
            this.#i(e, Q.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, xs(t), t);
          }
          flip(e, t) {
            this.#i(e, Ss(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, Q.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Rs(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              U(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              U(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ T(
                  e_,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: Js(o, e),
                    transitionProps: u,
                    animation: qs(o, e),
                    backfaceVisible: Gs(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ T(is, {
                      children: Xs({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ T(
                e_,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Ws(n, t),
                  transitionProps: Ks(n, t),
                  instant: Js(n, t, !0),
                  animation: qs(n, t),
                  exitProps: e.transition.enter,
                  visible: Ys(n, t),
                  backdropColor: Hs(e.transition),
                  backfaceVisible: Us(n, t),
                  onTapBackdrop: Zs(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: Xs({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ T(zg, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ T(r_.Provider, {
                value: this,
                children: /* @__PURE__ */ C(s_.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ T(e_, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: zs(n),
                      animation: Bs(n),
                      backfaceVisible: Vs(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ T(va, {
                        children: /* @__PURE__ */ T(Hg, {
                          children: /* @__PURE__ */ T(Ce, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ T(Ce, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (l_ = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (u_ = /* @__PURE__ */ yo(/* @__PURE__ */ k.forwardRef(Qs))),
      (d_ = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (f_ = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (p_ = `optional`),
      (m_ = `outputControls`),
      (h_ = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (g_ = /* @__PURE__ */ Symbol(`private`)),
      (__ = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [g_]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new ch(),
                reset() {
                  for (let t in i)
                    if (h_(i, t)) {
                      let n = h_(e, t) ? X(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, y_);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[g_].reset()),
          (e.addObserver = (e, t) => e[g_].observers.add(t)),
          e
        );
      })()),
      (v_ = class {
        set = (e, t, n, r) => {
          if (t === g_) return !1;
          let i = e[g_],
            a,
            o;
          if (
            (ki(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = lh(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = X(e)[t];
          if (l !== void 0) {
            ki(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (X(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === g_) return X(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[g_].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(g_);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== g_) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (y_ = /* @__PURE__ */ new v_()),
      (b_ = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = __(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => __.resetObject(e));
          }),
          (e.addObserver = (e, t) => __.addObserver(e, t)),
          e
        );
      })()),
      (x_ = { update: 0 }),
      (S_ = /* @__PURE__ */ k.createContext({ update: NaN })),
      (C_ = class extends b {
        observers = [];
        state = x_;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), Nh.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), b_.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            b_._stores.forEach((e) => {
              let t = b_.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ T(S_.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (w_ = `__framer__`),
      (T_ = 10),
      (E_ = /* @__PURE__ */ k.createContext(void 0)),
      (D_ = /* @__PURE__ */ k.createContext(void 0)),
      (O_ = `ssr-variant`),
      (k_ = `ssr-variant-group-separator`),
      (A_ = /* @__PURE__ */ k.forwardRef(function (e, t) {
        let n = yc(t),
          r = k.useContext(D_),
          i = k.useSyncExternalStore(rt, at, it),
          a = xa(() => (i ? (vn() ? 1 : 2) : 0)),
          o = k.useContext(E_);
        return Fr(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Dc(t, c, i));
            case 1:
              return Sc(i, s, c, u, l, d, n, t);
            case 2:
              return Sc(i, s, c, u, l, d, vc, void 0);
            default:
              Ue(a);
          }
        }, [o, r, n, e, a]);
      })),
      (j_ = /* @__PURE__ */ ug(A_, `.${O_} { display: contents }`, `PropertyOverrides`)),
      (M_ = `default`),
      (N_ = /* @__PURE__ */ new Set([M_])),
      (P_ = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (U(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (U(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = M_, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return M_;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = Cc(r)) : M_;
        }
        setAll(e, t = N_, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Pe(n.transformTemplate) ? n.transformTemplate?.({}, I_) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: H(a) ? a : void 0,
              animate: H(o) ? o : void 0,
              transformTemplate: B(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (F_ = /* @__PURE__ */ new P_()),
      (I_ = `__Appear_Animation_Transform__`),
      (L_ = `data-framer-appear-id`),
      (R_ = `data-framer-appear-animation`),
      (z_ = (e) => {
        if (wa())
          return {
            animate: kc(e.animate) ? e.animate : void 0,
            initial: kc(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (B_ = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (V_ = (e) => ({
        x: j(e?.x ?? 0),
        y: j(e?.y ?? 0),
        opacity: j(e?.opacity ?? 1),
        scale: j(e?.scale ?? 1),
        rotate: j(e?.rotate ?? 0),
        rotateX: j(e?.rotateX ?? 0),
        rotateY: j(e?.rotateY ?? 0),
        skewX: j(e?.skewX ?? 0),
        skewY: j(e?.skewY ?? 0),
        transformPerspective: j(e?.transformPerspective ?? 0),
      })),
      ($ = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (H_ = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (U_ = /* @__PURE__ */ Object.freeze({})),
      (W_ = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (G_ = () => {
        let e = _();
        return (
          A(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (K_ = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (q_ = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (J_ = 1),
      (Y_ = 4),
      (X_ = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (Z_ = [`animate`, `animate`]),
      (Q_ = { inputRange: [], outputRange: [] }),
      ($_ = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (ev = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (tv = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (nv = [0, 1]),
      (rv = { parallax: K_, styleAppear: X_, styleTransform: $_, loop: W_, presence: q_ }),
      (iv = /* @__PURE__ */ Cp(rv)),
      (av = (e) => e.reduce((e, t) => (e += t), 0)),
      (ov = (e) => e.reduce((e, t) => (e *= t), 1)),
      (sv = `current`),
      (cv = (e) =>
        k.forwardRef((t, n) => {
          let r = !Me(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ T(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = z_(t);
          if (i) return /* @__PURE__ */ T(e, { ...Qc(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: f,
              inSmartComponent: p = !1,
            } = Qc(t),
            m = cs(n),
            { values: h, style: g } = Rc(
              c,
              m,
              p,
              Re(d) ? t.style : { ...t.style, opacity: void 0 },
              t[Ae]
            ),
            { values: _, style: v } = Pc(a, m, t.style?.visibility),
            { values: y, style: b } = Xc(s, m),
            { values: x, style: S } = Kc(o, m),
            { values: C, style: w } = Mc(l, m),
            E = k.useMemo(() => {
              let e = new De(d ?? 1);
              return {
                scale: [x.scale, C.scale, h.scale, y.scale],
                opacity: [x.opacity, C.opacity, h.opacity, e, y.opacity],
                x: [x.x, C.x, h.x, y.x],
                y: [x.y, C.y, _.y, h.y, y.y],
                rotate: [x.rotate, C.rotate, h.rotate, y.rotate],
                rotateX: [x.rotateX, C.rotateX, h.rotateX, y.rotateX],
                rotateY: [x.rotateY, C.rotateY, h.rotateY, y.rotateY],
                skewX: [x.skewX, C.skewX, h.skewX, y.skewX],
                skewY: [x.skewY, C.skewY, h.skewY, y.skewY],
                transformPerspective: [y.transformPerspective, x.transformPerspective],
              };
            }, [d, y, _, x, C, h]);
          el(t.style, E);
          let ee = F(E.scale, ov),
            D = F(E.opacity, ov),
            O = F(E.x, av),
            te = F(E.y, av),
            A = F(E.rotate, av),
            ne = F(E.rotateX, av),
            re = F(E.rotateY, av),
            j = F(E.skewX, av),
            ie = F(E.skewY, av),
            M = F(E.transformPerspective, av),
            { drag: ae, dragConstraints: oe } = u;
          Do(ae && $c(oe) ? oe : void 0);
          let se = {
            opacity: D,
            scale: ee,
            x: O,
            y: te,
            rotate: A,
            rotateX: ne,
            rotateY: re,
            skewX: j,
            skewY: ie,
          };
          Re(f) && (se.transformPerspective = M);
          let ce = tl(t.animate) ? t.animate : void 0,
            le = tl(t.initial) ? t.initial : void 0,
            ue = tl(t.exit) ? t.exit : void 0,
            de = p && !c.presenceInitial ? { initial: le, animate: ce, exit: ue } : {},
            fe = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ T(e, {
            ...u,
            ...de,
            ...fe,
            style: { ...t.style, ...v, ...b, ...w, ...se, ...S, ...g },
            values: h,
            ref: m,
          });
        })),
      (lv = /* @__PURE__ */ k.createContext({})),
      (uv = /* @__PURE__ */ k.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = k.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = yc(a);
        return /* @__PURE__ */ T(lv.Provider, { value: o, children: s(r, i) });
      })),
      (dv = (e) =>
        k.forwardRef((t, n) => {
          let r = rl(t);
          return /* @__PURE__ */ T(e, { ...r, ref: n });
        })),
      (fv = {}),
      (pv = () => fv),
      (mv = (e) => {
        fv = e;
      }),
      (hv = !1),
      (gv = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!il(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              He(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Yt(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!il(e)) throw e;
          return ((hv = !0), this.props.children);
        }
      }),
      (_v = f === void 0 ? null : new Promise(() => {})),
      (vv = /* @__PURE__ */ T(al, {})),
      (yv = /* @__PURE__ */ (() => {
        let e = D(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (bv = /* @__PURE__ */ T(sl, {})),
      (xv = class extends b {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (ll(this.props.getErrorMessage(), t?.componentStack), cl(e, t));
        }
        render() {
          let { children: e, fallback: t = bv } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (Sv = class extends b {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            cl(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (Cv = /* @__PURE__ */ k.createContext(void 0)),
      (wv = `code-crash:`),
      (Tv = /* @__PURE__ */ dv(
        /* @__PURE__ */ k.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let f = xa(() => (t ? `${t}-container` : void 0)),
            p = mo(n),
            m = k.useId(),
            h = wl(
              k.Children.map(e, (e) =>
                k.isValidElement(e) ? k.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ T(p, {
            layoutId: f,
            ...u,
            ref: d,
            children: /* @__PURE__ */ T(gg.Provider, {
              value: !0,
              children: /* @__PURE__ */ T(Lm.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ T(ba, {
                  enabled: !1,
                  children: /* @__PURE__ */ T(Ee, {
                    id: t ?? (s ? m : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: h,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (Dv = /* @__PURE__ */ new Set()),
      (Ov = /* @__PURE__ */ D({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (kv = `framer-cursor-none`),
      (Av = `framer-pointer-events-none`),
      (jv = /* @__PURE__ */ p(function ({ children: e }) {
        let t = xa(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Al(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = re();
        return /* @__PURE__ */ C(Ov.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ T(Fv, {})],
        });
      })),
      (Mv = /* @__PURE__ */ ug(
        jv,
        [
          `.${kv}, .${kv} * { cursor: none !important; }`,
          `.${Av}, .${Av} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (Nv = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (Pv = `data-framer-portal-id`),
      (Fv = /* @__PURE__ */ p(function () {
        let { onRegisterCursors: e } = t(Ov),
          n = kl(!1),
          r = ce(0),
          a = ce(0),
          o = ce(0),
          s = _(null),
          c = _({ cursors: {}, cursorHash: void 0 }),
          l = Eo();
        (A(() => {
          if (!n) return;
          let e = 0,
            t = 0;
          function i() {
            (r.set(e), a.set(t), Te(o, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (Le(c.current.cursors)) return;
            let n = Pl(e, t);
            n !== c.current.cursorHash && ((c.current.cursorHash = n), R.update(() => l()));
          };
          function d(n) {
            n.pointerType === `touch`
              ? ve(u)
              : (R.read(u, !0), (e = n.clientX), (t = n.clientY), R.update(i));
          }
          function f(e) {
            if (e.target === s.current || !s.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            R.update(() => {
              s.current?.dispatchEvent(t);
            });
          }
          return (
            W.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            R.read(u, !0),
            () => {
              (W.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                ve(u));
            }
          );
        }, [o, r, a, l, n]),
          A(() => {
            if (!n) return;
            function e() {
              Te(o, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              W.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), W.removeEventListener(`blur`, e));
              }
            );
          }, [o, n]),
          i(() => {
            function t(e) {
              ((c.current.cursors = e),
                (c.current.cursorHash = Le(e) ? null : Pl(r.get(), a.get())),
                l());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(kv, !1));
            };
          }, [r, a, e, l]));
        let { cursors: d, cursorHash: f } = c.current,
          p = f ? d[f] : null,
          m = jl(p);
        i(() => {
          n && document.body.classList.toggle(kv, m);
        }, [m, n]);
        let h = p?.component,
          g = p?.transition ?? { duration: 0 },
          v = g.duration === void 0 ? g : { ...g, duration: g.duration * 1e3 },
          y = me(r, v),
          b = me(a, v),
          S = F(() => y.get() + (p?.offset?.x ?? 0)),
          C = F(() => b.get() + (p?.offset?.y ?? 0)),
          w = p?.alignment,
          E = p?.placement,
          ee = u((e, t) => `translate(${Nl(E, w)}) ${t}`, [w, E]);
        return !n || !p || !h
          ? null
          : /* @__PURE__ */ T(x, {
              children: /* @__PURE__ */ T(h, {
                transformTemplate: ee,
                style: { ...Nv, x: S, y: C, opacity: o },
                globalTapTarget: !0,
                variant: p?.variant,
                ref: s,
                className: Av,
              }),
            });
      })),
      (Iv = `webPageId`),
      (Lv = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            U(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (U(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if (($e && !xn()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(Rl(e), e), this.collectedLinks.set(Rl(t), t));
          let n = this.nestingInfo.get(Rl(e)) ?? /* @__PURE__ */ new Set();
          (n.add(Rl(t)), this.nestingInfo.set(Rl(e), n));
        }
      }),
      (Rv = /* @__PURE__ */ new Lv()),
      (zv = `element`),
      (Bv = `collection`),
      (Vv = `collectionItemId`),
      (Hv = `pathVariables`),
      (Uv = `framer/page-link,`),
      (Wv = /* @__PURE__ */ D(void 0)),
      (Gv = class extends b {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((f.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(He(et ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Yt(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (et && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ T(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${He()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (qv = /:([a-z]\w*)/gi),
      (Jv = /* @__PURE__ */ D(void 0)),
      (Yv = /* @__PURE__ */ new Map()),
      (Xv = 500),
      (Zv = 500),
      ($v = !1),
      (ey = 500),
      (ty = 0.9),
      (ny = 1.7),
      (ry = 4),
      (iy = 1 / 0),
      (ay = /* @__PURE__ */ new WeakMap()),
      (oy = /* @__PURE__ */ new Set()),
      (sy = /* @__PURE__ */ new Map()),
      (cy = !bm || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ xu()),
      (ly = /* @__PURE__ */ ru(
        /* @__PURE__ */ E(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: s,
            scopeId: c,
            motionChild: l,
            ...u
          },
          d
        ) {
          let f = Pt(),
            p = It(),
            m = su(),
            { activeLocale: h, locales: g } = Rn(),
            _ = Du(),
            v = zn(),
            y = zl(),
            b = Ou({ nodeId: s, clickTrackingId: i, router: f, href: t, activeLocale: h }),
            x = S(() => {
              if (!t) return {};
              let e = Ll(t) ? t : Kl(t);
              if (!e) return {};
              if (B(e))
                return Ru(
                  e,
                  f,
                  p,
                  {
                    openInNewTab: n,
                    trackLinkClick: b,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  v,
                  h?.id,
                  g,
                  m
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = _(i, s, h);
              if (Be(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: y,
                  locale: x,
                } = iu(f, p, e, h, c, m),
                S = Cu(n, !0),
                C = S === `_blank`,
                w = Lu(u, C, f.siteCanonicalURL),
                T = { pathVariables: y, locale: x },
                E = Mu(u, w, (e) =>
                  Au(
                    f,
                    l,
                    () =>
                      v(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    y,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: ju(u, b, E),
                "data-framer-page-link-current": (p && cu(p, e, m)) || void 0,
                navigate: E,
                preload: () =>
                  v(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: y,
                _locale: x,
                _navigationUrl: w,
              };
            }, [t, f, h, m, n, p, r, b, a, g, o, _, v]),
            C = cs(w(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: T,
              preload: E,
              _routeId: ee,
              _pathVariables: D,
              _locale: O,
              _navigationUrl: te,
              ...k
            } = x;
          ls(
            C,
            (e) => {
              if (e !== null && ee && E && te && !y)
                return cy?.(e, E, `${ee}:${O?.id}:${JSON.stringify(D)}`, te);
            },
            [E, ee, D, O, te, y]
          );
          let A = !!T;
          return Jl(
            yc(d).cloneAsArray(e, (e) => zu(e, { ...u, ...Vu(k, l, A) }, C)),
            c,
            s,
            t,
            x,
            C
          );
        })
      )),
      (uy = /* @__PURE__ */ k.createContext(void 0)),
      (dy = `__framer_force_showing_editorbar_since`),
      (fy = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (py = () => {
        try {
          return !!localStorage[dy];
        } catch {
          return !1;
        }
      }),
      (my = () => !py()),
      (hy = /* @__PURE__ */ (() => {
        let e = D(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (gy = null),
      (_y = null),
      nt(Xu),
      (vy = (e, n, r, i, a, o) => {
        let s = t(uy),
          c = _(),
          l = cn(),
          u = _(!0);
        return (
          A(() => {
            function t() {
              (!gy || !_y) && Xu();
              let t = r ? new URL(r, W.location.href) : W.location,
                c = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: s ?? null,
                  webPageId: c ?? n,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: a?.code || null,
                  referrer: null,
                  url: t.href,
                  hostname: t.hostname,
                  pathname: t.pathname,
                  search: t.search || null,
                  hash: t.hash || null,
                  timezone: gy,
                  locale: _y,
                };
              c !== void 0 &&
                ((d.controlWebPageId = n), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = u.current && o !== void 0 ? o : void 0;
              return e?.collectionId && i
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && l?.get(e.collectionId),
                        [r] = Object.values(i);
                      if (n && B(r)) {
                        let e = n.getRecordIdBySlug(r, a || void 0);
                        t = (Be(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (c.current = t()),
                n = e instanceof Promise ? await e : e;
              ((c.current = n),
                u.current ? (u.current = !1) : Yt(`published_site_pageview`, n, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (c.current = t()),
                  n = e instanceof Promise ? await e : e;
                ((c.current = n), Yt(`published_site_pageview`, n, `eager`));
              }
            };
            return (
              f.addEventListener(`pageshow`, d),
              () => {
                f.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, n, r, i, a, s, l, o]),
          c
        );
      }),
      (yy = 0),
      (by = 500),
      (xy = 200),
      (Sy = `main`),
      (Cy = `framerGeneratedPage`),
      (wy = `<!-- Start of headStart -->`),
      (Ty = `<!-- End of headStart -->`),
      (Ey = `<!-- Start of headEnd -->`),
      (Dy = `<!-- End of headEnd -->`),
      (Oy = `<!-- Start of bodyStart -->`),
      (ky = `<!-- End of bodyStart -->`),
      (Ay = `<!-- Start of bodyEnd -->`),
      (jy = `<!-- End of bodyEnd -->`),
      (My = /* @__PURE__ */ k.createContext(void 0)),
      (Ny = { status: `loading`, data: void 0 }),
      (Py = 5e3),
      (Fy = () => {}),
      (Iy = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = Ud(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = Ud(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(qd(r), 2 ** 31 - 1),
            a = W.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              Jd(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = hc(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && Jd(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!vn() || !Vl(e.url, !1)) return;
          let t = Ud(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = Kd(n, e);
          return (e.resultOutputType === `image` && B(i) && (await Bd(i).catch(Fy)), i);
        }
        async fetchWithCache(e) {
          if (!vn()) return;
          let t = Ud(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && Jd(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, Ny);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!Vl(r, !1)) return Fy;
          let a = Ud(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (Ly = /* @__PURE__ */ D(void 0)),
      (Ry = /* @__PURE__ */ D(!0)),
      (zy = ({ children: e, client: t }) => {
        let [n] = h(() => t ?? new Iy()),
          [r, i] = h(!0);
        return (
          A(
            () => (
              n.hydrateCache(),
              l(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ T(Ry.Provider, {
            value: r,
            children: /* @__PURE__ */ T(Ly.Provider, { value: n, children: e }),
          })
        );
      }),
      (By = /* @__PURE__ */ (() => {
        let e = D(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (we.WillChange = class extends Oe {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (Vy = /* @__PURE__ */ ru(
        /* @__PURE__ */ E(function ({ links: e, children: t, ...n }, r) {
          return yc(r)(t(Zd((t) => e.map(t), [e])), n);
        })
      )),
      (Hy = `style[data-framer-breakpoint-css]`),
      (Uy = `page`),
      (Wy = /* @__PURE__ */ Symbol(`cycle`)),
      (qy = /* @__PURE__ */ new WeakMap()),
      (Yy = !_n() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (Xy =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (Zy = `{{ text-placeholder }}`),
      (Qy = `rich-text-wrapper`),
      ($y = /* @__PURE__ */ yo(
        /* @__PURE__ */ E(function (e, n) {
          let {
              id: r,
              name: i,
              html: a,
              htmlFromDesign: o,
              text: s,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: h,
              center: g,
              className: v,
              stylesPresetsClassName: y,
              visible: b = !0,
              opacity: x,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: E = !1,
              environment: ee = G.current,
              withExternalLayout: D = !1,
              positionSticky: O,
              positionStickyTop: te,
              positionStickyRight: k,
              positionStickyBottom: ne,
              positionStickyLeft: re,
              __htmlStructure: j,
              __fromCanvasComponent: ie = !1,
              _forwardedOverrideId: M,
              _forwardedOverrides: ae,
              _usesDOMRect: oe,
              children: se,
              ...ce
            } = e,
            le = ao(),
            ue = To(e),
            de = _(null),
            fe = n ?? de,
            { navigate: N, getRoute: me } = Pt(),
            P = It();
          (Bn(e.preload ?? []), jo(e, fe));
          let F = t(gg),
            he = zl(),
            I = s,
            ge = M ?? r;
          if (ge && ae) {
            let e = ae[ge];
            typeof e == `string` && (I = e);
          }
          let L = ``;
          if (I) {
            let e = Af(I);
            L = j ? j.replace(Zy, e) : `<p>${e}</p>`;
          } else if (a) L = a;
          else if (c) {
            let e = Af(c);
            L = j ? j.replace(Zy, e) : `<p>${e}</p>`;
          } else o && (L = o);
          let _e = su(),
            R = S(() => (he || !me || !P ? L : jf(L, me, P, _e)), [L, me, P, _e]);
          if (
            (A(() => {
              let e = fe.current;
              if (e === null) return;
              function t(e) {
                let t = tu(e.target, fe.current);
                !wn(e) &&
                  N &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  Gl(N, t, _e) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [N, _e]),
            Pf(l, ie, fe),
            !b)
          )
            return null;
          let ve = E && ee() === G.canvas,
            z = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: Nf(w),
              opacity: ve ? 0 : x,
              flexShrink: 0,
            },
            ye = G.hasRestrictions(),
            be = no(e, le || 0, !1),
            xe = oe && (u === `auto` || d === `auto`),
            Se = !!e.transformTemplate || !be || !ye || ie || xe,
            Ce = Se ? (e.transformTemplate ?? wo(g)) : void 0;
          if (!D) {
            if (be && ye && !xe) {
              let e = lh.getNumber(C).toFixed(4);
              ((z.transform = `translate(${be.x}px, ${be.y}px) rotate(${e}deg)`),
                (z.width = be.width),
                (z.minWidth = be.width),
                (z.height = be.height));
            } else
              ((z.left = f),
                (z.right = p),
                (z.top = m),
                (z.bottom = h),
                (z.width = u),
                (z.height = d),
                (z.rotate = C));
            O
              ? (!he || F) &&
                ((z.position = `sticky`),
                (z.willChange = `transform`),
                (z.top = te),
                (z.right = k),
                (z.bottom = ne),
                (z.left = re))
              : he && (e.positionFixed || e.positionAbsolute) && (z.position = `absolute`);
          }
          return (
            mc(e, z),
            dc(e, z),
            Object.assign(z, e.style),
            /* @__PURE__ */ T(pe.div, {
              id: r,
              ref: fe,
              ...Of(X(ce)),
              ...xo(Se ? g : void 0, e.style),
              style: z,
              layoutId: ue,
              "data-framer-name": i,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": g,
              className: gc(v, y, Qy),
              transformTemplate: Ce,
              dangerouslySetInnerHTML: { __html: R },
            })
          );
        })
      )),
      (eb = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (tb =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (nb = /* @__PURE__ */ E(function (e, t) {
        return /* @__PURE__ */ T(`svg`, { ...e, ref: t, children: e.children });
      })),
      (rb = /* @__PURE__ */ pe.create(nb)),
      (ib = /* @__PURE__ */ E(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ T(rb, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ T(pe.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (ab = []),
      (ob = `RichTextContainer`),
      (sb = /* @__PURE__ */ E(function (e, n) {
        let {
            __fromCanvasComponent: r = !1,
            _forwardedOverrideId: i,
            _forwardedOverrides: a,
            _usesDOMRect: o,
            anchorLinkOffsetY: s,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = G.current,
            fonts: p = ab,
            height: m,
            isEditable: h = !1,
            left: g,
            name: v,
            opacity: y,
            positionSticky: b,
            positionStickyBottom: x,
            positionStickyLeft: C,
            positionStickyRight: w,
            positionStickyTop: E,
            right: ee,
            rotation: D = 0,
            style: O,
            _initialStyle: te,
            stylesPresetsClassNames: k,
            text: A,
            top: ne,
            verticalAlignment: re = `top`,
            visible: j = !0,
            width: ie,
            withExternalLayout: M = !1,
            viewBox: ae,
            viewBoxScale: oe = 1,
            effect: se,
            ...ce
          } = e,
          le = ao(),
          ue = f(),
          de = ue === G.canvas,
          fe = de || ue === G.export,
          pe = t(gg),
          N = To(e),
          me = _(null),
          P = n ?? me;
        (jo(e, P), Pf(p, r, P));
        let F = Uf(se, P),
          he = S(() => {
            if (d) return Xf(d, k, A, s, void 0, F.getTokenizer());
          }, [d, k, A, s, F]);
        if (!j) return null;
        let I = { opacity: h && de ? 0 : y },
          ge = Nf(re);
        ge !== ut.justifyContent && (I.justifyContent = ge);
        let L = {},
          _e = G.hasRestrictions(),
          R = no(e, le || 0, !1),
          ve = o && (ie === `auto` || m === `auto`),
          z = !!e.transformTemplate || !R || !_e || r || ve,
          ye = z ? (e.transformTemplate ?? wo(u)) : void 0;
        (M ||
          (R && _e && !ve
            ? ((L.x = R.x + (V(O?.x) ? O.x : 0)),
              (L.y = R.y + (V(O?.y) ? O.y : 0)),
              (L.left = 0),
              (L.top = 0),
              (I.rotate = lh.getNumber(D)),
              (I.width = R.width),
              (I.minWidth = R.width),
              (I.height = R.height))
            : ((I.left = g),
              (I.right = ee),
              (I.top = ne),
              (I.bottom = l),
              (I.width = ie),
              (I.height = m),
              (I.rotate = D)),
          b
            ? (!fe || pe) &&
              ((I.position = `sticky`),
              (I.willChange = `transform`),
              (I.top = E),
              (I.right = w),
              (I.bottom = x),
              (I.left = C))
            : de && (e.positionFixed || e.positionAbsolute) && (I.position = `absolute`)),
          mc(e, I),
          dc(e, I),
          Object.assign(I, te, O, L),
          N && (ce.layout = `preserve-aspect`));
        let be = mo(e.as),
          xe = ce[`data-framer-name`] ?? v,
          Se = Of(X(ce)),
          Ce = xo(z ? u : void 0, O);
        return B(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ T(ib, {
                ...Se,
                ...Ce,
                ref: P,
                style: I,
                layoutId: N,
                viewBox: ae,
                viewBoxScale: oe,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": ob,
                children: he,
              })
            : /* @__PURE__ */ T(be, {
                ...Se,
                ...Ce,
                ref: P,
                style: I,
                layoutId: N,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": ob,
                children: /* @__PURE__ */ T(ib, {
                  viewBox: ae,
                  viewBoxScale: oe,
                  style: { width: `100%`, height: `100%` },
                  children: he,
                }),
              })
          : /* @__PURE__ */ T(be, {
              ...Se,
              ...Ce,
              ref: P,
              style: I,
              layoutId: N,
              transformTemplate: ye,
              "data-framer-name": xe,
              "data-framer-component-type": ob,
              children: he,
            });
      })),
      (cb = /* @__PURE__ */ yo(
        /* @__PURE__ */ E(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (B(a)) {
            !r.stylesPresetsClassName &&
              H(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [B(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ T($y, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && B(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ T(sb, { ...r, ref: i, children: w(a) ? a : void 0 });
        })
      )),
      (lb = /* @__PURE__ */ vn()),
      (ub = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (db = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (fb = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(Cg(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = ep(e);
            (s &&
              (t && tp(s, n),
              (s.id = n),
              (o = op(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          lb && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = db),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          lb && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new ub(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !lb) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        lb && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${db}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (pb = /* @__PURE__ */ new fb()),
      (mb = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (hb = `Variable`),
      (gb = `explicitInter`),
      (De.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = j(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  cv as $,
  xp as A,
  Xr as B,
  cp as C,
  gt as D,
  li as E,
  sf as F,
  zl as G,
  It as H,
  mi as I,
  Ei as J,
  Ta as K,
  $l as L,
  ei as M,
  Rv as N,
  _b as O,
  Ti as P,
  Tf as Q,
  mv as R,
  lg as S,
  Up as T,
  Il as U,
  nl as V,
  nf as W,
  wf as X,
  Pt as Y,
  ug as Z,
  gc as _,
  E_ as a,
  ut as at,
  L_ as b,
  ly as c,
  dt as ct,
  j_ as d,
  Oc as et,
  Vy as f,
  fg as g,
  sc as h,
  Sa as i,
  lt as it,
  _o as j,
  yt as k,
  Wn as l,
  sp as m,
  Tv as n,
  pm as nt,
  Gv as o,
  pt as ot,
  cb as p,
  Rn as q,
  d_ as r,
  G as rt,
  Ap as s,
  Ge as st,
  uv as t,
  gp as tt,
  Xd as u,
  R_ as v,
  Qd as w,
  I_ as x,
  F_ as y,
  pb as z,
};
//# sourceMappingURL=framer.CJxa5uZ9.mjs.map

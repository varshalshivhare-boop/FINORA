import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  I as r,
  R as i,
  _ as a,
  b as o,
  c as s,
  j as c,
  l,
  o as u,
  p as d,
  s as f,
  w as p,
  y as m,
} from "./react.Dxe_2v0O.mjs";
import { N as h, S as g, a as _, n as v, r as y, t as b } from "./motion.Bjpni4f-.mjs";
import {
  C as x,
  G as S,
  J as C,
  O as w,
  U as T,
  V as ee,
  W as te,
  Y as ne,
  Z as re,
  _ as ie,
  a as ae,
  d as E,
  f as D,
  h as O,
  m as oe,
  n as k,
  q as se,
  r as A,
  t as j,
} from "./framer.CJxa5uZ9.mjs";
import {
  A as M,
  C as ce,
  D as le,
  E as N,
  O as P,
  S as F,
  T as I,
  _ as ue,
  a as de,
  b as L,
  c as fe,
  d as R,
  g as z,
  h as pe,
  i as me,
  k as he,
  m as B,
  n as ge,
  o as _e,
  p as ve,
  r as ye,
  s as be,
  t as xe,
  w as Se,
  x as V,
  y as H,
} from "./Navbar.CrgqlQ_K.mjs";
import { n as Ce, r as we } from "./gJpUUBqef.DGkzqZny.mjs";
function Te({ title: e, data: t, on: n, still: r }) {
  let i = P(t).map((e) => {
      let [t, n, r] = I(e);
      return { name: t, spent: q(n), limit: q(r) || 1 };
    }),
    a = i.reduce((e, t) => e + t.spent, 0),
    o = i.reduce((e, t) => e + t.limit, 0);
  return /*#__PURE__*/ l(s, {
    children: [
      /*#__PURE__*/ l(`div`, {
        className: `av-fs-uh`,
        children: [
          /*#__PURE__*/ l(`div`, {
            children: [
              /*#__PURE__*/ u(`h4`, { children: e || `Department budgets` }),
              /*#__PURE__*/ u(`span`, { children: `Live spend vs limits` }),
            ],
          }),
          /*#__PURE__*/ l(`span`, {
            className: `av-fs-pill`,
            children: [`October`, /*#__PURE__*/ u(z, { name: `chevron-down`, size: 12 })],
          }),
        ],
      }),
      i.map((e, t) => {
        let i = Math.min(100, Math.round((e.spent / e.limit) * 100)),
          a = i >= 98 ? V.red : i >= 90 ? V.orange : G[t % G.length];
        return /*#__PURE__*/ l(
          g.div,
          {
            className: `av-fb-row`,
            initial: !r && { opacity: 0, y: 10 },
            animate: n || r ? { opacity: 1, y: 0 } : void 0,
            transition: { duration: 0.6, delay: 0.1 + t * 0.1, ease: R },
            children: [
              /*#__PURE__*/ u(`span`, {
                className: `av-fb-ic`,
                style: {
                  background: `color-mix(in srgb, ${G[t % G.length]} 12%, #fff)`,
                  color: G[t % G.length],
                },
                children: /*#__PURE__*/ u(z, { name: N(e.name, `chart`), size: 17 }),
              }),
              /*#__PURE__*/ l(`div`, {
                style: { minWidth: 0 },
                children: [
                  /*#__PURE__*/ l(`div`, {
                    className: `av-fb-t`,
                    children: [
                      e.name,
                      /*#__PURE__*/ l(`span`, { children: [K(e.spent), ` / `, K(e.limit)] }),
                    ],
                  }),
                  /*#__PURE__*/ u(`div`, {
                    className: `av-fb-bar`,
                    children: /*#__PURE__*/ u(g.i, {
                      style: { width: `${i}%`, background: a },
                      initial: !r && { scaleX: 0 },
                      animate: n || r ? { scaleX: 1 } : void 0,
                      transition: { duration: 1.2, delay: 0.3 + t * 0.12, ease: R },
                    }),
                  }),
                ],
              }),
              /*#__PURE__*/ l(`span`, {
                className: `av-fb-p`,
                style: { background: `color-mix(in srgb, ${a} 12%, #fff)`, color: a },
                children: [i, `%`],
              }),
            ],
          },
          t
        );
      }),
      /*#__PURE__*/ l(`div`, {
        className: `av-fb-foot`,
        children: [
          /*#__PURE__*/ l(`span`, {
            children: [`Total `, /*#__PURE__*/ u(`b`, { children: K(a) }), ` of `, K(o)],
          }),
          /*#__PURE__*/ l(`span`, {
            style: { display: `flex`, alignItems: `center`, gap: 10 },
            children: [
              `Auto-lock at 100%`,
              /*#__PURE__*/ u(`span`, { className: `av-tg`, children: /*#__PURE__*/ u(`i`, {}) }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ee({ title: e, data: t, data2: n, on: r, still: i }) {
  let o = P(t).map((e) => {
      let [t, n = ``] = I(e);
      return { icon: N(t, `check-circle`), t: he(t), d: n };
    }),
    c = P(n).map((e) => {
      let [t, n = ``] = I(e);
      return { k: t, v: n };
    }),
    d = o.length || 1,
    [f, p] = a(i ? d : 0);
  return (
    m(() => {
      if (i) return p(d);
      if (!r) return;
      let e = o.map((e, t) => setTimeout(() => p(t + 1), 300 + t * 550));
      return () => e.forEach(clearTimeout);
    }, [r, i, d]),
    /*#__PURE__*/ l(s, {
      children: [
        /*#__PURE__*/ l(`div`, {
          className: `av-fs-uh`,
          children: [
            /*#__PURE__*/ l(`div`, {
              children: [
                /*#__PURE__*/ u(`h4`, { children: e || `Receipt to ledger` }),
                /*#__PURE__*/ u(`span`, { children: `Fully automatic, in seconds` }),
              ],
            }),
            /*#__PURE__*/ l(`span`, {
              className: `av-fs-pill`,
              children: [/*#__PURE__*/ u(z, { name: `sparkles`, size: 12 }), `AI`],
            }),
          ],
        }),
        /*#__PURE__*/ l(`div`, {
          className: `av-ff${f >= d ? ` done` : ``}`,
          style: { "--n": d },
          children: [
            /*#__PURE__*/ l(`div`, {
              className: `av-ff-line`,
              "aria-hidden": `true`,
              children: [
                /*#__PURE__*/ u(g.i, {
                  initial: !1,
                  animate: { scaleX: d > 1 ? Math.max(0, (f - 1) / (d - 1)) : 1 },
                  transition: { duration: i ? 0 : 0.5, ease: R },
                }),
                /*#__PURE__*/ u(`span`, { className: `av-ff-dot` }),
              ],
            }),
            o.map((e, t) =>
              /*#__PURE__*/ l(
                `div`,
                {
                  className: `av-ff-n${t < f ? ` on` : ``}`,
                  children: [
                    /*#__PURE__*/ u(`span`, {
                      className: `av-ff-ic`,
                      children: /*#__PURE__*/ u(z, { name: e.icon, size: 22 }),
                    }),
                    /*#__PURE__*/ l(`div`, {
                      children: [
                        /*#__PURE__*/ u(`b`, { children: e.t }),
                        /*#__PURE__*/ u(`span`, { style: { display: `block` }, children: e.d }),
                      ],
                    }),
                  ],
                },
                t
              )
            ),
          ],
        }),
        c.length > 0 &&
          /*#__PURE__*/ l(g.div, {
            className: `av-ff-rc`,
            initial: !i && { opacity: 0, y: 12 },
            animate: f >= 2 || i ? { opacity: 1, y: 0 } : void 0,
            transition: { duration: 0.6, ease: R },
            children: [
              /*#__PURE__*/ u(`div`, {
                className: `av-ff-paper`,
                "aria-hidden": `true`,
                children: Array.from({ length: 10 }).map((e, t) => /*#__PURE__*/ u(`i`, {}, t)),
              }),
              /*#__PURE__*/ u(`div`, {
                className: `av-ff-kv`,
                children: c.map((e, t) =>
                  /*#__PURE__*/ l(
                    `div`,
                    {
                      children: [
                        /*#__PURE__*/ u(`small`, { children: e.k }),
                        /*#__PURE__*/ u(`b`, {
                          children: /*#__PURE__*/ u(`span`, {
                            className: f >= 3 ? `av-ff-hl` : ``,
                            children: e.v,
                          }),
                        }),
                      ],
                    },
                    t
                  )
                ),
              }),
            ],
          }),
      ],
    })
  );
}
function De({ title: e, data: t, data2: n, on: r, still: i }) {
  let a = P(t)
      .slice(0, 3)
      .map((e) => {
        let [t, n = ``, r = ``, i = ``] = I(e);
        return { v: t, no: n, amt: r, due: i };
      }),
    o = P(n).map((e) => {
      let [t, n = ``, r = ``] = I(e);
      return { name: t, role: n, st: r };
    }),
    c = (e) => (/approv|paid|done/i.test(e) ? `ok` : /pend|review/i.test(e) ? `warn` : `wait`);
  return /*#__PURE__*/ l(s, {
    children: [
      /*#__PURE__*/ l(`div`, {
        className: `av-fs-uh`,
        children: [
          /*#__PURE__*/ l(`div`, {
            children: [
              /*#__PURE__*/ u(`h4`, { children: e || `Bills to pay` }),
              /*#__PURE__*/ l(`span`, { children: [a.length, ` invoices this week`] }),
            ],
          }),
          /*#__PURE__*/ l(`span`, {
            className: `av-fs-pill`,
            children: [/*#__PURE__*/ u(z, { name: `file`, size: 12 }), `Upload`],
          }),
        ],
      }),
      /*#__PURE__*/ l(`div`, {
        className: `av-fi`,
        children: [
          /*#__PURE__*/ u(`div`, {
            className: `av-fi-stack`,
            children: a.map((e, t) =>
              /*#__PURE__*/ l(
                g.div,
                {
                  className: `av-fi-card`,
                  style: { top: (a.length - 1 - t) * 24, zIndex: 3 - t, scale: 1 - t * 0.05 },
                  initial: !i && { opacity: 0, y: 30 },
                  animate: r || i ? { opacity: 1 - t * 0.18, y: 0 } : void 0,
                  transition: { duration: 0.7, delay: 0.1 + (a.length - t) * 0.12, ease: R },
                  children: [
                    /*#__PURE__*/ l(`div`, {
                      className: `h`,
                      children: [
                        /*#__PURE__*/ u(`span`, { children: e.no }),
                        /*#__PURE__*/ l(`span`, { children: [`Due `, e.due] }),
                      ],
                    }),
                    /*#__PURE__*/ u(`div`, { className: `v`, children: e.v }),
                    /*#__PURE__*/ u(`div`, { className: `a`, children: e.amt }),
                    /*#__PURE__*/ l(`div`, {
                      className: `l`,
                      children: [/*#__PURE__*/ u(`i`, {}), /*#__PURE__*/ u(`i`, {})],
                    }),
                  ],
                },
                t
              )
            ),
          }),
          /*#__PURE__*/ l(`div`, {
            className: `av-fi-ap`,
            children: [
              o.map((e, t) =>
                /*#__PURE__*/ l(
                  g.div,
                  {
                    className: `av-fi-step`,
                    initial: !i && { opacity: 0, x: 14 },
                    animate: r || i ? { opacity: 1, x: 0 } : void 0,
                    transition: { duration: 0.6, delay: 0.5 + t * 0.18, ease: R },
                    children: [
                      /*#__PURE__*/ u(`span`, {
                        className: `av-fi-av`,
                        style: { background: G[(t + 1) % G.length] },
                        children: Me(e.name),
                      }),
                      /*#__PURE__*/ l(`div`, {
                        style: { minWidth: 0 },
                        children: [
                          /*#__PURE__*/ u(`strong`, { children: e.name }),
                          /*#__PURE__*/ u(`small`, { children: e.role }),
                        ],
                      }),
                      /*#__PURE__*/ l(`span`, {
                        className: `av-st ${c(e.st)}`,
                        children: [
                          c(e.st) === `ok` &&
                            /*#__PURE__*/ u(z, { name: `check`, size: 11, stroke: 2.6 }),
                          e.st,
                        ],
                      }),
                    ],
                  },
                  t
                )
              ),
              /*#__PURE__*/ l(`div`, {
                className: `av-fi-pay`,
                children: [
                  `Schedule payment`,
                  /*#__PURE__*/ u(z, { name: `arrow-right`, size: 14 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Oe(e) {
  let t = `M${e[0][0]},${e[0][1]}`;
  for (let n = 0; n < e.length - 1; n++) {
    let [r, i] = e[Math.max(0, n - 1)],
      [a, o] = e[n],
      [s, c] = e[n + 1],
      [l, u] = e[Math.min(e.length - 1, n + 2)];
    t += ` C${a + (s - r) / 6},${o + (c - i) / 6} ${s - (l - a) / 6},${c - (u - o) / 6} ${s},${c}`;
  }
  return t;
}
function ke({ title: e, data: t, data2: n, on: r, still: i }) {
  let o = P(t).map((e) => {
      let [t, n = ``, r = ``, i = ``] = I(e);
      return {
        label: t,
        value: n,
        delta: r,
        vals: i
          .split(/[,\s]+/)
          .map(Number)
          .filter((e) => !isNaN(e)),
      };
    }),
    c = P(n).map((e) => {
      let [t, n = ``] = I(e);
      return { k: t, v: n };
    }),
    [d, f] = a(0),
    p = o[d] || o[0],
    m = p && p.vals.length > 1 ? p.vals : [3, 4, 5, 6],
    h = Math.max(...m) * 1.1,
    _ = Math.min(...m) * 0.85,
    y = m.map((e, t) => [(t / (m.length - 1)) * 600, 170 - ((e - _) / (h - _ || 1)) * 170]),
    b = /forecast/i.test(p?.label || ``),
    x = b ? Math.floor(m.length * 0.6) : m.length - 1,
    S = Oe(y.slice(0, x + 1)),
    C = b ? Oe(y.slice(x)) : ``,
    w = /burn/i.test(p?.label || ``) ? V.orange : b ? V.purple : V.blue;
  return /*#__PURE__*/ l(s, {
    children: [
      /*#__PURE__*/ l(`div`, {
        className: `av-fs-uh`,
        children: [
          /*#__PURE__*/ l(`div`, {
            children: [
              /*#__PURE__*/ u(`h4`, { children: e || `Financial intelligence` }),
              /*#__PURE__*/ u(`span`, { children: `Updated in real time` }),
            ],
          }),
          /*#__PURE__*/ l(`span`, {
            className: `av-fs-pill`,
            children: [`Last 12 months`, /*#__PURE__*/ u(z, { name: `chevron-down`, size: 12 })],
          }),
        ],
      }),
      /*#__PURE__*/ u(`div`, {
        className: `av-fn-tabs`,
        role: `tablist`,
        "aria-label": `Metrics`,
        children: o.map((e, t) =>
          /*#__PURE__*/ l(
            `button`,
            {
              role: `tab`,
              "aria-selected": d === t,
              className: `av-focus${d === t ? ` on` : ``}`,
              onClick: () => f(t),
              children: [
                d === t &&
                  (i
                    ? /*#__PURE__*/ u(`span`, {})
                    : /*#__PURE__*/ u(g.span, {
                        layoutId: `av-fn-tab`,
                        transition: { type: `spring`, stiffness: 420, damping: 36 },
                      })),
                e.label,
              ],
            },
            t
          )
        ),
      }),
      /*#__PURE__*/ u(v, {
        mode: `wait`,
        initial: !1,
        children: /*#__PURE__*/ l(
          g.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -6 },
            transition: { duration: 0.3, ease: R },
            children: [
              /*#__PURE__*/ l(`div`, {
                className: `av-fn-k`,
                children: [
                  /*#__PURE__*/ u(`b`, { children: p?.value }),
                  p?.delta &&
                    /*#__PURE__*/ u(`span`, {
                      className: /^\s*[-−]/.test(p.delta) && !/burn/i.test(p.label) ? `neg` : ``,
                      children: p.delta,
                    }),
                ],
              }),
              /*#__PURE__*/ l(`svg`, {
                className: `av-fn-chart`,
                viewBox: `0 0 600 170`,
                "aria-hidden": `true`,
                children: [
                  /*#__PURE__*/ u(`defs`, {
                    children: /*#__PURE__*/ l(`linearGradient`, {
                      id: `av-fn-g${d}`,
                      x1: `0`,
                      x2: `0`,
                      y1: `0`,
                      y2: `1`,
                      children: [
                        /*#__PURE__*/ u(`stop`, { offset: `0`, stopColor: w, stopOpacity: `.18` }),
                        /*#__PURE__*/ u(`stop`, { offset: `1`, stopColor: w, stopOpacity: `0` }),
                      ],
                    }),
                  }),
                  [0.25, 0.5, 0.75].map((e) =>
                    /*#__PURE__*/ u(
                      `line`,
                      {
                        x1: `0`,
                        x2: 600,
                        y1: 170 * e,
                        y2: 170 * e,
                        stroke: V.line,
                        strokeDasharray: `3 6`,
                      },
                      e
                    )
                  ),
                  /*#__PURE__*/ u(`path`, {
                    d: `${S} L${y[x][0]},170 L0,170 Z`,
                    fill: `url(#av-fn-g${d})`,
                  }),
                  /*#__PURE__*/ u(g.path, {
                    d: S,
                    fill: `none`,
                    stroke: w,
                    strokeWidth: `2.6`,
                    strokeLinecap: `round`,
                    initial: !i && { pathLength: 0 },
                    animate: r || i ? { pathLength: 1 } : void 0,
                    transition: { duration: 1.3, ease: [0.45, 0, 0.2, 1] },
                  }),
                  C &&
                    /*#__PURE__*/ u(`path`, {
                      d: C,
                      fill: `none`,
                      stroke: w,
                      strokeWidth: `2.6`,
                      strokeDasharray: `6 7`,
                      strokeLinecap: `round`,
                      opacity: `.7`,
                    }),
                  /*#__PURE__*/ u(`circle`, {
                    cx: y[x][0],
                    cy: y[x][1],
                    r: `5`,
                    fill: `#fff`,
                    stroke: w,
                    strokeWidth: `2.5`,
                  }),
                ],
              }),
            ],
          },
          d
        ),
      }),
      c.length > 0 &&
        /*#__PURE__*/ u(`div`, {
          className: `av-fn-mini`,
          children: c
            .slice(0, 3)
            .map((e, t) =>
              /*#__PURE__*/ l(
                `div`,
                {
                  children: [
                    /*#__PURE__*/ u(`small`, { children: e.k }),
                    /*#__PURE__*/ u(`b`, { children: e.v }),
                  ],
                },
                t
              )
            ),
        }),
    ],
  });
}
function Ae({ title: e, data: t, data2: n, on: r, still: i }) {
  let a = P(t)
      .slice(0, 3)
      .map((e, t) => {
        let [n, r = ``, i = ``, a = ``] = I(e);
        return { name: n, no: r, limit: i, bg: J[a] || Object.values(J)[t % 5] };
      }),
    o = P(n).map((e) => {
      let [t, n = ``] = I(e);
      return { k: t, v: n };
    }),
    c = [
      { x: 0, y: -22, r: -4 },
      { x: -18, y: 12, r: -11 },
      { x: 18, y: 34, r: 6 },
    ];
  return /*#__PURE__*/ l(s, {
    children: [
      /*#__PURE__*/ l(`div`, {
        className: `av-fs-uh`,
        children: [
          /*#__PURE__*/ l(`div`, {
            children: [
              /*#__PURE__*/ u(`h4`, { children: e || `Cards` }),
              /*#__PURE__*/ u(`span`, { children: `Physical and virtual, issued instantly` }),
            ],
          }),
          /*#__PURE__*/ u(`span`, { className: `av-fs-pill`, children: `+ New card` }),
        ],
      }),
      /*#__PURE__*/ l(`div`, {
        className: `av-fc`,
        children: [
          /*#__PURE__*/ u(`div`, {
            className: `av-fc-stack`,
            "aria-hidden": `true`,
            children: a
              .map((e, t) => ({ c: e, i: t }))
              .reverse()
              .map(({ c: e, i: t }) =>
                /*#__PURE__*/ l(
                  g.div,
                  {
                    className: `av-fc-card`,
                    style: { background: e.bg, zIndex: 3 - t },
                    initial: i
                      ? { x: c[t].x, y: c[t].y, rotate: c[t].r }
                      : { x: 0, y: 40, rotate: 0, opacity: 0 },
                    animate: r || i ? { x: c[t].x, y: c[t].y, rotate: c[t].r, opacity: 1 } : void 0,
                    transition: { duration: 0.9, delay: 0.15 + (2 - t) * 0.12, ease: R },
                    children: [
                      /*#__PURE__*/ l(`div`, {
                        className: `r`,
                        children: [
                          /*#__PURE__*/ l(`span`, {
                            style: { display: `flex`, alignItems: `center`, gap: 7 },
                            children: [
                              /*#__PURE__*/ u(ue, { size: 20, tile: `#fff`, fg: `#14171B` }),
                              e.name,
                            ],
                          }),
                          /*#__PURE__*/ u(`span`, { children: `VISA` }),
                        ],
                      }),
                      /*#__PURE__*/ l(`div`, {
                        className: `r`,
                        children: [
                          /*#__PURE__*/ u(`span`, { className: `n`, children: e.no }),
                          /*#__PURE__*/ u(`span`, { style: { opacity: 0.85 }, children: e.limit }),
                        ],
                      }),
                    ],
                  },
                  t
                )
              ),
          }),
          /*#__PURE__*/ u(`div`, {
            className: `av-fc-ctl`,
            children: o.map((e, t) =>
              /*#__PURE__*/ l(
                g.div,
                {
                  initial: !i && { opacity: 0, x: 12 },
                  animate: r || i ? { opacity: 1, x: 0 } : void 0,
                  transition: { duration: 0.5, delay: 0.5 + t * 0.1, ease: R },
                  children: [
                    e.k,
                    /^(on|off)$/i.test(e.v)
                      ? /*#__PURE__*/ u(`span`, {
                          className: `av-tg`,
                          style: /off/i.test(e.v) ? { background: V.strong } : void 0,
                          children: /*#__PURE__*/ u(`i`, {
                            style: /off/i.test(e.v) ? { left: 3 } : void 0,
                          }),
                        })
                      : /*#__PURE__*/ u(`b`, { children: e.v }),
                  ],
                },
                t
              )
            ),
          }),
        ],
      }),
    ],
  });
}
function U(e) {
  let {
      theme: t = `light`,
      sectionId: n = `spend`,
      eyebrow: r = ``,
      title: i,
      description: a = ``,
      bullets: s = ``,
      linkLabel: c = ``,
      link: d = `#`,
      visual: f = `budgets`,
      visualTitle: p = ``,
      visualData: m = ``,
      visualData2: g = ``,
      tint: _ = `blue`,
      reverse: v = !1,
      style: y,
    } = e,
    b = M(),
    x = o(null),
    S = h(x, { once: !0, margin: `0px 0px -20% 0px` }),
    C = P(s).map((e) => ({ icon: N(e, `check`), t: he(e) })),
    w = Ne[f] || Te,
    [T, ee] = W[_] || W.blue;
  return /*#__PURE__*/ u(L, {
    theme: t,
    id: n,
    css: je,
    style: y,
    className: `av-fs${v ? ` rev` : ``}`,
    children: /*#__PURE__*/ l(`div`, {
      className: `av-wrap av-fs-grid`,
      children: [
        /*#__PURE__*/ l(`div`, {
          className: `av-fs-copy`,
          children: [
            r && /*#__PURE__*/ u(H, { children: /*#__PURE__*/ u(ve, { text: r }) }),
            /*#__PURE__*/ u(Se, { text: i }),
            a &&
              /*#__PURE__*/ u(H, {
                delay: 0.1,
                children: /*#__PURE__*/ u(`p`, { className: `av-lead`, children: a }),
              }),
            C.length > 0 &&
              /*#__PURE__*/ u(H, {
                delay: 0.15,
                children: /*#__PURE__*/ u(`ul`, {
                  className: `av-fs-list`,
                  children: C.map((e, t) =>
                    /*#__PURE__*/ l(
                      `li`,
                      {
                        children: [
                          /*#__PURE__*/ u(`i`, {
                            children: /*#__PURE__*/ u(z, { name: e.icon, size: 14, stroke: 2.2 }),
                          }),
                          e.t,
                        ],
                      },
                      t
                    )
                  ),
                }),
              }),
            c &&
              /*#__PURE__*/ u(H, {
                delay: 0.2,
                children: /*#__PURE__*/ u(ce, { label: c, href: d }),
              }),
          ],
        }),
        /*#__PURE__*/ u(H, {
          delay: 0.1,
          children: /*#__PURE__*/ u(`div`, {
            className: `av-fs-stage`,
            ref: x,
            style: {
              background: `radial-gradient(70% 90% at 0% 0%, ${T} 0%, transparent 60%), radial-gradient(60% 80% at 100% 100%, ${T} 0%, transparent 60%), ${ee}`,
            },
            children: /*#__PURE__*/ u(`div`, {
              className: `av-fs-ui`,
              role: `img`,
              "aria-label": `${p || i} preview`,
              children: /*#__PURE__*/ u(w, { title: p, data: m, data2: g, on: S, still: b }),
            }),
          }),
        }),
      ],
    }),
  });
}
var W, je, G, K, q, Me, J, Ne;
function Pe() {
  return (Pe = e(() => {
    (f(),
      p(),
      w(),
      b(),
      le(),
      (W = {
        blue: [`#BFD6FF`, `#E3ECFF`],
        purple: [`#DCD0FF`, `#EFE9FF`],
        teal: [`#BFEBDD`, `#E4F6EF`],
        pink: [`#FBD0E6`, `#FDEAF3`],
        grey: [`#E3E5EA`, `#F1F2F5`],
      }),
      (je = `
.av-fs-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:80px;align-items:center}
.av-fs.rev .av-fs-copy{order:2}
.av-fs-copy{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.av-fs-list{display:grid;gap:12px;margin:8px 0 8px}
.av-fs-list li{display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.45;color:var(--text)}
.av-fs-list li i{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;flex-shrink:0;background:var(--card);color:var(--text)}
.av-fs-stage{position:relative;border-radius:32px;padding:40px;overflow:hidden;isolation:isolate}
.av-fs-ui{position:relative;border-radius:22px;background:#fff;color:${V.text};padding:22px;box-shadow:0 0 0 1px rgba(0,0,0,.04),0 24px 60px -20px rgba(10,30,80,.25);text-align:left}
.av-fs-uh{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.av-fs-uh h4{font-size:16px;font-weight:600;letter-spacing:-.01em}
.av-fs-uh span{font-size:12px;color:${V.muted}}
.av-fs-pill{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:9999px;background:${V.subtle};font-size:12px;font-weight:500;color:${V.text2};white-space:nowrap}
/* budgets */
.av-fb-row{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0}
.av-fb-row+.av-fb-row{border-top:1px solid ${V.subtle}}
.av-fb-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center}
.av-fb-t{display:flex;justify-content:space-between;gap:8px;font-size:14px;font-weight:600}
.av-fb-t span{font-weight:500;color:${V.muted};font-variant-numeric:tabular-nums}
.av-fb-bar{height:8px;border-radius:9999px;background:${V.subtle};overflow:hidden;margin-top:8px}
.av-fb-bar i{display:block;height:100%;border-radius:inherit;transform-origin:left}
.av-fb-p{font-size:12px;font-weight:600;padding:4px 8px;border-radius:8px;font-variant-numeric:tabular-nums}
.av-fb-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;padding:14px;border-radius:14px;background:${V.subtle};font-size:13px;color:${V.text2}}
.av-fb-foot b{color:${V.text};font-weight:600}
.av-tg{position:relative;width:36px;height:22px;border-radius:9999px;background:${V.green};flex-shrink:0}
.av-tg i{position:absolute;top:3px;left:17px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
/* expense flow */
.av-ff{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px}
.av-ff-line{position:absolute;left:10%;right:10%;top:24px;height:2px;background:${V.line}}
.av-ff-line i{position:absolute;inset:0;background:var(--blue);transform-origin:left}
.av-ff-dot{position:absolute;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 4px rgba(6,102,235,.2);animation:av-ff-run 3s var(--e) infinite;opacity:0}
.av-ff.done .av-ff-dot{opacity:1}
@keyframes av-ff-run{from{left:0}to{left:calc(100% - 10px)}}
.av-ff-n{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.av-ff-ic{width:50px;height:50px;border-radius:16px;display:grid;place-items:center;background:#fff;color:${V.muted};box-shadow:0 0 0 1px ${V.line},0 4px 12px rgba(0,0,0,.05);transition:background-color .45s var(--e),color .45s var(--e),box-shadow .45s var(--e)}
.av-ff-n.on .av-ff-ic{background:${V.ink};color:#fff;box-shadow:0 10px 24px -8px rgba(6,102,235,.6)}
.av-ff-n b{font-size:12.5px;font-weight:600;line-height:1.25}
.av-ff-n span{font-size:11px;color:${V.muted};line-height:1.35}
.av-ff-rc{display:flex;gap:16px;align-items:center;margin-top:22px;padding:16px;border-radius:16px;background:${V.subtle}}
.av-ff-paper{width:64px;height:82px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);padding:10px 8px;display:grid;gap:5px;align-content:start;flex-shrink:0}
.av-ff-paper i{height:3px;border-radius:2px;background:${V.line}}
.av-ff-paper i:nth-child(2n){width:62%}
.av-ff-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px;flex:1;min-width:0}
.av-ff-kv small{display:block;font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:${V.muted}}
.av-ff-kv b{display:block;font-size:14px;font-weight:600;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.av-ff-hl{background:linear-gradient(90deg,rgba(121,82,246,.16),rgba(121,82,246,.04));border-radius:6px;padding:0 4px;margin:0 -4px}
/* invoices */
.av-fi{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}
.av-fi-stack{position:relative;min-height:260px}
.av-fi-card{position:absolute;left:0;right:0;padding:16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px ${V.line},0 12px 30px -12px rgba(0,0,0,.18)}
.av-fi-card .h{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:${V.muted}}
.av-fi-card .v{font-size:15px;font-weight:600;margin-top:10px}
.av-fi-card .a{font-size:24px;font-weight:600;letter-spacing:-.02em;margin-top:2px;font-variant-numeric:tabular-nums}
.av-fi-card .l{display:grid;gap:5px;margin-top:12px}
.av-fi-card .l i{height:4px;border-radius:2px;background:${V.subtle}}
.av-fi-card .l i:nth-child(2){width:70%}
.av-fi-ap{display:grid;gap:4px;align-content:start}
.av-fi-step{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0}
.av-fi-step:not(:last-child)::after{content:"";position:absolute;left:15px;top:44px;bottom:-6px;width:2px;background:${V.line}}
.av-fi-av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:11px;font-weight:600}
.av-fi-step strong{display:block;font-size:13px;font-weight:600}
.av-fi-step small{display:block;font-size:11.5px;color:${V.muted}}
.av-st{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:9999px;font-size:11px;font-weight:600;white-space:nowrap}
.av-st.ok{background:rgba(9,190,103,.12);color:#05874A}
.av-st.warn{background:rgba(217,116,0,.12);color:#A85A00}
.av-st.wait{background:${V.subtle};color:${V.muted}}
.av-fi-pay{display:flex;align-items:center;justify-content:center;gap:8px;height:42px;border-radius:9999px;background:${V.ink};color:#fff;font-size:13px;font-weight:600;margin-top:10px}
/* intelligence */
.av-fn-tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:${V.subtle};overflow-x:auto;scrollbar-width:none}
.av-fn-tabs button{position:relative;flex:1;height:34px;padding:0 12px;border-radius:9px;font-size:12.5px;font-weight:600;color:${V.text2};white-space:nowrap;isolation:isolate}
.av-fn-tabs button.on{color:${V.text}}
.av-fn-tabs button span{position:absolute;inset:0;border-radius:inherit;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08);z-index:-1}
.av-fn-k{display:flex;align-items:baseline;gap:10px;margin-top:18px}
.av-fn-k b{font-size:34px;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.av-fn-k span{font-size:12.5px;font-weight:600;padding:3px 8px;border-radius:8px;background:rgba(9,190,103,.12);color:#05874A}
.av-fn-k span.neg{background:rgba(245,76,62,.12);color:#C8352A}
.av-fn-chart{display:block;width:100%;height:auto;margin-top:12px;overflow:visible}
.av-fn-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}
.av-fn-mini div{padding:12px;border-radius:12px;background:${V.subtle}}
.av-fn-mini small{display:block;font-size:11px;color:${V.muted}}
.av-fn-mini b{display:block;font-size:16px;font-weight:600;margin-top:2px}
/* cards */
.av-fc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px;align-items:center}
.av-fc-stack{position:relative;height:250px}
.av-fc-card{position:absolute;left:50%;top:50%;width:210px;height:132px;margin:-66px 0 0 -105px;border-radius:16px;padding:16px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 20px 40px -14px rgba(0,0,0,.4),inset 0 1px 1px rgba(255,255,255,.3)}
.av-fc-card .r{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:600}
.av-fc-card .n{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;letter-spacing:.12em}
.av-fc-ctl{display:grid;gap:2px}
.av-fc-ctl div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 0;font-size:13px;color:${V.text2}}
.av-fc-ctl div+div{border-top:1px solid ${V.subtle}}
.av-fc-ctl b{color:${V.text};font-weight:600}
@container (max-width: 1000px){.av-fs-grid{grid-template-columns:minmax(0,1fr);gap:48px}.av-fs.rev .av-fs-copy{order:0}.av-fs-stage{padding:32px}}
@container (max-width: 700px){
  .av-fs-stage{padding:14px;border-radius:24px}
  .av-fs-ui{padding:16px;border-radius:18px}
  .av-ff{grid-template-columns:1fr;gap:12px}
  .av-ff-line{display:none}
  .av-ff-n{flex-direction:row;text-align:left;align-items:center}
  .av-ff-ic{width:44px;height:44px;border-radius:14px;flex-shrink:0}
  .av-ff-kv{grid-template-columns:1fr}
  .av-fi,.av-fc{grid-template-columns:1fr}
  .av-fn-mini{grid-template-columns:1fr 1fr}
  .av-fn-mini div:nth-child(3){display:none}
}
`),
      (G = [V.blue, V.purple, V.teal, V.orange, V.pink, V.sky]),
      (K = (e) => `$` + Math.round(e).toLocaleString(`en-US`)),
      (q = (e = ``) => parseFloat(String(e).replace(/[^\d.\-]/g, ``)) || 0),
      (Me = (e = ``) =>
        String(e)
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((e) => e[0])
          .join(``)
          .toUpperCase()),
      (J = {
        blue: `linear-gradient(135deg,#0666EB,#3D8BFF)`,
        purple: `linear-gradient(135deg,#7952F6,#4B2BD0)`,
        ink: `linear-gradient(135deg,#2B2F33,#0E1012)`,
        teal: `linear-gradient(135deg,#00A17A,#007F6A)`,
        pink: `linear-gradient(135deg,#E950A4,#C33585)`,
      }),
      (Ne = { budgets: Te, expenseFlow: Ee, invoices: De, intelligence: ke, cards: Ae }),
      O(U, {
        theme: { type: A.Enum, title: `Theme`, ...F, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `spend` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `Spend management` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Control spending
*before it happens.*`,
          description: `\\n = line break · *text* = muted · _text_ = italic`,
        },
        description: {
          type: A.String,
          title: `Text`,
          displayTextArea: !0,
          defaultValue: `Set budgets by team, project or vendor. Cards stop at the limit, and owners see every dollar in real time.`,
        },
        bullets: {
          type: A.String,
          title: `Checklist`,
          displayTextArea: !0,
          description: `One per line. Optional [icon] prefix.`,
          defaultValue: `Budgets per team, project or vendor
Cards that lock automatically at the limit
Alerts before anyone goes over`,
        },
        linkLabel: { type: A.String, title: `Link label`, defaultValue: `Explore spend controls` },
        link: { type: A.Link, title: `Link`, defaultValue: `#` },
        visual: {
          type: A.Enum,
          title: `Visual`,
          options: [`budgets`, `expenseFlow`, `invoices`, `intelligence`, `cards`],
          optionTitles: [
            `Budgets`,
            `Expense flow`,
            `Invoices + approvals`,
            `Intelligence`,
            `Cards`,
          ],
          defaultValue: `budgets`,
        },
        visualTitle: { type: A.String, title: `Visual title`, defaultValue: `Department budgets` },
        visualData: {
          type: A.String,
          title: `Visual data`,
          displayTextArea: !0,
          description: `Budgets: Team | Spent | Limit · Expense flow: [icon] Step | Detail · Invoices: Vendor | No. | Amount | Due · Intelligence: Tab | Value | Change | v1, v2, … · Cards: Name | Number | Limit | color`,
          defaultValue: `Marketing | 42800 | 50000
Engineering | 81200 | 100000
Operations | 24600 | 30000`,
        },
        visualData2: {
          type: A.String,
          title: `Visual data 2`,
          displayTextArea: !0,
          description: `Expense flow: Field | Value · Invoices: Approver | Role | Status · Intelligence: Label | Value · Cards: Control | Value (on/off = toggle)`,
          defaultValue: ``,
        },
        tint: {
          type: A.Enum,
          title: `Stage tint`,
          options: [`blue`, `purple`, `teal`, `pink`, `grey`],
          optionTitles: [`Blue`, `Purple`, `Teal`, `Pink`, `Grey`],
          defaultValue: `blue`,
        },
        reverse: { type: A.Boolean, title: `Visual left`, defaultValue: !1 },
      }));
  }))();
}
function Y(e) {
  let {
      theme: t = `light`,
      sectionId: n = `integrations`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      hubLabel: s = `Avvyren`,
      apps: c = ``,
      categories: d = ``,
      linkLabel: f = ``,
      link: p = `#`,
      style: m,
    } = e,
    _ = M(),
    v = o(null),
    y = h(v, { once: !0, margin: `0px 0px -15% 0px` }),
    b = P(c)
      .slice(0, 8)
      .map((e) => {
        let [t, n = ``] = I(e);
        return { name: t, cat: n };
      }),
    x = P(d).map((e) => {
      let [t, n = ``] = I(e);
      return { t, d: n };
    }),
    S = [500, 220];
  return /*#__PURE__*/ u(L, {
    theme: t,
    id: n,
    css: Fe,
    style: m,
    children: /*#__PURE__*/ l(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ u(pe, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ l(`div`, {
          className: `av-ih-stage`,
          ref: v,
          children: [
            /*#__PURE__*/ u(`svg`, {
              className: `av-ih-svg`,
              viewBox: `0 0 1000 440`,
              preserveAspectRatio: `none`,
              "aria-hidden": `true`,
              children: b.map((e, t) => {
                let [n, r] = Z[t],
                  i = (n + S[0]) / 2,
                  a = `M${n},${r} C${i},${r} ${i},${S[1]} ${S[0]},${S[1]}`;
                return /*#__PURE__*/ l(
                  `g`,
                  {
                    children: [
                      /*#__PURE__*/ u(g.path, {
                        d: a,
                        fill: `none`,
                        stroke: V.strong,
                        strokeWidth: `1.5`,
                        vectorEffect: `non-scaling-stroke`,
                        initial: !_ && { pathLength: 0 },
                        animate: y || _ ? { pathLength: 1 } : void 0,
                        transition: { duration: 1.1, delay: 0.1 + t * 0.08, ease: R },
                      }),
                      (y || _) &&
                        /*#__PURE__*/ u(`path`, {
                          className: `av-ih-flow`,
                          d: a,
                          stroke: X[t % X.length],
                          pathLength: 410,
                          vectorEffect: `non-scaling-stroke`,
                          style: { "--dl": `${1.2 + t * 0.37}s` },
                        }),
                    ],
                  },
                  t
                );
              }),
            }),
            /*#__PURE__*/ l(`div`, {
              className: `av-ih-hub`,
              children: [
                /*#__PURE__*/ u(`span`, {
                  className: `av-ih-core`,
                  children: /*#__PURE__*/ u(ue, { size: 56, tile: `#fff`, fg: V.ink }),
                }),
                /*#__PURE__*/ u(`b`, { children: s }),
              ],
            }),
            b.map((e, t) =>
              /*#__PURE__*/ u(
                `div`,
                {
                  className: `av-ih-pos`,
                  style: { left: `${Z[t][0] / 10}%`, top: `${(Z[t][1] / 440) * 100}%` },
                  children: /*#__PURE__*/ l(g.div, {
                    className: `av-ih-app`,
                    initial: !_ && { opacity: 0, scale: 0.85 },
                    animate: y || _ ? { opacity: 1, scale: 1 } : void 0,
                    transition: { duration: 0.6, delay: 0.3 + t * 0.07, ease: R },
                    children: [
                      /*#__PURE__*/ u(`i`, {
                        style: { background: X[t % X.length] },
                        children: e.name[0],
                      }),
                      /*#__PURE__*/ l(`span`, {
                        children: [
                          /*#__PURE__*/ u(`strong`, { children: e.name }),
                          e.cat && /*#__PURE__*/ u(`small`, { children: e.cat }),
                        ],
                      }),
                    ],
                  }),
                },
                t
              )
            ),
          ],
        }),
        x.length > 0 &&
          /*#__PURE__*/ u(`div`, {
            className: `av-ih-grid`,
            style: { "--n": Math.min(6, x.length) },
            children: x.map((e, t) =>
              /*#__PURE__*/ l(
                H,
                {
                  delay: (t % 6) * 0.05,
                  className: `av-ih-cat`,
                  children: [
                    /*#__PURE__*/ u(`h3`, { children: e.t }),
                    /*#__PURE__*/ u(`p`, { children: e.d }),
                  ],
                },
                t
              )
            ),
          }),
        f &&
          /*#__PURE__*/ u(H, {
            className: `av-ih-foot`,
            children: /*#__PURE__*/ u(ce, { label: f, href: p }),
          }),
      ],
    }),
  });
}
var Fe, X, Z;
function Ie() {
  return (Ie = e(() => {
    (f(),
      p(),
      w(),
      b(),
      le(),
      (Fe = `
.av-ih-stage{position:relative;margin-top:56px;aspect-ratio:1000/440;max-width:1100px;margin-left:auto;margin-right:auto}
.av-ih-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.av-ih-flow{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:10 400;animation:av-ih-run 3.2s linear infinite var(--dl,0s)}
@keyframes av-ih-run{from{stroke-dashoffset:410}to{stroke-dashoffset:0}}
.av-ih-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:10px}
.av-ih-core{position:relative;width:112px;height:112px;border-radius:32px;display:grid;place-items:center;background:${V.ink};box-shadow:0 0 0 10px color-mix(in srgb,var(--blue) 10%,transparent),0 0 0 22px color-mix(in srgb,var(--blue) 5%,transparent),0 24px 60px -10px rgba(6,102,235,.55)}
.av-ih-core::after{content:"";position:absolute;inset:-22px;border-radius:44px;border:1.5px solid color-mix(in srgb,var(--blue) 35%,transparent);animation:av-ring 2.6s var(--e) infinite}
.av-ih-hub b{font-family:${B};font-weight:600;font-size:15px;color:var(--text)}
.av-ih-pos{position:absolute;transform:translate(-50%,-50%)}
.av-ih-app{display:flex;align-items:center;gap:10px;height:52px;padding:0 16px 0 8px;border-radius:16px;background:var(--inner);box-shadow:0 0 0 1px var(--line),var(--sh-3);white-space:nowrap}
.av-ih-app i{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;color:#fff;font-style:normal;font-family:${B};font-weight:600;font-size:15px}
.av-ih-app strong{display:block;font-size:14px;font-weight:600;color:var(--text)}
.av-ih-app small{display:block;font-size:11.5px;color:var(--muted)}
.av-ih-grid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:12px;margin-top:64px}
.av-ih-cat{padding:20px;border-radius:20px;background:var(--card)}
.av-ih-cat h3{font-family:${B};font-weight:500;font-size:17px;color:var(--text)}
.av-ih-cat p{font-size:13.5px;line-height:1.5;color:var(--text2);margin-top:6px}
.av-ih-foot{display:flex;justify-content:center;margin-top:40px}
@container (max-width: 1000px){.av-ih-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.av-ih-app small{display:none}.av-ih-app{height:44px;padding:0 12px 0 6px}.av-ih-app i{width:30px;height:30px}}
@container (max-width: 700px){
  .av-ih-stage{aspect-ratio:auto;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:40px}
  .av-ih-svg{display:none}
  .av-ih-hub{position:relative;left:auto;top:auto;transform:none;grid-column:1/-1;order:-1;margin:8px 0 24px}
  .av-ih-core{width:88px;height:88px;border-radius:26px}
  .av-ih-pos{position:relative;left:auto!important;top:auto!important;transform:none}
  .av-ih-app{height:48px}
  .av-ih-grid{grid-template-columns:1fr 1fr;margin-top:40px}
}
`),
      (X = [V.blue, V.purple, V.teal, V.orange, V.pink, V.sky, `#19A463`, `#1F1F1F`]),
      (Z = [
        [110, 70],
        [70, 180],
        [80, 290],
        [140, 390],
        [890, 70],
        [930, 180],
        [920, 290],
        [860, 390],
      ]),
      O(Y, {
        theme: { type: A.Enum, title: `Theme`, ...F, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `integrations` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `Integrations` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Connect your entire
*finance stack.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: A.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Two-way sync with accounting, payroll, HR, ERP and banking. Set up in minutes.`,
        },
        hubLabel: { type: A.String, title: `Hub label`, defaultValue: `Avvyren` },
        apps: {
          type: A.String,
          title: `Apps`,
          displayTextArea: !0,
          description: `Up to 8, one per line: Name | Category (fictional placeholders)`,
          defaultValue: `Ledgerly | Accounting
Paywave | Payroll
Peoplehub | HR
Corestack | ERP
Vaultic | Banking
Metricly | Analytics
Booksy | Accounting
Slackline | Messaging`,
        },
        categories: {
          type: A.String,
          title: `Categories`,
          displayTextArea: !0,
          description: `One per line: Title | Text`,
          defaultValue: `Accounting | Coded transactions sync to your ledger.
Payroll | Reimbursements run with payroll.
HR | New hires get cards on day one.
ERP | POs and entities stay aligned.
Banking | Live balances from every bank.
Analytics | Clean data for your BI tools.`,
        },
        linkLabel: { type: A.String, title: `Link label`, defaultValue: `Browse all integrations` },
        link: { type: A.Link, title: `Link`, defaultValue: `#` },
      }));
  }))();
}
function Q(e) {
  let { theme: t = `light`, items: n = ``, offset: r = 160, style: s } = e,
    c = M(),
    d = P(n).map((e) => {
      let [t, n] = I(e);
      return { label: t, href: n || `#` + t.toLowerCase().replace(/\s+/g, `-`) };
    }),
    [f, p] = a(0),
    h = o(null);
  return (
    m(() => {
      if (i === void 0) return;
      let e = d.map((e) => (e.href.startsWith(`#`) ? e.href.slice(1) : ``)),
        t = () => {
          let t = 0;
          (e.forEach((e, n) => {
            let i = e ? document.getElementById(e) : null;
            i && i.getBoundingClientRect().top - r <= 0 && (t = n);
          }),
            p(t));
        };
      return (
        t(),
        i.addEventListener(`scroll`, t, { passive: !0 }),
        () => i.removeEventListener(`scroll`, t)
      );
    }, [n, r]),
    m(() => {
      let e = h.current?.children[f];
      e &&
        h.current &&
        h.current.scrollTo({ left: e.offsetLeft - 24, behavior: c ? `auto` : `smooth` });
    }, [f]),
    /*#__PURE__*/ u(L, {
      theme: t,
      pad: !1,
      css: Le,
      className: `av-sn`,
      style: s,
      as: `div`,
      children: /*#__PURE__*/ u(`nav`, {
        className: `av-wrap av-sn-bar`,
        "aria-label": `On this page`,
        children: /*#__PURE__*/ u(`div`, {
          className: `av-sn-list`,
          ref: h,
          children: d.map((e, t) =>
            /*#__PURE__*/ l(
              `a`,
              {
                href: e.href,
                className: `av-sn-a av-focus${t === f ? ` on` : ``}`,
                "aria-current": t === f ? `true` : void 0,
                onClick: () => p(t),
                children: [
                  t === f &&
                    (c
                      ? /*#__PURE__*/ u(`span`, { className: `av-sn-pill` })
                      : /*#__PURE__*/ u(g.span, {
                          className: `av-sn-pill`,
                          layoutId: `av-sn-pill`,
                          transition: { type: `spring`, stiffness: 420, damping: 38 },
                        })),
                  e.label,
                ],
              },
              t
            )
          ),
        }),
      }),
    })
  );
}
var Le;
function Re() {
  return (Re = e(() => {
    (r(),
      f(),
      p(),
      w(),
      b(),
      le(),
      (Le = `
.av-sn{padding:12px 0!important;background:color-mix(in srgb,var(--bg) 86%,transparent)!important;-webkit-backdrop-filter:saturate(180%) blur(14px);backdrop-filter:saturate(180%) blur(14px);box-shadow:0 1px 0 var(--line)}
.av-sn-bar{display:flex;justify-content:center}
.av-sn-list{position:relative;display:flex;gap:2px;padding:4px;border-radius:9999px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);max-width:100%;overflow-x:auto;scrollbar-width:none}
.av-sn-list::-webkit-scrollbar{display:none}
.av-sn-a{position:relative;display:inline-flex;align-items:center;height:38px;padding:0 18px;border-radius:9999px;font-family:${B};font-weight:500;font-size:14.5px;color:var(--text2);white-space:nowrap;isolation:isolate;transition:color .3s var(--e)}
.av-sn-a:hover{color:var(--text)}
.av-sn-a.on{color:var(--btn-fg)}
.av-sn-pill{position:absolute;inset:0;border-radius:inherit;background:var(--btn-bg);z-index:-1}
@container (max-width: 700px){.av-sn-bar{justify-content:flex-start}.av-sn-a{padding:0 14px;font-size:14px;height:36px}}
`),
      O(Q, {
        theme: { type: A.Enum, title: `Theme`, ...F, defaultValue: `light` },
        items: {
          type: A.String,
          title: `Links`,
          displayTextArea: !0,
          description: `One per line: Label | #section-id`,
          defaultValue: `Overview | #overview
Spend | #spend
Expenses | #expenses
Payments | #payments
Cards | #cards
Intelligence | #intelligence
Integrations | #integrations`,
        },
        offset: {
          type: A.Number,
          title: `Spy offset`,
          min: 0,
          max: 400,
          defaultValue: 160,
          description: `Pixels from the top where a section counts as active.`,
        },
      }));
  }))();
}
var ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, $, et;
function tt() {
  return (tt = e(() => {
    (f(),
      w(),
      b(),
      p(),
      Pe(),
      fe(),
      _e(),
      me(),
      Ie(),
      ge(),
      Re(),
      Ce(),
      (ze = x(xe)),
      (Be = x(ye)),
      (Ve = x(Q)),
      (He = x(U)),
      (Ue = x(Y)),
      (We = x(be)),
      (Ge = x(de)),
      (Ke = {
        AMRe4xy9R: `(min-width: 810px) and (max-width: 1439.98px)`,
        BI7W2Qsyb: `(min-width: 1440px)`,
        DhCm5MdIf: `(max-width: 809.98px)`,
      }),
      (qe = []),
      (Je = `framer-0okGD`),
      (Ye = {
        AMRe4xy9R: `framer-v-m7ry85`,
        BI7W2Qsyb: `framer-v-x5rroi`,
        DhCm5MdIf: `framer-v-1pt7eyb`,
      }),
      (Xe = (e, t, n) => (e && t ? `position` : n)),
      (Ze = { Desktop: `BI7W2Qsyb`, Phone: `DhCm5MdIf`, Tablet: `AMRe4xy9R` }),
      (Qe = ({ value: e }) =>
        S()
          ? null
          : /*#__PURE__*/ u(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      ($e = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Ze[r.variant] ?? r.variant ?? `BI7W2Qsyb`,
      })),
      ($ = re(
        /* @__PURE__ */ d(function (e, r) {
          let i = o(null),
            a = r ?? i,
            s = n(),
            { activeLocale: d, setLocale: f } = se();
          ee();
          let { style: p, className: m, layoutId: h, variant: v, ...b } = $e(e),
            x = c(() => we({}, d), [d]);
          C(x);
          let [S, w] = te(v, Ke, !1),
            re = ie(Je),
            O = t(ae)?.isLayoutTemplate,
            oe = !!t(_)?.transition?.layout,
            A = Xe(O, oe);
          return (
            ne(),
            T({}),
            /*#__PURE__*/ u(ae.Provider, {
              value: {
                activeVariantId: S,
                humanReadableVariantMap: Ze,
                primaryVariantId: `BI7W2Qsyb`,
                variantClassNames: Ye,
              },
              children: /*#__PURE__*/ l(y, {
                id: h ?? s,
                children: [
                  /*#__PURE__*/ u(Qe, {
                    value: `html body { background: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, rgb(255, 255, 255)); }`,
                  }),
                  /*#__PURE__*/ l(g.div, {
                    ...b,
                    className: ie(re, `framer-x5rroi`, m),
                    ref: a,
                    style: { ...p },
                    children: [
                      /*#__PURE__*/ u(g.div, {
                        className: `framer-xfi7n8`,
                        layout: A,
                        children: /*#__PURE__*/ u(D, {
                          links: [
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `zHtpT14bt` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `zHtpT14bt` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `zHtpT14bt` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            /*#__PURE__*/ u(j, {
                              children: /*#__PURE__*/ u(k, {
                                className: `framer-1paqx1g-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `A9Rh9nUp7`,
                                scopeId: `gJpUUBqef`,
                                children: /*#__PURE__*/ u(E, {
                                  breakpoint: S,
                                  overrides: {
                                    AMRe4xy9R: {
                                      ctaLink: e[5],
                                      loginLink: e[3],
                                      secondaryLink: e[4],
                                    },
                                    DhCm5MdIf: {
                                      ctaLink: e[8],
                                      loginLink: e[6],
                                      secondaryLink: e[7],
                                    },
                                  },
                                  children: /*#__PURE__*/ u(xe, {
                                    announcement: `Smarter finance operations with AI`,
                                    announcementLink: `#ai`,
                                    announcementTag: `New`,
                                    brand: `Avvyren`,
                                    ctaLabel: `Get started`,
                                    ctaLink: e[2],
                                    height: `100%`,
                                    id: `A9Rh9nUp7`,
                                    layoutId: `A9Rh9nUp7`,
                                    links: `Product | /product
Solutions | /solutions
Pricing | /pricing
About | /about`,
                                    loginLabel: `Log in`,
                                    loginLink: e[0],
                                    overDark: !0,
                                    secondaryLabel: `Talk to sales`,
                                    secondaryLink: e[1],
                                    showAnnouncement: !1,
                                    style: { width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                        }),
                      }),
                      /*#__PURE__*/ u(j, {
                        children: /*#__PURE__*/ u(k, {
                          className: `framer-5eoq1n-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `I5bt9bQmx`,
                          scopeId: `gJpUUBqef`,
                          children: /*#__PURE__*/ u(ye, {
                            action: `buttons`,
                            badge: `Spend · Expenses · Payments · Intelligence`,
                            badgeLink: `#spend`,
                            badgeTag: `PLATFORM`,
                            beams: !0,
                            cursors: `Sarah K. · Finance
jamie_ops`,
                            dashboard: {
                              actions: `Send | Approve 18 | Issue a card`,
                              activity: `Expense approved | Skyline Air · $2,860 · Sarah K. | 2m | ok
Card issued | Marketing team · •• 4821 | 18m | info
Policy alert | Brightads went over budget | 1h | bad`,
                              activityTitle: `Recent activity`,
                              actual: `8, 14, 22, 19, 16, 24, 30, 34, 28, 33, 40, 38, 36, 44`,
                              brand: `Avvyren`,
                              budget: `30, 32, 33, 34, 36, 37, 38, 40, 41, 42, 44, 45, 46, 48`,
                              chartSub: `Daily spending this month`,
                              chartTitle: `Spend vs budget`,
                              greeting: `Good morning, Alex`,
                              kpis: `Total spend | ↓ 8.4% | $842,620 | vs $919,880 last month
Cash position | +3.1% | $2.4M | Across 4 accounts
Expenses | +214 receipts | $42,890 | Submitted this month`,
                              legendA: `Budget`,
                              legendB: `Actual spend`,
                              period: `This month`,
                              primaryAction: `New payment`,
                              secondaryAction: `Export`,
                              snapshot: `Finance snapshot · 8 October 2026`,
                              summary: `Operating account | •• 2210
Balance | $1.84M
Active cards | 128
Pending approvals | 18
Top category | Software
Under budget | +8.4%`,
                              summarySub: `Balances, cards and approvals`,
                              summaryTitle: `Account summary`,
                              tabs: `Overview, Spend, Bill Pay, Reports`,
                              tooltip: `11 | Oct 21 | $40.2K`,
                              transactions: `Cloudbase | Software · $1,240.00 | 2m ago | card
Northwind Logistics | Bill paid · $8,920.00 | 18m ago | file
Metro Office Co. | Office · $386.40 | 1h ago | receipt`,
                              txTitle: `Recent transactions`,
                              xLabels: `Oct 1, Oct 5, Oct 9, Oct 13, Oct 17, Oct 21, Oct 25, Oct 29`,
                              yLabels: `$60K, $40K, $20K, 0`,
                            },
                            description: `One connected platform for spending, expenses, payments and financial intelligence.`,
                            glowColor: `rgb(6, 102, 235)`,
                            height: `100%`,
                            id: `I5bt9bQmx`,
                            layoutId: `I5bt9bQmx`,
                            primaryLabel: `Get started →`,
                            primaryLink: `/pricing`,
                            promptChips: `Avvyren AI, All accounts, Last 30 days, USD`,
                            promptText: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
                            secondaryLabel: `Talk to sales`,
                            secondaryLink: `#get-started`,
                            sectionId: `overview`,
                            showCursors: !0,
                            showDashboard: !1,
                            stars: !0,
                            style: { width: `100%` },
                            title: `Everything your finance
_team needs._`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ u(g.div, {
                        className: `framer-18g9tc2`,
                        layout: A,
                        children: /*#__PURE__*/ u(j, {
                          children: /*#__PURE__*/ u(k, {
                            className: `framer-w4iki2-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            nodeId: `WutirmUuG`,
                            scopeId: `gJpUUBqef`,
                            children: /*#__PURE__*/ u(Q, {
                              height: `100%`,
                              id: `WutirmUuG`,
                              items: `Overview | #overview
Spend | #spend
Expenses | #expenses
Payments | #payments
Cards | #cards
Intelligence | #intelligence
Integrations | #integrations`,
                              layoutId: `WutirmUuG`,
                              offset: 160,
                              style: { width: `100%` },
                              theme: `light`,
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-j63c30-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `kXtkedgqu`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(U, {
                                  bullets: `Budgets per team, project or vendor
Cards that lock automatically at the limit
Alerts before anyone goes over`,
                                  description: `Set budgets by team, project or vendor. Cards stop at the limit, and owners see every dollar in real time.`,
                                  eyebrow: `Spend management`,
                                  height: `100%`,
                                  id: `kXtkedgqu`,
                                  layoutId: `kXtkedgqu`,
                                  link: e[0],
                                  linkLabel: `Explore spend controls`,
                                  reverse: !1,
                                  sectionId: `spend`,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  tint: `blue`,
                                  title: `Control spending
*before it happens.*`,
                                  visual: `budgets`,
                                  visualData: `Marketing | 42800 | 50000
Engineering | 81200 | 100000
Operations | 24600 | 30000`,
                                  visualData2: ``,
                                  visualTitle: `Department budgets`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-12pdjmd-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `IGTdUNrLM`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(U, {
                                  bullets: `[sparkles] AI extraction for merchant, tax and totals
[pie] Auto-categorized against your chart of accounts
[refresh] Synced to accounting with the receipt attached`,
                                  description: `Snap a receipt or forward an email. AI reads it, codes it, routes it for approval and syncs it to your books.`,
                                  eyebrow: `Smart expenses`,
                                  height: `100%`,
                                  id: `IGTdUNrLM`,
                                  layoutId: `IGTdUNrLM`,
                                  link: e[0],
                                  linkLabel: `Explore expenses`,
                                  reverse: !0,
                                  sectionId: `expenses`,
                                  style: { width: `100%` },
                                  theme: `subtle`,
                                  tint: `purple`,
                                  title: `Expenses that
*manage themselves.*`,
                                  visual: `expenseFlow`,
                                  visualData: `[receipt] Receipt | Photo or email
[sparkles] AI extraction | Merchant, date, tax
[pie] Category | Meals · Client
[check-circle] Approval | Sarah K.
[calculator] Accounting | Synced to ledger`,
                                  visualData2: `Merchant | Corner Bistro
Amount | $84.60
Category | Meals & entertainment
GL code | 6420 · Client meals`,
                                  visualTitle: `Receipt to ledger`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-1t3pr56-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `xCmMepxrj`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(U, {
                                  bullets: `[file] Invoice capture and PO matching
[check-circle] Multi-step approvals with full context
[globe] ACH, wires and international payments`,
                                  description: `Invoices arrive by email, get matched to POs, route through approvals and pay out on time, in any currency.`,
                                  eyebrow: `Payments`,
                                  height: `100%`,
                                  id: `xCmMepxrj`,
                                  layoutId: `xCmMepxrj`,
                                  link: e[0],
                                  linkLabel: `Explore bill pay`,
                                  reverse: !1,
                                  sectionId: `payments`,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  tint: `teal`,
                                  title: `Pay vendors
*without the paperwork.*`,
                                  visual: `invoices`,
                                  visualData: `Northwind Logistics | INV-2041 | $8,920.00 | Oct 14
Pixel & Co. Agency | INV-0388 | $18,500.00 | Oct 15
Cloudbase | INV-7712 | $12,400.00 | Oct 12`,
                                  visualData2: `Jamie Lee | Requester | Submitted
Sarah Kim | Finance manager | Approved
Daniel Reyes | CFO | Pending
Accounts payable | Payment run | Waiting`,
                                  visualTitle: `Bills to pay`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-msh87m-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `wcl4lsjeH`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(U, {
                                  bullets: `[card] Unlimited virtual cards
[lock] Merchant, category and weekend locks
[receipt] Receipt reminders after every swipe`,
                                  description: `Issue physical and virtual cards in seconds, each with its own limit, merchant rules and owner.`,
                                  eyebrow: `Cards`,
                                  height: `100%`,
                                  id: `wcl4lsjeH`,
                                  layoutId: `wcl4lsjeH`,
                                  link: e[0],
                                  linkLabel: `Explore cards`,
                                  reverse: !0,
                                  sectionId: `cards`,
                                  style: { width: `100%` },
                                  theme: `subtle`,
                                  tint: `pink`,
                                  title: `Cards with
*controls built in.*`,
                                  visual: `cards`,
                                  visualData: `Marketing | •••• 4821 | $5,000 / mo | blue
Travel | •••• 1180 | $12,000 / mo | purple
Software | •••• 7302 | $3,000 / mo | ink`,
                                  visualData2: `Monthly limit | $5,000
Merchant lock | on
Weekend spend | off
Receipt reminders | on`,
                                  visualTitle: `Team cards`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-3boppo-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `aH2SH1imC`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(U, {
                                  bullets: `[chart] Real-time dashboards
[trend] Cash forecasts and runway
[sparkles] AI answers in plain English`,
                                  description: `Live revenue, spend, cash and burn in one place, with forecasts that update as money moves.`,
                                  eyebrow: `Intelligence`,
                                  height: `100%`,
                                  id: `aH2SH1imC`,
                                  layoutId: `aH2SH1imC`,
                                  link: e[0],
                                  linkLabel: `Explore intelligence`,
                                  reverse: !1,
                                  sectionId: `intelligence`,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  tint: `blue`,
                                  title: `Turn financial data
*into decisions.*`,
                                  visual: `intelligence`,
                                  visualData: `Revenue | $1.28M | +12.4% | 62,66,70,68,74,79,83,88,92,96,101,108
Spend | $842K | −8.4% | 70,74,72,80,78,84,86,82,80,79,76,74
Cash | $2.4M | +3.1% | 2.1,2.15,2.2,2.18,2.25,2.3,2.28,2.32,2.35,2.38,2.36,2.4
Burn | $186K | −6.2% | 220,214,210,205,200,198,195,192,190,188,187,186
Forecast | $2.9M | +21% | 2.2,2.25,2.3,2.32,2.36,2.4,2.48,2.56,2.64,2.72,2.8,2.9`,
                                  visualData2: `Runway | 26 months
Gross margin | 71%
DSO | 32 days`,
                                  visualTitle: `Company pulse`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-1vcj13h-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `ogvd4iMJm`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: { AMRe4xy9R: { link: e[1] }, DhCm5MdIf: { link: e[2] } },
                                children: /*#__PURE__*/ u(Y, {
                                  apps: `Ledgerly | Accounting
Paywave | Payroll
Peoplehub | HR
Corestack | ERP
Vaultic | Banking
Metricly | Analytics
Booksy | Accounting
Slackline | Messaging`,
                                  categories: `Accounting | Coded transactions sync to your ledger.
Payroll | Reimbursements run with payroll.
HR | New hires get cards on day one.
ERP | POs and entities stay aligned.
Banking | Live balances from every bank.
Analytics | Clean data for your BI tools.`,
                                  eyebrow: `Integrations`,
                                  height: `100%`,
                                  hubLabel: `Avvyren`,
                                  id: `ogvd4iMJm`,
                                  layoutId: `ogvd4iMJm`,
                                  link: e[0],
                                  linkLabel: `Browse all integrations`,
                                  sectionId: `integrations`,
                                  style: { width: `100%` },
                                  subtitle: `Two-way sync with accounting, payroll, HR, ERP and banking. Set up in minutes.`,
                                  theme: `subtle`,
                                  title: `Connect your entire
*finance stack.*`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(D, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ u(j, {
                            children: /*#__PURE__*/ u(k, {
                              className: `framer-ftzk43-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `RVdjuddAj`,
                              scopeId: `gJpUUBqef`,
                              children: /*#__PURE__*/ u(E, {
                                breakpoint: S,
                                overrides: {
                                  AMRe4xy9R: { primaryLink: e[2], secondaryLink: e[3] },
                                  DhCm5MdIf: { primaryLink: e[4], secondaryLink: e[5] },
                                },
                                children: /*#__PURE__*/ u(be, {
                                  description: `Bring spending, payments, and financial intelligence into one powerful platform.`,
                                  glow: !0,
                                  height: `100%`,
                                  id: `RVdjuddAj`,
                                  layoutId: `RVdjuddAj`,
                                  note: `Free to start · No credit check · Set up in minutes`,
                                  panelColor: `rgb(0, 0, 0)`,
                                  primaryLabel: `Get started →`,
                                  primaryLink: e[0],
                                  secondaryLabel: `Talk to sales`,
                                  secondaryLink: e[1],
                                  sectionId: `get-started`,
                                  showCards: !0,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  title: `One platform.
Total financial visibility.`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ u(j, {
                        children: /*#__PURE__*/ u(k, {
                          className: `framer-p60dpj-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `EEEqKS8QP`,
                          scopeId: `gJpUUBqef`,
                          children: /*#__PURE__*/ u(de, {
                            brand: `Avvyren`,
                            columns: `Product: Spend Management=/product, Corporate Cards=/product, Expenses=/product, Bill Pay=/product, Avvyren AI=/#ai
Solutions: Startups=/solutions, Mid-market=/solutions, Enterprise=/solutions, Pricing=/pricing
Resources: Customer stories=/#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=/about, Careers=/about#careers, Press=#, Security=/about#security, Contact=#`,
                            copyright: `© {year} Avvyren, Inc. All rights reserved.`,
                            disclaimer: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
                            height: `100%`,
                            id: `EEEqKS8QP`,
                            layoutId: `EEEqKS8QP`,
                            legalLinks: `Privacy=#, Terms=#, Cookies=#, Accessibility=#`,
                            socials: `LinkedIn=https://linkedin.com, X=https://x.com, Instagram=https://instagram.com, YouTube=https://youtube.com`,
                            style: { width: `100%` },
                            tagline: `Finance operations for teams that move fast.`,
                            theme: `dark`,
                            width: `100%`,
                          }),
                        }),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ u(`div`, { id: `overlay` }),
                ],
              }),
            })
          );
        }),
        [
          `.framer-0okGD.framer-1qz3in9, .framer-0okGD .framer-1qz3in9 { display: block; }`,
          `.framer-0okGD.framer-x5rroi { align-content: center; align-items: center; background-color: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
          `.framer-0okGD .framer-xfi7n8 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; padding: 0px; position: fixed; right: 0px; top: 0px; z-index: 10; }`,
          `.framer-0okGD .framer-1paqx1g-container, .framer-0okGD .framer-5eoq1n-container, .framer-0okGD .framer-w4iki2-container, .framer-0okGD .framer-j63c30-container, .framer-0okGD .framer-12pdjmd-container, .framer-0okGD .framer-1t3pr56-container, .framer-0okGD .framer-msh87m-container, .framer-0okGD .framer-3boppo-container, .framer-0okGD .framer-1vcj13h-container, .framer-0okGD .framer-ftzk43-container, .framer-0okGD .framer-p60dpj-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-0okGD .framer-18g9tc2 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; padding: 0px; position: sticky; top: 72px; width: 100%; z-index: 5; }`,
          `@media (min-width: 810px) and (max-width: 1439.98px) { .framer-0okGD.framer-x5rroi { width: 810px; }}`,
          `@media (max-width: 809.98px) { .framer-0okGD.framer-x5rroi { width: 390px; }}`,
        ],
        `framer-0okGD`
      )),
      ($.displayName = `Product`),
      ($.defaultProps = { height: 6843.5, width: 1440 }),
      oe($, [{ explicitInter: !0, fonts: [] }, ...ze, ...Be, ...Ve, ...He, ...Ue, ...We, ...Ge], {
        supportsExplicitInterCodegen: !0,
      }),
      (et = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramergJpUUBqef`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerColorSyntax: `true`,
              framerResponsiveScreen: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerScrollSections: `false`,
              framerIntrinsicHeight: `6843.5`,
              framerIntrinsicWidth: `1440`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"AMRe4xy9R":{"layout":["fixed","auto"]},"DhCm5MdIf":{"layout":["fixed","auto"]}}}`,
              framerAutoSizeImages: `true`,
              framerContractVersion: `1`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
tt();
export { et as __FramerMetadata__, $ as default, qe as queryParamNames };
//# sourceMappingURL=Zg6dgUSEYkcRiOrEep9PYMNrvSaTewP_GZCA2HUj7MI.Jlvp2NvX.mjs.map

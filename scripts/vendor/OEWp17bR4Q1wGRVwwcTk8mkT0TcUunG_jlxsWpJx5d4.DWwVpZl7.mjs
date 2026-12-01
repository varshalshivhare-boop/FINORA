import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  _ as r,
  b as i,
  c as a,
  j as o,
  l as s,
  o as c,
  p as l,
  s as u,
  w as d,
  y as f,
} from "./react.Dxe_2v0O.mjs";
import { N as p, S as m, a as h, n as g, r as _, t as v } from "./motion.Bjpni4f-.mjs";
import {
  C as y,
  G as b,
  J as x,
  O as S,
  U as C,
  V as w,
  W as T,
  Y as E,
  Z as D,
  _ as ee,
  a as O,
  d as k,
  f as A,
  h as j,
  m as M,
  n as N,
  q as P,
  r as F,
  t as I,
} from "./framer.CJxa5uZ9.mjs";
import {
  A as L,
  C as R,
  D as z,
  E as te,
  O as B,
  S as V,
  T as H,
  _ as ne,
  a as re,
  b as U,
  c as ie,
  d as W,
  f as ae,
  g as G,
  h as K,
  i as oe,
  k as se,
  l as ce,
  m as q,
  n as le,
  o as ue,
  p as de,
  r as fe,
  s as pe,
  t as me,
  u as J,
  v as he,
  w as ge,
  x as Y,
  y as X,
} from "./Navbar.CrgqlQ_K.mjs";
import { n as _e, r as ve } from "./augiA20Il.DtERoXmQ.mjs";
function ye(e) {
  let {
      theme: t = `light`,
      sectionId: n = `ai`,
      eyebrow: a = ``,
      title: o,
      description: l = ``,
      features: u = ``,
      ctaLabel: d = ``,
      ctaLink: h = `#`,
      assistantName: _ = `Ask Finance AI`,
      question: v = ``,
      analysisTitle: y = `AI Analysis`,
      analysis: b = ``,
      chart: x = ``,
      savingsLabel: S = ``,
      savingsValue: C = ``,
      actionLabel: w = `View details`,
      alert: T = ``,
      inputPlaceholder: E = `Ask anything about your finances…`,
      reverse: D = !1,
      style: ee,
    } = e,
    O = L(),
    k = i(null),
    A = p(k, { once: !0, margin: `0px 0px -25% 0px` }),
    [j, M] = r(O ? 4 : 0);
  f(() => {
    if (O) return M(4);
    if (!A) return;
    let e = [
      setTimeout(() => M(1), 300),
      setTimeout(() => M(2), 1e3),
      setTimeout(() => M(3), 2300),
      setTimeout(() => M(4), 3300),
    ];
    return () => e.forEach(clearTimeout);
  }, [A, O]);
  let N = B(u).map((e) => {
      let [t, n] = H(e);
      return { icon: te(t, `sparkles`), t: se(t), x: n || `` };
    }),
    P = B(x).map((e) => {
      let [t, n] = H(e);
      return { n: t, v: n || ``, p: parseFloat(String(n).replace(/[^\d.\-]/g, ``)) || 0 };
    }),
    F = Math.max(...P.map((e) => Math.abs(e.p)), 1),
    I = P.findIndex((e) => Math.abs(e.p) === F),
    R = (e, t = 0) =>
      O
        ? {}
        : {
            initial: { opacity: 0, y: 12, scale: 0.98 },
            animate: e ? { opacity: 1, y: 0, scale: 1 } : void 0,
            transition: { duration: 0.55, delay: t, ease: W },
          };
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: be,
    style: ee,
    className: `av-ai${D ? ` rev` : ``}`,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap av-ai-grid`,
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-ai-copy`,
          children: [
            a && /*#__PURE__*/ c(X, { children: /*#__PURE__*/ c(de, { text: a }) }),
            /*#__PURE__*/ c(ge, { text: o }),
            l &&
              /*#__PURE__*/ c(X, {
                delay: 0.1,
                children: /*#__PURE__*/ c(`p`, { className: `av-lead`, children: l }),
              }),
            N.length > 0 &&
              /*#__PURE__*/ c(X, {
                delay: 0.15,
                className: `av-ai-feats`,
                children: N.map((e, t) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      className: `av-ai-feat`,
                      children: [
                        /*#__PURE__*/ c(`i`, {
                          children: /*#__PURE__*/ c(G, { name: e.icon, size: 18 }),
                        }),
                        /*#__PURE__*/ s(`div`, {
                          children: [
                            /*#__PURE__*/ c(`strong`, { children: e.t }),
                            e.x && /*#__PURE__*/ c(`span`, { children: e.x }),
                          ],
                        }),
                      ],
                    },
                    t
                  )
                ),
              }),
            /*#__PURE__*/ c(X, {
              delay: 0.2,
              children: /*#__PURE__*/ c(ce, { label: d, href: h }),
            }),
          ],
        }),
        /*#__PURE__*/ c(X, {
          delay: 0.1,
          children: /*#__PURE__*/ s(`div`, {
            className: `av-ai-stage`,
            ref: k,
            "data-av-theme": `light`,
            children: [
              T &&
                /*#__PURE__*/ s(m.div, {
                  className: `av-ai-alert`,
                  ...(O
                    ? {}
                    : {
                        initial: { opacity: 0, y: -10 },
                        animate: A ? { opacity: 1, y: 0 } : void 0,
                        transition: { duration: 0.6, delay: 3.8, ease: ae },
                      }),
                  children: [/*#__PURE__*/ c(`i`, {}), T],
                }),
              /*#__PURE__*/ s(`div`, {
                className: `av-ai-chat`,
                role: `img`,
                "aria-label": `${_}: ${v} — ${b} ${S} ${C}`,
                children: [
                  /*#__PURE__*/ s(`div`, {
                    className: `av-ai-hd`,
                    children: [
                      /*#__PURE__*/ c(`span`, {
                        className: `av-ai-orb`,
                        children: /*#__PURE__*/ c(G, { name: `sparkles`, size: 16 }),
                      }),
                      _,
                      /*#__PURE__*/ s(`span`, {
                        className: `l`,
                        children: [
                          /*#__PURE__*/ c(`span`, { className: `av-dot live` }),
                          `Live data`,
                        ],
                      }),
                    ],
                  }),
                  /*#__PURE__*/ s(`div`, {
                    className: `av-ai-body`,
                    children: [
                      v &&
                        /*#__PURE__*/ c(m.div, { className: `av-ai-q`, ...R(j >= 1), children: v }),
                      /*#__PURE__*/ c(g, {
                        initial: !1,
                        children:
                          j === 2 &&
                          /*#__PURE__*/ s(
                            m.div,
                            {
                              className: `av-ai-typing`,
                              initial: { opacity: 0, y: 8 },
                              animate: { opacity: 1, y: 0 },
                              exit: {
                                opacity: 0,
                                height: 0,
                                paddingTop: 0,
                                paddingBottom: 0,
                                marginTop: -14,
                              },
                              transition: { duration: 0.3 },
                              children: [
                                /*#__PURE__*/ s(`span`, {
                                  className: `av-typing`,
                                  children: [
                                    /*#__PURE__*/ c(`i`, {}),
                                    /*#__PURE__*/ c(`i`, {}),
                                    /*#__PURE__*/ c(`i`, {}),
                                  ],
                                }),
                                `Analyzing 2,418 transactions…`,
                              ],
                            },
                            `t`
                          ),
                      }),
                      j >= 3 &&
                        /*#__PURE__*/ s(m.div, {
                          className: `av-ai-ans`,
                          ...R(!0),
                          children: [
                            /*#__PURE__*/ s(`h5`, {
                              children: [/*#__PURE__*/ c(G, { name: `sparkles`, size: 13 }), y],
                            }),
                            /*#__PURE__*/ c(`p`, { children: b }),
                            P.length > 0 &&
                              /*#__PURE__*/ c(`div`, {
                                className: `av-ai-bars`,
                                children: P.map((e, t) =>
                                  /*#__PURE__*/ s(
                                    `div`,
                                    {
                                      className: `av-ai-bar${t === I ? ` hi` : ``}`,
                                      children: [
                                        /*#__PURE__*/ c(`span`, { children: e.n }),
                                        /*#__PURE__*/ c(`span`, {
                                          className: `tr`,
                                          children: /*#__PURE__*/ c(m.i, {
                                            style: {
                                              width: `${Math.max(6, (Math.abs(e.p) / F) * 100)}%`,
                                            },
                                            initial: !O && { scaleX: 0 },
                                            animate: { scaleX: 1 },
                                            transition: {
                                              duration: 0.9,
                                              delay: 0.25 + t * 0.08,
                                              ease: W,
                                            },
                                          }),
                                        }),
                                        /*#__PURE__*/ c(`b`, { children: e.v }),
                                      ],
                                    },
                                    t
                                  )
                                ),
                              }),
                          ],
                        }),
                      j >= 4 &&
                        (C || S) &&
                        /*#__PURE__*/ s(m.div, {
                          className: `av-ai-ins`,
                          ...R(!0),
                          children: [
                            /*#__PURE__*/ c(`span`, {
                              className: `ic`,
                              children: /*#__PURE__*/ c(G, { name: `trend`, size: 18 }),
                            }),
                            /*#__PURE__*/ s(`div`, {
                              children: [
                                /*#__PURE__*/ c(`small`, { children: S }),
                                /*#__PURE__*/ c(`strong`, { children: C }),
                              ],
                            }),
                            w &&
                              /*#__PURE__*/ s(`a`, {
                                href: `#`,
                                onClick: (e) => e.preventDefault(),
                                tabIndex: -1,
                                children: [
                                  w,
                                  /*#__PURE__*/ c(G, { name: `arrow-right`, size: 14 }),
                                ],
                              }),
                          ],
                        }),
                    ],
                  }),
                  /*#__PURE__*/ s(`div`, {
                    className: `av-ai-in`,
                    "aria-hidden": `true`,
                    children: [
                      /*#__PURE__*/ c(G, { name: `sparkles`, size: 16 }),
                      /*#__PURE__*/ c(`span`, { children: E }),
                      /*#__PURE__*/ c(`b`, {
                        children: /*#__PURE__*/ c(G, { name: `arrow-right`, size: 16 }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
var be;
function xe() {
  return (xe = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (be = `
.av-ai-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:72px;align-items:center}
.av-ai.rev .av-ai-copy{order:2}
.av-ai-copy{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.av-ai-feats{display:grid;gap:4px;margin:12px 0 16px;width:100%}
.av-ai-feat{display:grid;grid-template-columns:40px 1fr;gap:14px;align-items:start;padding:14px 0;border-top:1px solid var(--line)}
.av-ai-feat:last-child{border-bottom:1px solid var(--line)}
.av-ai-feat i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--card);color:var(--text)}
.av-ai-feat strong{display:block;font-family:"Switzer",sans-serif;font-weight:500;font-size:17px;color:var(--text);line-height:1.3}
.av-ai-feat span{display:block;font-size:14px;line-height:1.5;color:var(--text2);margin-top:2px}
.av-ai-stage{position:relative;border-radius:32px;padding:48px;background:radial-gradient(80% 70% at 100% 0%,rgba(121,82,246,.28),transparent 60%),radial-gradient(70% 70% at 0% 100%,rgba(6,102,235,.22),transparent 60%),var(--card);overflow:hidden}
.av-ai-chat{position:relative;border-radius:24px;background:#fff;color:${Y.text};box-shadow:0 16px 64px rgba(0,0,0,.12),0 0 0 1px rgba(0,0,0,.04);overflow:hidden}
.av-ai-hd{display:flex;align-items:center;gap:10px;height:60px;padding:0 20px;border-bottom:1px solid ${Y.subtle};font-weight:600;font-size:15px}
.av-ai-orb{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,${Y.purple},${Y.blue})}
.av-ai-hd span.l{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:${Y.muted}}
.av-ai-body{display:flex;flex-direction:column;gap:14px;padding:20px;min-height:470px}
.av-ai-q{align-self:flex-end;max-width:78%;padding:12px 16px;border-radius:18px 18px 4px 18px;background:${Y.ink};color:#fff;font-size:14.5px;line-height:1.45}
.av-ai-typing{align-self:flex-start;display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:18px;background:${Y.subtle};color:${Y.text2};font-size:13px}
.av-ai-ans{align-self:stretch;border-radius:18px;background:${Y.subtle};padding:16px}
.av-ai-ans h5{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:${Y.purple}}
.av-ai-ans p{font-size:14.5px;line-height:1.5;color:${Y.text};margin-top:8px}
.av-ai-bars{display:grid;gap:9px;margin-top:14px}
.av-ai-bar{display:grid;grid-template-columns:84px 1fr 48px;gap:10px;align-items:center;font-size:12.5px;color:${Y.text2}}
.av-ai-bar .tr{height:10px;border-radius:9999px;background:#fff;overflow:hidden}
.av-ai-bar .tr i{display:block;height:100%;border-radius:inherit;background:${Y.strong};transform-origin:left}
.av-ai-bar.hi .tr i{background:linear-gradient(90deg,${Y.purple},${Y.blue})}
.av-ai-bar.hi{color:${Y.text};font-weight:600}
.av-ai-bar b{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.av-ai-bar.hi b{color:${Y.purple}}
.av-ai-ins{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(9,190,103,.12),rgba(0,161,122,.08));box-shadow:inset 0 0 0 1px rgba(9,190,103,.25)}
.av-ai-ins .ic{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:${Y.green};color:#fff;flex-shrink:0}
.av-ai-ins small{display:block;font-size:12px;color:#05874A;font-weight:600}
.av-ai-ins strong{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;color:${Y.text}}
.av-ai-ins a{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 16px;border-radius:9999px;background:${Y.ink};color:#fff;font-size:13px;font-weight:600}
.av-ai-in{display:flex;align-items:center;gap:10px;margin:0 20px 20px;height:48px;padding:0 6px 0 16px;border-radius:9999px;background:${Y.subtle};color:${Y.muted};font-size:14px}
.av-ai-in span{flex:1}
.av-ai-in b{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:${Y.ink};color:#fff}
.av-ai-alert{position:absolute;z-index:2;left:20px;top:18px;display:flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:9999px;background:#fff;color:${Y.text};font-size:13px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.12)}
.av-ai-alert i{width:8px;height:8px;border-radius:50%;background:${Y.orange}}
@container (max-width: 1000px){.av-ai-grid{grid-template-columns:1fr;gap:48px}.av-ai.rev .av-ai-copy{order:0}.av-ai-stage{padding:56px 32px 32px}}
@container (max-width: 700px){.av-ai-stage{padding:56px 12px 12px;border-radius:24px}.av-ai-body{padding:16px;min-height:0}.av-ai-in{margin:0 16px 16px}.av-ai-bar{grid-template-columns:70px 1fr 42px}.av-ai-alert{left:12px}}
`),
      j(ye, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `ai` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Avvyren AI` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Let AI handle
*the busywork.*`,
          description: `\\n = line break · *text* = muted`,
        },
        description: {
          type: F.String,
          title: `Copy`,
          displayTextArea: !0,
          defaultValue: `Automate routine finance tasks, surface unusual spending, and get answers without digging through spreadsheets.`,
        },
        features: {
          type: F.String,
          title: `Features`,
          displayTextArea: !0,
          description: `One per line: Title | Text. Optional [icon] prefix.`,
          defaultValue: `[receipt] Auto-categorize every expense | Receipts matched, coded and synced in seconds.
[alert] Catch unusual spend | Duplicate charges and out-of-policy spend flagged instantly.
[sparkles] Ask in plain English | Answers from your live financial data, not last month's export.`,
        },
        ctaLabel: { type: F.String, title: `Button`, defaultValue: `Explore Avvyren AI →` },
        ctaLink: { type: F.Link, title: `Button link`, defaultValue: `#` },
        assistantName: { type: F.String, title: `Assistant`, defaultValue: `Ask Finance AI` },
        question: {
          type: F.String,
          title: `Question`,
          displayTextArea: !0,
          defaultValue: `Why did our spending increase this month?`,
        },
        analysisTitle: { type: F.String, title: `Answer label`, defaultValue: `AI Analysis` },
        analysis: {
          type: F.String,
          title: `Answer`,
          displayTextArea: !0,
          defaultValue: `Travel spending increased 18%, primarily due to 14 new bookings for the Q4 sales kickoff.`,
        },
        chart: {
          type: F.String,
          title: `Chart`,
          displayTextArea: !0,
          description: `One per line: Category | Change. The largest is highlighted.`,
          defaultValue: `Travel | +18%
Software | +6%
Marketing | +4%
Office | -2%`,
        },
        savingsLabel: { type: F.String, title: `Insight label`, defaultValue: `Potential savings` },
        savingsValue: { type: F.String, title: `Insight value`, defaultValue: `$8,420 / month` },
        actionLabel: { type: F.String, title: `Insight button`, defaultValue: `View details` },
        alert: {
          type: F.String,
          title: `Alert chip`,
          defaultValue: `Unusual spend · Brightads $4,500`,
        },
        inputPlaceholder: {
          type: F.String,
          title: `Input text`,
          defaultValue: `Ask anything about your finances…`,
        },
        reverse: { type: F.Boolean, title: `Visual left`, defaultValue: !1 },
      }));
  }))();
}
function Se(e) {
  return B(e).map((e, t) => {
    let [n, r, i] = H(e);
    return { name: n, label: r || ``, value: Le(r), color: i || Q[t % Q.length] };
  });
}
function Ce(e) {
  return B(e).map((e) => {
    let [t = ``, n = ``, r = ``, i = ``] = H(e);
    return { a: t, b: n, c: r, d: i };
  });
}
function Z({ play: e, i: t = 0, className: n, children: r, style: i }) {
  return L()
    ? /*#__PURE__*/ c(`div`, { className: n, style: i, children: r })
    : /*#__PURE__*/ c(m.div, {
        className: n,
        style: i,
        initial: { opacity: 0, y: 18, scale: 0.98 },
        animate: e ? { opacity: 1, y: 0, scale: 1 } : void 0,
        transition: { duration: 0.8, delay: 0.15 + t * 0.09, ease: W },
        children: r,
      });
}
function we({ data: e, play: t, delay: n = 0.5, color: r = Y.blue, height: i = 120, id: o = `a` }) {
  let l = L(),
    u = i,
    d = (e.length > 1 ? e : [3, 5, 4, 6]).slice(0, 24),
    f = Math.max(...d),
    p = Math.min(...d),
    h = d.map((e, t) => [(t / (d.length - 1)) * 600, u - 8 - ((e - p) / (f - p || 1)) * (u - 24)]),
    g = `M${h[0][0]},${h[0][1]}`;
  for (let e = 0; e < h.length - 1; e++) {
    let [t, n] = h[Math.max(0, e - 1)],
      [r, i] = h[e],
      [a, o] = h[e + 1],
      [s, c] = h[Math.min(h.length - 1, e + 2)];
    g += ` C${r + (a - t) / 6},${i + (o - n) / 6} ${a - (s - r) / 6},${o - (c - i) / 6} ${a},${o}`;
  }
  let _ = `${g} L600,${u} L0,${u} Z`,
    v = h[h.length - 1],
    y = `av-ag-${o}`;
  return /*#__PURE__*/ s(`svg`, {
    className: `av-d-chart`,
    viewBox: `0 0 600 ${u}`,
    preserveAspectRatio: `none`,
    "aria-hidden": `true`,
    style: { aspectRatio: `600/${u}` },
    children: [
      /*#__PURE__*/ c(`defs`, {
        children: /*#__PURE__*/ s(`linearGradient`, {
          id: y,
          x1: `0`,
          x2: `0`,
          y1: `0`,
          y2: `1`,
          children: [
            /*#__PURE__*/ c(`stop`, { offset: `0`, stopColor: r, stopOpacity: `.18` }),
            /*#__PURE__*/ c(`stop`, { offset: `1`, stopColor: r, stopOpacity: `0` }),
          ],
        }),
      }),
      [0.25, 0.5, 0.75].map((e) =>
        /*#__PURE__*/ c(
          `line`,
          {
            x1: `0`,
            x2: 600,
            y1: u * e,
            y2: u * e,
            stroke: Y.line,
            strokeDasharray: `3 5`,
            vectorEffect: `non-scaling-stroke`,
          },
          e
        )
      ),
      l
        ? /*#__PURE__*/ s(a, {
            children: [
              /*#__PURE__*/ c(`path`, { d: _, fill: `url(#${y})` }),
              /*#__PURE__*/ c(`path`, {
                d: g,
                fill: `none`,
                stroke: r,
                strokeWidth: `2.5`,
                vectorEffect: `non-scaling-stroke`,
                strokeLinecap: `round`,
              }),
            ],
          })
        : /*#__PURE__*/ s(a, {
            children: [
              /*#__PURE__*/ c(m.path, {
                d: _,
                fill: `url(#${y})`,
                initial: { opacity: 0 },
                animate: t ? { opacity: 1 } : void 0,
                transition: { duration: 1, delay: n + 0.9 },
              }),
              /*#__PURE__*/ c(m.path, {
                d: g,
                fill: `none`,
                stroke: r,
                strokeWidth: `2.5`,
                vectorEffect: `non-scaling-stroke`,
                strokeLinecap: `round`,
                initial: { pathLength: 0 },
                animate: t ? { pathLength: 1 } : void 0,
                transition: { duration: 1.6, delay: n, ease: [0.45, 0, 0.2, 1] },
              }),
            ],
          }),
      /*#__PURE__*/ c(m.circle, {
        cx: v[0],
        cy: v[1],
        r: `5`,
        fill: `#fff`,
        stroke: r,
        strokeWidth: `2.5`,
        vectorEffect: `non-scaling-stroke`,
        initial: !l && { opacity: 0 },
        animate: t || l ? { opacity: 1 } : void 0,
        transition: { delay: n + 1.5 },
      }),
    ],
  });
}
function Te({ play: e, i: t = 0, className: n, style: r, axis: i = `y`, base: a = 0.4 }) {
  if (L()) return /*#__PURE__*/ c(`i`, { className: n, style: r });
  let o = i === `y` ? { scaleY: 0 } : { scaleX: 0 },
    s = i === `y` ? { scaleY: 1 } : { scaleX: 1 };
  return /*#__PURE__*/ c(m.i, {
    className: n,
    style: r,
    initial: o,
    animate: e ? s : void 0,
    transition: { duration: 0.9, delay: a + t * 0.05, ease: W },
  });
}
function Ee({ play: e, i: t = 0, className: n, children: r }) {
  return L()
    ? /*#__PURE__*/ c(`div`, { className: n, children: r })
    : /*#__PURE__*/ c(m.div, {
        className: n,
        initial: { opacity: 0, x: -18 },
        animate: e ? { opacity: 1, x: 0 } : void 0,
        transition: { duration: 0.7, delay: 0.9 + t * 0.12, ease: W },
        children: r,
      });
}
function De({
  active: e = 0,
  workspace: t = `Northstar Inc.`,
  cash: n = `$2.4M`,
  cashLabel: r = `Cash position`,
  badge: i = `18`,
  children: a,
  style: o,
  className: l = ``,
}) {
  return /*#__PURE__*/ s(`div`, {
    className: `av-dash ${l}`,
    style: o,
    role: `img`,
    "aria-label": `${t} finance dashboard preview`,
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-d-top`,
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `av-d-ws`,
            children: [
              /*#__PURE__*/ c(ne, { size: 26, tile: Y.ink, fg: `#fff` }),
              /*#__PURE__*/ c(`span`, { children: t }),
              /*#__PURE__*/ c(G, { name: `chevron-down`, size: 14 }),
            ],
          }),
          /*#__PURE__*/ s(`div`, {
            className: `av-d-search`,
            children: [
              /*#__PURE__*/ c(G, { name: `search`, size: 15 }),
              `Search transactions, cards, people…`,
            ],
          }),
          /*#__PURE__*/ s(`div`, {
            className: `av-d-tr`,
            children: [
              /*#__PURE__*/ s(`span`, {
                className: `av-d-ib`,
                children: [
                  /*#__PURE__*/ c(G, { name: `bell`, size: 16 }),
                  /*#__PURE__*/ c(`i`, {}),
                ],
              }),
              /*#__PURE__*/ c(`span`, { className: `av-d-av`, children: `AM` }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ s(`nav`, {
        className: `av-d-side`,
        "aria-hidden": `true`,
        children: [
          ze.map((t, n) =>
            /*#__PURE__*/ s(
              `span`,
              {
                className: `av-d-nav${n === e ? ` on` : ``}`,
                children: [
                  /*#__PURE__*/ c(G, { name: Be[n], size: 16 }),
                  t,
                  t === `Expenses` && i ? /*#__PURE__*/ c(`b`, { children: i }) : null,
                ],
              },
              t
            )
          ),
          /*#__PURE__*/ s(`div`, {
            className: `av-d-sfoot`,
            children: [
              /*#__PURE__*/ c(`span`, { children: r }),
              /*#__PURE__*/ c(`strong`, { children: n }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ c(`div`, { className: `av-d-main`, children: a }),
    ],
  });
}
function Oe({ d: e, play: t, rows: n = 4 }) {
  let r = Se(e.categories),
    i = r.reduce((e, t) => e + t.value, 0) || 1,
    o = Ce(e.transactions).slice(0, n),
    l = /↑|\+/.test(e.delta);
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-d-hd`,
        children: [
          /*#__PURE__*/ s(`div`, {
            children: [
              /*#__PURE__*/ c(`h4`, { children: e.greeting }),
              /*#__PURE__*/ c(`p`, { children: `Here's where your money is going.` }),
            ],
          }),
          /*#__PURE__*/ s(`span`, {
            className: `av-d-pill`,
            children: [e.period, /*#__PURE__*/ c(G, { name: `chevron-down`, size: 13 })],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `av-d-grid`,
        children: [
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 0,
            className: `av-d-c s8`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `wallet`, size: 15 }), e.totalLabel],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-row`,
                style: { marginTop: 6 },
                children: [
                  /*#__PURE__*/ c(`span`, {
                    className: `av-d-v xl`,
                    style: { marginTop: 0 },
                    children: /*#__PURE__*/ c(J, {
                      value: e.total,
                      start: t,
                      delay: 0.4,
                      duration: 1.8,
                    }),
                  }),
                  e.delta &&
                    /*#__PURE__*/ c(`span`, {
                      className: `av-d-chip${l ? ` neg` : ``}`,
                      children: e.delta,
                    }),
                ],
              }),
              /*#__PURE__*/ c(we, { data: Re(e.trend), play: t, id: `ov`, height: 110 }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 1,
            className: `av-d-c s4 wide-sm`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `bank`, size: 15 }), e.cashLabel],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-v`,
                children: /*#__PURE__*/ c(J, { value: e.cash, start: t, delay: 0.5 }),
              }),
              /*#__PURE__*/ c(`div`, { className: `av-d-sub`, children: e.cashNote }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-bars`,
                children: [42, 55, 48, 62, 58, 70, 66, 84].map((e, n) =>
                  /*#__PURE__*/ c(
                    Te,
                    {
                      play: t,
                      i: n,
                      className: n === 7 ? `on` : ``,
                      style: { height: `${e}%` },
                      base: 0.6,
                    },
                    n
                  )
                ),
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 2,
            className: `av-d-c s4`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `card`, size: 15 }), e.cardsLabel],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-v`,
                children: /*#__PURE__*/ c(J, { value: e.cards, start: t, delay: 0.6 }),
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-sub`,
                style: { display: `flex`, alignItems: `center`, gap: 6 },
                children: [/*#__PURE__*/ c(`span`, { className: `av-dot` }), e.cardsNote],
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 3,
            className: `av-d-c s4`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `receipt`, size: 15 }), e.expensesLabel],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-v`,
                children: /*#__PURE__*/ c(J, { value: e.expenses, start: t, delay: 0.7 }),
              }),
              /*#__PURE__*/ c(`div`, { className: `av-d-sub`, children: e.expensesNote }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 4,
            className: `av-d-c s4 wide-sm`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [
                  /*#__PURE__*/ c(G, { name: `check-circle`, size: 15 }),
                  e.approvalsLabel,
                ],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-row`,
                style: { marginTop: 6, justifyContent: `space-between` },
                children: [
                  /*#__PURE__*/ c(`span`, {
                    className: `av-d-v`,
                    style: { marginTop: 0 },
                    children: /*#__PURE__*/ c(J, { value: e.approvals, start: t, delay: 0.8 }),
                  }),
                  /*#__PURE__*/ c(`span`, {
                    className: `av-d-avs`,
                    style: { marginTop: 0 },
                    children: [`JL`, `SK`, `RM`].map((e, t) =>
                      /*#__PURE__*/ c(`i`, { style: { background: Q[t + 1] }, children: e }, e)
                    ),
                  }),
                ],
              }),
              /*#__PURE__*/ c(`div`, { className: `av-d-sub`, children: e.approvalsNote }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 5,
            className: `av-d-c s5`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `pie`, size: 15 }), e.categoryTitle],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-seg`,
                children: r.map((e, n) =>
                  /*#__PURE__*/ c(
                    Te,
                    {
                      play: t,
                      i: n,
                      axis: `x`,
                      base: 0.8,
                      style: { width: `${(e.value / i) * 100}%`, background: e.color },
                    },
                    n
                  )
                ),
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-leg`,
                children: r.map((e, t) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      children: [
                        /*#__PURE__*/ c(`i`, { style: { background: e.color } }),
                        e.name,
                        /*#__PURE__*/ c(`b`, { children: e.label }),
                      ],
                    },
                    t
                  )
                ),
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 6,
            className: `av-d-c s7`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                style: { justifyContent: `space-between` },
                children: [
                  /*#__PURE__*/ s(`span`, {
                    style: { display: `flex`, alignItems: `center`, gap: 6 },
                    children: [/*#__PURE__*/ c(G, { name: `refresh`, size: 15 }), e.txTitle],
                  }),
                  /*#__PURE__*/ c(`span`, {
                    style: { color: Y.blue, fontSize: 12 },
                    children: `View all`,
                  }),
                ],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-tx`,
                children: o.map((e, n) =>
                  /*#__PURE__*/ s(
                    Ee,
                    {
                      play: t,
                      i: n,
                      className: `av-d-txr`,
                      children: [
                        /*#__PURE__*/ c(`span`, {
                          className: `av-d-mi`,
                          style: { background: Ie(e.a) },
                          children: Fe(e.a),
                        }),
                        /*#__PURE__*/ s(`span`, {
                          className: `av-d-txn`,
                          children: [
                            /*#__PURE__*/ c(`strong`, { children: e.a }),
                            /*#__PURE__*/ c(`span`, { children: e.b }),
                          ],
                        }),
                        /*#__PURE__*/ c(`span`, { className: `av-d-amt`, children: e.c }),
                        /*#__PURE__*/ c(`span`, { className: `av-d-st ${Pe(e.d)}`, children: e.d }),
                      ],
                    },
                    n
                  )
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ke({ d: e, play: t }) {
  let n = Re(e.values),
    r = H(String(e.months).replace(/,/g, `|`)),
    i = Math.max(...n, 1),
    o = n.indexOf(Math.max(...n)),
    l = Ce(e.budgets),
    u = Se(e.merchants);
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-d-hd`,
        children: [
          /*#__PURE__*/ s(`div`, {
            children: [
              /*#__PURE__*/ c(`h4`, { children: e.title }),
              /*#__PURE__*/ c(`p`, { children: `Budgets, categories and top merchants.` }),
            ],
          }),
          /*#__PURE__*/ s(`span`, {
            className: `av-d-pill`,
            children: [`Last 12 months`, /*#__PURE__*/ c(G, { name: `chevron-down`, size: 13 })],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `av-d-grid`,
        children: [
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 0,
            className: `av-d-c s8`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `chart`, size: 15 }), `Monthly spend`],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-row`,
                style: { marginTop: 6 },
                children: [
                  /*#__PURE__*/ c(`span`, {
                    className: `av-d-v xl`,
                    style: { marginTop: 0 },
                    children: /*#__PURE__*/ c(J, { value: e.total, start: t, delay: 0.2 }),
                  }),
                  /*#__PURE__*/ c(`span`, { className: `av-d-chip`, children: e.delta }),
                ],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-cols`,
                children: n.map((e, n) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      className: n === o ? `on` : ``,
                      children: [
                        /*#__PURE__*/ c(Te, {
                          play: t,
                          i: n,
                          base: 0.2,
                          style: { height: `${(e / i) * 100}%` },
                        }),
                        /*#__PURE__*/ c(`span`, { children: (r[n] || ``).slice(0, 3) }),
                      ],
                    },
                    n
                  )
                ),
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 1,
            className: `av-d-c s4 wide-sm`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `trend`, size: 15 }), `Top merchants`],
              }),
              /*#__PURE__*/ c(`div`, {
                style: { marginTop: 8 },
                children: u.map((e, t) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      className: `av-d-ln`,
                      style: t === 0 ? { borderTop: 0 } : void 0,
                      children: [
                        /*#__PURE__*/ s(`span`, {
                          style: { display: `flex`, alignItems: `center`, gap: 8 },
                          children: [
                            /*#__PURE__*/ c(`span`, {
                              className: `av-d-mi`,
                              style: {
                                width: 24,
                                height: 24,
                                borderRadius: 7,
                                fontSize: 10,
                                background: Ie(e.name),
                              },
                              children: Fe(e.name),
                            }),
                            e.name,
                          ],
                        }),
                        /*#__PURE__*/ c(`b`, { children: e.label }),
                      ],
                    },
                    t
                  )
                ),
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 2,
            className: `av-d-c s12`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `pie`, size: 15 }), `Budgets this month`],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-bud`,
                style: { gridTemplateColumns: `repeat(auto-fit,minmax(180px,1fr))`, columnGap: 24 },
                children: l.map((e, n) => {
                  let r = Math.min(100, Le(e.c));
                  return /*#__PURE__*/ s(
                    `div`,
                    {
                      children: [
                        /*#__PURE__*/ s(`div`, {
                          className: `t`,
                          children: [e.a, /*#__PURE__*/ c(`b`, { children: e.b })],
                        }),
                        /*#__PURE__*/ c(`div`, {
                          className: `av-d-prog`,
                          children: /*#__PURE__*/ c(Te, {
                            play: t,
                            i: n,
                            axis: `x`,
                            base: 0.5,
                            style: { width: `${r}%`, background: r >= 90 ? Y.orange : Q[n % 6] },
                          }),
                        }),
                        /*#__PURE__*/ s(`div`, {
                          className: `av-d-sub`,
                          children: [r, `% of budget used`],
                        }),
                      ],
                    },
                    n
                  );
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ae({ d: e, play: t }) {
  let n = Ce(e.rows),
    [r, i, o] = H(e.receipt);
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-d-hd`,
        children: [
          /*#__PURE__*/ s(`div`, {
            children: [
              /*#__PURE__*/ c(`h4`, { children: e.title }),
              /*#__PURE__*/ c(`p`, {
                children: `Receipts captured, categorized and routed automatically.`,
              }),
            ],
          }),
          /*#__PURE__*/ s(`span`, {
            className: `av-d-pill`,
            children: [/*#__PURE__*/ c(G, { name: `receipt`, size: 13 }), `New expense`],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `av-d-grid`,
        children: [
          [
            [`Submitted`, e.submitted, `receipt`],
            [`Reimbursed`, e.reimbursed, `check-circle`],
            [`Missing receipts`, e.missing, `alert`],
          ].map(([e, n, r], i) =>
            /*#__PURE__*/ s(
              Z,
              {
                play: t,
                i,
                className: `av-d-c s4${i === 2 ? ` wide-sm` : ``}`,
                children: [
                  /*#__PURE__*/ s(`div`, {
                    className: `av-d-l`,
                    children: [/*#__PURE__*/ c(G, { name: r, size: 15 }), e],
                  }),
                  /*#__PURE__*/ c(`div`, {
                    className: `av-d-v`,
                    children: /*#__PURE__*/ c(J, { value: n, start: t, delay: 0.2 + i * 0.1 }),
                  }),
                ],
              },
              e
            )
          ),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 3,
            className: `av-d-c s8`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `users`, size: 15 }), `Team expenses`],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-tx`,
                children: n.map((e, n) =>
                  /*#__PURE__*/ s(
                    Ee,
                    {
                      play: t,
                      i: n - 3,
                      className: `av-d-txr`,
                      children: [
                        /*#__PURE__*/ c(`span`, {
                          className: `av-d-mi`,
                          style: { background: Ie(e.a), borderRadius: `50%` },
                          children: Fe(e.a),
                        }),
                        /*#__PURE__*/ s(`span`, {
                          className: `av-d-txn`,
                          children: [
                            /*#__PURE__*/ c(`strong`, { children: e.b.split(`·`)[0] }),
                            /*#__PURE__*/ s(`span`, {
                              children: [e.a, ` · `, e.b.split(`·`)[1] || ``],
                            }),
                          ],
                        }),
                        /*#__PURE__*/ c(`span`, { className: `av-d-amt`, children: e.c }),
                        /*#__PURE__*/ c(`span`, { className: `av-d-st ${Pe(e.d)}`, children: e.d }),
                      ],
                    },
                    n
                  )
                ),
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 4,
            className: `av-d-c s4 wide-sm`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `sparkles`, size: 15 }), `Receipt captured`],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-rc`,
                children: [
                  /*#__PURE__*/ c(`div`, {
                    className: `av-d-rcimg`,
                    children: Array.from({ length: 8 }).map((e, t) => /*#__PURE__*/ c(`i`, {}, t)),
                  }),
                  /*#__PURE__*/ s(`div`, {
                    style: { minWidth: 0 },
                    children: [
                      /*#__PURE__*/ c(`div`, {
                        style: { fontWeight: 600, fontSize: 14 },
                        children: r,
                      }),
                      /*#__PURE__*/ c(`div`, {
                        className: `av-d-sub`,
                        style: { marginTop: 2 },
                        children: i,
                      }),
                      /*#__PURE__*/ c(`div`, {
                        style: { fontWeight: 600, fontSize: 18, marginTop: 4 },
                        children: o,
                      }),
                    ],
                  }),
                ],
              }),
              /*#__PURE__*/ c(`div`, {
                style: { display: `grid`, gap: 8, marginTop: 12 },
                children: [
                  `Category detected`,
                  `Matched to card •• 4821`,
                  `Within travel policy`,
                ].map((e, t) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      className: `av-d-ai`,
                      style: { color: t === 0 ? Y.purple : `#05874A` },
                      children: [
                        /*#__PURE__*/ c(G, {
                          name: t === 0 ? `sparkles` : `check`,
                          size: 13,
                          stroke: 2.2,
                        }),
                        e,
                      ],
                    },
                    e
                  )
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function je({ d: e, play: t }) {
  let n = Ce(e.bills);
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-d-hd`,
        children: [
          /*#__PURE__*/ s(`div`, {
            children: [
              /*#__PURE__*/ c(`h4`, { children: e.title }),
              /*#__PURE__*/ c(`p`, {
                children: `Invoices in, approvals routed, vendors paid on time.`,
              }),
            ],
          }),
          /*#__PURE__*/ s(`span`, {
            className: `av-d-pill`,
            children: [/*#__PURE__*/ c(G, { name: `file`, size: 13 }), `Upload invoice`],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `av-d-grid`,
        children: [
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 0,
            className: `av-d-c s8`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `file`, size: 15 }), `Upcoming bills`],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-tbl`,
                children: [
                  /*#__PURE__*/ s(`div`, {
                    className: `h`,
                    children: [
                      /*#__PURE__*/ c(`span`, { children: `Vendor` }),
                      /*#__PURE__*/ c(`span`, { children: `Due` }),
                      /*#__PURE__*/ c(`span`, { children: `Amount` }),
                      /*#__PURE__*/ c(`span`, { children: `Status` }),
                    ],
                  }),
                  n.map((e, n) =>
                    /*#__PURE__*/ s(
                      Ee,
                      {
                        play: t,
                        i: n - 4,
                        className: ``,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `n`,
                            children: [
                              /*#__PURE__*/ c(`i`, {
                                style: { background: Ie(e.a) },
                                children: Fe(e.a),
                              }),
                              /*#__PURE__*/ c(`span`, { children: e.a }),
                            ],
                          }),
                          /*#__PURE__*/ c(`span`, { style: { color: Y.text2 }, children: e.b }),
                          /*#__PURE__*/ c(`span`, { className: `av-d-amt`, children: e.c }),
                          /*#__PURE__*/ c(`span`, {
                            className: `av-d-st ${Pe(e.d)}`,
                            children: e.d,
                          }),
                        ],
                      },
                      n
                    )
                  ),
                ],
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 1,
            className: `av-d-c s4 wide-sm`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                children: [/*#__PURE__*/ c(G, { name: `send`, size: 15 }), `Due this week`],
              }),
              /*#__PURE__*/ c(`div`, {
                className: `av-d-v xl`,
                children: /*#__PURE__*/ c(J, { value: e.due, start: t, delay: 0.3 }),
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-sub`,
                children: [e.scheduled, ` · auto-pay on due date`],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-ln`,
                style: { marginTop: 12 },
                children: [`ACH transfers`, /*#__PURE__*/ c(`b`, { children: `4` })],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-ln`,
                children: [`International wires`, /*#__PURE__*/ c(`b`, { children: `2` })],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-d-cta`,
                children: [`Review & pay`, /*#__PURE__*/ c(G, { name: `arrow-right`, size: 14 })],
              }),
            ],
          }),
          /*#__PURE__*/ s(Z, {
            play: t,
            i: 2,
            className: `av-d-c s12`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-d-l`,
                style: { justifyContent: `space-between` },
                children: [
                  /*#__PURE__*/ s(`span`, {
                    style: { display: `flex`, alignItems: `center`, gap: 6 },
                    children: [
                      /*#__PURE__*/ c(G, { name: `bank`, size: 15 }),
                      `Cash forecast · next 6 weeks`,
                    ],
                  }),
                  /*#__PURE__*/ c(`span`, { className: `av-d-chip`, children: `Healthy` }),
                ],
              }),
              /*#__PURE__*/ c(we, {
                data: Re(e.forecast),
                play: t,
                id: `pay`,
                color: Y.teal,
                height: 70,
                delay: 0.4,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Me(e, t, n = {}) {
  let r = {};
  for (let [i, a] of Object.entries(e)) {
    let e = /\n/.test(a) || /,.*,.*,/.test(a);
    r[i] = {
      type: t.String,
      title: i.replace(/([A-Z])/g, ` $1`).replace(/^./, (e) => e.toUpperCase()),
      defaultValue: a,
      ...(e ? { displayTextArea: !0 } : {}),
      ...(n[i] ? { description: n[i] } : {}),
    };
  }
  return r;
}
var Ne, Q, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge;
function Ke() {
  return (Ke = e(() => {
    (u(),
      v(),
      z(),
      (Ne = `
.av-dash{position:relative;container-type:inline-size;display:grid;grid-template-columns:200px minmax(0,1fr);grid-template-rows:auto 1fr;background:#FBFBFC;color:${Y.text};font-family:inherit;border-radius:20px;overflow:hidden;text-align:left;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 16px 64px rgba(0,0,0,.12)}
.av-dash *{box-sizing:border-box}
.av-d-top{grid-column:1/-1;display:flex;align-items:center;gap:14px;height:56px;padding:0 16px;background:#fff;border-bottom:1px solid ${Y.line}}
.av-d-ws{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px;width:184px;flex-shrink:0}
.av-d-ws svg:last-child{color:${Y.muted}}
.av-d-search{flex:1;max-width:340px;display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:9999px;background:${Y.subtle};color:${Y.muted};font-size:13px}
.av-d-tr{margin-left:auto;display:flex;align-items:center;gap:10px;color:${Y.text2}}
.av-d-ib{position:relative;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:${Y.subtle}}
.av-d-ib i{position:absolute;top:8px;right:9px;width:7px;height:7px;border-radius:50%;background:${Y.red};box-shadow:0 0 0 2px ${Y.subtle}}
.av-d-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#7952F6,#0666EB);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:600}
.av-d-side{display:flex;flex-direction:column;gap:2px;padding:14px 10px;background:#fff;border-right:1px solid ${Y.line}}
.av-d-nav{display:flex;align-items:center;gap:10px;height:36px;padding:0 10px;border-radius:10px;font-size:13.5px;font-weight:500;color:${Y.text2};transition:background-color .3s var(--e),color .3s var(--e)}
.av-d-nav.on{background:${Y.subtle};color:${Y.text}}
.av-d-nav b{margin-left:auto;font-size:11px;font-weight:600;height:18px;min-width:18px;padding:0 5px;border-radius:9px;background:${Y.blue};color:#fff;display:grid;place-items:center}
.av-d-sfoot{margin-top:auto;padding:12px;border-radius:14px;background:${Y.subtle}}
.av-d-sfoot span{display:block;font-size:11px;color:${Y.muted}}
.av-d-sfoot strong{display:block;font-size:18px;font-weight:600;letter-spacing:-.01em;margin-top:2px}
.av-d-main{position:relative;padding:20px;min-width:0}
.av-d-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px}
.av-d-hd h4{font-size:20px;font-weight:600;letter-spacing:-.015em;line-height:1.2}
.av-d-hd p{font-size:12.5px;color:${Y.muted};margin-top:2px}
.av-d-pill{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:9999px;background:#fff;box-shadow:inset 0 0 0 1px ${Y.line};font-size:12.5px;font-weight:500;color:${Y.text2};white-space:nowrap}
.av-d-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px}
.av-d-c{position:relative;background:#fff;border-radius:16px;padding:16px;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 2px 3px rgba(0,0,0,.03);min-width:0}
.av-d-l{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:500;color:${Y.text2}}
.av-d-l svg{color:${Y.muted}}
.av-d-v{font-size:26px;font-weight:600;letter-spacing:-.025em;line-height:1.1;margin-top:6px;font-variant-numeric:tabular-nums;white-space:nowrap}
.av-d-v.xl{font-size:36px;letter-spacing:-.03em}
.av-d-sub{font-size:12px;color:${Y.muted};margin-top:4px}
.av-d-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}
.s8{grid-column:span 8}.s7{grid-column:span 7}.s6{grid-column:span 6}.s5{grid-column:span 5}.s4{grid-column:span 4}.s12{grid-column:1/-1}
.av-d-chart{display:block;width:100%;height:auto;margin-top:10px;overflow:visible}
.av-d-bars{display:flex;align-items:flex-end;gap:5px;height:64px;margin-top:14px}
.av-d-bars i{flex:1;border-radius:4px 4px 2px 2px;background:${Y.blueSoft};transform-origin:bottom}
.av-d-bars i.on{background:${Y.blue}}
.av-d-seg{display:flex;height:12px;border-radius:9999px;overflow:hidden;gap:3px;margin-top:14px}
.av-d-seg i{display:block;height:100%;border-radius:3px;transform-origin:left}
.av-d-leg{display:grid;gap:8px;margin-top:14px}
.av-d-leg div{display:flex;align-items:center;gap:8px;font-size:12.5px;color:${Y.text2}}
.av-d-leg div i{width:8px;height:8px;border-radius:3px;flex-shrink:0}
.av-d-leg div b{margin-left:auto;font-weight:600;color:${Y.text};font-variant-numeric:tabular-nums}
.av-d-tx{display:grid;gap:2px;margin-top:8px}
.av-d-txr{display:grid;grid-template-columns:32px minmax(0,1fr) auto auto;align-items:center;gap:10px;padding:7px 4px;border-radius:10px;font-size:13px}
.av-d-txr+.av-d-txr{border-top:1px solid ${Y.subtle}}
.av-d-mi{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:600;font-size:12px}
.av-d-txn{min-width:0}
.av-d-txn strong{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.av-d-txn span{display:block;font-size:11.5px;color:${Y.muted}}
.av-d-amt{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.av-d-st{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:9999px;font-size:11px;font-weight:600;white-space:nowrap}
.av-d-st.ok{background:rgba(9,190,103,.12);color:#05874A}
.av-d-st.warn{background:rgba(217,116,0,.12);color:#A85A00}
.av-d-st.bad{background:rgba(245,76,62,.12);color:#C8352A}
.av-d-st.info{background:${Y.blueSoft};color:${Y.blue}}
.av-d-chip{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:9999px;font-size:11.5px;font-weight:600;background:rgba(9,190,103,.12);color:#05874A;white-space:nowrap}
.av-d-chip.neg{background:rgba(245,76,62,.12);color:#C8352A}
.av-d-avs{display:flex;margin-top:10px}
.av-d-avs i{width:24px;height:24px;border-radius:50%;border:2px solid #fff;margin-left:-6px;display:grid;place-items:center;font-size:9px;font-weight:600;color:#fff;font-style:normal}
.av-d-avs i:first-child{margin-left:0}
.av-d-prog{height:6px;border-radius:9999px;background:${Y.subtle};overflow:hidden;margin-top:6px}
.av-d-prog i{display:block;height:100%;border-radius:inherit;transform-origin:left}
.av-d-bud{display:grid;gap:14px;margin-top:12px}
.av-d-bud>div{font-size:12.5px}
.av-d-bud .t{display:flex;justify-content:space-between;gap:8px;color:${Y.text2}}
.av-d-bud .t b{color:${Y.text};font-weight:600;font-variant-numeric:tabular-nums}
.av-d-cols{display:flex;align-items:flex-end;gap:8px;height:150px;margin-top:16px}
.av-d-cols>div{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}
.av-d-cols>div i{width:100%;border-radius:6px 6px 3px 3px;background:${Y.subtle};transform-origin:bottom}
.av-d-cols>div.on i{background:${Y.blue}}
.av-d-cols>div span{font-size:10.5px;color:${Y.muted}}
.av-d-rc{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;background:${Y.subtle};margin-top:12px}
.av-d-rcimg{width:46px;height:58px;border-radius:6px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);padding:7px 6px;display:grid;gap:4px;align-content:start;flex-shrink:0}
.av-d-rcimg i{display:block;height:3px;border-radius:2px;background:${Y.line}}
.av-d-rcimg i:nth-child(3n){width:60%}
.av-d-ai{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;color:${Y.purple}}
.av-d-tbl{display:grid;margin-top:8px;font-size:13px}
.av-d-tbl>div{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 4px}
.av-d-tbl>div+div{border-top:1px solid ${Y.subtle}}
.av-d-tbl>div.h{font-size:11px;font-weight:600;color:${Y.muted};text-transform:uppercase;letter-spacing:.05em;padding-top:2px;padding-bottom:6px}
.av-d-tbl .n{display:flex;align-items:center;gap:8px;min-width:0;font-weight:500}
.av-d-tbl .n span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.av-d-tbl .n i{width:24px;height:24px;border-radius:7px;flex-shrink:0;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:600;color:#fff}
.av-d-cta{display:flex;align-items:center;justify-content:center;gap:6px;height:38px;border-radius:9999px;background:${Y.ink};color:#fff;font-size:13px;font-weight:600;margin-top:14px}
.av-d-ln{display:flex;justify-content:space-between;font-size:12.5px;color:${Y.text2};padding:8px 0;border-top:1px solid ${Y.subtle}}
.av-d-ln b{color:${Y.text};font-weight:600;font-variant-numeric:tabular-nums}
@container (max-width: 820px){
  .av-dash{grid-template-columns:minmax(0,1fr)}
  .av-d-side{display:none}
  .av-d-ws{width:auto}
}
@container (max-width: 620px){
  .av-d-search,.av-d-hide-sm{display:none!important}
  .av-d-main{padding:14px}
  .av-d-grid{gap:10px}
  .s8,.s7,.s6,.s5,.s12{grid-column:1/-1}
  .s4{grid-column:span 6}
  .s4.wide-sm{grid-column:1/-1}
  .av-d-txr{grid-template-columns:32px minmax(0,1fr) auto}
  .av-d-txr .av-d-st{display:none}
  .av-d-tbl>div{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) auto}
  .av-d-tbl>div>*:nth-child(2){display:none}
  .av-d-v.xl{font-size:30px}
}
`),
      (Q = [Y.blue, Y.purple, Y.teal, Y.orange, Y.pink, Y.sky, `#A3A3A8`]),
      (Pe = (e = ``) =>
        /approv|paid|done|match|synced|complete|active/i.test(e)
          ? `ok`
          : /declin|missing|overdue|fail|reject/i.test(e)
            ? `bad`
            : /schedul|draft|new|sent/i.test(e)
              ? `info`
              : `warn`),
      (Fe = (e = ``) =>
        String(e)
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((e) => e[0])
          .join(``)
          .toUpperCase()),
      (Ie = (e = ``) => Q[[...String(e)].reduce((e, t) => e + t.charCodeAt(0), 0) % 6]),
      (Le = (e = ``) => parseFloat(String(e).replace(/[^\d.\-]/g, ``)) || 0),
      (Re = (e = ``) =>
        String(e)
          .split(/[,\s]+/)
          .map(Number)
          .filter((e) => !isNaN(e))),
      (ze = [`Overview`, `Spend`, `Cards`, `Expenses`, `Bill Pay`, `Accounting`]),
      (Be = [`home`, `chart`, `card`, `receipt`, `file`, `calculator`]),
      (Ve = {
        greeting: `Good morning, Alex`,
        period: `This month`,
        totalLabel: `Total spend`,
        total: `$842,620`,
        delta: `↓ 8.4% vs last month`,
        trend: `62, 70, 66, 78, 74, 88, 84, 92, 86, 80, 83, 76`,
        cashLabel: `Cash position`,
        cash: `$2.4M`,
        cashNote: `Across 4 accounts`,
        cardsLabel: `Cards`,
        cards: `128`,
        cardsNote: `Active`,
        expensesLabel: `Expenses`,
        expenses: `$42,890`,
        expensesNote: `Submitted this month`,
        approvalsLabel: `Pending approvals`,
        approvals: `18`,
        approvalsNote: `Needs your review`,
        categoryTitle: `Spend by category`,
        categories: `Software | $286,400
Travel | $198,200
Marketing | $164,300
Office | $112,500
Other | $81,220`,
        txTitle: `Recent transactions`,
        transactions: `Cloudbase | Software · •• 4821 | $1,240.00 | Approved
Skyline Air | Travel · •• 1180 | $2,860.00 | Pending
Brightads | Marketing · •• 7302 | $4,500.00 | Review
Metro Office Co. | Office · •• 4821 | $386.40 | Approved`,
      }),
      (He = {
        title: `Spending`,
        total: `$842,620`,
        delta: `↓ 8.4% vs last month`,
        months: `Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec`,
        values: `48, 56, 52, 64, 60, 72, 68, 80, 74, 92, 70, 66`,
        budgets: `Software | $286,400 | 72
Travel | $198,200 | 91
Marketing | $164,300 | 64
Office | $112,500 | 48`,
        merchants: `Cloudbase | $48,200
Skyline Air | $36,950
Brightads | $29,400
Harbor Hotels | $18,760`,
      }),
      (Ue = {
        title: `Expenses`,
        submitted: `$42,890`,
        reimbursed: `$31,240`,
        missing: `6`,
        rows: `Jamie Lee | Client dinner · Meals | $284.60 | Approved
Sara Kim | Conference pass · Events | $1,190.00 | Pending
Ryan Moss | Taxi to airport · Travel | $48.20 | Missing receipt
Priya Shah | Design tools · Software | $96.00 | Approved
Tom Reyes | Team offsite · Travel | $3,420.00 | Pending`,
        receipt: `Metro Cab | Travel | $24.80`,
      }),
      (We = {
        title: `Bill Pay`,
        due: `$48,200`,
        scheduled: `6 bills`,
        bills: `Cloudbase | Oct 12 | $12,400.00 | Scheduled
Northwind Logistics | Oct 14 | $8,920.00 | Awaiting approval
Pixel & Co. Agency | Oct 15 | $18,500.00 | Scheduled
Harbor Hotels | Oct 09 | $2,180.00 | Paid
Voltline Energy | Oct 18 | $6,200.00 | Draft`,
        forecast: `2.6, 2.5, 2.55, 2.42, 2.46, 2.38, 2.4`,
      }),
      (Ge = {
        categories: `One per line: Category | Amount`,
        transactions: `One per line: Merchant | Detail | Amount | Status`,
        trend: `Comma-separated chart values`,
        values: `Comma-separated bar values`,
        months: `Comma-separated labels`,
        budgets: `One per line: Category | Amount | % used`,
        merchants: `One per line: Merchant | Amount`,
        rows: `One per line: Person | Item · Category | Amount | Status`,
        receipt: `Merchant | Category | Amount`,
        bills: `One per line: Vendor | Due | Amount | Status`,
        forecast: `Comma-separated chart values`,
      }));
  }))();
}
function qe(e) {
  let {
      theme: t = `light`,
      sectionId: n = `story`,
      eyebrow: r = ``,
      company: o = `Northstar`,
      logo: l,
      quote: u = ``,
      name: d = ``,
      role: f = ``,
      portrait: h,
      metrics: g = ``,
      linkLabel: _ = ``,
      link: v = `#`,
      screenshot: y,
      visualColor: b = `#0666EB`,
      style: x,
    } = e,
    S = L(),
    C = i(null),
    w = p(C, { once: !0, margin: `0px 0px -20% 0px` }),
    T = h?.src || Je,
    E = B(g).map((e) => {
      let [t, n] = H(e);
      return { v: t, label: n };
    }),
    D = `linear-gradient(150deg, ${b} 0%, color-mix(in srgb, ${b} 55%, #7952F6) 100%)`;
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: Ye,
    style: x,
    children: /*#__PURE__*/ c(`div`, {
      className: `av-wrap`,
      children: /*#__PURE__*/ c(X, {
        children: /*#__PURE__*/ s(`article`, {
          className: `av-cs-card`,
          children: [
            /*#__PURE__*/ s(`div`, {
              className: `av-cs-copy`,
              children: [
                r && /*#__PURE__*/ c(`span`, { className: `av-eyebrow`, children: r }),
                /*#__PURE__*/ c(`div`, {
                  className: `av-cs-co`,
                  children: l?.src
                    ? /*#__PURE__*/ c(`img`, { src: l.src, alt: l.alt || o })
                    : /*#__PURE__*/ s(a, {
                        children: [
                          /*#__PURE__*/ c(`svg`, {
                            width: `24`,
                            height: `24`,
                            viewBox: `0 0 24 24`,
                            "aria-hidden": `true`,
                            children: /*#__PURE__*/ c(`path`, {
                              d: `M12 1.5 14 10l8.5 2-8.5 2-2 8.5-2-8.5-8.5-2 8.5-2Z`,
                              fill: `currentColor`,
                            }),
                          }),
                          o,
                        ],
                      }),
                }),
                /*#__PURE__*/ s(`blockquote`, {
                  className: `av-cs-q`,
                  children: [`“`, u.replace(/^[“"]|[”"]$/g, ``), `”`],
                }),
                /*#__PURE__*/ s(`div`, {
                  className: `av-cs-au`,
                  children: [
                    /*#__PURE__*/ c(`img`, { src: T, alt: h?.alt || d, loading: `lazy` }),
                    /*#__PURE__*/ s(`div`, {
                      children: [
                        /*#__PURE__*/ c(`strong`, { children: d }),
                        /*#__PURE__*/ c(`span`, { children: f }),
                      ],
                    }),
                  ],
                }),
                E.length > 0 &&
                  /*#__PURE__*/ c(`div`, {
                    className: `av-cs-ms`,
                    style: { "--n": Math.min(3, E.length) },
                    children: E.slice(0, 3).map((e, t) =>
                      /*#__PURE__*/ s(
                        `div`,
                        {
                          children: [
                            /*#__PURE__*/ c(`b`, { children: e.v }),
                            /*#__PURE__*/ c(`span`, { children: e.label }),
                          ],
                        },
                        t
                      )
                    ),
                  }),
                _ &&
                  /*#__PURE__*/ c(`div`, { children: /*#__PURE__*/ c(R, { label: _, href: v }) }),
              ],
            }),
            /*#__PURE__*/ s(`div`, {
              className: `av-cs-vis`,
              ref: C,
              style: { background: D },
              "aria-hidden": `true`,
              children: [
                /*#__PURE__*/ c(m.div, {
                  className: `av-cs-shot`,
                  initial: !S && { opacity: 0, y: 40 },
                  animate: w || S ? { opacity: 1, y: 0 } : void 0,
                  transition: { duration: 1, ease: W },
                  children: /*#__PURE__*/ c(`div`, {
                    className: `av-cs-scale`,
                    children: y?.src
                      ? /*#__PURE__*/ c(`img`, { src: y.src, alt: `` })
                      : /*#__PURE__*/ c(De, {
                          workspace: o + ` Inc.`,
                          children: /*#__PURE__*/ c(Oe, { d: Ve, play: w || S, rows: 3 }),
                        }),
                  }),
                }),
                /*#__PURE__*/ s(m.div, {
                  className: `av-cs-port`,
                  initial: !S && { opacity: 0, y: 20, scale: 0.9 },
                  animate: w || S ? { opacity: 1, y: 0, scale: 1 } : void 0,
                  transition: { duration: 0.7, delay: 0.6, ease: W },
                  children: [
                    /*#__PURE__*/ c(`img`, { src: T, alt: `` }),
                    /*#__PURE__*/ s(`div`, {
                      children: [
                        /*#__PURE__*/ c(`strong`, { children: d }),
                        /*#__PURE__*/ s(`span`, {
                          children: [
                            /*#__PURE__*/ c(G, { name: `check-circle`, size: 12, stroke: 2.4 }),
                            `Closed the books in 2 days`,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    }),
  });
}
var Je, Ye;
function Xe() {
  return (Xe = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      Ke(),
      (Je = `../../assets/images/photo-1573496359142-b8d87734a5a2-e417bd.avif`),
      (Ye = `
.av-cs-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);border-radius:32px;background:var(--card);overflow:hidden}
.av-cs-copy{display:flex;flex-direction:column;gap:32px;padding:56px}
.av-cs-co{display:flex;align-items:center;gap:10px;font-family:${q};font-weight:600;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:var(--text)}
.av-cs-co img{height:28px;width:auto;display:block}
.av-cs-q{font-family:${q};font-weight:500;font-size:clamp(28px,3.1cqi,44px);line-height:1.1;letter-spacing:-.015em;color:var(--text);text-wrap:balance}
.av-cs-au{display:flex;align-items:center;gap:14px}
.av-cs-au img,.av-cs-au .ph{width:52px;height:52px;border-radius:50%;object-fit:cover;flex-shrink:0;background:var(--sunk)}
.av-cs-au strong{display:block;font-family:${q};font-weight:500;font-size:17px;color:var(--text)}
.av-cs-au span{display:block;font-size:14px;color:var(--text2);margin-top:2px}
.av-cs-ms{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:24px;padding-top:28px;border-top:1px solid var(--line);margin-top:auto}
.av-cs-ms b{display:block;font-family:${q};font-weight:500;font-size:32px;line-height:1;letter-spacing:-.02em;color:var(--text)}
.av-cs-ms span{display:block;font-size:13px;color:var(--text2);margin-top:8px}
.av-cs-vis{position:relative;min-height:560px;overflow:hidden;isolation:isolate}
.av-cs-vis::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(70% 60% at 100% 0%,rgba(255,255,255,.28),transparent 60%)}
.av-cs-shot{position:absolute;left:48px;top:56px}
.av-cs-scale{width:980px;transform-origin:0 0;transform:scale(.6)}
.av-cs-shot img{display:block;width:100%;border-radius:20px;box-shadow:0 16px 64px rgba(0,0,0,.2)}
.av-cs-port{position:absolute;left:32px;bottom:32px;z-index:2;display:flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:9999px;background:#fff;color:#1F1F1F;box-shadow:0 16px 48px rgba(0,0,0,.18)}
.av-cs-port img{width:52px;height:52px;border-radius:50%;object-fit:cover}
.av-cs-port strong{display:block;font-size:14px;font-weight:600}
.av-cs-port span{display:flex;align-items:center;gap:5px;font-size:12px;color:#05874A;font-weight:600;margin-top:2px}
@container (max-width: 1100px){.av-cs-scale{transform:scale(.5)}}
@container (max-width: 1000px){.av-cs-card{grid-template-columns:1fr}.av-cs-copy{padding:40px}.av-cs-vis{min-height:440px}.av-cs-scale{transform:scale(.62)}}
@container (max-width: 700px){.av-cs-card{border-radius:24px}.av-cs-copy{padding:28px 24px;gap:24px}.av-cs-vis{min-height:300px}.av-cs-shot{left:20px;top:28px}.av-cs-scale{transform:scale(.4)}.av-cs-ms{grid-template-columns:1fr 1fr}.av-cs-port{left:16px;bottom:16px}}
${Ne}
`),
      j(qe, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `story` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Customer story` },
        company: { type: F.String, title: `Company`, defaultValue: `Northstar` },
        logo: { type: F.ResponsiveImage, title: `Company logo` },
        quote: {
          type: F.String,
          title: `Quote`,
          displayTextArea: !0,
          defaultValue: `We finally have one place to understand where every dollar is going.`,
        },
        name: { type: F.String, title: `Name`, defaultValue: `Alex Morgan` },
        role: { type: F.String, title: `Role`, defaultValue: `VP Finance, Northstar` },
        portrait: {
          type: F.ResponsiveImage,
          title: `Portrait`,
          description: `Default: Unsplash photo (free license).`,
        },
        metrics: {
          type: F.String,
          title: `Results`,
          displayTextArea: !0,
          description: `Up to 3, one per line: Value | Label`,
          defaultValue: `2 days | to close the books
$1.2M | spend now under policy
94% | receipts auto-matched`,
        },
        linkLabel: { type: F.String, title: `Link label`, defaultValue: `Read Northstar's story` },
        link: { type: F.Link, title: `Link`, defaultValue: `#` },
        screenshot: {
          type: F.ResponsiveImage,
          title: `Screenshot`,
          description: `Optional. Replaces the built-in dashboard.`,
        },
        visualColor: { type: F.Color, title: `Visual color`, defaultValue: `#0666EB` },
      }));
  }))();
}
function Ze(e) {
  let {
      theme: t = `dark`,
      sectionId: n = `global`,
      eyebrow: r = ``,
      title: a,
      subtitle: o = ``,
      cities: l = ``,
      routes: u = ``,
      transfers: d = ``,
      stats: f = ``,
      routeColor: h = `#3D8BFF`,
      style: g,
    } = e,
    _ = L(),
    v = i(null),
    y = p(v, { once: !0, margin: `0px 0px -20% 0px` }) || _,
    b = {},
    x = B(l).map((e) => {
      let [t, n, r] = H(e),
        i = at(parseFloat(n) || 0, parseFloat(r) || 0);
      return ((b[t.toLowerCase()] = i), { name: t, p: i });
    }),
    S = B(u)
      .map((e) => {
        let [t, n] = H(e).map((e) => e.toLowerCase()),
          r = b[t],
          i = b[n];
        if (!r || !i) return null;
        let a = i[0] - r[0],
          o = Math.hypot(a, i[1] - r[1]),
          s = (r[0] + i[0]) / 2,
          c = (r[1] + i[1]) / 2 - Math.min(140, o * 0.32);
        return {
          d: `M${r[0]},${r[1]} Q${s},${c} ${i[0]},${i[1]}`,
          mid: [(r[0] + 2 * s + i[0]) / 4, (r[1] + 2 * c + i[1]) / 4],
        };
      })
      .filter(Boolean),
    C = B(d).map((e) => {
      let [t, n, r, i] = H(e);
      return { route: parseInt(t, 10) - 1, pair: n, amt: r, time: i };
    }),
    w = B(f).map((e) => {
      let [t, n] = H(e);
      return { v: t, label: n };
    });
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: ot,
    style: { ...g, "--rc": h },
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ c(K, { eyebrow: r, title: a, subtitle: o, align: `center` }),
        /*#__PURE__*/ s(`div`, {
          className: `av-gf-stage`,
          ref: v,
          children: [
            /*#__PURE__*/ s(`svg`, {
              className: `av-gf-map`,
              viewBox: `0 0 ${tt} ${nt}`,
              role: `img`,
              "aria-label": `World map with transaction routes between cities`,
              children: [
                /*#__PURE__*/ c(`defs`, {
                  children: /*#__PURE__*/ s(`radialGradient`, {
                    id: `av-gf-glow`,
                    children: [
                      /*#__PURE__*/ c(`stop`, { offset: `0`, stopColor: h, stopOpacity: `.55` }),
                      /*#__PURE__*/ c(`stop`, { offset: `1`, stopColor: h, stopOpacity: `0` }),
                    ],
                  }),
                }),
                /*#__PURE__*/ c(`g`, {
                  fill: `rgba(255,255,255,.16)`,
                  children: it.map(([e, t], n) =>
                    /*#__PURE__*/ c(`circle`, { cx: e, cy: t, r: 2.1 }, n)
                  ),
                }),
                S.map((e, t) =>
                  /*#__PURE__*/ s(
                    `g`,
                    {
                      children: [
                        /*#__PURE__*/ c(m.path, {
                          d: e.d,
                          fill: `none`,
                          stroke: h,
                          strokeOpacity: `.45`,
                          strokeWidth: `1.3`,
                          initial: !_ && { pathLength: 0 },
                          animate: y ? { pathLength: 1 } : void 0,
                          transition: { duration: 1.4, delay: 0.2 + t * 0.15, ease: W },
                        }),
                        y &&
                          /*#__PURE__*/ c(`path`, {
                            className: `av-gf-pulse`,
                            d: e.d,
                            stroke: h,
                            pathLength: 614,
                            style: {
                              "--dur": `${3.2 + (t % 3) * 0.7}s`,
                              "--dl": `${1.6 + t * 0.35}s`,
                            },
                          }),
                      ],
                    },
                    t
                  )
                ),
                x.map((e, t) =>
                  /*#__PURE__*/ s(
                    `g`,
                    {
                      transform: `translate(${e.p[0]},${e.p[1]})`,
                      children: [
                        /*#__PURE__*/ c(`circle`, { r: `22`, fill: `url(#av-gf-glow)` }),
                        /*#__PURE__*/ c(`circle`, {
                          className: `av-gf-ring`,
                          r: `7`,
                          fill: `none`,
                          stroke: h,
                          strokeWidth: `1.5`,
                          style: { "--dl": `${(t % 5) * 0.45}s` },
                        }),
                        /*#__PURE__*/ c(`circle`, {
                          r: `4.5`,
                          fill: `#fff`,
                          stroke: h,
                          strokeWidth: `2`,
                        }),
                        /*#__PURE__*/ c(`text`, {
                          className: `av-gf-city`,
                          x: `10`,
                          y: `-10`,
                          children: e.name,
                        }),
                      ],
                    },
                    e.name
                  )
                ),
              ],
            }),
            /*#__PURE__*/ c(`div`, { className: `av-gf-fade` }),
            C.map((e, t) => {
              let n = S[e.route];
              return n
                ? /*#__PURE__*/ s(
                    m.div,
                    {
                      className: `av-gf-chip`,
                      style: {
                        left: `${(n.mid[0] / tt) * 100}%`,
                        top: `${(n.mid[1] / nt) * 100}%`,
                      },
                      initial: !_ && { opacity: 0, y: 10, scale: 0.9 },
                      animate: y ? { opacity: 1, y: 0, scale: 1 } : void 0,
                      transition: { duration: 0.6, delay: 1.6 + t * 0.4, ease: ae },
                      children: [
                        /*#__PURE__*/ c(`i`, { children: `⇄` }),
                        /*#__PURE__*/ c(`span`, { children: e.pair }),
                        /*#__PURE__*/ c(`b`, { children: e.amt }),
                        e.time && /*#__PURE__*/ s(`span`, { children: [`· `, e.time] }),
                      ],
                    },
                    t
                  )
                : null;
            }),
          ],
        }),
        /*#__PURE__*/ c(`div`, {
          className: `av-gf-stats`,
          children: w.map((e, t) =>
            /*#__PURE__*/ s(
              X,
              {
                delay: t * 0.08,
                className: `av-gf-stat`,
                children: [
                  /*#__PURE__*/ c(`b`, { children: /*#__PURE__*/ c(J, { value: e.v }) }),
                  /*#__PURE__*/ c(`span`, { children: e.label }),
                ],
              },
              t
            )
          ),
        }),
      ],
    }),
  });
}
var Qe, $e, et, $, tt, nt, rt, it, at, ot;
function st() {
  return (st = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (Qe =
        /* @__PURE__ */ `0000003fbffb00000000000000.0000125dfffc00800000400000.000039f81ffc00000403f80c00.0000ffbc0ffc0000109fff8c00.07f7bd538ff8007c06ffffffff.1fffffffffffff008000000000.27ffffd1870003ffffffffffff.0fbfff83010003afffffffff98.0307ff83c00021bffffffff060.0003fff7e000527ffffffff040.0001ffffe00017fffffffff800.00007fff98001ffffffffff000.0000ffffc0000fffdffffff000.0000ffff00007b70dfffffc800.0000fffc0000722fdffffc8800.00007ffc00002e07fffffe1800.00003ff800007e03fffffe4000.00001fd800007ffffffffe0000.00001f080000ffffdffffe0000.000007040001fffdf1fffc0000.000003240001fffff8f9e00000.000003e40001fffef071e00000.000000700001ffffe060e00000.000000100001ffff8020b00000.00000007c000ffffe020a00000.00000003f00077ffc000400000.00000003f80001ff8000cc0000.00000007fc0001ff00005c0000.00000007ff8001ff00006e7800.00000007ffc000fe0000000f00.00000007ffc000fe0000000200.00000003ff8000ff0000003000.00000003ff8001ff200000e400.00000000ff8001fe400001fc00.00000000ff0000fc400007fe00.00000000fc0000fc400007ff00.00000000fc0000f8000007ff00.00000001f8000078000007ff00.00000001f80000700000071f00.00000001f00000000000000e00.00000001c00000000000000002.00000001c00000000000000204.00000003800000000000000008.00000003800000000000000000.00000003000000000000000000.00000001800000000000000000`.split(
          `.`
        )),
      ($e = 104),
      (et = Qe.length),
      ($ = 10),
      (tt = 1040),
      (nt = et * $),
      (rt = 83),
      (it = (() => {
        let e = [];
        return (
          Qe.forEach((t, n) => {
            let r = t
              .split(``)
              .map((e) => parseInt(e, 16).toString(2).padStart(4, `0`))
              .join(``);
            for (let t = 0; t < $e; t++) r[t] === `1` && e.push([t * $ + $ / 2, n * $ + $ / 2]);
          }),
          e
        );
      })()),
      (at = (e, t) => [((e + 180) / 360) * tt, ((rt - t) / 139) * nt]),
      (ot = `
.av-gf-stage{position:relative;margin-top:56px}
.av-gf-map{display:block;width:100%;height:auto;overflow:visible}
.av-gf-pulse{fill:none;stroke-linecap:round;stroke-width:2.6;stroke-dasharray:14 600;animation:av-gf-run var(--dur,4s) linear infinite var(--dl,0s);filter:drop-shadow(0 0 4px var(--rc))}
@keyframes av-gf-run{from{stroke-dashoffset:614}to{stroke-dashoffset:0}}
.av-gf-ring{transform-box:fill-box;transform-origin:center;animation:av-ring 2.4s var(--e) infinite var(--dl,0s)}
.av-gf-city{font-size:13px;fill:rgba(255,255,255,.72);font-weight:500;font-family:inherit}
.av-gf-chip{position:absolute;transform:translate(-50%,-100%);display:flex;align-items:center;gap:8px;height:34px;padding:0 12px 0 6px;border-radius:9999px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 10px 30px rgba(0,0,0,.4);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;font-size:12.5px;font-weight:500;white-space:nowrap;pointer-events:none}
.av-gf-chip i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;background:var(--rc);color:#fff}
.av-gf-chip b{font-weight:600;font-variant-numeric:tabular-nums}
.av-gf-chip span{color:rgba(255,255,255,.6)}
.av-gf-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:56px;border-top:1px solid var(--line)}
.av-gf-stat{padding:32px 32px 0;border-left:1px solid var(--line)}
.av-gf-stat:first-child{border-left:0;padding-left:0}
.av-gf-stat b{display:block;font-family:"Switzer",sans-serif;font-weight:500;font-size:clamp(40px,4.4cqi,64px);line-height:1;letter-spacing:-.02em;color:var(--text)}
.av-gf-stat>span{display:block;margin-top:12px;font-size:15px;color:var(--text2)}
.av-gf-fade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(60% 70% at 50% 50%,transparent 55%,var(--bg) 100%)}
@container (max-width: 1000px){.av-gf-chip{display:none}.av-gf-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.av-gf-stat:nth-child(3){border-left:0;padding-left:0}.av-gf-stat{padding-bottom:28px}}
@container (max-width: 700px){.av-gf-stage{margin:32px -16px 0}.av-gf-city{display:none}.av-gf-stat{padding:24px 16px 20px}.av-gf-stat b{font-size:40px}}
`),
      j(Ze, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `dark` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `global` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Global` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Finance without borders.`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: F.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Pay vendors, issue cards and manage entities across countries and currencies, all from one account.`,
        },
        cities: {
          type: F.String,
          title: `Cities`,
          displayTextArea: !0,
          description: `One per line: Name | Longitude | Latitude`,
          defaultValue: `San Francisco | -122.4 | 37.8
New York | -74 | 40.7
São Paulo | -46.6 | -23.5
London | -0.1 | 51.5
Berlin | 13.4 | 52.5
Lagos | 3.4 | 6.5
Dubai | 55.3 | 25.2
Mumbai | 72.9 | 19
Singapore | 103.8 | 1.35
Tokyo | 139.7 | 35.7
Sydney | 151.2 | -33.9`,
        },
        routes: {
          type: F.String,
          title: `Routes`,
          displayTextArea: !0,
          description: `One per line: City A | City B (names must match Cities)`,
          defaultValue: `New York | London
San Francisco | New York
New York | São Paulo
London | Dubai
Berlin | Mumbai
London | Lagos
Dubai | Singapore
Singapore | Sydney
Singapore | Tokyo`,
        },
        transfers: {
          type: F.String,
          title: `Transfer chips`,
          displayTextArea: !0,
          description: `One per line: Route # | Pair | Amount | Time`,
          defaultValue: `1 | USD → GBP | $24,800 | 2s
4 | GBP → AED | £12,450 | 3s
8 | SGD → AUD | S$8,900 | 1s`,
        },
        stats: {
          type: F.String,
          title: `Stats`,
          displayTextArea: !0,
          description: `One per line: Value | Label`,
          defaultValue: `42 | Countries
18 | Currencies
99.9% | Platform uptime
24/7 | Financial visibility`,
        },
        routeColor: { type: F.Color, title: `Route color`, defaultValue: `#3D8BFF` },
      }));
  }))();
}
function ct(e) {
  let {
      theme: t = `subtle`,
      sectionId: n = `integrations`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      categories: o = ``,
      syncLabel: l = `Live sync`,
      linkLabel: u = ``,
      link: d = `#`,
      logoImages: f = [],
      style: p,
    } = e,
    m = (f || []).filter((e) => e && e.src),
    h = 0,
    g = B(o).map((e) => {
      let [t, n = ``, r = ``] = H(e);
      return {
        icon: te(t, `puzzle`),
        t: se(t),
        d: n,
        apps: r
          .split(`,`)
          .map((e) => e.trim())
          .filter(Boolean)
          .map((e) => ({ name: e, img: m[h++] })),
      };
    });
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: lt,
    style: p,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ c(K, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ c(`ul`, {
          className: `av-in-grid`,
          children: g.map((e, t) =>
            /*#__PURE__*/ c(
              X,
              {
                as: `li`,
                delay: (t % 3) * 0.07,
                children: /*#__PURE__*/ s(`div`, {
                  className: `av-in-card`,
                  children: [
                    /*#__PURE__*/ s(`div`, {
                      className: `av-in-hd`,
                      children: [
                        /*#__PURE__*/ c(`span`, {
                          className: `av-in-ic`,
                          children: /*#__PURE__*/ c(G, { name: e.icon, size: 20 }),
                        }),
                        l &&
                          /*#__PURE__*/ s(`span`, {
                            className: `av-in-sync`,
                            children: [/*#__PURE__*/ c(`span`, { className: `av-dot live` }), l],
                          }),
                      ],
                    }),
                    /*#__PURE__*/ s(`div`, {
                      children: [
                        /*#__PURE__*/ c(`h3`, { children: e.t }),
                        e.d && /*#__PURE__*/ c(`p`, { children: e.d }),
                      ],
                    }),
                    /*#__PURE__*/ c(`div`, {
                      className: `av-in-apps`,
                      children: e.apps.map((e) =>
                        /*#__PURE__*/ s(
                          `span`,
                          {
                            className: `av-in-app`,
                            children: [
                              e.img?.src
                                ? /*#__PURE__*/ c(`img`, { src: e.img.src, alt: `` })
                                : /*#__PURE__*/ c(`i`, {
                                    style: { background: dt(e.name) },
                                    children: e.name[0],
                                  }),
                              e.name,
                            ],
                          },
                          e.name
                        )
                      ),
                    }),
                  ],
                }),
              },
              t
            )
          ),
        }),
        u &&
          /*#__PURE__*/ c(X, {
            className: `av-in-foot`,
            children: /*#__PURE__*/ c(R, { label: u, href: d }),
          }),
      ],
    }),
  });
}
var lt, ut, dt;
function ft() {
  return (ft = e(() => {
    (u(),
      S(),
      z(),
      (lt = `
.av-in-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:64px}
.av-in-card{position:relative;display:flex;flex-direction:column;gap:20px;height:100%;padding:28px;border-radius:24px;background:var(--inner);box-shadow:0 0 0 1px var(--line);transition:box-shadow .2s var(--e-shadow),translate .3s var(--e)}
.av-in-card:hover{translate:0 -4px;box-shadow:0 0 0 1px var(--line),var(--sh-4)}
.av-in-hd{display:flex;align-items:center;justify-content:space-between;gap:12px}
.av-in-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--card);color:var(--text)}
.av-in-sync{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:var(--muted)}
.av-in-card h3{font-family:${q};font-weight:500;font-size:22px;line-height:1.2;color:var(--text)}
.av-in-card p{font-size:14.5px;line-height:1.5;color:var(--text2);margin-top:6px}
.av-in-apps{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
.av-in-app{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 12px 0 5px;border-radius:9999px;background:var(--card);font-size:13.5px;font-weight:500;color:var(--text);white-space:nowrap}
.av-in-app i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;color:#fff;font-family:${q};font-weight:600;font-size:13px}
.av-in-app img{width:28px;height:28px;border-radius:50%;object-fit:cover}
.av-in-foot{display:flex;justify-content:center;margin-top:48px}
@container (max-width: 1000px){.av-in-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width: 640px){.av-in-grid{grid-template-columns:1fr;margin-top:40px}.av-in-card{padding:24px}}
`),
      (ut = [Y.blue, Y.purple, Y.teal, Y.orange, Y.pink, Y.sky, `#19A463`, `#1F1F1F`]),
      (dt = (e) => ut[[...e].reduce((e, t) => e + t.charCodeAt(0), 0) % ut.length]),
      j(ct, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `subtle` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `integrations` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Integrations` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Works with the tools
*you already use.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: F.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Two-way sync with your stack, set up in minutes. No CSV exports, no copy-paste.`,
        },
        categories: {
          type: F.String,
          title: `Categories`,
          displayTextArea: !0,
          description: `One per line: Title | Text | App, App, App (fictional names). Optional [icon] prefix.`,
          defaultValue: `Accounting | Every transaction coded and synced to your general ledger. | Ledgerly, Booksy, Tallyo
Payroll | Payroll runs and reimbursements in the same flow. | Paywave, Salaro
HR | New hires get cards and policies on day one. | Peoplehub, Crewly, Onbo
[layers] ERP | Purchase orders and entities stay in sync. | Corestack, Unitrade
Banking | Live balances from every account you hold. | Vaultic, Bankline, Northbank
Analytics | Push clean finance data to your BI tools. | Metricly, Chartwise`,
        },
        syncLabel: { type: F.String, title: `Sync badge`, defaultValue: `Live sync` },
        linkLabel: { type: F.String, title: `Link label`, defaultValue: `Browse all integrations` },
        link: { type: F.Link, title: `Link`, defaultValue: `#` },
        logoImages: {
          type: F.Array,
          title: `App logos`,
          control: { type: F.ResponsiveImage },
          description: `Optional, in the same order as the app names.`,
        },
      }));
  }))();
}
function pt(e) {
  let {
      theme: t = `light`,
      sectionId: n = `customers`,
      title: r,
      logoNames: i = ``,
      logoImages: a = [],
      layout: o = `marquee`,
      speed: l = 32,
      style: u,
    } = e,
    d = (a || []).filter((e) => e && e.src),
    f = B(i),
    p = d.length
      ? d.map((e, t) =>
          /*#__PURE__*/ c(
            `span`,
            {
              className: `av-ls-logo`,
              children: /*#__PURE__*/ c(`img`, { src: e.src, alt: e.alt || `` }),
            },
            t
          )
        )
      : f.map((e, t) =>
          /*#__PURE__*/ s(
            `span`,
            {
              className: `av-ls-logo`,
              style: { fontFamily: q, ...gt[t % gt.length] },
              children: [ht[t % ht.length], e],
            },
            t
          )
        );
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: mt,
    className: `av-ls`,
    label: r,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        r &&
          /*#__PURE__*/ c(X, {
            children: /*#__PURE__*/ c(`p`, { className: `av-ls-t`, children: r }),
          }),
        /*#__PURE__*/ c(X, {
          delay: 0.1,
          children:
            o === `marquee`
              ? /*#__PURE__*/ c(he, { speed: l, children: p })
              : /*#__PURE__*/ c(`div`, { className: `av-ls-row`, children: p }),
        }),
      ],
    }),
  });
}
var mt, ht, gt;
function _t() {
  return (_t = e(() => {
    (u(),
      S(),
      z(),
      (mt = `
.av-ls{padding:72px 0 40px!important}
.av-ls-t{text-align:center;font-family:${q};font-size:18px;font-weight:500;color:var(--text);margin-bottom:36px}
.av-ls-row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 56px}
.av-ls-logo{display:flex;align-items:center;gap:10px;height:56px;padding:0 32px;color:var(--text);opacity:.55;white-space:nowrap;transition:opacity .3s var(--e)}
.av-ls-row .av-ls-logo{padding:0}
.av-ls-logo:hover{opacity:1}
.av-ls-logo img{height:28px;width:auto;display:block;filter:grayscale(1)}
@container (max-width: 700px){.av-ls-row{gap:4px 32px}.av-ls-t{font-size:16px;margin-bottom:24px}}
`),
      (ht = [
        /*#__PURE__*/ s(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ c(`path`, {
                d: `M12 2.5 21.5 12 12 21.5 2.5 12Z`,
                fill: `currentColor`,
              }),
              /*#__PURE__*/ c(`path`, { d: `M12 8 16 12 12 16 8 12Z`, fill: `var(--bg)` }),
            ],
          },
          `a`
        ),
        /*#__PURE__*/ c(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: /*#__PURE__*/ c(`path`, {
              d: `M3 19a9 9 0 0 1 18 0`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `3.2`,
              strokeLinecap: `round`,
            }),
          },
          `b`
        ),
        /*#__PURE__*/ s(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ c(`circle`, { cx: `12`, cy: `12`, r: `9.5`, fill: `currentColor` }),
              /*#__PURE__*/ c(`circle`, { cx: `16`, cy: `8.5`, r: `4.5`, fill: `var(--bg)` }),
            ],
          },
          `c`
        ),
        /*#__PURE__*/ c(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: /*#__PURE__*/ c(`path`, { d: `M3 4h18L12 21Z`, fill: `currentColor` }),
          },
          `d`
        ),
        /*#__PURE__*/ s(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ c(`circle`, { cx: `12`, cy: `12`, r: `3.5`, fill: `currentColor` }),
              /*#__PURE__*/ c(`ellipse`, {
                cx: `12`,
                cy: `12`,
                rx: `10`,
                ry: `4.5`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                transform: `rotate(-28 12 12)`,
              }),
            ],
          },
          `e`
        ),
        /*#__PURE__*/ c(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: /*#__PURE__*/ c(`path`, {
              d: `M12 1.5 14 10l8.5 2-8.5 2-2 8.5-2-8.5-8.5-2 8.5-2Z`,
              fill: `currentColor`,
            }),
          },
          `f`
        ),
        /*#__PURE__*/ s(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ c(`rect`, {
                x: `3`,
                y: `3`,
                width: `8`,
                height: `8`,
                rx: `2`,
                fill: `currentColor`,
              }),
              /*#__PURE__*/ c(`rect`, {
                x: `13`,
                y: `13`,
                width: `8`,
                height: `8`,
                rx: `4`,
                fill: `currentColor`,
              }),
              /*#__PURE__*/ c(`rect`, {
                x: `13`,
                y: `3`,
                width: `8`,
                height: `8`,
                rx: `2`,
                fill: `currentColor`,
                opacity: `.4`,
              }),
            ],
          },
          `g`
        ),
        /*#__PURE__*/ c(
          `svg`,
          {
            width: `24`,
            height: `24`,
            viewBox: `0 0 24 24`,
            "aria-hidden": `true`,
            children: /*#__PURE__*/ c(`path`, {
              d: `M3 12h4l3-8 4 16 3-8h4`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2.4`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          },
          `h`
        ),
      ]),
      (gt = [
        { fontWeight: 600, fontSize: 22, letterSpacing: `-0.03em` },
        { fontWeight: 500, fontSize: 23, letterSpacing: `0.02em`, textTransform: `lowercase` },
        { fontWeight: 600, fontSize: 21, letterSpacing: `0.14em`, textTransform: `uppercase` },
        { fontWeight: 600, fontSize: 22, letterSpacing: `-0.04em` },
        { fontWeight: 500, fontSize: 22, letterSpacing: `0.01em` },
        { fontWeight: 600, fontSize: 21, letterSpacing: `0.08em`, textTransform: `uppercase` },
      ]),
      j(pt, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `customers` },
        title: {
          type: F.String,
          title: `Heading`,
          defaultValue: `Built for teams that move fast.`,
        },
        logoNames: {
          type: F.String,
          title: `Names`,
          displayTextArea: !0,
          description: `Fictional placeholder wordmarks, one per line. Ignored when logo images are added.`,
          defaultValue: `Nova
Arc
Lumen
Vertex
Orbit
Northstar`,
        },
        logoImages: { type: F.Array, title: `Logo images`, control: { type: F.ResponsiveImage } },
        layout: {
          type: F.Enum,
          title: `Layout`,
          options: [`marquee`, `row`],
          optionTitles: [`Marquee`, `Static row`],
          defaultValue: `marquee`,
        },
        speed: {
          type: F.Number,
          title: `Speed (s)`,
          min: 10,
          max: 120,
          defaultValue: 32,
          hidden: (e) => e.layout !== `marquee`,
        },
      }));
  }))();
}
function vt({ on: e, still: t }) {
  return /*#__PURE__*/ c(`div`, {
    className: `av-pb-tools`,
    children: wt.map(([n, r, i, a, o, l], u) =>
      /*#__PURE__*/ s(
        m.span,
        {
          className: `av-pb-tool`,
          style: { left: a, top: o },
          initial: !t && { opacity: 0, scale: 0.6, rotate: 0, y: 20 },
          animate: e || t ? { opacity: 1, scale: 1, rotate: l, y: 0 } : void 0,
          transition: { duration: 0.7, delay: 0.15 + u * 0.1, ease: [0.175, 0.885, 0.21, 1.4] },
          children: [
            /*#__PURE__*/ c(`i`, {
              style: { background: i },
              children: /*#__PURE__*/ c(G, { name: r, size: 15 }),
            }),
            n,
          ],
        },
        n
      )
    ),
  });
}
function yt({ on: e, still: t }) {
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ c(`div`, {
        className: `av-pb-sheet`,
        children: Tt.map(([n, r], i) =>
          /*#__PURE__*/ s(
            m.div,
            {
              className: `av-pb-li`,
              initial: !t && { opacity: 0, x: -12 },
              animate: e || t ? { opacity: 1, x: 0 } : void 0,
              transition: { duration: 0.6, delay: 0.2 + i * 0.12, ease: W },
              children: [
                /*#__PURE__*/ c(`span`, {
                  className: `av-pb-cb`,
                  style: i === 0 ? { background: `var(--text)`, boxShadow: `none` } : void 0,
                  children:
                    i === 0 &&
                    /*#__PURE__*/ c(G, {
                      name: `check`,
                      size: 16,
                      stroke: 3,
                      style: { color: `var(--bg)`, display: `block`, padding: 2 },
                    }),
                }),
                /*#__PURE__*/ c(`span`, { children: n }),
                /*#__PURE__*/ c(`b`, { children: r }),
              ],
            },
            n
          )
        ),
      }),
      /*#__PURE__*/ c(m.svg, {
        className: `av-pb-cursor`,
        viewBox: `0 0 24 24`,
        "aria-hidden": `true`,
        initial: !t && { left: `70%`, top: `90%`, opacity: 0 },
        animate: e || t ? { left: `15%`, top: `62px`, opacity: 1 } : void 0,
        transition: { duration: 1.2, delay: 0.9, ease: W },
        style: t ? { left: `15%`, top: 62 } : void 0,
        children: /*#__PURE__*/ c(`path`, {
          d: `M4 3l7 18 2.5-7.5L21 11z`,
          fill: `currentColor`,
          stroke: `#fff`,
          strokeWidth: `1.5`,
          strokeLinejoin: `round`,
        }),
      }),
      /*#__PURE__*/ s(m.span, {
        className: `av-pb-clock`,
        initial: !t && { opacity: 0, y: 10 },
        animate: e || t ? { opacity: 1, y: 0 } : void 0,
        transition: { duration: 0.6, delay: 1.3 },
        children: [/*#__PURE__*/ c(G, { name: `clock`, size: 14 }), `6 days to close`],
      }),
    ],
  });
}
function bt({ on: e, still: t }) {
  return /*#__PURE__*/ s(`div`, {
    className: `av-pb-chart`,
    children: [
      /*#__PURE__*/ c(`div`, {
        style: { fontSize: 12, color: `var(--muted)` },
        children: `Spend this quarter`,
      }),
      /*#__PURE__*/ c(`div`, {
        style: {
          fontSize: 22,
          fontWeight: 600,
          color: `var(--text)`,
          marginTop: 4,
          letterSpacing: `-0.02em`,
        },
        children: `$?,???,???`,
      }),
      /*#__PURE__*/ c(`svg`, {
        viewBox: `0 0 400 120`,
        preserveAspectRatio: `none`,
        "aria-hidden": `true`,
        children: /*#__PURE__*/ c(m.path, {
          d: `M0,110 C40,100 60,70 100,78 C140,86 160,40 200,52 C240,64 260,30 300,36 C340,42 360,20 400,24`,
          fill: `none`,
          stroke: Y.blue,
          strokeWidth: `2.5`,
          vectorEffect: `non-scaling-stroke`,
          initial: !t && { pathLength: 0 },
          animate: e || t ? { pathLength: 1 } : void 0,
          transition: { duration: 1.6, delay: 0.2, ease: [0.45, 0, 0.2, 1] },
        }),
      }),
      /*#__PURE__*/ c(`div`, {
        className: `av-pb-fog`,
        children: /*#__PURE__*/ c(m.span, {
          className: `av-pb-q`,
          initial: !t && { scale: 0 },
          animate: e || t ? { scale: 1 } : void 0,
          transition: { duration: 0.6, delay: 1, ease: [0.175, 0.885, 0.21, 1.65] },
          children: `?`,
        }),
      }),
    ],
  });
}
function xt({ i: e, title: t, text: n }) {
  let r = i(null),
    a = p(r, { once: !0, margin: `0px 0px -15% 0px` }),
    o = L(),
    l = Et[e % Et.length];
  return /*#__PURE__*/ c(X, {
    delay: e * 0.08,
    as: `article`,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-pb-card`,
      ref: r,
      children: [
        /*#__PURE__*/ c(`div`, {
          className: `av-pb-vis`,
          "aria-hidden": `true`,
          children: /*#__PURE__*/ c(l, { on: a, still: o }),
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-pb-txt`,
          children: [
            /*#__PURE__*/ s(`span`, { className: `av-pb-n`, children: [`0`, e + 1] }),
            /*#__PURE__*/ c(`h3`, { className: `av-h5`, children: t }),
            /*#__PURE__*/ c(`p`, { className: `av-body`, children: n }),
          ],
        }),
      ],
    }),
  });
}
function St(e) {
  let {
      theme: t = `light`,
      sectionId: n = `problem`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      items: o = ``,
      style: l,
    } = e,
    u = B(o).map((e) => {
      let [t, n] = H(e);
      return { t, x: n || `` };
    });
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: Ct,
    style: l,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ c(K, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ c(`div`, {
          className: `av-pb-grid`,
          children: u.map((e, t) => /*#__PURE__*/ c(xt, { i: t, title: e.t, text: e.x }, t)),
        }),
      ],
    }),
  });
}
var Ct, wt, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (Ct = `
.av-pb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:64px}
.av-pb-card{display:flex;flex-direction:column;border-radius:24px;background:var(--card);overflow:hidden;height:100%}
.av-pb-vis{position:relative;height:240px;overflow:hidden}
.av-pb-txt{padding:4px 32px 32px;display:grid;gap:10px}
.av-pb-n{font-size:13px;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums}
/* 1 · tools */
.av-pb-tools{position:absolute;inset:0}
.av-pb-tool{position:absolute;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px 0 8px;border-radius:14px;background:var(--inner);box-shadow:var(--sh-2);font-size:13px;font-weight:500;color:var(--text);white-space:nowrap}
.av-pb-tool i{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#fff}
/* 2 · manual */
.av-pb-sheet{position:absolute;left:28px;right:28px;top:32px;border-radius:14px;background:var(--inner);box-shadow:var(--sh-2);padding:8px 14px}
.av-pb-li{display:grid;grid-template-columns:18px 1fr auto;gap:10px;align-items:center;height:36px;font-size:12.5px;color:var(--text2)}
.av-pb-li+.av-pb-li{border-top:1px solid var(--line)}
.av-pb-li b{font-weight:600;color:var(--text);font-variant-numeric:tabular-nums}
.av-pb-cb{width:16px;height:16px;border-radius:5px;box-shadow:inset 0 0 0 1.5px var(--line2)}
.av-pb-cursor{position:absolute;width:18px;height:18px;color:var(--text);filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.av-pb-clock{position:absolute;right:20px;bottom:18px;display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:9999px;background:rgba(245,76,62,.12);color:#C8352A;font-size:12px;font-weight:600}
/* 3 · visibility */
.av-pb-chart{position:absolute;left:28px;right:28px;top:32px;bottom:28px;border-radius:14px;background:var(--inner);box-shadow:var(--sh-2);padding:14px 16px;overflow:hidden}
.av-pb-chart svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%}
.av-pb-fog{position:absolute;top:0;bottom:0;right:0;width:58%;background:linear-gradient(90deg,transparent,var(--inner) 35%);display:flex;align-items:center;justify-content:flex-end;padding-right:22px}
.av-pb-q{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--card);color:var(--text);font-weight:600;font-size:20px;box-shadow:0 0 0 6px var(--inner)}
@container (max-width: 1000px){.av-pb-grid{grid-template-columns:1fr;max-width:560px;margin-left:auto;margin-right:auto}}
@container (max-width: 700px){.av-pb-grid{margin-top:40px}.av-pb-txt{padding:4px 24px 24px}.av-pb-vis{height:220px}}
`),
      (wt = [
        [`Cards`, `card`, Y.blue, `12%`, `16%`, -6],
        [`Expenses`, `receipt`, Y.purple, `52%`, `10%`, 5],
        [`Invoices`, `file`, Y.orange, `8%`, `52%`, 4],
        [`Banking`, `bank`, Y.teal, `50%`, `48%`, -5],
        [`Sheets`, `grid`, `#19A463`, `28%`, `76%`, 3],
      ]),
      (Tt = [
        [`Approve Q3 travel spend`, `$18,240`],
        [`Match 214 receipts`, `$42,890`],
        [`Reconcile bank feed`, `$1.2M`],
        [`Export month-end report`, `—`],
      ]),
      (Et = [vt, yt, bt]),
      j(St, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `problem` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `The problem` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Finance shouldn't feel
*this complicated.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: F.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        items: {
          type: F.String,
          title: `Cards`,
          displayTextArea: !0,
          description: `One per line: Title | Text (visuals follow the order)`,
          defaultValue: `Too many tools | Cards, expenses, invoices and banking all live in different places.
Too much manual work | Approvals, reconciliation and reporting still happen by hand.
Too little visibility | It's hard to see where the money is going in real time.`,
        },
      }));
  }))();
}
function Ot({
  i: e,
  value: t,
  label: n,
  detail: r,
  before: a,
  after: o,
  beforeLabel: l,
  afterLabel: u,
}) {
  let d = i(null),
    f = p(d, { once: !0, margin: `0px 0px -15% 0px` }),
    h = L(),
    [g, _] = jt(t),
    v = (e, t) =>
      /*#__PURE__*/ c(m.i, {
        style: { width: `${Math.max(4, Math.min(100, e))}%` },
        initial: !h && { scaleX: 0 },
        animate: f || h ? { scaleX: 1 } : void 0,
        transition: { duration: 1.2, delay: t, ease: W },
      });
  return /*#__PURE__*/ c(X, {
    delay: (e % 2) * 0.08,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-roi-card`,
      ref: d,
      children: [
        /*#__PURE__*/ s(`div`, {
          children: [
            /*#__PURE__*/ s(`div`, {
              className: `av-roi-num`,
              children: [
                /*#__PURE__*/ c(`b`, { children: /*#__PURE__*/ c(J, { value: g, duration: 2 }) }),
                _ && /*#__PURE__*/ c(`small`, { children: _ }),
              ],
            }),
            /*#__PURE__*/ c(`div`, { className: `av-roi-l`, children: n }),
            r && /*#__PURE__*/ c(`p`, { className: `av-roi-d`, children: r }),
          ],
        }),
        (a > 0 || o > 0) &&
          /*#__PURE__*/ s(`div`, {
            className: `av-roi-bars`,
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ s(`div`, {
                className: `av-roi-bar`,
                children: [
                  /*#__PURE__*/ c(`span`, { children: l }),
                  /*#__PURE__*/ c(`span`, { className: `tr`, children: v(a, 0.2) }),
                ],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `av-roi-bar after`,
                children: [
                  /*#__PURE__*/ c(`span`, { children: u }),
                  /*#__PURE__*/ c(`span`, { className: `tr`, children: v(o, 0.45) }),
                ],
              }),
            ],
          }),
      ],
    }),
  });
}
function kt(e) {
  let {
      theme: t = `light`,
      sectionId: n = `roi`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      metrics: o = ``,
      beforeLabel: l = `Before`,
      afterLabel: u = `With Avvyren`,
      footnote: d = ``,
      style: f,
    } = e,
    p = B(o).map((e) => {
      let [t, n = ``, r = ``, i = ``, a = ``] = H(e);
      return { v: t, label: n, detail: r, b: parseFloat(i) || 0, a: parseFloat(a) || 0 };
    });
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: At,
    style: f,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-roi-top`,
          children: [
            /*#__PURE__*/ s(`div`, {
              style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 20,
                alignItems: `flex-start`,
              },
              children: [
                r && /*#__PURE__*/ c(X, { children: /*#__PURE__*/ c(de, { text: r }) }),
                /*#__PURE__*/ c(ge, { text: i, className: `av-h1` }),
              ],
            }),
            a &&
              /*#__PURE__*/ c(X, {
                delay: 0.1,
                children: /*#__PURE__*/ c(`p`, { className: `av-lead`, children: a }),
              }),
          ],
        }),
        /*#__PURE__*/ c(`div`, {
          className: `av-roi-grid`,
          children: p.map((e, t) =>
            /*#__PURE__*/ c(
              Ot,
              {
                i: t,
                value: e.v,
                label: e.label,
                detail: e.detail,
                before: e.b,
                after: e.a,
                beforeLabel: l,
                afterLabel: u,
              },
              t
            )
          ),
        }),
        d && /*#__PURE__*/ c(`p`, { className: `av-roi-foot`, children: d }),
      ],
    }),
  });
}
var At, jt;
function Mt() {
  return (Mt = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (At = `
.av-roi-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:48px;align-items:end}
.av-roi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:64px}
.av-roi-card{display:flex;flex-direction:column;justify-content:space-between;gap:40px;min-height:340px;padding:40px;border-radius:32px;background:var(--card)}
.av-roi-num{display:flex;align-items:baseline;gap:10px;font-family:"Switzer",sans-serif;font-weight:500;color:var(--text);line-height:.9}
.av-roi-num b{font-weight:500;font-size:clamp(72px,10cqi,144px);letter-spacing:-.035em}
.av-roi-num small{font-size:clamp(24px,2.6cqi,36px);letter-spacing:-.01em;color:var(--text2)}
.av-roi-l{font-family:"Switzer",sans-serif;font-size:22px;font-weight:500;color:var(--text);margin-top:16px}
.av-roi-d{font-size:15px;color:var(--text2);margin-top:6px;max-width:380px}
.av-roi-bars{display:grid;gap:10px}
.av-roi-bar{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;font-size:12.5px;color:var(--muted)}
.av-roi-bar .tr{height:8px;border-radius:9999px;background:var(--sunk);overflow:hidden}
.av-roi-bar .tr i{display:block;height:100%;border-radius:inherit;background:var(--line2);transform-origin:left}
.av-roi-bar.after{color:var(--text);font-weight:500}
.av-roi-bar.after .tr i{background:var(--brand)}
.av-roi-foot{margin-top:24px;font-size:12px;color:var(--muted)}
@container (max-width: 1000px){.av-roi-top{grid-template-columns:1fr;gap:20px}.av-roi-card{padding:32px;min-height:300px}}
@container (max-width: 700px){.av-roi-grid{grid-template-columns:1fr;margin-top:40px}.av-roi-card{padding:28px 24px;border-radius:24px;min-height:0;gap:32px}}
`),
      (jt = (e = ``) => {
        let t = String(e).match(/^([^\d]*[\d.,]+)\s*(.*)$/);
        return t ? [t[1], t[2]] : [e, ``];
      }),
      j(kt, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `roi` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Impact` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Less admin.
*More momentum.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: F.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Finance teams on Avvyren close faster, chase fewer receipts and spend their time on decisions instead of data entry.`,
        },
        metrics: {
          type: F.String,
          title: `Metrics`,
          displayTextArea: !0,
          description: `One per line: Value | Label | Detail | Before % | After % (bars optional)`,
          defaultValue: `720 hrs | saved annually | Hours your team no longer spends on receipts and reconciliation. | 100 | 22
68% | expenses automated | Captured, coded and approved without anyone touching them. | 12 | 68
32% | faster approvals | Requests reach the right approver with context attached. | 100 | 68
4.2× | faster reconciliation | Bank feeds and card spend match in real time. | 100 | 24`,
        },
        beforeLabel: { type: F.String, title: `Before label`, defaultValue: `Before` },
        afterLabel: { type: F.String, title: `After label`, defaultValue: `With Avvyren` },
        footnote: {
          type: F.String,
          title: `Footnote`,
          defaultValue: `Illustrative figures based on a 200-person company. Replace with your own data.`,
        },
      }));
  }))();
}
function Nt(e) {
  let {
      theme: t = `subtle`,
      sectionId: n = `product`,
      eyebrow: a = ``,
      title: o,
      subtitle: l = ``,
      tabs: u = ``,
      autoplay: d = !0,
      interval: h = 6,
      workspace: _ = `Northstar Inc.`,
      backdrop: v = `gradient`,
      overview: y,
      spending: b,
      expenses: x,
      payments: S,
      style: C,
    } = e,
    w = L(),
    T = B(u).map((e) => {
      let [t, n] = H(e);
      return { label: t, desc: n || `` };
    }),
    E = Math.min(4, T.length) || 1,
    [D, ee] = r(0),
    [O, k] = r(!1),
    A = i(null),
    j = p(A, { margin: `-20% 0px` }),
    M = p(A, { once: !0, margin: `-15% 0px` }) || w,
    N = d && !O && !w && j;
  f(() => {
    if (!N) return;
    let e = setTimeout(() => ee((e) => (e + 1) % E), Math.max(2, h) * 1e3);
    return () => clearTimeout(e);
  }, [N, D, h, E]);
  let P = { ...Ve, ...(y || {}) },
    F = [
      /*#__PURE__*/ c(Oe, { d: P, play: M }),
      /*#__PURE__*/ c(ke, { d: { ...He, ...(b || {}) }, play: M }),
      /*#__PURE__*/ c(Ae, { d: { ...Ue, ...(x || {}) }, play: M }),
      /*#__PURE__*/ c(je, { d: { ...We, ...(S || {}) }, play: M }),
    ];
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: Pt,
    style: C,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      ref: A,
      children: [
        /*#__PURE__*/ c(K, { eyebrow: a, title: o, subtitle: l, align: `center` }),
        /*#__PURE__*/ s(X, {
          delay: 0.1,
          children: [
            /*#__PURE__*/ c(`div`, {
              className: `av-sc-tabs`,
              children: /*#__PURE__*/ c(`div`, {
                className: `av-sc-tl`,
                role: `tablist`,
                "aria-label": `Dashboard views`,
                onKeyDown: (e) => {
                  if (e.key !== `ArrowRight` && e.key !== `ArrowLeft`) return;
                  e.preventDefault();
                  let t = (D + (e.key === `ArrowRight` ? 1 : E - 1)) % E;
                  (k(!0), ee(t), e.currentTarget.querySelectorAll(`button`)[t]?.focus());
                },
                children: T.slice(0, E).map((e, t) =>
                  /*#__PURE__*/ s(
                    `button`,
                    {
                      role: `tab`,
                      id: `av-sc-t${t}`,
                      "aria-selected": D === t,
                      "aria-controls": `av-sc-panel`,
                      tabIndex: D === t ? 0 : -1,
                      className: `av-sc-tab av-focus${D === t ? ` on` : ``}`,
                      onClick: () => {
                        (k(!0), ee(t));
                      },
                      children: [
                        D === t &&
                          /*#__PURE__*/ c(m.span, {
                            className: `av-sc-pill`,
                            layoutId: `av-sc-pill-${n}`,
                            transition: { type: `spring`, stiffness: 420, damping: 36 },
                            children:
                              N &&
                              /*#__PURE__*/ c(
                                m.i,
                                {
                                  initial: { scaleX: 0 },
                                  animate: { scaleX: 1 },
                                  transition: { duration: Math.max(2, h), ease: `linear` },
                                  style: { width: `100%` },
                                },
                                D
                              ),
                          }),
                        e.label,
                      ],
                    },
                    t
                  )
                ),
              }),
            }),
            /*#__PURE__*/ c(`div`, {
              className: `av-sc-cap`,
              "aria-live": `polite`,
              children: /*#__PURE__*/ c(g, {
                mode: `wait`,
                initial: !1,
                children: /*#__PURE__*/ c(
                  m.p,
                  {
                    className: `av-lead`,
                    initial: { opacity: 0, y: 6 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                    transition: { duration: 0.25 },
                    children: T[D]?.desc,
                  },
                  D
                ),
              }),
            }),
          ],
        }),
        /*#__PURE__*/ c(X, {
          delay: 0.15,
          children: /*#__PURE__*/ c(`div`, {
            className: `av-sc-stage ${v}`,
            children: /*#__PURE__*/ c(De, {
              className: `av-sc-dash`,
              workspace: _,
              active: Ft[D],
              cash: P.cash,
              cashLabel: P.cashLabel,
              badge: P.approvals,
              children: /*#__PURE__*/ c(`div`, {
                className: `av-sc-view`,
                id: `av-sc-panel`,
                role: `tabpanel`,
                "aria-labelledby": `av-sc-t${D}`,
                children: w
                  ? F[D]
                  : /*#__PURE__*/ c(g, {
                      mode: `wait`,
                      initial: !1,
                      children: /*#__PURE__*/ c(
                        m.div,
                        {
                          initial: { opacity: 0, y: 14 },
                          animate: { opacity: 1, y: 0 },
                          exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
                          transition: { duration: 0.45, ease: W },
                          children: F[D],
                        },
                        D
                      ),
                    }),
              }),
            }),
          }),
        }),
      ],
    }),
  });
}
var Pt, Ft;
function It() {
  return (It = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      Ke(),
      (Pt = `
.av-sc-tabs{display:flex;justify-content:center;margin-top:48px}
.av-sc-tl{position:relative;display:inline-flex;gap:4px;padding:4px;border-radius:9999px;background:var(--sunk);max-width:100%;overflow-x:auto;scrollbar-width:none}
.av-sc-tl::-webkit-scrollbar{display:none}
.av-sc-tab{position:relative;height:44px;padding:0 22px;border-radius:9999px;font-family:inherit;font-size:15px;font-weight:500;color:var(--text2);white-space:nowrap;transition:color .3s var(--e);isolation:isolate}
.av-sc-tab:hover{color:var(--text)}
.av-sc-tab.on{color:var(--text)}
.av-sc-pill{position:absolute;inset:0;border-radius:inherit;background:var(--inner);box-shadow:var(--sh-2);z-index:-1;overflow:hidden}
.av-sc-pill i{position:absolute;left:0;bottom:0;height:2px;background:var(--brand);transform-origin:left}
.av-sc-cap{text-align:center;margin:20px auto 0;max-width:560px;min-height:48px}
.av-sc-stage{position:relative;margin-top:40px;border-radius:32px;padding:56px 56px 0;overflow:hidden;isolation:isolate}
.av-sc-stage.gradient{background:radial-gradient(70% 90% at 15% 0%,#BFD6FF 0%,transparent 60%),radial-gradient(60% 80% at 100% 20%,#E3D7FF 0%,transparent 60%),linear-gradient(180deg,#EEF2FB,#F7F7F7)}
.av-sc-stage.plain{background:var(--card)}
.av-root[data-theme="dark"] .av-sc-stage.gradient{background:radial-gradient(70% 90% at 15% 0%,rgba(6,102,235,.45) 0%,transparent 60%),radial-gradient(60% 80% at 100% 20%,rgba(121,82,246,.35) 0%,transparent 60%),${Y.ink}}
.av-sc-dash{border-bottom-left-radius:0;border-bottom-right-radius:0}
.av-sc-view{min-height:600px}
@container (max-width: 1000px){.av-sc-stage{padding:32px 24px 0}.av-sc-view{min-height:0}}
@container (max-width: 700px){.av-sc-stage{padding:16px 8px 0;border-radius:24px;margin-top:28px}.av-sc-tabs{margin-top:32px}.av-sc-tl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}.av-sc-tab{padding:0 4px;height:40px;font-size:13px}}
${Ne}
`),
      (Ft = [0, 1, 3, 4]),
      j(Nt, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `subtle` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `product` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Product` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `See your business
*finances clearly.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: F.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        tabs: {
          type: F.String,
          title: `Tabs`,
          displayTextArea: !0,
          description: `Up to 4, one per line: Label | Caption (order: Overview, Spending, Expenses, Payments views)`,
          defaultValue: `Overview | Every account, card and approval in one live view.
Spending | Budgets, categories and merchants, tracked as money moves.
Expenses | Receipts captured, categorized and approved automatically.
Payments | Invoices in, approvals routed, vendors paid on time.`,
        },
        autoplay: {
          type: F.Boolean,
          title: `Autoplay`,
          defaultValue: !0,
          description: `Stops when a visitor clicks a tab.`,
        },
        interval: {
          type: F.Number,
          title: `Seconds / tab`,
          min: 2,
          max: 20,
          defaultValue: 6,
          hidden: (e) => !e.autoplay,
        },
        workspace: { type: F.String, title: `Workspace`, defaultValue: `Northstar Inc.` },
        backdrop: {
          type: F.Enum,
          title: `Backdrop`,
          options: [`gradient`, `plain`],
          optionTitles: [`Gradient`, `Plain`],
          defaultValue: `gradient`,
        },
        overview: { type: F.Object, title: `Overview data`, controls: Me(Ve, F, Ge) },
        spending: { type: F.Object, title: `Spending data`, controls: Me(He, F, Ge) },
        expenses: { type: F.Object, title: `Expenses data`, controls: Me(Ue, F, Ge) },
        payments: { type: F.Object, title: `Payments data`, controls: Me(We, F, Ge) },
      }));
  }))();
}
function Lt({ on: e, still: t }) {
  let [n, i] = r(t);
  return (
    f(() => {
      if (!e || t) return;
      let n = setTimeout(() => i(!0), 900);
      return () => clearTimeout(n);
    }, [e, t]),
    /*#__PURE__*/ s(a, {
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-so-mini`,
          style: { marginBottom: 10 },
          children: [
            /*#__PURE__*/ c(`span`, { className: `av-so-mc` }),
            /*#__PURE__*/ s(`div`, {
              style: { minWidth: 0, flex: 1 },
              children: [
                /*#__PURE__*/ c(`div`, {
                  style: { fontWeight: 600, fontSize: 14 },
                  children: `Software · •• 4821`,
                }),
                /*#__PURE__*/ c(`div`, {
                  style: { fontSize: 12, color: Y.muted },
                  children: `Owner: Priya Shah`,
                }),
              ],
            }),
            /*#__PURE__*/ c(`span`, {
              className: `av-so-chip`,
              style: { background: `rgba(9,190,103,.12)`, color: `#05874A` },
              children: `Active`,
            }),
          ],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-so-row`,
          children: [`Monthly limit`, /*#__PURE__*/ c(`b`, { children: `$5,000` })],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-so-row`,
          children: [
            `Lock to software vendors`,
            /*#__PURE__*/ c(`span`, {
              className: `av-so-tg${n ? ` on` : ``}`,
              children: /*#__PURE__*/ c(`i`, {}),
            }),
          ],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-so-row`,
          style: { display: `block`, height: `auto`, padding: `12px 0 4px` },
          children: [
            /*#__PURE__*/ s(`div`, {
              style: { display: `flex`, justifyContent: `space-between` },
              children: [
                `Spent this month`,
                /*#__PURE__*/ s(`b`, {
                  children: [
                    /*#__PURE__*/ c(J, { value: `$3,240`, start: e, delay: 0.3 }),
                    ` / $5,000`,
                  ],
                }),
              ],
            }),
            /*#__PURE__*/ c(`div`, {
              className: `av-so-prog`,
              children: /*#__PURE__*/ c(m.i, {
                initial: !t && { scaleX: 0 },
                animate: e || t ? { scaleX: 1 } : void 0,
                transition: { duration: 1.2, delay: 0.3, ease: W },
                style: { width: `65%` },
              }),
            }),
          ],
        }),
      ],
    })
  );
}
function Rt({ on: e, still: t }) {
  let n = [
    [`Meals`, `rgba(121,82,246,.12)`, Y.purple],
    [`Receipt matched`, `rgba(9,190,103,.12)`, `#05874A`],
    [`Within policy`, `rgba(9,190,103,.12)`, `#05874A`],
  ];
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-so-rcp`,
        children: [
          /*#__PURE__*/ c(m.div, {
            className: `av-so-paper`,
            initial: !t && { y: -60, rotate: -14, opacity: 0 },
            animate: e || t ? { y: 0, rotate: -4, opacity: 1 } : void 0,
            transition: { duration: 0.9, delay: 0.2, ease: W },
            children: Array.from({ length: 9 }).map((e, t) => /*#__PURE__*/ c(`i`, {}, t)),
          }),
          /*#__PURE__*/ s(`div`, {
            children: [
              /*#__PURE__*/ c(`div`, {
                style: { fontWeight: 600, fontSize: 15 },
                children: `Corner Bistro`,
              }),
              /*#__PURE__*/ c(`div`, {
                style: { fontSize: 12.5, color: Y.muted, marginTop: 2 },
                children: `Client lunch · Jamie Lee`,
              }),
              /*#__PURE__*/ c(`div`, {
                style: { fontWeight: 600, fontSize: 22, marginTop: 6, letterSpacing: `-0.02em` },
                children: `$84.60`,
              }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ c(`div`, {
        style: { display: `flex`, flexWrap: `wrap`, gap: 8, marginTop: 16 },
        children: n.map(([n, r, i], a) =>
          /*#__PURE__*/ s(
            m.span,
            {
              className: `av-so-chip`,
              style: { background: r, color: i },
              initial: !t && { opacity: 0, scale: 0.6 },
              animate: e || t ? { opacity: 1, scale: 1 } : void 0,
              transition: { duration: 0.5, delay: 0.9 + a * 0.25, ease: ae },
              children: [
                /*#__PURE__*/ c(G, { name: a === 0 ? `sparkles` : `check`, size: 12, stroke: 2.4 }),
                n,
              ],
            },
            n
          )
        ),
      }),
      /*#__PURE__*/ s(`div`, {
        className: `av-so-row`,
        style: { marginTop: 10 },
        children: [`Submitted by AI in`, /*#__PURE__*/ c(`b`, { children: `4 sec` })],
      }),
    ],
  });
}
function zt({ on: e, still: t }) {
  let [n, i] = r(t);
  return (
    f(() => {
      if (!e || t) return;
      let n = setTimeout(() => i(!0), 1600);
      return () => clearTimeout(n);
    }, [e, t]),
    /*#__PURE__*/ s(a, {
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-so-mini`,
          children: [
            /*#__PURE__*/ c(`span`, {
              style: {
                width: 40,
                height: 40,
                borderRadius: 12,
                background: `rgba(0,161,122,.12)`,
                color: Y.teal,
                display: `grid`,
                placeItems: `center`,
              },
              children: /*#__PURE__*/ c(G, { name: `file`, size: 18 }),
            }),
            /*#__PURE__*/ s(`div`, {
              style: { flex: 1, minWidth: 0 },
              children: [
                /*#__PURE__*/ c(`div`, {
                  style: { fontWeight: 600, fontSize: 14 },
                  children: `Northwind Logistics`,
                }),
                /*#__PURE__*/ c(`div`, {
                  style: { fontSize: 12, color: Y.muted },
                  children: `INV-2041 · Due Oct 14`,
                }),
              ],
            }),
            /*#__PURE__*/ c(`b`, { style: { fontSize: 16 }, children: `$8,920.00` }),
          ],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-so-row`,
          style: { marginTop: 8 },
          children: [`Approved by`, /*#__PURE__*/ c(`b`, { children: `Sarah K. · Finance` })],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-so-row`,
          children: [`Pay from`, /*#__PURE__*/ c(`b`, { children: `Operating •• 2210` })],
        }),
        /*#__PURE__*/ c(`div`, {
          className: `av-so-btn${n ? ` done` : ``}`,
          style: { transition: `background-color .4s var(--e)` },
          children: /*#__PURE__*/ c(
            m.span,
            {
              initial: !t && { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { duration: 0.4, ease: W },
              style: { display: `flex`, alignItems: `center`, gap: 6 },
              children: n
                ? /*#__PURE__*/ s(a, {
                    children: [
                      /*#__PURE__*/ c(G, { name: `check`, size: 15, stroke: 2.6 }),
                      `Scheduled for Oct 14`,
                    ],
                  })
                : /*#__PURE__*/ s(a, {
                    children: [
                      `Schedule payment`,
                      /*#__PURE__*/ c(G, { name: `arrow-right`, size: 15 }),
                    ],
                  }),
            },
            n ? `d` : `p`
          ),
        }),
      ],
    })
  );
}
function Bt({ on: e, still: t }) {
  return /*#__PURE__*/ s(a, {
    children: [
      /*#__PURE__*/ c(`div`, {
        style: { fontSize: 12.5, color: Y.muted },
        children: `Cash runway`,
      }),
      /*#__PURE__*/ s(`div`, {
        style: { fontWeight: 600, fontSize: 28, letterSpacing: `-0.02em`, marginTop: 2 },
        children: [/*#__PURE__*/ c(J, { value: `26`, start: e, delay: 0.2 }), ` months`],
      }),
      /*#__PURE__*/ s(`div`, {
        style: { position: `relative`, marginTop: 10 },
        children: [
          /*#__PURE__*/ s(`svg`, {
            viewBox: `0 0 400 110`,
            style: { width: `100%`, height: 110, display: `block`, overflow: `visible` },
            "aria-hidden": `true`,
            children: [
              /*#__PURE__*/ c(m.path, {
                d: `M0,96 C30,90 50,70 80,74 C110,78 130,54 160,58 C190,62 210,40 240,44`,
                fill: `none`,
                stroke: Y.ink,
                strokeWidth: `2.5`,
                strokeLinecap: `round`,
                initial: !t && { pathLength: 0 },
                animate: e || t ? { pathLength: 1 } : void 0,
                transition: { duration: 1.2, delay: 0.2, ease: [0.45, 0, 0.2, 1] },
              }),
              /*#__PURE__*/ c(m.path, {
                d: `M240,44 C270,48 290,30 320,28 C350,26 370,14 400,12`,
                fill: `none`,
                stroke: Y.blue,
                strokeWidth: `2.5`,
                strokeLinecap: `round`,
                strokeDasharray: `5 6`,
                initial: !t && { opacity: 0 },
                animate: e || t ? { opacity: 1 } : void 0,
                transition: { duration: 0.8, delay: 1.3 },
              }),
              /*#__PURE__*/ c(`circle`, {
                cx: `240`,
                cy: `44`,
                r: `5`,
                fill: `#fff`,
                stroke: Y.ink,
                strokeWidth: `2.5`,
              }),
            ],
          }),
          /*#__PURE__*/ s(m.span, {
            className: `av-so-insight`,
            initial: !t && { opacity: 0, y: 8 },
            animate: e || t ? { opacity: 1, y: 0 } : void 0,
            transition: { duration: 0.6, delay: 1.8, ease: ae },
            children: [
              /*#__PURE__*/ c(G, { name: `sparkles`, size: 13 }),
              `Forecast +12% next quarter`,
            ],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        style: { display: `flex`, gap: 16, fontSize: 12, color: Y.muted, marginTop: 8 },
        children: [
          /*#__PURE__*/ s(`span`, {
            style: { display: `flex`, alignItems: `center`, gap: 6 },
            children: [
              /*#__PURE__*/ c(`i`, {
                style: { width: 14, height: 2.5, background: Y.ink, borderRadius: 2 },
              }),
              `Actual`,
            ],
          }),
          /*#__PURE__*/ s(`span`, {
            style: { display: `flex`, alignItems: `center`, gap: 6 },
            children: [
              /*#__PURE__*/ c(`i`, {
                style: { width: 14, height: 2.5, background: Y.blue, borderRadius: 2 },
              }),
              `Forecast`,
            ],
          }),
        ],
      }),
    ],
  });
}
function Vt({ i: e, title: t, text: n, href: r, color: a, linkLabel: o }) {
  let l = i(null),
    u = p(l, { once: !0, margin: `0px 0px -20% 0px` }),
    d = L(),
    f = Kt[e % Kt.length],
    m = Wt[a] || (a && a.startsWith(`#`) ? a : Wt[Gt[e % 4]]);
  return /*#__PURE__*/ c(X, {
    delay: (e % 2) * 0.08,
    as: `article`,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-so-card`,
      style: { background: m },
      ref: l,
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-so-txt`,
          children: [
            /*#__PURE__*/ c(`h3`, { className: `av-h4`, children: t }),
            /*#__PURE__*/ c(`p`, { className: `av-body`, children: n }),
            o &&
              r &&
              /*#__PURE__*/ s(`a`, {
                className: `av-link`,
                href: r,
                children: [
                  /*#__PURE__*/ c(`span`, { children: o }),
                  /*#__PURE__*/ c(G, { name: `arrow-right`, size: 16 }),
                ],
              }),
          ],
        }),
        /*#__PURE__*/ c(`div`, {
          className: `av-so-vis`,
          "aria-hidden": `true`,
          children: /*#__PURE__*/ c(`div`, {
            className: `av-so-ui`,
            children: /*#__PURE__*/ c(f, { on: u, still: d }),
          }),
        }),
      ],
    }),
  });
}
function Ht(e) {
  let {
      theme: t = `light`,
      sectionId: n = `solutions`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      items: o = ``,
      linkLabel: l = `Learn more`,
      style: u,
    } = e,
    d = B(o).map((e, t) => {
      let [n, r = ``, i = ``, a = ``] = H(e);
      return { t: n, x: r, href: i, c: a || Gt[t % 4] };
    });
  return /*#__PURE__*/ c(U, {
    theme: t,
    id: n,
    css: Ut,
    style: u,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ c(K, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ c(`div`, {
          className: `av-so-grid`,
          children: d.map((e, t) =>
            /*#__PURE__*/ c(
              Vt,
              { i: t, title: e.t, text: e.x, href: e.href, color: e.c, linkLabel: l },
              t
            )
          ),
        }),
      ],
    }),
  });
}
var Ut, Wt, Gt, Kt;
function qt() {
  return (qt = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (Ut = `
.av-so-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:64px}
.av-so-card{position:relative;display:flex;flex-direction:column;min-height:500px;border-radius:32px;overflow:hidden;color:#fff;isolation:isolate}
.av-so-card::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 60% at 100% 100%,rgba(255,255,255,.22),transparent 60%)}
.av-so-txt{display:grid;gap:12px;padding:40px 40px 0;max-width:460px}
.av-so-txt h3{color:#fff}
.av-so-txt p{color:rgba(255,255,255,.82)}
.av-so-txt .av-link{color:#fff;margin-top:6px}
.av-so-txt .av-link:hover{color:#fff;opacity:.8}
.av-so-vis{position:relative;flex:1;min-height:260px;margin-top:24px}
.av-so-ui{position:absolute;left:40px;right:40px;bottom:-1px;border-radius:20px 20px 0 0;background:#fff;color:${Y.text};padding:20px;box-shadow:0 -10px 40px rgba(0,0,0,.12);transition:translate .45s var(--e)}
.av-so-card:hover .av-so-ui{translate:0 -6px}
.av-so-row{display:flex;align-items:center;justify-content:space-between;gap:12px;height:44px;font-size:13.5px;color:${Y.text2}}
.av-so-row+.av-so-row{border-top:1px solid ${Y.subtle}}
.av-so-row b{color:${Y.text};font-weight:600;font-variant-numeric:tabular-nums}
.av-so-tg{position:relative;width:36px;height:22px;border-radius:9999px;background:${Y.strong};flex-shrink:0;transition:background-color .3s var(--e)}
.av-so-tg i{position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:translate .3s var(--e)}
.av-so-tg.on{background:${Y.green}}
.av-so-tg.on i{translate:14px 0}
.av-so-prog{height:8px;border-radius:9999px;background:${Y.subtle};overflow:hidden;margin-top:10px}
.av-so-prog i{display:block;height:100%;border-radius:inherit;background:${Y.blue};transform-origin:left}
.av-so-mini{display:flex;align-items:center;gap:12px}
.av-so-mc{width:52px;height:34px;border-radius:7px;background:linear-gradient(135deg,${Y.blue},${Y.purple});flex-shrink:0;position:relative}
.av-so-mc::after{content:"";position:absolute;left:7px;bottom:7px;width:14px;height:3px;border-radius:2px;background:rgba(255,255,255,.7)}
.av-so-chip{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:9999px;font-size:12px;font-weight:600;white-space:nowrap}
.av-so-rcp{display:flex;gap:14px;align-items:center}
.av-so-paper{width:58px;height:74px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.14);padding:9px 8px;display:grid;gap:5px;align-content:start;flex-shrink:0}
.av-so-paper i{height:3px;border-radius:2px;background:${Y.line}}
.av-so-paper i:nth-child(2n){width:65%}
.av-so-btn{display:flex;align-items:center;justify-content:center;gap:6px;height:40px;border-radius:9999px;background:${Y.ink};color:#fff;font-size:13.5px;font-weight:600;margin-top:14px;overflow:hidden;position:relative}
.av-so-btn.done{background:${Y.green}}
.av-so-insight{position:absolute;right:16px;top:14px;display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:9999px;background:${Y.ink};color:#fff;font-size:12px;font-weight:600;box-shadow:0 8px 20px rgba(0,0,0,.2)}
@container (max-width: 1000px){.av-so-card{min-height:520px}.av-so-txt{padding:32px 32px 0}.av-so-ui{left:24px;right:24px}}
@container (max-width: 760px){.av-so-grid{grid-template-columns:1fr}.av-so-card{min-height:500px}}
@container (max-width: 700px){.av-so-grid{margin-top:40px}.av-so-card{border-radius:24px;min-height:0}.av-so-vis{min-height:272px}.av-so-txt{padding:28px 24px 0}.av-so-ui{left:16px;right:16px;padding:16px}}
`),
      (Wt = {
        blue: `linear-gradient(160deg,#0666EB 0%,#2F4FE0 100%)`,
        purple: `linear-gradient(160deg,#7952F6 0%,#5B34D9 100%)`,
        teal: `linear-gradient(160deg,#00A17A 0%,#007F6A 100%)`,
        ink: `linear-gradient(160deg,#23272B 0%,#191C1F 100%)`,
        pink: `linear-gradient(160deg,#E950A4 0%,#C33585 100%)`,
        orange: `linear-gradient(160deg,#F08A1C 0%,#D97400 100%)`,
        sky: `linear-gradient(160deg,#18A0F0 0%,#008FE1 100%)`,
      }),
      (Gt = [`blue`, `purple`, `teal`, `ink`]),
      (Kt = [Lt, Rt, zt, Bt]),
      j(Ht, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `light` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `solutions` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `The platform` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `One platform.
*Every financial workflow.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: F.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        items: {
          type: F.String,
          title: `Cards`,
          displayTextArea: !0,
          description: `One per line: Title | Text | Link | Color (blue, purple, teal, ink, pink, orange, sky or #hex)`,
          defaultValue: `Spend Management | Control every dollar before it leaves the business. | #product | blue
Expense Automation | Capture receipts, categorize expenses and automate approvals. | #product | purple
Bill Pay | Manage invoices and vendor payments without the paperwork. | #product | teal
Financial Intelligence | Understand where your money goes and what happens next. | #ai | ink`,
        },
        linkLabel: { type: F.String, title: `Link label`, defaultValue: `Learn more` },
      }));
  }))();
}
function Jt(e) {
  let {
      theme: t = `subtle`,
      sectionId: n = `workflow`,
      eyebrow: a = ``,
      title: o,
      subtitle: l = ``,
      steps: u = ``,
      stepDelay: d = 0.6,
      footnote: h = ``,
      style: g,
    } = e,
    _ = L(),
    v = B(u).map((e) => {
      let [t, n = ``, r = ``] = H(e);
      return { icon: te(t, `check-circle`), t: se(t), d: n, s: r };
    }),
    y = v.length || 1,
    b = i(null),
    x = p(b, { once: !0, margin: `0px 0px -25% 0px` }),
    [S, C] = r(_ ? y : 0);
  f(() => {
    if (_) return C(y);
    if (!x) return;
    let e = v.map((e, t) => setTimeout(() => C(t + 1), 250 + t * d * 1e3));
    return () => e.forEach(clearTimeout);
  }, [x, _, y, d]);
  let w = S >= y,
    T = y > 1 ? Math.max(0, (S - 1) / (y - 1)) : 1,
    [E, D] = r(!1);
  return (
    f(() => {
      let e = b.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = new ResizeObserver(([e]) => D(e.contentRect.width <= 952));
      return (t.observe(e), () => t.disconnect());
    }, []),
    /*#__PURE__*/ c(U, {
      theme: t,
      id: n,
      css: Yt,
      style: g,
      className: `av-wf${w ? ` done` : ``}`,
      children: /*#__PURE__*/ s(`div`, {
        className: `av-wrap`,
        children: [
          /*#__PURE__*/ c(K, { eyebrow: a, title: o, subtitle: l, align: `center` }),
          /*#__PURE__*/ s(`ol`, {
            className: `av-wf-flow`,
            ref: b,
            style: { "--n": y },
            children: [
              /*#__PURE__*/ s(`li`, {
                className: `av-wf-line`,
                "aria-hidden": `true`,
                children: [
                  /*#__PURE__*/ c(m.div, {
                    className: `av-wf-fill`,
                    initial: !1,
                    animate: E ? { scaleY: T, scaleX: 1 } : { scaleX: T, scaleY: 1 },
                    transition: { duration: _ ? 0 : d, ease: W },
                  }),
                  /*#__PURE__*/ c(`span`, { className: `av-wf-pulse` }),
                ],
              }),
              v.map((e, t) =>
                /*#__PURE__*/ s(
                  X,
                  {
                    as: `li`,
                    delay: t * 0.06,
                    className: `av-wf-node${t < S ? ` on` : ``}${t === S - 1 && !w ? ` cur` : ``}`,
                    children: [
                      /*#__PURE__*/ s(`span`, {
                        className: `av-wf-ic`,
                        "aria-hidden": `true`,
                        children: [
                          /*#__PURE__*/ c(G, { name: e.icon, size: 30, stroke: 1.6 }),
                          /*#__PURE__*/ c(`span`, {
                            className: `av-wf-ok`,
                            children: /*#__PURE__*/ c(G, { name: `check`, size: 15, stroke: 3 }),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ s(`span`, {
                        className: `av-wf-n`,
                        children: [`Step `, String(t + 1).padStart(2, `0`)],
                      }),
                      /*#__PURE__*/ c(`h3`, { className: `av-wf-t`, children: e.t }),
                      e.d && /*#__PURE__*/ c(`p`, { className: `av-wf-d`, children: e.d }),
                      e.s &&
                        /*#__PURE__*/ s(`span`, {
                          className: `av-wf-st`,
                          children: [
                            /*#__PURE__*/ c(G, {
                              name: t < S ? `check` : `clock`,
                              size: 12,
                              stroke: 2.4,
                            }),
                            e.s,
                          ],
                        }),
                    ],
                  },
                  t
                )
              ),
            ],
          }),
          h &&
            /*#__PURE__*/ c(X, {
              className: `av-wf-foot`,
              children: /*#__PURE__*/ s(`span`, {
                children: [
                  /*#__PURE__*/ c(G, { name: `zap`, size: 16, style: { color: Y.blue } }),
                  h,
                ],
              }),
            }),
        ],
      }),
    })
  );
}
var Yt;
function Xt() {
  return (Xt = e(() => {
    (u(),
      d(),
      S(),
      v(),
      z(),
      (Yt = `
.av-wf-flow{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:16px;margin-top:72px}
.av-wf-line{list-style:none;position:absolute;left:calc(100% / var(--n) / 2);right:calc(100% / var(--n) / 2);top:52px;height:2px;background:var(--line2);border-radius:2px}
.av-wf-fill{position:absolute;inset:0;background:var(--brand);transform-origin:left;border-radius:inherit}
.av-wf-pulse{position:absolute;top:-3px;width:60px;height:8px;border-radius:9999px;background:linear-gradient(90deg,transparent,var(--brand));opacity:0;animation:av-wf-run 3.2s var(--e) infinite;animation-play-state:paused}
.av-wf.done .av-wf-pulse{opacity:1;animation-play-state:running}
@keyframes av-wf-run{from{left:-60px}to{left:100%}}
.av-wf-node{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}
.av-wf-ic{position:relative;z-index:1;width:104px;height:104px;border-radius:32px;display:grid;place-items:center;background:var(--inner);color:var(--muted);box-shadow:0 0 0 1px var(--line),var(--sh-1);transition:background-color .45s var(--e),color .45s var(--e),box-shadow .45s var(--e)}
.av-wf-ic::after{content:"";position:absolute;inset:-8px;border-radius:38px;box-shadow:0 0 0 2px var(--brand);opacity:0;transition:opacity .45s var(--e)}
.av-wf-node.on .av-wf-ic{background:var(--text);color:var(--bg);box-shadow:0 16px 40px -12px rgba(6,102,235,.45)}
.av-wf-node.cur .av-wf-ic::after{opacity:.35;animation:av-ring 1.6s var(--e) infinite}
.av-wf-ok{position:absolute;right:-6px;top:-6px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:${Y.green};color:#fff;box-shadow:0 0 0 3px var(--bg);transform:scale(0);transition:transform .45s var(--e-toast)}
.av-wf-node.on .av-wf-ok{transform:scale(1)}
.av-wf-n{font-size:12px;font-weight:600;color:var(--muted);margin-top:24px;font-variant-numeric:tabular-nums}
.av-wf-t{font-family:"Switzer",sans-serif;font-weight:500;font-size:20px;line-height:1.2;color:var(--text);margin-top:6px}
.av-wf-d{font-size:14px;line-height:1.5;color:var(--text2);margin-top:6px;max-width:220px}
.av-wf-st{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:9999px;margin-top:14px;font-size:12px;font-weight:600;background:var(--card);color:var(--muted);transition:background-color .45s var(--e),color .45s var(--e)}
.av-wf-node.on .av-wf-st{background:rgba(9,190,103,.12);color:#05874A}
.av-root[data-theme="dark"] .av-wf-node.on .av-wf-st{color:#3DDC8E}
.av-wf-foot{display:flex;justify-content:center;margin-top:56px}
.av-wf-foot span{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px;border-radius:9999px;background:var(--card);font-size:14px;font-weight:500;color:var(--text)}
@container (max-width: 1000px){
  .av-wf-flow{grid-template-columns:1fr;gap:0;max-width:520px;margin-left:auto;margin-right:auto;margin-top:48px}
  .av-wf-line{left:39px;right:auto;top:40px;bottom:40px;width:2px;height:auto}
  .av-wf-fill{transform-origin:top}
  .av-wf-pulse{width:8px;height:60px;left:-3px!important;background:linear-gradient(180deg,transparent,var(--brand));animation-name:av-wf-run-y}
  .av-wf-node{display:grid;grid-template-columns:80px 1fr;column-gap:20px;align-items:start;text-align:left;padding:0 0 32px}
  .av-wf-ic{width:80px;height:80px;border-radius:24px;grid-row:span 4}
  .av-wf-ic::after{border-radius:30px}
  .av-wf-n{margin-top:6px}
  .av-wf-d{max-width:none}
  .av-wf-st{justify-self:start;margin-top:10px}
}
@keyframes av-wf-run-y{from{top:-60px}to{top:100%}}
`),
      j(Jt, {
        theme: { type: F.Enum, title: `Theme`, ...V, defaultValue: `subtle` },
        sectionId: { type: F.String, title: `Section ID`, defaultValue: `workflow` },
        eyebrow: { type: F.String, title: `Eyebrow`, defaultValue: `Automation` },
        title: {
          type: F.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `From request to reconciliation,
*automatically.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: F.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        steps: {
          type: F.String,
          title: `Steps`,
          displayTextArea: !0,
          description: `One per line: Title | Detail | Status. Optional [icon] prefix.`,
          defaultValue: `[send] Purchase Request | Jamie requests $1,240 for design software. | Submitted
[sparkles] AI Policy Check | Budget, vendor and policy verified in seconds. | Within policy
[check-circle] Manager Approval | Sarah approves from Slack or mobile. | Approved
[card] Payment | A virtual card is issued and the vendor is paid. | Paid
[refresh] Accounting Sync | Coded, receipted and synced to your ledger. | Reconciled`,
        },
        stepDelay: {
          type: F.Number,
          title: `Step delay (s)`,
          min: 0.2,
          max: 2,
          step: 0.1,
          defaultValue: 0.6,
        },
        footnote: {
          type: F.String,
          title: `Footnote`,
          defaultValue: `Average time from request to reconciliation: 4 minutes`,
        },
      }));
  }))();
}
var Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    (u(),
      S(),
      v(),
      d(),
      xe(),
      Xe(),
      ie(),
      ue(),
      st(),
      oe(),
      ft(),
      _t(),
      le(),
      Dt(),
      Mt(),
      It(),
      qt(),
      Xt(),
      _e(),
      (Zt = y(me)),
      (Qt = y(fe)),
      ($t = y(pt)),
      (en = y(St)),
      (tn = y(Ht)),
      (nn = y(Nt)),
      (rn = y(ye)),
      (an = y(Jt)),
      (on = y(Ze)),
      (sn = y(kt)),
      (cn = y(qe)),
      (ln = y(ct)),
      (un = y(pe)),
      (dn = y(re)),
      (fn = {
        b4BH26drR: `(min-width: 810px) and (max-width: 1439.98px)`,
        JPsQ5rFnU: `(max-width: 809.98px)`,
        WQLkyLRf1: `(min-width: 1440px)`,
      }),
      (pn = []),
      (mn = `framer-Y22cU`),
      (hn = {
        b4BH26drR: `framer-v-4t1w3x`,
        JPsQ5rFnU: `framer-v-1pzk41h`,
        WQLkyLRf1: `framer-v-72rtr7`,
      }),
      (gn = (e, t, n) => (e && t ? `position` : n)),
      (_n = { Desktop: `WQLkyLRf1`, Phone: `JPsQ5rFnU`, Tablet: `b4BH26drR` }),
      (vn = ({ value: e }) =>
        b()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (yn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: _n[r.variant] ?? r.variant ?? `WQLkyLRf1`,
      })),
      (bn = D(
        /* @__PURE__ */ l(function (e, r) {
          let a = i(null),
            l = r ?? a;
          n();
          let { activeLocale: u, contentLocale: d, setLocale: f } = P();
          w();
          let { style: p, className: g, layoutId: v, variant: y, ...b } = yn(e),
            S = o(() => ve({}, d), [d]);
          x(S);
          let [D, j] = T(y, fn, !1),
            M = ee(mn),
            F = t(O)?.isLayoutTemplate,
            L = !!t(h)?.transition?.layout,
            R = gn(F, L);
          return (
            E(),
            C({}),
            /*#__PURE__*/ c(O.Provider, {
              value: {
                activeVariantId: D,
                humanReadableVariantMap: _n,
                primaryVariantId: `WQLkyLRf1`,
                variantClassNames: hn,
              },
              children: /*#__PURE__*/ s(_, {
                id: v ?? `augiA20Il`,
                children: [
                  /*#__PURE__*/ c(vn, {
                    value: `html body { background: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, rgb(255, 255, 255)); }`,
                  }),
                  /*#__PURE__*/ s(m.div, {
                    ...b,
                    className: ee(M, `framer-72rtr7`, g),
                    ref: l,
                    style: { ...p },
                    children: [
                      /*#__PURE__*/ c(m.div, {
                        className: `framer-s9a1xp`,
                        layout: R,
                        children: /*#__PURE__*/ c(A, {
                          links: [
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            /*#__PURE__*/ c(I, {
                              children: /*#__PURE__*/ c(N, {
                                className: `framer-1usj9kc-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `EsYI6Vddk`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ c(k, {
                                  breakpoint: D,
                                  overrides: {
                                    b4BH26drR: { secondaryLink: e[1] },
                                    JPsQ5rFnU: { secondaryLink: e[2] },
                                  },
                                  children: /*#__PURE__*/ c(me, {
                                    announcement: `Smarter finance operations with AI`,
                                    announcementLink: `#ai`,
                                    announcementTag: `New`,
                                    brand: `Avvyren`,
                                    ctaLabel: `Get started`,
                                    ctaLink: `https://starlit-sunshine-b56000.netlify.app/`,
                                    height: `100%`,
                                    id: `EsYI6Vddk`,
                                    layoutId: `EsYI6Vddk`,
                                    links: `Product | /product
Solutions | /solutions
Pricing | /pricing
About | /about`,
                                    loginLabel: `Log in`,
                                    loginLink: `https://starlit-sunshine-b56000.netlify.app/`,
                                    overDark: !0,
                                    secondaryLabel: `Talk to sales`,
                                    secondaryLink: e[0],
                                    showAnnouncement: !1,
                                    style: { width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-1xyjj5b-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `Rhc5wjYwL`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(fe, {
                            action: `prompt`,
                            badge: `Smarter finance operations with AI`,
                            badgeLink: `#ai`,
                            badgeTag: `NEW`,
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
                              transactions: `Cloudbase | Software · •• 4821 | $1,240.00 | Approved
Skyline Air | Travel · •• 1180 | $2,860.00 | Pending
Brightads | Marketing · •• 7302 | $4,500.00 | Review
Metro Office Co. | Office · •• 4821 | $386.40 | Approved`,
                              txTitle: `Recent transactions`,
                              xLabels: `Oct 1, Oct 5, Oct 9, Oct 13, Oct 17, Oct 21, Oct 25, Oct 29`,
                              yLabels: `$60K, $40K, $20K, 0`,
                            },
                            description: `Manage spending, expenses, payments, and financial operations from one intelligent platform built for modern teams.`,
                            glowColor: `rgb(6, 102, 235)`,
                            height: `100%`,
                            id: `Rhc5wjYwL`,
                            layoutId: `Rhc5wjYwL`,
                            primaryLabel: `Get started →`,
                            primaryLink: `https://starlit-sunshine-b56000.netlify.app/`,
                            promptChips: `Avvyren AI, All accounts, Last 30 days, USD`,
                            promptText: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
                            secondaryLabel: `See how it works`,
                            secondaryLink: `#product`,
                            sectionId: `top`,
                            showCursors: !0,
                            showDashboard: !0,
                            stars: !0,
                            style: { width: `100%` },
                            title: `Your company's finances,
_finally under control._`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-7s7j6n-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `EKLLN4Gf4`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(pt, {
                            height: `100%`,
                            id: `EKLLN4Gf4`,
                            layout: `marquee`,
                            layoutId: `EKLLN4Gf4`,
                            logoImages: [],
                            logoNames: `Nova
Arc
Lumen
Vertex
Orbit
Northstar`,
                            sectionId: `customers`,
                            speed: 32,
                            style: { width: `100%` },
                            theme: `light`,
                            title: `Built for teams that move fast.`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-1v3aldb-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `OWdtS5YD9`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(St, {
                            eyebrow: `The problem`,
                            height: `100%`,
                            id: `OWdtS5YD9`,
                            items: `Too many tools | Cards, expenses, invoices and banking all live in different places.
Too much manual work | Approvals, reconciliation and reporting still happen by hand.
Too little visibility | It's hard to see where the money is going in real time.`,
                            layoutId: `OWdtS5YD9`,
                            sectionId: `problem`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `light`,
                            title: `Finance shouldn't feel
*this complicated.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-1ib51a1-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `ttNSzaM3O`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(Ht, {
                            eyebrow: `The platform`,
                            height: `100%`,
                            id: `ttNSzaM3O`,
                            items: `Spend Management | Control every dollar before it leaves the business. | #product | blue
Expense Automation | Capture receipts, categorize expenses and automate approvals. | #product | purple
Bill Pay | Manage invoices and vendor payments without the paperwork. | #product | teal
Financial Intelligence | Understand where your money goes and what happens next. | #ai | ink`,
                            layoutId: `ttNSzaM3O`,
                            linkLabel: `Learn more`,
                            sectionId: `solutions`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `light`,
                            title: `One platform.
*Every financial workflow.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-s729es-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `gc2xRq7jM`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(Nt, {
                            autoplay: !0,
                            backdrop: `gradient`,
                            expenses: {
                              missing: `6`,
                              receipt: `Metro Cab | Travel | $24.80`,
                              reimbursed: `$31,240`,
                              rows: `Jamie Lee | Client dinner · Meals | $284.60 | Approved
Sara Kim | Conference pass · Events | $1,190.00 | Pending
Ryan Moss | Taxi to airport · Travel | $48.20 | Missing receipt
Priya Shah | Design tools · Software | $96.00 | Approved
Tom Reyes | Team offsite · Travel | $3,420.00 | Pending`,
                              submitted: `$42,890`,
                              title: `Expenses`,
                            },
                            eyebrow: `Product`,
                            height: `100%`,
                            id: `gc2xRq7jM`,
                            interval: 6,
                            layoutId: `gc2xRq7jM`,
                            overview: {
                              approvals: `18`,
                              approvalsLabel: `Pending approvals`,
                              approvalsNote: `Needs your review`,
                              cards: `128`,
                              cardsLabel: `Cards`,
                              cardsNote: `Active`,
                              cash: `$2.4M`,
                              cashLabel: `Cash position`,
                              cashNote: `Across 4 accounts`,
                              categories: `Software | $286,400
Travel | $198,200
Marketing | $164,300
Office | $112,500
Other | $81,220`,
                              categoryTitle: `Spend by category`,
                              delta: `↓ 8.4% vs last month`,
                              expenses: `$42,890`,
                              expensesLabel: `Expenses`,
                              expensesNote: `Submitted this month`,
                              greeting: `Good morning, Alex`,
                              period: `This month`,
                              total: `$842,620`,
                              totalLabel: `Total spend`,
                              transactions: `Cloudbase | Software · •• 4821 | $1,240.00 | Approved
Skyline Air | Travel · •• 1180 | $2,860.00 | Pending
Brightads | Marketing · •• 7302 | $4,500.00 | Review
Metro Office Co. | Office · •• 4821 | $386.40 | Approved`,
                              trend: `62, 70, 66, 78, 74, 88, 84, 92, 86, 80, 83, 76`,
                              txTitle: `Recent transactions`,
                            },
                            payments: {
                              bills: `Cloudbase | Oct 12 | $12,400.00 | Scheduled
Northwind Logistics | Oct 14 | $8,920.00 | Awaiting approval
Pixel & Co. Agency | Oct 15 | $18,500.00 | Scheduled
Harbor Hotels | Oct 09 | $2,180.00 | Paid
Voltline Energy | Oct 18 | $6,200.00 | Draft`,
                              due: `$48,200`,
                              forecast: `2.6, 2.5, 2.55, 2.42, 2.46, 2.38, 2.4`,
                              scheduled: `6 bills`,
                              title: `Bill Pay`,
                            },
                            sectionId: `product`,
                            spending: {
                              budgets: `Software | $286,400 | 72
Travel | $198,200 | 91
Marketing | $164,300 | 64
Office | $112,500 | 48`,
                              delta: `↓ 8.4% vs last month`,
                              merchants: `Cloudbase | $48,200
Skyline Air | $36,950
Brightads | $29,400
Harbor Hotels | $18,760`,
                              months: `Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec`,
                              title: `Spending`,
                              total: `$842,620`,
                              values: `48, 56, 52, 64, 60, 72, 68, 80, 74, 92, 70, 66`,
                            },
                            style: { width: `100%` },
                            subtitle: ``,
                            tabs: `Overview | Every account, card and approval in one live view.
Spending | Budgets, categories and merchants, tracked as money moves.
Expenses | Receipts captured, categorized and approved automatically.
Payments | Invoices in, approvals routed, vendors paid on time.`,
                            theme: `subtle`,
                            title: `See your business
*finances clearly.*`,
                            width: `100%`,
                            workspace: `Northstar Inc.`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-jvzeyz-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `fYCQNKHIp`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(ye, {
                            actionLabel: `View details`,
                            alert: `Unusual spend · Brightads $4,500`,
                            analysis: `Travel spending increased 18%, primarily due to 14 new bookings for the Q4 sales kickoff.`,
                            analysisTitle: `AI Analysis`,
                            assistantName: `Ask Finance AI`,
                            chart: `Travel | +18%
Software | +6%
Marketing | +4%
Office | -2%`,
                            ctaLabel: `Explore Avvyren AI →`,
                            ctaLink: `https://starlit-sunshine-b56000.netlify.app/`,
                            description: `Automate routine finance tasks, surface unusual spending, and get answers without digging through spreadsheets.`,
                            eyebrow: `Avvyren AI`,
                            features: `[receipt] Auto-categorize every expense | Receipts matched, coded and synced in seconds.
[alert] Catch unusual spend | Duplicate charges and out-of-policy spend flagged instantly.
[sparkles] Ask in plain English | Answers from your live financial data, not last month's export.`,
                            height: `100%`,
                            id: `fYCQNKHIp`,
                            inputPlaceholder: `Ask anything about your finances…`,
                            layoutId: `fYCQNKHIp`,
                            question: `Why did our spending increase this month?`,
                            reverse: !1,
                            savingsLabel: `Potential savings`,
                            savingsValue: `$8,420 / month`,
                            sectionId: `ai`,
                            style: { width: `100%` },
                            theme: `light`,
                            title: `Let AI handle
*the busywork.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-1tu0vig-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `agwSTUkuy`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(Jt, {
                            eyebrow: `Automation`,
                            footnote: `Average time from request to reconciliation: 4 minutes`,
                            height: `100%`,
                            id: `agwSTUkuy`,
                            layoutId: `agwSTUkuy`,
                            sectionId: `workflow`,
                            stepDelay: 0.6,
                            steps: `[send] Purchase Request | Jamie requests $1,240 for design software. | Submitted
[sparkles] AI Policy Check | Budget, vendor and policy verified in seconds. | Within policy
[check-circle] Manager Approval | Sarah approves from Slack or mobile. | Approved
[card] Payment | A virtual card is issued and the vendor is paid. | Paid
[refresh] Accounting Sync | Coded, receipted and synced to your ledger. | Reconciled`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `subtle`,
                            title: `From request to reconciliation,
*automatically.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-10w1h74-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `oCoIx0qRe`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(Ze, {
                            cities: `San Francisco | -122.4 | 37.8
New York | -74 | 40.7
São Paulo | -46.6 | -23.5
London | -0.1 | 51.5
Berlin | 13.4 | 52.5
Lagos | 3.4 | 6.5
Dubai | 55.3 | 25.2
Mumbai | 72.9 | 19
Singapore | 103.8 | 1.35
Tokyo | 139.7 | 35.7
Sydney | 151.2 | -33.9`,
                            eyebrow: `Global`,
                            height: `100%`,
                            id: `oCoIx0qRe`,
                            layoutId: `oCoIx0qRe`,
                            routeColor: `rgb(61, 139, 255)`,
                            routes: `New York | London
San Francisco | New York
New York | São Paulo
London | Dubai
Berlin | Mumbai
London | Lagos
Dubai | Singapore
Singapore | Sydney
Singapore | Tokyo`,
                            sectionId: `global`,
                            stats: `42 | Countries
18 | Currencies
99.9% | Platform uptime
24/7 | Financial visibility`,
                            style: { width: `100%` },
                            subtitle: `Pay vendors, issue cards and manage entities across countries and currencies, all from one account.`,
                            theme: `dark`,
                            title: `Finance without borders.`,
                            transfers: `1 | USD → GBP | $24,800 | 2s
4 | GBP → AED | £12,450 | 3s
8 | SGD → AUD | S$8,900 | 1s`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-1ml7xgy-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `eVaTB42Ks`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(kt, {
                            afterLabel: `With Avvyren`,
                            beforeLabel: `Before`,
                            eyebrow: `Impact`,
                            footnote: `Illustrative figures based on a 200-person company. Replace with your own data.`,
                            height: `100%`,
                            id: `eVaTB42Ks`,
                            layoutId: `eVaTB42Ks`,
                            metrics: `720 hrs | saved annually | Hours your team no longer spends on receipts and reconciliation. | 100 | 22
68% | expenses automated | Captured, coded and approved without anyone touching them. | 12 | 68
32% | faster approvals | Requests reach the right approver with context attached. | 100 | 68
4.2× | faster reconciliation | Bank feeds and card spend match in real time. | 100 | 24`,
                            sectionId: `roi`,
                            style: { width: `100%` },
                            subtitle: `Finance teams on Avvyren close faster, chase fewer receipts and spend their time on decisions instead of data entry.`,
                            theme: `light`,
                            title: `Less admin.
*More momentum.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(A, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ c(I, {
                            children: /*#__PURE__*/ c(N, {
                              className: `framer-1repw2n-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: R,
                              nodeId: `NJlRW9yjn`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ c(k, {
                                breakpoint: D,
                                overrides: { b4BH26drR: { link: e[1] }, JPsQ5rFnU: { link: e[2] } },
                                children: /*#__PURE__*/ c(qe, {
                                  company: `Northstar`,
                                  eyebrow: `Customer story`,
                                  height: `100%`,
                                  id: `NJlRW9yjn`,
                                  layoutId: `NJlRW9yjn`,
                                  link: e[0],
                                  linkLabel: `Read Northstar's story`,
                                  metrics: `2 days | to close the books
$1.2M | spend now under policy
94% | receipts auto-matched`,
                                  name: `Alex Morgan`,
                                  quote: `We finally have one place to understand where every dollar is going.`,
                                  role: `VP Finance, Northstar`,
                                  sectionId: `story`,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  visualColor: `rgb(6, 102, 235)`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ c(A, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ c(I, {
                            children: /*#__PURE__*/ c(N, {
                              className: `framer-m9in0e-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: R,
                              nodeId: `W6HN0GV5P`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ c(k, {
                                breakpoint: D,
                                overrides: { b4BH26drR: { link: e[1] }, JPsQ5rFnU: { link: e[2] } },
                                children: /*#__PURE__*/ c(ct, {
                                  categories: `Accounting | Every transaction coded and synced to your general ledger. | Ledgerly, Booksy, Tallyo
Payroll | Payroll runs and reimbursements in the same flow. | Paywave, Salaro
HR | New hires get cards and policies on day one. | Peoplehub, Crewly, Onbo
[layers] ERP | Purchase orders and entities stay in sync. | Corestack, Unitrade
Banking | Live balances from every account you hold. | Vaultic, Bankline, Northbank
Analytics | Push clean finance data to your BI tools. | Metricly, Chartwise`,
                                  eyebrow: `Integrations`,
                                  height: `100%`,
                                  id: `W6HN0GV5P`,
                                  layoutId: `W6HN0GV5P`,
                                  link: e[0],
                                  linkLabel: `Browse all integrations`,
                                  logoImages: [],
                                  sectionId: `integrations`,
                                  style: { width: `100%` },
                                  subtitle: `Two-way sync with your stack, set up in minutes. No CSV exports, no copy-paste.`,
                                  syncLabel: `Live sync`,
                                  theme: `subtle`,
                                  title: `Works with the tools
*you already use.*`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ c(A, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ c(I, {
                            children: /*#__PURE__*/ c(N, {
                              className: `framer-ij5unl-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: R,
                              nodeId: `V0Ycy5i_c`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ c(k, {
                                breakpoint: D,
                                overrides: {
                                  b4BH26drR: { secondaryLink: e[1] },
                                  JPsQ5rFnU: { secondaryLink: e[2] },
                                },
                                children: /*#__PURE__*/ c(pe, {
                                  description: `Bring spending, payments, and financial intelligence into one powerful platform.`,
                                  glow: !0,
                                  height: `100%`,
                                  id: `V0Ycy5i_c`,
                                  layoutId: `V0Ycy5i_c`,
                                  note: `Free to start · No credit check · Set up in minutes`,
                                  panelColor: `rgb(0, 0, 0)`,
                                  primaryLabel: `Get started →`,
                                  primaryLink: `https://starlit-sunshine-b56000.netlify.app/`,
                                  secondaryLabel: `Talk to sales`,
                                  secondaryLink: e[0],
                                  sectionId: `get-started`,
                                  showCards: !0,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  title: `Make finance your
competitive advantage.`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ c(I, {
                        children: /*#__PURE__*/ c(N, {
                          className: `framer-zrob9i-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: R,
                          nodeId: `abEwth0DY`,
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ c(re, {
                            brand: `Avvyren`,
                            columns: `Product: Spend Management=/product, Corporate Cards=/product, Expenses=/product, Bill Pay=/product, Avvyren AI=/#ai
Solutions: Startups=/solutions, Mid-market=/solutions, Enterprise=/solutions, Pricing=/pricing
Resources: Customer stories=/#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=/about, Careers=/about#careers, Press=#, Security=/about#security, Contact=#`,
                            copyright: `© {year} Avvyren, Inc. All rights reserved.`,
                            disclaimer: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
                            height: `100%`,
                            id: `abEwth0DY`,
                            layoutId: `abEwth0DY`,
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
                  /*#__PURE__*/ c(`div`, { id: `overlay` }),
                ],
              }),
            })
          );
        }),
        [
          `.framer-Y22cU.framer-lux5qc, .framer-Y22cU .framer-lux5qc { display: block; }`,
          `.framer-Y22cU.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
          `.framer-Y22cU .framer-s9a1xp { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 0px; padding: 0px; position: fixed; right: 0px; top: 0px; z-index: 10; }`,
          `.framer-Y22cU .framer-1usj9kc-container, .framer-Y22cU .framer-1xyjj5b-container, .framer-Y22cU .framer-7s7j6n-container, .framer-Y22cU .framer-1v3aldb-container, .framer-Y22cU .framer-1ib51a1-container, .framer-Y22cU .framer-s729es-container, .framer-Y22cU .framer-jvzeyz-container, .framer-Y22cU .framer-1tu0vig-container, .framer-Y22cU .framer-10w1h74-container, .framer-Y22cU .framer-1ml7xgy-container, .framer-Y22cU .framer-1repw2n-container, .framer-Y22cU .framer-m9in0e-container, .framer-Y22cU .framer-ij5unl-container, .framer-Y22cU .framer-zrob9i-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `@media (min-width: 810px) and (max-width: 1439.98px) { .framer-Y22cU.framer-72rtr7 { width: 810px; }}`,
          `@media (max-width: 809.98px) { .framer-Y22cU.framer-72rtr7 { width: 390px; }}`,
        ],
        `framer-Y22cU`
      )),
      (bn.displayName = `Home`),
      (bn.defaultProps = { height: 13206, width: 1440 }),
      M(
        bn,
        [
          { explicitInter: !0, fonts: [] },
          ...Zt,
          ...Qt,
          ...$t,
          ...en,
          ...tn,
          ...nn,
          ...rn,
          ...an,
          ...on,
          ...sn,
          ...cn,
          ...ln,
          ...un,
          ...dn,
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (xn = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameraugiA20Il`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerAutoSizeImages: `true`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicWidth: `1440`,
              framerIntrinsicHeight: `13206`,
              framerScrollSections: `false`,
              framerImmutableVariables: `true`,
              framerComponentViewportWidth: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"b4BH26drR":{"layout":["fixed","auto"]},"JPsQ5rFnU":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerAcceptsLayoutTemplate: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Sn();
export { xn as __FramerMetadata__, bn as default, pn as queryParamNames };
//# sourceMappingURL=OEWp17bR4Q1wGRVwwcTk8mkT0TcUunG_jlxsWpJx5d4.DWwVpZl7.mjs.map

import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  _ as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.Dxe_2v0O.mjs";
import { N as d, S as f, a as p, n as ee, r as m, t as h } from "./motion.Bjpni4f-.mjs";
import {
  C as g,
  G as _,
  J as v,
  O as y,
  U as b,
  V as x,
  W as S,
  Y as C,
  Z as w,
  _ as te,
  a as ne,
  d as T,
  f as E,
  h as D,
  m as O,
  n as k,
  q as re,
  r as A,
  t as j,
} from "./framer.CJxa5uZ9.mjs";
import {
  A as M,
  D as N,
  E as P,
  O as F,
  S as ie,
  T as ae,
  _ as oe,
  a as se,
  b as ce,
  c as le,
  d as I,
  g as L,
  h as R,
  i as ue,
  k as de,
  l as fe,
  m as z,
  n as pe,
  o as me,
  r as B,
  s as V,
  t as H,
  x as U,
  y as W,
} from "./Navbar.CrgqlQ_K.mjs";
import { n as he, t as G } from "./CardGrid.C8kWeyQJ.mjs";
import { n as ge, r as _e } from "./ctjZrJLzY.Bgk4um4W.mjs";
function K(e) {
  let {
      theme: t = `subtle`,
      sectionId: n = `ecosystem`,
      eyebrow: r = ``,
      title: a,
      subtitle: c = ``,
      topNode: l = ``,
      middle: u = ``,
      platform: p = ``,
      bottom: ee = ``,
      style: m,
    } = e,
    h = M(),
    g = i(null),
    _ = d(g, { once: !0, margin: `0px 0px -15% 0px` }),
    v = Y(l),
    y = u
      .split(
        `
`
      )
      .map((e) => e.trim())
      .filter(Boolean)
      .slice(0, 3)
      .map(Y),
    b = Y(p),
    x = Y(ee),
    S = (e, t) => {
      let n = (e[1] + t[1]) / 2;
      return `M${e[0]},${e[1]} C${e[0]},${n} ${t[0]},${n} ${t[0]},${t[1]}`;
    },
    C = [...q.mid.map((e) => S(q.top, e)), ...q.mid.map((e) => S(e, q.hub)), S(q.hub, q.out)],
    w = (e) =>
      h
        ? {}
        : {
            initial: { opacity: 0, scale: 0.85 },
            animate: _ ? { opacity: 1, scale: 1 } : void 0,
            transition: { duration: 0.6, delay: 0.15 + e * 0.12, ease: I },
          };
  return /*#__PURE__*/ s(ce, {
    theme: t,
    id: n,
    css: ve,
    style: m,
    children: /*#__PURE__*/ o(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ s(R, { eyebrow: r, title: a, subtitle: c, align: `center` }),
        /*#__PURE__*/ o(`div`, {
          className: `av-ec-stage`,
          ref: g,
          role: `img`,
          "aria-label": `${v.t} connects ${y.map((e) => e.t).join(`, `)} through ${b.t} to ${x.t}`,
          children: [
            /*#__PURE__*/ s(`svg`, {
              className: `av-ec-svg`,
              viewBox: `0 0 1000 640`,
              preserveAspectRatio: `none`,
              "aria-hidden": `true`,
              children: C.map((e, t) =>
                /*#__PURE__*/ o(
                  `g`,
                  {
                    children: [
                      /*#__PURE__*/ s(f.path, {
                        d: e,
                        fill: `none`,
                        stroke: U.strong,
                        strokeWidth: `1.6`,
                        strokeDasharray: `4 6`,
                        vectorEffect: `non-scaling-stroke`,
                        initial: !h && { pathLength: 0 },
                        animate: _ || h ? { pathLength: 1 } : void 0,
                        transition: { duration: 1, delay: 0.2 + t * 0.1, ease: I },
                      }),
                      (_ || h) &&
                        /*#__PURE__*/ s(`path`, {
                          className: `av-ec-flow`,
                          d: e,
                          stroke: t === C.length - 1 ? U.purple : U.blue,
                          pathLength: 512,
                          vectorEffect: `non-scaling-stroke`,
                          style: { "--dl": `${1 + t * 0.3}s` },
                        }),
                    ],
                  },
                  t
                )
              ),
            }),
            /*#__PURE__*/ s(`div`, {
              className: `av-ec-pos`,
              style: J(q.top),
              children: /*#__PURE__*/ o(f.div, {
                className: `av-ec-node top`,
                ...w(0),
                children: [
                  /*#__PURE__*/ s(`i`, {
                    children: /*#__PURE__*/ s(L, { name: v.icon, size: 20 }),
                  }),
                  /*#__PURE__*/ o(`span`, {
                    children: [
                      /*#__PURE__*/ s(`b`, { children: v.t }),
                      v.sub && /*#__PURE__*/ s(`small`, { children: v.sub }),
                    ],
                  }),
                ],
              }),
            }),
            y.map((e, t) =>
              /*#__PURE__*/ s(
                `div`,
                {
                  className: `av-ec-pos`,
                  style: J(q.mid[t]),
                  children: /*#__PURE__*/ o(f.div, {
                    className: `av-ec-node`,
                    ...w(1 + t),
                    children: [
                      /*#__PURE__*/ s(`i`, {
                        children: /*#__PURE__*/ s(L, { name: e.icon, size: 20 }),
                      }),
                      /*#__PURE__*/ o(`span`, {
                        children: [
                          /*#__PURE__*/ s(`b`, { children: e.t }),
                          e.sub && /*#__PURE__*/ s(`small`, { children: e.sub }),
                        ],
                      }),
                    ],
                  }),
                },
                t
              )
            ),
            /*#__PURE__*/ s(`div`, {
              className: `av-ec-pos`,
              style: J(q.hub),
              children: /*#__PURE__*/ o(f.div, {
                className: `av-ec-hub`,
                ...w(4),
                children: [
                  /*#__PURE__*/ s(oe, { size: 48, tile: `#fff`, fg: U.ink }),
                  /*#__PURE__*/ o(`span`, {
                    children: [
                      /*#__PURE__*/ s(`b`, { children: b.t }),
                      b.sub && /*#__PURE__*/ s(`small`, { children: b.sub }),
                    ],
                  }),
                ],
              }),
            }),
            /*#__PURE__*/ s(`div`, {
              className: `av-ec-pos`,
              style: J(q.out),
              children: /*#__PURE__*/ o(f.div, {
                className: `av-ec-node out`,
                ...w(5),
                children: [
                  /*#__PURE__*/ s(`i`, {
                    children: /*#__PURE__*/ s(L, { name: x.icon, size: 20 }),
                  }),
                  /*#__PURE__*/ o(`span`, {
                    children: [
                      /*#__PURE__*/ s(`b`, { children: x.t }),
                      x.sub && /*#__PURE__*/ s(`small`, { children: x.sub }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
var ve, q, J, Y;
function ye() {
  return (ye = e(() => {
    (l(),
      u(),
      y(),
      h(),
      N(),
      (ve = `
.av-ec-stage{position:relative;max-width:1000px;margin:56px auto 0;aspect-ratio:1000/640}
.av-ec-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.av-ec-flow{fill:none;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:12 500;animation:av-ec-run 2.8s linear infinite var(--dl,0s)}
@keyframes av-ec-run{from{stroke-dashoffset:512}to{stroke-dashoffset:0}}
.av-ec-pos{position:absolute;transform:translate(-50%,-50%)}
.av-ec-node{display:flex;align-items:center;gap:12px;padding:10px 18px 10px 10px;border-radius:18px;background:var(--inner);box-shadow:0 0 0 1px var(--line),var(--sh-3);white-space:nowrap}
.av-ec-node i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:var(--brand-soft);color:var(--brand)}
.av-ec-node b{display:block;font-family:${z};font-weight:500;font-size:17px;color:var(--text)}
.av-ec-node small{display:block;font-size:12px;color:var(--muted)}
.av-ec-node.top i{background:var(--text);color:var(--bg)}
.av-ec-node.out i{background:linear-gradient(135deg,${U.purple},${U.blue});color:#fff}
.av-ec-hub{display:flex;align-items:center;gap:14px;padding:14px 26px 14px 14px;border-radius:24px;background:${U.ink};color:#fff;box-shadow:0 0 0 8px color-mix(in srgb,var(--blue) 12%,transparent),0 30px 60px -16px rgba(6,102,235,.6)}
.av-ec-hub b{display:block;font-family:${z};font-weight:500;font-size:20px}
.av-ec-hub small{display:block;font-size:12.5px;color:#9AA1AB}
@container (max-width: 760px){.av-ec-node small,.av-ec-hub small{display:none}.av-ec-node{padding:8px 12px 8px 8px;gap:8px}.av-ec-node i{width:32px;height:32px;border-radius:10px}.av-ec-node b{font-size:14px}.av-ec-hub{padding:10px 16px 10px 10px}.av-ec-hub b{font-size:16px}}
@container (max-width: 520px){.av-ec-stage{aspect-ratio:1000/900}.av-ec-node i{display:none}.av-ec-node{padding:8px 12px}}
`),
      (q = {
        top: [500, 60],
        mid: [
          [170, 250],
          [500, 250],
          [830, 250],
        ],
        hub: [500, 430],
        out: [500, 585],
      }),
      (J = ([e, t]) => ({ left: `${e / 10}%`, top: `${(t / 640) * 100}%` })),
      (Y = (e) => {
        let [t, n = ``] = ae(e);
        return { icon: P(t, `sparkles`), t: de(t), sub: n };
      }),
      D(K, {
        theme: { type: A.Enum, title: `Theme`, ...ie, defaultValue: `subtle` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `ecosystem` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `How it connects` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Your whole company,
*on one financial backbone.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: A.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Finance sets the rules. Teams, vendors and banks plug in. Avvyren turns it all into intelligence.`,
        },
        topNode: {
          type: A.String,
          title: `Top node`,
          defaultValue: `[calculator] Finance | Policies & budgets`,
        },
        middle: {
          type: A.String,
          title: `Middle nodes`,
          displayTextArea: !0,
          description: `3 lines: [icon] Name | Caption`,
          defaultValue: `[users] Teams | Cards & expenses
[building] Vendors | Bills & payments
[bank] Banking | Accounts & cash`,
        },
        platform: {
          type: A.String,
          title: `Platform`,
          defaultValue: `Avvyren Platform | One source of truth`,
        },
        bottom: {
          type: A.String,
          title: `Bottom node`,
          defaultValue: `[sparkles] Intelligence | Insights & forecasts`,
        },
      }));
  }))();
}
function X(e) {
  let {
      theme: t = `light`,
      sectionId: n = `segments`,
      eyebrow: i = ``,
      title: a,
      subtitle: c = ``,
      tabs: l = ``,
      ctaLabel: u = `Get started →`,
      ctaLink: d = `#`,
      style: p,
    } = e,
    m = M(),
    h = F(l).map((e) => {
      let [t, n = ``, r = ``, i = ``, a = ``, o = ``, s = ``] = ae(e);
      return {
        label: t,
        heading: n,
        text: r,
        feats: i
          .split(`;`)
          .map((e) => e.trim())
          .filter(Boolean),
        stats: a
          .split(`;`)
          .map((e) => e.trim())
          .filter(Boolean)
          .map((e) => {
            let [t, n = ``] = e.split(`=`).map((e) => e.trim());
            return { v: t, k: n };
          }),
        plan: o,
        big: s,
      };
    }),
    [g, _] = r(0),
    v = h[g] || h[0],
    y = (e) => {
      if (e.key !== `ArrowRight` && e.key !== `ArrowLeft`) return;
      e.preventDefault();
      let t = h.length,
        n = (g + (e.key === `ArrowRight` ? 1 : t - 1)) % t;
      (_(n), e.currentTarget.querySelectorAll(`button`)[n]?.focus());
    };
  if (!v) return null;
  let b = /*#__PURE__*/ o(`div`, {
    className: `av-sg-panel`,
    id: `${n}-panel`,
    role: `tabpanel`,
    "aria-labelledby": `${n}-t${g}`,
    children: [
      /*#__PURE__*/ o(`div`, {
        className: `av-sg-copy`,
        children: [
          /*#__PURE__*/ s(`h3`, { children: v.heading }),
          v.text && /*#__PURE__*/ s(`p`, { className: `av-lead`, children: v.text }),
          v.feats.length > 0 &&
            /*#__PURE__*/ s(`ul`, {
              className: `av-sg-feats`,
              children: v.feats.map((e, t) =>
                /*#__PURE__*/ o(
                  `li`,
                  {
                    children: [
                      /*#__PURE__*/ s(`i`, {
                        children: /*#__PURE__*/ s(L, { name: `check`, size: 13, stroke: 2.6 }),
                      }),
                      e,
                    ],
                  },
                  t
                )
              ),
            }),
          /*#__PURE__*/ s(fe, { label: u, href: d }),
        ],
      }),
      /*#__PURE__*/ o(`div`, {
        className: `av-sg-vis`,
        "aria-hidden": `true`,
        children: [
          /*#__PURE__*/ o(`div`, {
            className: `av-sg-vh`,
            children: [
              /*#__PURE__*/ o(`span`, {
                style: {
                  display: `flex`,
                  alignItems: `center`,
                  gap: 8,
                  color: `#fff`,
                  fontWeight: 600,
                },
                children: [/*#__PURE__*/ s(oe, { size: 22, tile: `#fff`, fg: U.ink }), v.label],
              }),
              /*#__PURE__*/ s(`span`, { children: `Typical results` }),
            ],
          }),
          v.big && /*#__PURE__*/ s(`div`, { className: `av-sg-big`, children: v.big }),
          /*#__PURE__*/ s(`div`, {
            className: `av-sg-stats`,
            children: v.stats.map((e, t) =>
              /*#__PURE__*/ o(
                `div`,
                {
                  className: `av-sg-stat`,
                  children: [
                    /*#__PURE__*/ s(`b`, { children: e.v }),
                    /*#__PURE__*/ s(`small`, { children: e.k }),
                  ],
                },
                t
              )
            ),
          }),
          v.plan &&
            /*#__PURE__*/ o(`div`, {
              className: `av-sg-plan`,
              children: [
                /*#__PURE__*/ o(`span`, {
                  children: [
                    /*#__PURE__*/ s(`small`, { children: `Recommended plan` }),
                    /*#__PURE__*/ s(`b`, { children: v.plan }),
                  ],
                }),
                /*#__PURE__*/ s(`span`, {
                  className: `go`,
                  children: /*#__PURE__*/ s(L, { name: `arrow-right`, size: 16 }),
                }),
              ],
            }),
        ],
      }),
    ],
  });
  return /*#__PURE__*/ s(ce, {
    theme: t,
    id: n,
    css: be,
    style: p,
    children: /*#__PURE__*/ o(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ s(R, { eyebrow: i, title: a, subtitle: c, align: `center` }),
        /*#__PURE__*/ s(W, {
          delay: 0.1,
          children: /*#__PURE__*/ s(`div`, {
            className: `av-sg-tabs`,
            children: /*#__PURE__*/ s(`div`, {
              className: `av-sg-tl`,
              role: `tablist`,
              "aria-label": `Company stage`,
              onKeyDown: y,
              children: h.map((e, t) =>
                /*#__PURE__*/ o(
                  `button`,
                  {
                    id: `${n}-t${t}`,
                    role: `tab`,
                    "aria-selected": g === t,
                    "aria-controls": `${n}-panel`,
                    tabIndex: g === t ? 0 : -1,
                    className: `av-sg-tab av-focus${g === t ? ` on` : ``}`,
                    onClick: () => _(t),
                    children: [
                      g === t &&
                        (m
                          ? /*#__PURE__*/ s(`span`, {})
                          : /*#__PURE__*/ s(f.span, {
                              layoutId: `av-sg-${n}`,
                              transition: { type: `spring`, stiffness: 420, damping: 36 },
                            })),
                      e.label,
                    ],
                  },
                  t
                )
              ),
            }),
          }),
        }),
        /*#__PURE__*/ s(W, {
          delay: 0.15,
          children: m
            ? b
            : /*#__PURE__*/ s(ee, {
                mode: `wait`,
                initial: !1,
                children: /*#__PURE__*/ s(
                  f.div,
                  {
                    initial: { opacity: 0, y: 14 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
                    transition: { duration: 0.45, ease: I },
                    children: b,
                  },
                  g
                ),
              }),
        }),
      ],
    }),
  });
}
var be;
function xe() {
  return (xe = e(() => {
    (l(),
      u(),
      y(),
      h(),
      N(),
      (be = `
.av-sg-tabs{display:flex;justify-content:center;margin-top:48px}
.av-sg-tl{display:inline-flex;gap:4px;padding:4px;border-radius:9999px;background:var(--sunk);max-width:100%;overflow-x:auto;scrollbar-width:none}
.av-sg-tl::-webkit-scrollbar{display:none}
.av-sg-tab{position:relative;height:46px;padding:0 24px;border-radius:9999px;font-family:${z};font-size:15.5px;font-weight:500;color:var(--text2);white-space:nowrap;isolation:isolate;transition:color .3s var(--e)}
.av-sg-tab:hover{color:var(--text)}
.av-sg-tab.on{color:var(--btn-fg)}
.av-sg-tab span{position:absolute;inset:0;border-radius:inherit;background:var(--btn-bg);z-index:-1}
.av-sg-panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;margin-top:40px;padding:16px;border-radius:32px;background:var(--card)}
.av-sg-copy{display:flex;flex-direction:column;align-items:flex-start;gap:18px;padding:32px 24px 32px 32px}
.av-sg-copy h3{font-family:${z};font-weight:500;font-size:clamp(28px,3cqi,42px);line-height:1.08;letter-spacing:-.015em;color:var(--text);text-wrap:balance}
.av-sg-feats{display:grid;grid-template-columns:1fr 1fr;gap:12px 20px;margin:6px 0 10px;width:100%}
.av-sg-feats li{display:flex;gap:10px;align-items:center;font-size:15px;color:var(--text);font-weight:500}
.av-sg-feats li i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--brand);color:#fff;flex-shrink:0}
.av-sg-vis{position:relative;border-radius:24px;padding:28px;background:${U.ink};color:#fff;overflow:hidden;isolation:isolate;min-height:400px;display:flex;flex-direction:column}
.av-sg-vis::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(60% 60% at 90% 0%,rgba(61,139,255,.45),transparent 70%),radial-gradient(50% 60% at 0% 100%,rgba(121,82,246,.35),transparent 70%)}
.av-sg-vh{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;color:#B4BAC3}
.av-sg-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto}
.av-sg-stat{padding:18px;border-radius:18px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.av-sg-stat b{display:block;font-family:${z};font-weight:500;font-size:34px;line-height:1;letter-spacing:-.02em}
.av-sg-stat small{display:block;font-size:12.5px;color:#9AA1AB;margin-top:8px}
.av-sg-plan{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding:14px 16px;border-radius:16px;background:#fff;color:${U.text}}
.av-sg-plan small{display:block;font-size:11.5px;color:${U.muted}}
.av-sg-plan b{display:block;font-size:16px;font-weight:600}
.av-sg-plan span.go{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff}
.av-sg-big{font-family:${z};font-weight:500;font-size:clamp(40px,4.4cqi,64px);line-height:1;letter-spacing:-.03em;margin:28px 0 8px}
@container (max-width: 1000px){.av-sg-panel{grid-template-columns:1fr}.av-sg-copy{padding:24px 16px}.av-sg-vis{min-height:340px}}
@container (max-width: 700px){.av-sg-tabs{margin-top:32px}.av-sg-tab{height:42px;padding:0 16px;font-size:14.5px}.av-sg-panel{padding:8px;border-radius:24px}.av-sg-feats{grid-template-columns:1fr}.av-sg-vis{padding:20px}}
`),
      D(X, {
        theme: { type: A.Enum, title: `Theme`, ...ie, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `segments` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `Solutions` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `The right setup
*for where you are.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: A.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        tabs: {
          type: A.String,
          title: `Tabs`,
          displayTextArea: !0,
          description: `One tab per line: Label | Heading | Text | Feature; Feature; … | Value=Label; Value=Label | Plan | Big number`,
          defaultValue: `Startups | Build your financial foundation from day one. | Get cards, expenses and books in order before your first finance hire. | Corporate spending; Expense management; Cash visibility; Automated accounting | 1 day=to go live; 0=finance hires needed | Starter | $0
Mid-Market | Scale your finance operations without scaling the workload. | Add teams, entities and approvals while your finance team stays the same size. | Multi-level approvals; Budgets per team; Bill pay; ERP sync | 68%=expenses automated; 4.2×=faster close | Growth | 720 hrs
Enterprise | Control complex global spending from one place. | Policies, entities and currencies across every region, with the audit trail to prove it. | Global entities; Custom roles; SSO & SCIM; Dedicated support | 42=countries; 18=currencies | Enterprise | 99.9%
Finance Teams | Give your finance team more control—and less manual work. | Close faster, chase fewer receipts and see every commitment before it hits the books. | Real-time reconciliation; Policy engine; Accruals; Audit trails | 2 days=to close the books; 94%=receipts matched | Growth | 2 days`,
        },
        ctaLabel: { type: A.String, title: `Button`, defaultValue: `Get started →` },
        ctaLink: { type: A.Link, title: `Button link`, defaultValue: `#` },
      }));
  }))();
}
var Se, Ce, we, Te, Ee, De, Oe, ke, Z, Ae, je, Me, Ne, Q, Pe, Fe, $, Ie;
function Le() {
  return (Le = e(() => {
    (l(),
      y(),
      h(),
      u(),
      he(),
      ye(),
      le(),
      me(),
      ue(),
      pe(),
      xe(),
      ge(),
      (Se = g(H)),
      (Ce = g(B)),
      (we = g(X)),
      (Te = g(G)),
      (Ee = g(K)),
      (De = g(V)),
      (Oe = g(se)),
      (ke = {
        oy5zTWlj3: `(min-width: 1440px)`,
        VmfXY9Nx9: `(max-width: 809.98px)`,
        YAY3_T6C6: `(min-width: 810px) and (max-width: 1439.98px)`,
      }),
      (Z = []),
      (Ae = `framer-WdIGJ`),
      (je = {
        oy5zTWlj3: `framer-v-1ykoyn8`,
        VmfXY9Nx9: `framer-v-44jndk`,
        YAY3_T6C6: `framer-v-dkn0tj`,
      }),
      (Me = (e, t, n) => (e && t ? `position` : n)),
      (Ne = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `oy5zTWlj3`, Phone: `VmfXY9Nx9`, Tablet: `YAY3_T6C6` }),
      (Pe = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Fe = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `oy5zTWlj3`,
      })),
      ($ = w(
        /* @__PURE__ */ c(function (e, r) {
          let c = i(null),
            l = r ?? c,
            u = n(),
            { activeLocale: d, setLocale: ee } = re();
          x();
          let { style: h, className: g, layoutId: _, variant: y, ...w } = Fe(e),
            D = a(() => _e({}, d), [d]);
          v(D);
          let [O, A] = S(y, ke, !1),
            M = te(Ae),
            N = t(ne)?.isLayoutTemplate,
            P = !!t(p)?.transition?.layout,
            F = Me(N, P);
          return (
            C(),
            b({}),
            /*#__PURE__*/ s(ne.Provider, {
              value: {
                activeVariantId: O,
                humanReadableVariantMap: Q,
                primaryVariantId: `oy5zTWlj3`,
                variantClassNames: je,
              },
              children: /*#__PURE__*/ o(m, {
                id: _ ?? u,
                children: [
                  /*#__PURE__*/ s(Pe, {
                    value: `html body { background: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, rgb(255, 255, 255)); }`,
                  }),
                  /*#__PURE__*/ o(f.div, {
                    ...w,
                    className: te(M, `framer-1ykoyn8`, g),
                    ref: l,
                    style: { ...h },
                    children: [
                      /*#__PURE__*/ s(f.div, {
                        className: `framer-1ohf0oi`,
                        layout: F,
                        children: /*#__PURE__*/ s(E, {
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
                            /*#__PURE__*/ s(j, {
                              children: /*#__PURE__*/ s(k, {
                                className: `framer-4cm2vj-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `VPz96uF5o`,
                                scopeId: `ctjZrJLzY`,
                                children: /*#__PURE__*/ s(T, {
                                  breakpoint: O,
                                  overrides: {
                                    VmfXY9Nx9: {
                                      ctaLink: e[8],
                                      loginLink: e[6],
                                      secondaryLink: e[7],
                                    },
                                    YAY3_T6C6: {
                                      ctaLink: e[5],
                                      loginLink: e[3],
                                      secondaryLink: e[4],
                                    },
                                  },
                                  children: /*#__PURE__*/ s(H, {
                                    announcement: `Smarter finance operations with AI`,
                                    announcementLink: `#ai`,
                                    announcementTag: `New`,
                                    brand: `Avvyren`,
                                    ctaLabel: `Get started`,
                                    ctaLink: e[2],
                                    height: `100%`,
                                    id: `VPz96uF5o`,
                                    layoutId: `VPz96uF5o`,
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
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-1efpwvx-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `H4DfbJuxG`,
                          scopeId: `ctjZrJLzY`,
                          children: /*#__PURE__*/ s(B, {
                            action: `buttons`,
                            badge: `Startups · Mid-market · Enterprise`,
                            badgeLink: `#segments`,
                            badgeTag: `SOLUTIONS`,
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
                            description: `From your first corporate card to a global finance team, Avvyren grows with you.`,
                            glowColor: `rgb(6, 102, 235)`,
                            height: `100%`,
                            id: `H4DfbJuxG`,
                            layoutId: `H4DfbJuxG`,
                            primaryLabel: `Get started →`,
                            primaryLink: `/pricing`,
                            promptChips: `Avvyren AI, All accounts, Last 30 days, USD`,
                            promptText: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
                            secondaryLabel: `Talk to sales`,
                            secondaryLink: `#get-started`,
                            sectionId: `top`,
                            showCursors: !0,
                            showDashboard: !1,
                            stars: !0,
                            style: { width: `100%` },
                            title: `Built for every stage
_of growth._`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ s(E, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ s(j, {
                            children: /*#__PURE__*/ s(k, {
                              className: `framer-1krbw8m-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: F,
                              nodeId: `YepLSzinx`,
                              scopeId: `ctjZrJLzY`,
                              children: /*#__PURE__*/ s(T, {
                                breakpoint: O,
                                overrides: {
                                  VmfXY9Nx9: { ctaLink: e[2] },
                                  YAY3_T6C6: { ctaLink: e[1] },
                                },
                                children: /*#__PURE__*/ s(X, {
                                  ctaLabel: `Get started →`,
                                  ctaLink: e[0],
                                  eyebrow: `Solutions`,
                                  height: `100%`,
                                  id: `YepLSzinx`,
                                  layoutId: `YepLSzinx`,
                                  sectionId: `segments`,
                                  style: { width: `100%` },
                                  subtitle: ``,
                                  tabs: `Startups | Build your financial foundation from day one. | Get cards, expenses and books in order before your first finance hire. | Corporate spending; Expense management; Cash visibility; Automated accounting | 1 day=to go live; 0=finance hires needed | Starter | $0
Mid-Market | Scale your finance operations without scaling the workload. | Add teams, entities and approvals while your finance team stays the same size. | Multi-level approvals; Budgets per team; Bill pay; ERP sync | 68%=expenses automated; 4.2×=faster close | Growth | 720 hrs
Enterprise | Control complex global spending from one place. | Policies, entities and currencies across every region, with the audit trail to prove it. | Global entities; Custom roles; SSO & SCIM; Dedicated support | 42=countries; 18=currencies | Enterprise | 99.9%
Finance Teams | Give your finance team more control—and less manual work. | Close faster, chase fewer receipts and see every commitment before it hits the books. | Real-time reconciliation; Policy engine; Accruals; Audit trails | 2 days=to close the books; 94%=receipts matched | Growth | 2 days`,
                                  theme: `light`,
                                  title: `The right setup
*for where you are.*`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-1cdo6rt-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `N3eq2OCP6`,
                          scopeId: `ctjZrJLzY`,
                          children: /*#__PURE__*/ s(G, {
                            align: `center`,
                            columns: 4,
                            eyebrow: `Built for every role`,
                            height: `100%`,
                            id: `N3eq2OCP6`,
                            items: `[chart] Real-time financial visibility. | Every account, card and commitment in one live view. | CFO
[refresh] Automated workflows. | Approvals, coding and reconciliation run themselves. | Finance Manager
[card] Frictionless spending. | Cards and reimbursements without the paperwork. | Employee
[shield] Better purchasing controls. | Vendors, POs and budgets checked before money moves. | Procurement`,
                            layoutId: `N3eq2OCP6`,
                            sectionId: `roles`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `subtle`,
                            title: `One platform,
*every seat at the table.*`,
                            variant: Ne(`role`),
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-1s07mz1-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `UrDMjFe6x`,
                          scopeId: `ctjZrJLzY`,
                          children: /*#__PURE__*/ s(K, {
                            bottom: `[sparkles] Intelligence | Insights & forecasts`,
                            eyebrow: `How it connects`,
                            height: `100%`,
                            id: `UrDMjFe6x`,
                            layoutId: `UrDMjFe6x`,
                            middle: `[users] Teams | Cards & expenses
[building] Vendors | Bills & payments
[bank] Banking | Accounts & cash`,
                            platform: `Avvyren Platform | One source of truth`,
                            sectionId: `ecosystem`,
                            style: { width: `100%` },
                            subtitle: `Finance sets the rules. Teams, vendors and banks plug in. Avvyren turns it all into intelligence.`,
                            theme: `light`,
                            title: `Your whole company,
*on one financial backbone.*`,
                            topNode: `[calculator] Finance | Policies & budgets`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ s(E, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ s(j, {
                            children: /*#__PURE__*/ s(k, {
                              className: `framer-11fp6l9-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: F,
                              nodeId: `FEAEQAMKY`,
                              scopeId: `ctjZrJLzY`,
                              children: /*#__PURE__*/ s(T, {
                                breakpoint: O,
                                overrides: {
                                  VmfXY9Nx9: { primaryLink: e[4], secondaryLink: e[5] },
                                  YAY3_T6C6: { primaryLink: e[2], secondaryLink: e[3] },
                                },
                                children: /*#__PURE__*/ s(V, {
                                  description: `Bring spending, payments, and financial intelligence into one powerful platform.`,
                                  glow: !0,
                                  height: `100%`,
                                  id: `FEAEQAMKY`,
                                  layoutId: `FEAEQAMKY`,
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
                                  title: `Find the right setup
for your team.`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-74f1l8-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `XjedqXXBw`,
                          scopeId: `ctjZrJLzY`,
                          children: /*#__PURE__*/ s(se, {
                            brand: `Avvyren`,
                            columns: `Product: Spend Management=/product, Corporate Cards=/product, Expenses=/product, Bill Pay=/product, Avvyren AI=/#ai
Solutions: Startups=/solutions, Mid-market=/solutions, Enterprise=/solutions, Pricing=/pricing
Resources: Customer stories=/#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=/about, Careers=/about#careers, Press=#, Security=/about#security, Contact=#`,
                            copyright: `© {year} Avvyren, Inc. All rights reserved.`,
                            disclaimer: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
                            height: `100%`,
                            id: `XjedqXXBw`,
                            layoutId: `XjedqXXBw`,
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
                  /*#__PURE__*/ s(`div`, { id: `overlay` }),
                ],
              }),
            })
          );
        }),
        [
          `.framer-WdIGJ.framer-14e0r3u, .framer-WdIGJ .framer-14e0r3u { display: block; }`,
          `.framer-WdIGJ.framer-1ykoyn8 { align-content: center; align-items: center; background-color: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
          `.framer-WdIGJ .framer-1ohf0oi { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; padding: 0px; position: fixed; right: 0px; top: 0px; z-index: 10; }`,
          `.framer-WdIGJ .framer-4cm2vj-container, .framer-WdIGJ .framer-1efpwvx-container, .framer-WdIGJ .framer-1krbw8m-container, .framer-WdIGJ .framer-1cdo6rt-container, .framer-WdIGJ .framer-1s07mz1-container, .framer-WdIGJ .framer-11fp6l9-container, .framer-WdIGJ .framer-74f1l8-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `@media (min-width: 810px) and (max-width: 1439.98px) { .framer-WdIGJ.framer-1ykoyn8 { width: 810px; }}`,
          `@media (max-width: 809.98px) { .framer-WdIGJ.framer-1ykoyn8 { width: 390px; }}`,
        ],
        `framer-WdIGJ`
      )),
      ($.displayName = `Solutions`),
      ($.defaultProps = { height: 4872, width: 1440 }),
      O($, [{ explicitInter: !0, fonts: [] }, ...Se, ...Ce, ...we, ...Te, ...Ee, ...De, ...Oe], {
        supportsExplicitInterCodegen: !0,
      }),
      (Ie = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerctjZrJLzY`,
            slots: [],
            annotations: {
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerAutoSizeImages: `true`,
              framerIntrinsicWidth: `1440`,
              framerColorSyntax: `true`,
              framerScrollSections: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"YAY3_T6C6":{"layout":["fixed","auto"]},"VmfXY9Nx9":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerIntrinsicHeight: `4872`,
              framerImmutableVariables: `true`,
              framerComponentViewportWidth: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerContractVersion: `1`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Le();
export { Ie as __FramerMetadata__, $ as default, Z as queryParamNames };
//# sourceMappingURL=Ie5i5alSjYmf1U-mAdmP4gTKAR5ewXWD9BryIPTiYKU.x0wu2xRP.mjs.map

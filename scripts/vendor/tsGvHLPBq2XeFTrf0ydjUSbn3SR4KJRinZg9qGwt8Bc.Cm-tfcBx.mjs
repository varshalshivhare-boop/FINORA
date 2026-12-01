import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  _ as i,
  b as a,
  j as o,
  l as s,
  o as c,
  p as l,
  s as u,
  w as d,
  y as f,
} from "./react.Dxe_2v0O.mjs";
import { H as p, L as m, S as h, W as g, a as _, r as v, t as y } from "./motion.Bjpni4f-.mjs";
import {
  C as b,
  G as x,
  J as S,
  O as C,
  U as ee,
  V as te,
  W as ne,
  Y as re,
  Z as ie,
  _ as ae,
  a as oe,
  d as w,
  f as T,
  h as E,
  m as se,
  n as D,
  q as ce,
  r as O,
  t as k,
} from "./framer.CJxa5uZ9.mjs";
import {
  A,
  C as le,
  D as j,
  E as ue,
  O as M,
  S as N,
  T as P,
  a as de,
  b as F,
  c as fe,
  g as I,
  h as pe,
  i as me,
  k as he,
  m as L,
  n as ge,
  o as _e,
  p as R,
  r as z,
  s as B,
  t as ve,
  w as ye,
  y as V,
} from "./Navbar.CrgqlQ_K.mjs";
import { n as be, t as H } from "./CardGrid.C8kWeyQJ.mjs";
import { n as xe, r as Se } from "./Of4iPrqbF.Bcr27qxZ.mjs";
function U(e) {
  let {
      theme: t = `light`,
      sectionId: n = `careers`,
      eyebrow: r = ``,
      title: i,
      description: a = ``,
      perks: o = ``,
      roles: l = ``,
      linkLabel: u = ``,
      link: d = `#`,
      style: f,
    } = e,
    p = M(o).map((e) => ({ icon: ue(e, `sparkles`), t: he(e) })),
    m = M(l).map((e) => {
      let [t, n = ``, r = ``, i = ``, a = ``] = P(e);
      return { team: t, t: n, loc: r, type: i, href: a || `#` };
    });
  return /*#__PURE__*/ c(F, {
    theme: t,
    id: n,
    css: Ce,
    style: f,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap av-cr`,
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-cr-side`,
          children: [
            r && /*#__PURE__*/ c(V, { children: /*#__PURE__*/ c(R, { text: r }) }),
            /*#__PURE__*/ c(ye, { text: i }),
            a &&
              /*#__PURE__*/ c(V, {
                delay: 0.1,
                children: /*#__PURE__*/ c(`p`, { className: `av-lead`, children: a }),
              }),
            p.length > 0 &&
              /*#__PURE__*/ c(V, {
                delay: 0.15,
                className: `av-cr-perks`,
                children: p.map((e, t) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      className: `av-cr-perk`,
                      children: [
                        /*#__PURE__*/ c(`i`, {
                          children: /*#__PURE__*/ c(I, { name: e.icon, size: 16 }),
                        }),
                        e.t,
                      ],
                    },
                    t
                  )
                ),
              }),
          ],
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-cr-list`,
          children: [
            m.map((e, t) =>
              /*#__PURE__*/ c(
                V,
                {
                  delay: t * 0.07,
                  children: /*#__PURE__*/ s(`a`, {
                    className: `av-cr-job av-focus`,
                    href: e.href,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        children: [
                          e.team && /*#__PURE__*/ c(`small`, { children: e.team }),
                          /*#__PURE__*/ c(`h3`, { children: e.t }),
                          /*#__PURE__*/ s(`div`, {
                            className: `av-cr-meta`,
                            children: [
                              e.loc &&
                                /*#__PURE__*/ s(`span`, {
                                  children: [
                                    /*#__PURE__*/ c(I, { name: `globe`, size: 14 }),
                                    e.loc,
                                  ],
                                }),
                              e.type &&
                                /*#__PURE__*/ s(`span`, {
                                  children: [
                                    /*#__PURE__*/ c(I, { name: `clock`, size: 14 }),
                                    e.type,
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(`span`, {
                        className: `av-cr-go`,
                        "aria-hidden": `true`,
                        children: /*#__PURE__*/ c(I, { name: `arrow-right`, size: 18 }),
                      }),
                    ],
                  }),
                },
                t
              )
            ),
            u &&
              /*#__PURE__*/ c(V, {
                className: `av-cr-foot`,
                children: /*#__PURE__*/ c(le, { label: u, href: d }),
              }),
          ],
        }),
      ],
    }),
  });
}
var Ce;
function we() {
  return (we = e(() => {
    (u(),
      C(),
      j(),
      (Ce = `
.av-cr{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:72px;align-items:start}
.av-cr-side{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.av-cr-perks{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px;width:100%}
.av-cr-perk{display:flex;gap:10px;align-items:center;padding:14px;border-radius:16px;background:var(--card);font-size:14px;font-weight:500;color:var(--text)}
.av-cr-perk i{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex-shrink:0;background:var(--inner);color:var(--brand)}
.av-cr-list{display:grid;gap:12px}
.av-cr-job{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:20px;padding:24px 28px;border-radius:22px;background:var(--card);transition:background-color .3s var(--e),translate .3s var(--e)}
.av-cr-job:hover{background:var(--sunk);translate:4px 0}
.av-cr-job small{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:9999px;background:var(--brand-soft);color:var(--brand);font-size:12px;font-weight:600}
.av-cr-job h3{font-family:${L};font-weight:500;font-size:21px;color:var(--text);margin-top:10px}
.av-cr-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:14px;color:var(--text2)}
.av-cr-meta span{display:inline-flex;align-items:center;gap:6px}
.av-cr-go{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--btn-bg);color:var(--btn-fg);transition:transform .3s var(--e)}
.av-cr-job:hover .av-cr-go{transform:rotate(-45deg)}
.av-cr-foot{margin-top:8px}
@container (max-width: 1000px){.av-cr{grid-template-columns:1fr;gap:40px}}
@container (max-width: 700px){.av-cr-perks{grid-template-columns:1fr}.av-cr-job{padding:20px}.av-cr-go{width:40px;height:40px}}
`),
      E(U, {
        theme: { type: O.Enum, title: `Theme`, ...N, defaultValue: `light` },
        sectionId: { type: O.String, title: `Section ID`, defaultValue: `careers` },
        eyebrow: { type: O.String, title: `Eyebrow`, defaultValue: `Careers` },
        title: {
          type: O.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Build the future
*of finance with us.*`,
          description: `\\n = line break · *text* = muted`,
        },
        description: {
          type: O.String,
          title: `Text`,
          displayTextArea: !0,
          defaultValue: `We're a remote-first team of builders who care about craft, ownership and customers who trust us with their money.`,
        },
        perks: {
          type: O.String,
          title: `Perks`,
          displayTextArea: !0,
          description: `One per line. Optional [icon] prefix.`,
          defaultValue: `[globe] Remote-first, 4 hubs
[wallet] Equity for everyone
[clock] Flexible hours
[sparkles] Learning budget`,
        },
        roles: {
          type: O.String,
          title: `Roles`,
          displayTextArea: !0,
          description: `One per line: Team | Title | Location | Type | Link`,
          defaultValue: `Engineering | Senior Backend Engineer, Payments | Remote · Europe | Full-time | #
Product | Product Designer, Spend | New York · Hybrid | Full-time | #
AI | Machine Learning Engineer | Remote · Americas | Full-time | #
Go-to-market | Account Executive, Mid-Market | London | Full-time | #`,
        },
        linkLabel: { type: O.String, title: `Link label`, defaultValue: `See all open roles` },
        link: { type: O.Link, title: `Link`, defaultValue: `#` },
      }));
  }))();
}
function Te({ w: e, i: t, n, p: r, muted: i }) {
  let a = t / n,
    o = g(r, [a, Math.min(1, a + 1.5 / n)], [0.16, 1]);
  return /*#__PURE__*/ c(h.span, {
    className: `w`,
    style: { opacity: o, color: i ? `var(--muted)` : void 0 },
    children: e,
  });
}
function W(e) {
  let {
      theme: t = `light`,
      sectionId: n = `mission`,
      eyebrow: i = ``,
      statement: o = ``,
      columns: l = ``,
      facts: u = ``,
      style: d,
    } = e,
    f = A(),
    m = a(null),
    { scrollYProgress: h } = p({ target: m, offset: [`start 85%`, `end 45%`] }),
    g = [];
  String(o)
    .split(
      `
`
    )
    .forEach((e, t) => {
      (t > 0 && g.push({ w: ``, muted: !1, br: !0 }),
        e.split(/(\*[^*]+\*)/g).forEach((e) => {
          let t = e.startsWith(`*`) && e.endsWith(`*`) && e.length > 2;
          (t ? e.slice(1, -1) : e)
            .split(/(\s+)/)
            .forEach((e) => e && g.push({ w: e, muted: t, sp: /^\s+$/.test(e) }));
        }));
    });
  let _ = g.length || 1,
    v = M(l),
    y = M(u).map((e) => {
      let [t, n = ``] = P(e);
      return { v: t, k: n };
    });
  return /*#__PURE__*/ c(F, {
    theme: t,
    id: n,
    css: Ee,
    style: d,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        i && /*#__PURE__*/ c(V, { children: /*#__PURE__*/ c(R, { text: i }) }),
        /*#__PURE__*/ c(`h2`, {
          className: `av-ms-st`,
          ref: m,
          children: g.map((e, t) =>
            e.br
              ? /*#__PURE__*/ c(`br`, {}, t)
              : e.sp
                ? /*#__PURE__*/ c(r, { children: ` ` }, t)
                : f
                  ? /*#__PURE__*/ c(
                      `span`,
                      {
                        className: `w`,
                        style: e.muted ? { color: `var(--muted)` } : void 0,
                        children: e.w,
                      },
                      t
                    )
                  : /*#__PURE__*/ c(Te, { w: e.w, i: t, n: _, p: h, muted: e.muted }, t)
          ),
        }),
        v.length > 0 &&
          /*#__PURE__*/ c(`div`, {
            className: `av-ms-cols`,
            children: v.map((e, t) =>
              /*#__PURE__*/ c(
                V,
                { delay: t * 0.1, children: /*#__PURE__*/ c(`p`, { children: e }) },
                t
              )
            ),
          }),
        y.length > 0 &&
          /*#__PURE__*/ c(`div`, {
            className: `av-ms-facts`,
            style: { "--n": y.length },
            children: y.map((e, t) =>
              /*#__PURE__*/ s(
                V,
                {
                  delay: t * 0.08,
                  className: `av-ms-fact`,
                  children: [
                    /*#__PURE__*/ c(`b`, { children: e.v }),
                    /*#__PURE__*/ c(`span`, { children: e.k }),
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
var Ee;
function De() {
  return (De = e(() => {
    (u(),
      d(),
      C(),
      y(),
      j(),
      (Ee = `
.av-ms-st{font-family:${L};font-weight:500;font-size:clamp(40px,6cqi,92px);line-height:1.02;letter-spacing:-.03em;color:var(--text);max-width:1200px;margin-top:28px;text-wrap:balance}
.av-ms-st span.w{display:inline}
.av-ms-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px;max-width:980px;margin:72px 0 0 auto}
.av-ms-cols p{font-size:19px;line-height:1.55;color:var(--text2)}
.av-ms-facts{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin-top:88px;border-top:1px solid var(--line)}
.av-ms-fact{padding:28px 28px 0;border-left:1px solid var(--line)}
.av-ms-fact:first-child{border-left:0;padding-left:0}
.av-ms-fact b{display:block;font-family:${L};font-weight:500;font-size:clamp(36px,3.8cqi,56px);line-height:1;letter-spacing:-.025em;color:var(--text)}
.av-ms-fact span{display:block;font-size:15px;color:var(--text2);margin-top:10px}
@container (max-width: 1000px){.av-ms-cols{grid-template-columns:1fr;gap:20px;margin-top:48px}.av-ms-facts{grid-template-columns:1fr 1fr}.av-ms-fact:nth-child(3){border-left:0;padding-left:0}.av-ms-fact{padding-bottom:24px}}
@container (max-width: 700px){.av-ms-cols p{font-size:17px}.av-ms-facts{margin-top:56px}}
`),
      E(W, {
        theme: { type: O.Enum, title: `Theme`, ...N, defaultValue: `light` },
        sectionId: { type: O.String, title: `Section ID`, defaultValue: `mission` },
        eyebrow: { type: O.String, title: `Eyebrow`, defaultValue: `Our mission` },
        statement: {
          type: O.String,
          title: `Statement`,
          displayTextArea: !0,
          defaultValue: `Make financial operations effortless, *so every company can spend its time building, not reconciling.*`,
          description: `Fills in word by word on scroll. *text* = stays grey`,
        },
        columns: {
          type: O.String,
          title: `Body columns`,
          displayTextArea: !0,
          description: `One paragraph per line (two columns)`,
          defaultValue: `Most finance teams still stitch together cards, spreadsheets, bank portals and inboxes. The work is slow, the picture is always a month old, and nobody trusts the numbers until close.
We believe finance should move at the speed of the business. Avvyren puts spending, payments and intelligence on one platform, so every decision starts from the same live truth.`,
        },
        facts: {
          type: O.String,
          title: `Facts`,
          displayTextArea: !0,
          description: `One per line: Value | Label`,
          defaultValue: `12,000+ | businesses on Avvyren
$8B | spend managed every year
42 | countries supported
140 | people across 4 offices`,
        },
      }));
  }))();
}
function G(e) {
  let {
      theme: t = `light`,
      sectionId: n = `team`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      members: o = ``,
      photos: l = [],
      columns: u = 3,
      style: d,
    } = e,
    f = M(o).map((e, t) => {
      let [n, r = ``, i = ``, a = ``] = P(e),
        o = (l || [])[t];
      return {
        name: n,
        role: r,
        bio: i,
        link: a,
        src: o?.src || q[t % q.length],
        alt: o?.alt || `Portrait of ${n}`,
      };
    });
  return /*#__PURE__*/ c(F, {
    theme: t,
    id: n,
    css: Oe,
    style: d,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ c(pe, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ c(`ul`, {
          className: `av-tm-grid`,
          style: { "--c": Math.max(2, Math.min(4, u)) },
          children: f.map((e, t) =>
            /*#__PURE__*/ c(
              V,
              {
                as: `li`,
                delay: (t % 4) * 0.07,
                children: /*#__PURE__*/ s(`article`, {
                  className: `av-tm-card`,
                  children: [
                    /*#__PURE__*/ s(`div`, {
                      className: `av-tm-ph`,
                      children: [
                        /*#__PURE__*/ c(`img`, { src: e.src, alt: e.alt, loading: `lazy` }),
                        e.link &&
                          /*#__PURE__*/ c(`a`, {
                            className: `av-tm-ln av-focus`,
                            href: e.link,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            "aria-label": `${e.name} on LinkedIn`,
                            children: /*#__PURE__*/ c(I, { name: `linkedin`, size: 16 }),
                          }),
                      ],
                    }),
                    /*#__PURE__*/ s(`div`, {
                      className: `av-tm-tx`,
                      children: [
                        /*#__PURE__*/ c(`b`, { children: e.name }),
                        /*#__PURE__*/ c(`span`, { children: e.role }),
                        e.bio && /*#__PURE__*/ c(`p`, { children: e.bio }),
                      ],
                    }),
                  ],
                }),
              },
              t
            )
          ),
        }),
      ],
    }),
  });
}
var K, q, Oe;
function ke() {
  return (ke = e(() => {
    (u(),
      C(),
      j(),
      (K = (e) => `https://images.unsplash.com/${e}?w=600&h=720&fit=crop&q=80&auto=format`),
      (q = [
        K(`photo-1500648767791-00dcc994a43e`),
        K(`photo-1580489944761-15a19d654956`),
        K(`photo-1519085360753-af0119f7cbe7`),
        K(`photo-1544005313-94ddf0286df2`),
        K(`photo-1507003211169-0a1dd7228f2d`),
        K(`photo-1494790108377-be9c29b29330`),
      ]),
      (Oe = `
.av-tm-grid{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:16px;margin-top:64px}
.av-tm-card{position:relative;display:block;border-radius:24px;overflow:hidden;background:var(--card)}
.av-tm-ph{position:relative;aspect-ratio:5/6;overflow:hidden;background:var(--sunk)}
.av-tm-ph img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(.15);transition:transform .6s var(--e-out),filter .4s var(--e)}
.av-tm-card:hover .av-tm-ph img{transform:scale(1.04);filter:grayscale(0)}
.av-tm-ln{position:absolute;right:14px;bottom:14px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#1F1F1F;box-shadow:var(--sh-2);opacity:0;translate:0 6px;transition:opacity .3s var(--e),translate .3s var(--e)}
.av-tm-card:hover .av-tm-ln,.av-tm-ln:focus-visible{opacity:1;translate:0 0}
.av-tm-tx{padding:18px 20px 22px}
.av-tm-tx b{display:block;font-family:${L};font-weight:500;font-size:19px;color:var(--text)}
.av-tm-tx span{display:block;font-size:14px;color:var(--brand);font-weight:500;margin-top:2px}
.av-tm-tx p{font-size:14px;line-height:1.5;color:var(--text2);margin-top:10px}
@container (max-width: 1000px){.av-tm-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (max-width: 700px){.av-tm-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:40px}.av-tm-tx{padding:14px}.av-tm-tx p{display:none}.av-tm-ln{opacity:1;translate:0 0;width:34px;height:34px}}
`),
      E(G, {
        theme: { type: O.Enum, title: `Theme`, ...N, defaultValue: `light` },
        sectionId: { type: O.String, title: `Section ID`, defaultValue: `team` },
        eyebrow: { type: O.String, title: `Eyebrow`, defaultValue: `Leadership` },
        title: {
          type: O.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `The people
*behind Avvyren.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: O.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Operators, engineers and finance leaders who have lived the problem.`,
        },
        members: {
          type: O.String,
          title: `Members`,
          displayTextArea: !0,
          description: `One per line: Name | Role | Bio | LinkedIn URL (fictional people)`,
          defaultValue: `Daniel Reyes | Chief Executive Officer | Former finance lead who closed one too many months in spreadsheets. | https://linkedin.com
Priya Nair | Chief Operating Officer | Scaled operations across three continents at two fintechs. | https://linkedin.com
Marcus Holt | Chief Technology Officer | Builds payment systems that never sleep. | https://linkedin.com
Elena Park | Head of Product | Turns messy finance workflows into one-click flows. | https://linkedin.com
Jonah Weiss | Head of Finance | Runs our own books on Avvyren, every single day. | https://linkedin.com
Sofia Martins | Head of Design | Makes serious money software feel effortless. | https://linkedin.com`,
        },
        photos: {
          type: O.Array,
          title: `Photos`,
          control: { type: O.ResponsiveImage },
          description: `Same order as Members. Defaults: Unsplash.`,
        },
        columns: {
          type: O.Number,
          title: `Columns`,
          min: 2,
          max: 4,
          step: 1,
          defaultValue: 3,
          displayStepper: !0,
        },
      }));
  }))();
}
function J(e) {
  let {
      theme: t = `light`,
      sectionId: n = `timeline`,
      eyebrow: r = ``,
      title: o,
      subtitle: l = ``,
      items: u = ``,
      style: d,
    } = e,
    _ = A(),
    v = M(u).map((e) => {
      let [t, n = ``, r = ``] = P(e);
      return { y: t, t: n, d: r };
    }),
    y = v.length || 1,
    b = a(null),
    { scrollYProgress: x } = p({ target: b, offset: [`start 80%`, `end 55%`] }),
    S = g(x, [0, 1], [0, 1]),
    [C, ee] = i(_ ? y : 0),
    [te, ne] = i(!1);
  return (
    m(S, `change`, (e) => {
      _ || ee(Math.min(y, Math.floor(e * (y - 1) + 1.0001)));
    }),
    f(() => {
      let e = b.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = new ResizeObserver(([e]) => ne(e.contentRect.width <= 820));
      return (t.observe(e), () => t.disconnect());
    }, []),
    /*#__PURE__*/ c(F, {
      theme: t,
      id: n,
      css: Ae,
      style: d,
      children: /*#__PURE__*/ s(`div`, {
        className: `av-wrap`,
        children: [
          /*#__PURE__*/ c(pe, { eyebrow: r, title: o, subtitle: l, align: `left` }),
          /*#__PURE__*/ s(`ol`, {
            className: `av-tl`,
            ref: b,
            style: { "--n": y },
            children: [
              /*#__PURE__*/ c(`li`, {
                className: `av-tl-line`,
                "aria-hidden": `true`,
                style: { listStyle: `none` },
                children: /*#__PURE__*/ c(h.div, {
                  className: `av-tl-fill`,
                  style: _ ? void 0 : te ? { scaleY: S } : { scaleX: S },
                }),
              }),
              v.map((e, t) =>
                /*#__PURE__*/ s(
                  `li`,
                  {
                    className: `av-tl-item${t < C ? ` on` : ``}${t === y - 1 ? ` last` : ``}`,
                    children: [
                      /*#__PURE__*/ c(`span`, { className: `av-tl-dot`, "aria-hidden": `true` }),
                      /*#__PURE__*/ c(`div`, { className: `av-tl-y`, children: e.y }),
                      /*#__PURE__*/ c(`h3`, { children: e.t }),
                      e.d && /*#__PURE__*/ c(`p`, { children: e.d }),
                    ],
                  },
                  t
                )
              ),
            ],
          }),
        ],
      }),
    })
  );
}
var Ae;
function je() {
  return (je = e(() => {
    (u(),
      d(),
      C(),
      y(),
      j(),
      (Ae = `
.av-tl{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:24px;margin-top:80px}
.av-tl-line{position:absolute;left:0;right:0;top:9px;height:2px;background:var(--line)}
.av-tl-fill{position:absolute;inset:0;background:linear-gradient(90deg,var(--brand),var(--purple));transform-origin:left}
.av-tl-item{position:relative;padding-top:44px}
.av-tl-dot{position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;background:var(--bg);box-shadow:inset 0 0 0 2px var(--line2);transition:box-shadow .45s var(--e),background-color .45s var(--e)}
.av-tl-item.on .av-tl-dot{background:var(--brand);box-shadow:0 0 0 5px color-mix(in srgb,var(--brand) 20%,transparent)}
.av-tl-item.last.on .av-tl-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--brand);animation:av-ping 1.8s cubic-bezier(0,0,.2,1) infinite}
.av-tl-y{font-family:${L};font-weight:500;font-size:clamp(40px,4cqi,60px);line-height:1;letter-spacing:-.03em;color:var(--line2);transition:color .5s var(--e)}
.av-tl-item.on .av-tl-y{color:var(--text)}
.av-tl-item h3{font-family:${L};font-weight:500;font-size:19px;color:var(--text);margin-top:16px}
.av-tl-item p{font-size:15px;line-height:1.5;color:var(--text2);margin-top:6px;max-width:240px}
@container (max-width: 860px){
  .av-tl{grid-template-columns:1fr;gap:36px;margin-top:48px;padding-left:40px}
  .av-tl-line{left:9px;right:auto;top:0;bottom:0;width:2px;height:auto}
  .av-tl-fill{transform-origin:top}
  .av-tl-item{padding-top:0}
  .av-tl-dot{left:-40px;top:6px}
}
`),
      E(J, {
        theme: { type: O.Enum, title: `Theme`, ...N, defaultValue: `light` },
        sectionId: { type: O.String, title: `Section ID`, defaultValue: `timeline` },
        eyebrow: { type: O.String, title: `Eyebrow`, defaultValue: `Our journey` },
        title: {
          type: O.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Five years of
*making finance simpler.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: O.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        items: {
          type: O.String,
          title: `Milestones`,
          displayTextArea: !0,
          description: `One per line: Year | Title | Text`,
          defaultValue: `2021 | Founded | Started with one idea: spending and accounting should never live apart.
2022 | 1,000 businesses | Corporate cards and expenses reach our first thousand customers.
2024 | Global expansion | Multi-currency payments and entities across 42 countries.
2025 | AI finance launched | Receipts, coding and anomaly detection, automated.
2026 | Intelligent finance platform | Spend, payments and intelligence on one platform.`,
        },
      }));
  }))();
}
var Me, Ne, Pe, Fe, Ie, Le, Re, Y, ze, Be, Ve, He, Ue, We, X, Z, Ge, Ke, Q, qe;
function $() {
  return ($ = e(() => {
    (u(),
      C(),
      y(),
      d(),
      be(),
      we(),
      fe(),
      _e(),
      me(),
      De(),
      ge(),
      ke(),
      je(),
      xe(),
      (Me = b(ve)),
      (Ne = b(z)),
      (Pe = b(W)),
      (Fe = b(H)),
      (Ie = b(J)),
      (Le = b(G)),
      (Re = b(U)),
      (Y = b(B)),
      (ze = b(de)),
      (Be = {
        De2EQYXkV: `(min-width: 1440px)`,
        Gc0oDf6_P: `(max-width: 809.98px)`,
        o13nT4Ntc: `(min-width: 810px) and (max-width: 1439.98px)`,
      }),
      (Ve = []),
      (He = `framer-v17HE`),
      (Ue = {
        De2EQYXkV: `framer-v-j0ya8t`,
        Gc0oDf6_P: `framer-v-m18arb`,
        o13nT4Ntc: `framer-v-16fxzbq`,
      }),
      (We = (e, t, n) => (e && t ? `position` : n)),
      (X = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Z = { Desktop: `De2EQYXkV`, Phone: `Gc0oDf6_P`, Tablet: `o13nT4Ntc` }),
      (Ge = ({ value: e }) =>
        x()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Ke = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `De2EQYXkV`,
      })),
      (Q = ie(
        /* @__PURE__ */ l(function (e, r) {
          let i = a(null),
            l = r ?? i,
            u = n(),
            { activeLocale: d, setLocale: f } = ce();
          te();
          let { style: p, className: m, layoutId: g, variant: y, ...b } = Ke(e),
            x = o(() => Se({}, d), [d]);
          S(x);
          let [C, ie] = ne(y, Be, !1),
            E = ae(He),
            se = t(oe)?.isLayoutTemplate,
            O = !!t(_)?.transition?.layout,
            A = We(se, O);
          return (
            re(),
            ee({}),
            /*#__PURE__*/ c(oe.Provider, {
              value: {
                activeVariantId: C,
                humanReadableVariantMap: Z,
                primaryVariantId: `De2EQYXkV`,
                variantClassNames: Ue,
              },
              children: /*#__PURE__*/ s(v, {
                id: g ?? u,
                children: [
                  /*#__PURE__*/ c(Ge, {
                    value: `html body { background: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, rgb(255, 255, 255)); }`,
                  }),
                  /*#__PURE__*/ s(h.div, {
                    ...b,
                    className: ae(E, `framer-j0ya8t`, m),
                    ref: l,
                    style: { ...p },
                    children: [
                      /*#__PURE__*/ c(h.div, {
                        className: `framer-16bgqjt`,
                        layout: A,
                        children: /*#__PURE__*/ c(T, {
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
                            /*#__PURE__*/ c(k, {
                              children: /*#__PURE__*/ c(D, {
                                className: `framer-9ny7ku-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `Tx1xgsm2f`,
                                scopeId: `Of4iPrqbF`,
                                children: /*#__PURE__*/ c(w, {
                                  breakpoint: C,
                                  overrides: {
                                    Gc0oDf6_P: {
                                      ctaLink: e[8],
                                      loginLink: e[6],
                                      secondaryLink: e[7],
                                    },
                                    o13nT4Ntc: {
                                      ctaLink: e[5],
                                      loginLink: e[3],
                                      secondaryLink: e[4],
                                    },
                                  },
                                  children: /*#__PURE__*/ c(ve, {
                                    announcement: `Smarter finance operations with AI`,
                                    announcementLink: `#ai`,
                                    announcementTag: `New`,
                                    brand: `Avvyren`,
                                    ctaLabel: `Get started`,
                                    ctaLink: e[2],
                                    height: `100%`,
                                    id: `Tx1xgsm2f`,
                                    layoutId: `Tx1xgsm2f`,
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
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-169u5jn-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `MjwnMBYqK`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(z, {
                            action: `buttons`,
                            badge: `We're hiring across 4 hubs`,
                            badgeLink: `#careers`,
                            badgeTag: `ABOUT`,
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
                            description: `Finance should help businesses move faster—not slow them down.`,
                            glowColor: `rgb(6, 102, 235)`,
                            height: `100%`,
                            id: `MjwnMBYqK`,
                            layoutId: `MjwnMBYqK`,
                            primaryLabel: `Join the team →`,
                            primaryLink: `#careers`,
                            promptChips: `Avvyren AI, All accounts, Last 30 days, USD`,
                            promptText: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
                            secondaryLabel: `Our mission`,
                            secondaryLink: `#mission`,
                            sectionId: `top`,
                            showCursors: !1,
                            showDashboard: !1,
                            stars: !0,
                            style: { width: `100%` },
                            title: `We're building the financial
infrastructure for _modern businesses._`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-9wbyv3-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `XbaPgc5qD`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(W, {
                            columns: `Most finance teams still stitch together cards, spreadsheets, bank portals and inboxes. The work is slow, the picture is always a month old, and nobody trusts the numbers until close.
We believe finance should move at the speed of the business. Avvyren puts spending, payments and intelligence on one platform, so every decision starts from the same live truth.`,
                            eyebrow: `Our mission`,
                            facts: `12,000+ | businesses on Avvyren
$8B | spend managed every year
42 | countries supported
140 | people across 4 offices`,
                            height: `100%`,
                            id: `XbaPgc5qD`,
                            layoutId: `XbaPgc5qD`,
                            sectionId: `mission`,
                            statement: `Make financial operations effortless, *so every company can spend its time building, not reconciling.*`,
                            style: { width: `100%` },
                            theme: `light`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-xq4cyo-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `U5_Dic7nt`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(H, {
                            align: `left`,
                            columns: 3,
                            eyebrow: `Why we exist`,
                            height: `100%`,
                            id: `U5_Dic7nt`,
                            items: `Control | Know where money goes.
Clarity | Understand what matters.
Speed | Move without unnecessary friction.`,
                            layoutId: `U5_Dic7nt`,
                            sectionId: `principles`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `subtle`,
                            title: `Three principles
*behind everything we build.*`,
                            variant: X(`numbered`),
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-1soff5-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `NwdEEVdY1`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(J, {
                            eyebrow: `Our journey`,
                            height: `100%`,
                            id: `NwdEEVdY1`,
                            items: `2021 | Founded | Started with one idea: spending and accounting should never live apart.
2022 | 1,000 businesses | Corporate cards and expenses reach our first thousand customers.
2024 | Global expansion | Multi-currency payments and entities across 42 countries.
2025 | AI finance launched | Receipts, coding and anomaly detection, automated.
2026 | Intelligent finance platform | Spend, payments and intelligence on one platform.`,
                            layoutId: `NwdEEVdY1`,
                            sectionId: `timeline`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `light`,
                            title: `Five years of
*making finance simpler.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-4mrze1-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `tP_3YcXQG`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(G, {
                            columns: 3,
                            eyebrow: `Leadership`,
                            height: `100%`,
                            id: `tP_3YcXQG`,
                            layoutId: `tP_3YcXQG`,
                            members: `Daniel Reyes | Chief Executive Officer | Former finance lead who closed one too many months in spreadsheets. | https://linkedin.com
Priya Nair | Chief Operating Officer | Scaled operations across three continents at two fintechs. | https://linkedin.com
Marcus Holt | Chief Technology Officer | Builds payment systems that never sleep. | https://linkedin.com
Elena Park | Head of Product | Turns messy finance workflows into one-click flows. | https://linkedin.com
Jonah Weiss | Head of Finance | Runs our own books on Avvyren, every single day. | https://linkedin.com
Sofia Martins | Head of Design | Makes serious money software feel effortless. | https://linkedin.com`,
                            photos: [],
                            sectionId: `team`,
                            style: { width: `100%` },
                            subtitle: `Operators, engineers and finance leaders who have lived the problem.`,
                            theme: `subtle`,
                            title: `The people
*behind Avvyren.*`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-2rpsbt-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `xMHyGRIiV`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(H, {
                            align: `center`,
                            columns: 4,
                            eyebrow: `Trust & security`,
                            height: `100%`,
                            id: `xMHyGRIiV`,
                            items: `[bank] Bank-grade security | Funds held with regulated partner banks and monitored around the clock.
[lock] Encryption | AES-256 at rest and TLS 1.3 in transit for every byte.
[users] Role-based access | Granular roles, SSO and SCIM so people see only what they need.
[file] Audit trails | Every action is logged, timestamped and exportable.`,
                            layoutId: `xMHyGRIiV`,
                            sectionId: `security`,
                            style: { width: `100%` },
                            subtitle: `Security is built into every layer of Avvyren, not bolted on.`,
                            theme: `dark`,
                            title: `Financial data deserves
*serious protection.*`,
                            variant: X(`security`),
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ c(T, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ c(k, {
                            children: /*#__PURE__*/ c(D, {
                              className: `framer-kt9wrs-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `xDmA1L7Y5`,
                              scopeId: `Of4iPrqbF`,
                              children: /*#__PURE__*/ c(w, {
                                breakpoint: C,
                                overrides: { Gc0oDf6_P: { link: e[2] }, o13nT4Ntc: { link: e[1] } },
                                children: /*#__PURE__*/ c(U, {
                                  description: `We're a remote-first team of builders who care about craft, ownership and customers who trust us with their money.`,
                                  eyebrow: `Careers`,
                                  height: `100%`,
                                  id: `xDmA1L7Y5`,
                                  layoutId: `xDmA1L7Y5`,
                                  link: e[0],
                                  linkLabel: `See all open roles`,
                                  perks: `[globe] Remote-first, 4 hubs
[wallet] Equity for everyone
[clock] Flexible hours
[sparkles] Learning budget`,
                                  roles: `Engineering | Senior Backend Engineer, Payments | Remote · Europe | Full-time | #
Product | Product Designer, Spend | New York · Hybrid | Full-time | #
AI | Machine Learning Engineer | Remote · Americas | Full-time | #
Go-to-market | Account Executive, Mid-Market | London | Full-time | #`,
                                  sectionId: `careers`,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  title: `Build the future
*of finance with us.*`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ c(T, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ c(k, {
                            children: /*#__PURE__*/ c(D, {
                              className: `framer-1ibn44z-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: A,
                              nodeId: `DNofZcAME`,
                              scopeId: `Of4iPrqbF`,
                              children: /*#__PURE__*/ c(w, {
                                breakpoint: C,
                                overrides: {
                                  Gc0oDf6_P: { primaryLink: e[4], secondaryLink: e[5] },
                                  o13nT4Ntc: { primaryLink: e[2], secondaryLink: e[3] },
                                },
                                children: /*#__PURE__*/ c(B, {
                                  description: `Bring spending, payments, and financial intelligence into one powerful platform.`,
                                  glow: !0,
                                  height: `100%`,
                                  id: `DNofZcAME`,
                                  layoutId: `DNofZcAME`,
                                  note: `Free to start · No credit check · Set up in minutes`,
                                  panelColor: `rgb(0, 0, 0)`,
                                  primaryLabel: `Get started →`,
                                  primaryLink: e[0],
                                  secondaryLabel: ``,
                                  secondaryLink: e[1],
                                  sectionId: `get-started`,
                                  showCards: !0,
                                  style: { width: `100%` },
                                  theme: `light`,
                                  title: `Ready to rethink
finance?`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ c(k, {
                        children: /*#__PURE__*/ c(D, {
                          className: `framer-1sof79j-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: A,
                          nodeId: `M14SMjG0J`,
                          scopeId: `Of4iPrqbF`,
                          children: /*#__PURE__*/ c(de, {
                            brand: `Avvyren`,
                            columns: `Product: Spend Management=/product, Corporate Cards=/product, Expenses=/product, Bill Pay=/product, Avvyren AI=/#ai
Solutions: Startups=/solutions, Mid-market=/solutions, Enterprise=/solutions, Pricing=/pricing
Resources: Customer stories=/#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=/about, Careers=/about#careers, Press=#, Security=/about#security, Contact=#`,
                            copyright: `© {year} Avvyren, Inc. All rights reserved.`,
                            disclaimer: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
                            height: `100%`,
                            id: `M14SMjG0J`,
                            layoutId: `M14SMjG0J`,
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
          `.framer-v17HE.framer-pzwken, .framer-v17HE .framer-pzwken { display: block; }`,
          `.framer-v17HE.framer-j0ya8t { align-content: center; align-items: center; background-color: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
          `.framer-v17HE .framer-16bgqjt { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; padding: 0px; position: fixed; right: 0px; top: 0px; z-index: 10; }`,
          `.framer-v17HE .framer-9ny7ku-container, .framer-v17HE .framer-169u5jn-container, .framer-v17HE .framer-9wbyv3-container, .framer-v17HE .framer-xq4cyo-container, .framer-v17HE .framer-1soff5-container, .framer-v17HE .framer-4mrze1-container, .framer-v17HE .framer-2rpsbt-container, .framer-v17HE .framer-kt9wrs-container, .framer-v17HE .framer-1ibn44z-container, .framer-v17HE .framer-1sof79j-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `@media (min-width: 810px) and (max-width: 1439.98px) { .framer-v17HE.framer-j0ya8t { width: 810px; }}`,
          `@media (max-width: 809.98px) { .framer-v17HE.framer-j0ya8t { width: 390px; }}`,
        ],
        `framer-v17HE`
      )),
      (Q.displayName = `About`),
      (Q.defaultProps = { height: 7993, width: 1440 }),
      se(
        Q,
        [
          { explicitInter: !0, fonts: [] },
          ...Me,
          ...Ne,
          ...Pe,
          ...Fe,
          ...Ie,
          ...Le,
          ...Re,
          ...Y,
          ...ze,
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (qe = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerOf4iPrqbF`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerColorSyntax: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicHeight: `7993`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"o13nT4Ntc":{"layout":["fixed","auto"]},"Gc0oDf6_P":{"layout":["fixed","auto"]}}}`,
              framerComponentViewportWidth: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicWidth: `1440`,
              framerDisplayContentsDiv: `false`,
              framerScrollSections: `false`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { qe as __FramerMetadata__, Q as default, Ve as queryParamNames };
//# sourceMappingURL=tsGvHLPBq2XeFTrf0ydjUSbn3SR4KJRinZg9qGwt8Bc.Cm-tfcBx.mjs.map

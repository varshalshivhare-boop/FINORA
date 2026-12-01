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
import { S as d, a as f, n as p, r as m, t as h } from "./motion.Bjpni4f-.mjs";
import {
  C as g,
  G as _,
  J as v,
  O as y,
  U as b,
  V as x,
  W as S,
  Y as ee,
  Z as te,
  _ as C,
  a as w,
  d as T,
  f as E,
  h as D,
  m as O,
  n as k,
  q as ne,
  r as A,
  t as j,
} from "./framer.CJxa5uZ9.mjs";
import {
  A as re,
  D as M,
  O as N,
  S as P,
  T as F,
  a as ie,
  b as I,
  c as ae,
  d as L,
  g as R,
  h as z,
  i as oe,
  l as B,
  m as V,
  n as se,
  o as ce,
  p as le,
  r as H,
  s as U,
  t as W,
  w as ue,
  x as G,
  y as K,
} from "./Navbar.CrgqlQ_K.mjs";
import { n as de, r as fe } from "./zHtpT14bt.Bvijymnb.mjs";
function q(e) {
  let {
      theme: t = `light`,
      sectionId: n = `compare`,
      eyebrow: r = ``,
      title: i,
      subtitle: a = ``,
      plans: c = ``,
      rows: l = ``,
      highlight: u = 2,
      style: d,
    } = e,
    f = N(c).map((e) => {
      let [t, n = ``, r = ``, i = ``] = F(e);
      return { name: t, sub: n, cta: r, href: i || `#` };
    }),
    p = N(l).map((e) => (e.startsWith(`#`) ? { group: e.replace(/^#\s*/, ``) } : { cells: F(e) })),
    m = (e) => (e === u - 1 ? `hl` : void 0);
  return /*#__PURE__*/ s(I, {
    theme: t,
    id: n,
    css: J,
    style: d,
    children: /*#__PURE__*/ o(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ s(z, { eyebrow: r, title: i, subtitle: a, align: `center` }),
        /*#__PURE__*/ s(K, {
          delay: 0.1,
          children: /*#__PURE__*/ s(`div`, {
            className: `av-cp-wrap`,
            role: `region`,
            "aria-label": `Plan comparison`,
            tabIndex: 0,
            children: /*#__PURE__*/ o(`table`, {
              className: `av-cp`,
              children: [
                /*#__PURE__*/ s(`thead`, {
                  children: /*#__PURE__*/ o(`tr`, {
                    children: [
                      /*#__PURE__*/ s(`th`, {
                        scope: `col`,
                        children: /*#__PURE__*/ s(`span`, {
                          className: `av-sr`,
                          children: `Feature`,
                        }),
                      }),
                      f.map((e, t) =>
                        /*#__PURE__*/ o(
                          `th`,
                          {
                            scope: `col`,
                            className: m(t),
                            children: [
                              /*#__PURE__*/ s(`b`, { children: e.name }),
                              e.sub && /*#__PURE__*/ s(`small`, { children: e.sub }),
                              e.cta &&
                                /*#__PURE__*/ s(B, {
                                  label: e.cta,
                                  href: e.href,
                                  size: `sm`,
                                  variant: t === u - 1 ? `primary` : `secondary`,
                                }),
                            ],
                          },
                          t
                        )
                      ),
                    ],
                  }),
                }),
                /*#__PURE__*/ s(`tbody`, {
                  children: p.map((e, t) =>
                    `group` in e
                      ? /*#__PURE__*/ s(
                          `tr`,
                          {
                            className: `g`,
                            children: /*#__PURE__*/ s(`th`, {
                              colSpan: f.length + 1,
                              scope: `colgroup`,
                              children: e.group,
                            }),
                          },
                          t
                        )
                      : /*#__PURE__*/ o(
                          `tr`,
                          {
                            children: [
                              /*#__PURE__*/ s(`th`, { scope: `row`, children: e.cells[0] }),
                              f.map((t, n) =>
                                /*#__PURE__*/ s(
                                  `td`,
                                  { className: m(n), children: Y(e.cells[n + 1]) },
                                  n
                                )
                              ),
                            ],
                          },
                          t
                        )
                  ),
                }),
              ],
            }),
          }),
        }),
      ],
    }),
  });
}
var J, Y;
function pe() {
  return (pe = e(() => {
    (l(),
      y(),
      M(),
      (J = `
.av-cp-wrap{margin-top:56px;overflow-x:auto;border-radius:24px;box-shadow:inset 0 0 0 1px var(--line);background:var(--inner)}
.av-cp{width:100%;min-width:720px;border-collapse:separate;border-spacing:0;font-size:15px}
.av-cp th,.av-cp td{padding:16px 20px;text-align:center;border-bottom:1px solid var(--line)}
.av-cp th:first-child,.av-cp td:first-child{text-align:left;width:34%}
.av-cp thead th{position:sticky;top:0;z-index:1;background:var(--inner);vertical-align:bottom;padding-top:28px;padding-bottom:20px}
.av-cp thead b{display:block;font-family:${V};font-weight:500;font-size:20px;color:var(--text)}
.av-cp thead small{display:block;font-size:13px;color:var(--muted);font-weight:400;margin:4px 0 14px}
.av-cp thead .av-btn{height:38px;padding:0 16px;font-size:14px}
.av-cp tbody th{font-weight:500;color:var(--text);text-align:left}
.av-cp td{color:var(--text2)}
.av-cp tr.g th{padding-top:28px;font-family:${V};font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);background:var(--card)}
.av-cp tr.g th[colspan]{text-align:left}
.av-cp .hl{background:color-mix(in srgb,var(--brand) 5%,transparent)}
.av-cp thead .hl{background:color-mix(in srgb,var(--brand) 7%,var(--inner))}
.av-cp-yes{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--brand);color:#fff}
.av-cp-no{color:var(--line2);font-weight:600}
.av-cp tbody tr:last-child td,.av-cp tbody tr:last-child th{border-bottom:0}
@container (max-width: 700px){.av-cp-wrap{margin:40px -16px 0;border-radius:0}.av-cp th,.av-cp td{padding:14px 12px}}
`),
      (Y = (e = ``) => {
        let t = e.trim();
        return /^(✓|yes|y|true|included)$/i.test(t)
          ? /*#__PURE__*/ s(`span`, {
              className: `av-cp-yes`,
              "aria-label": `Included`,
              children: /*#__PURE__*/ s(R, { name: `check`, size: 13, stroke: 2.8 }),
            })
          : !t || /^(—|-|no|n|false)$/i.test(t)
            ? /*#__PURE__*/ s(`span`, {
                className: `av-cp-no`,
                "aria-label": `Not included`,
                children: `—`,
              })
            : t;
      }),
      D(q, {
        theme: { type: A.Enum, title: `Theme`, ...P, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `compare` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `Compare plans` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Find the plan
*that fits.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: A.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        plans: {
          type: A.String,
          title: `Plans`,
          displayTextArea: !0,
          description: `One per line: Name | Subtitle | Button | Link`,
          defaultValue: `Starter | $0 / month | Start free | #
Growth | $49 / user / month | Get started | #
Enterprise | Custom | Talk to sales | #`,
        },
        rows: {
          type: A.String,
          title: `Rows`,
          displayTextArea: !0,
          description: `Feature | Plan 1 | Plan 2 | Plan 3. Start a line with # for a group title. ✓ / — / text.`,
          defaultValue: `# Spend management
Corporate cards | ✓ | ✓ | ✓
Virtual cards | 10 | Unlimited | Unlimited
Budgets & spend limits | Basic | Advanced | Advanced
Merchant & category controls | — | ✓ | ✓
# Expenses & payments
Receipt capture | ✓ | ✓ | ✓
AI expense coding | — | ✓ | ✓
Multi-level approvals | — | ✓ | ✓
Bill pay & invoices | — | ✓ | ✓
International payments | — | — | ✓
# Intelligence
Real-time dashboards | ✓ | ✓ | ✓
Forecasts & insights | — | ✓ | ✓
Custom reports | — | — | ✓
# Security & support
SSO & SCIM | — | — | ✓
Custom roles | — | Standard | Custom
Audit logs | 30 days | 1 year | Unlimited
Support | Email | Priority chat | Dedicated manager`,
        },
        highlight: {
          type: A.Number,
          title: `Highlight column`,
          min: 0,
          max: 6,
          step: 1,
          defaultValue: 2,
          displayStepper: !0,
        },
      }));
  }))();
}
function X(e) {
  let {
      theme: t = `light`,
      sectionId: n = `faq`,
      eyebrow: i = ``,
      title: a,
      subtitle: c = ``,
      items: l = ``,
      contactTitle: u = ``,
      contactText: f = ``,
      contactLabel: m = ``,
      contactLink: h = `#`,
      style: g,
    } = e,
    _ = re(),
    v = N(l).map((e) => {
      let [t, n = ``] = F(e);
      return { q: t, a: n };
    }),
    [y, b] = r(0);
  return /*#__PURE__*/ s(I, {
    theme: t,
    id: n,
    css: me,
    style: g,
    className: `av-fq-sec`,
    children: /*#__PURE__*/ o(`div`, {
      className: `av-wrap av-fq`,
      children: [
        /*#__PURE__*/ o(`div`, {
          className: `av-fq-side`,
          children: [
            i && /*#__PURE__*/ s(K, { children: /*#__PURE__*/ s(le, { text: i }) }),
            /*#__PURE__*/ s(ue, { text: a }),
            c &&
              /*#__PURE__*/ s(K, {
                delay: 0.1,
                children: /*#__PURE__*/ s(`p`, { className: `av-lead`, children: c }),
              }),
            u &&
              /*#__PURE__*/ o(K, {
                delay: 0.15,
                className: `av-fq-card`,
                children: [
                  /*#__PURE__*/ s(`b`, { children: u }),
                  f && /*#__PURE__*/ s(`p`, { children: f }),
                  /*#__PURE__*/ s(B, { label: m, href: h, size: `sm` }),
                ],
              }),
          ],
        }),
        /*#__PURE__*/ s(K, {
          delay: 0.1,
          children: /*#__PURE__*/ s(`div`, {
            className: `av-fq-list`,
            children: v.map((e, t) => {
              let r = y === t,
                i = `${n}-a${t}`;
              return /*#__PURE__*/ o(
                `div`,
                {
                  className: `av-fq-item${r ? ` open` : ``}`,
                  children: [
                    /*#__PURE__*/ s(`h3`, {
                      style: { margin: 0 },
                      children: /*#__PURE__*/ o(`button`, {
                        className: `av-fq-q`,
                        "aria-expanded": r,
                        "aria-controls": i,
                        onClick: () => b(r ? -1 : t),
                        children: [
                          e.q,
                          /*#__PURE__*/ s(`span`, {
                            className: `av-fq-ic`,
                            "aria-hidden": `true`,
                            children: /*#__PURE__*/ s(R, {
                              name: `x`,
                              size: 14,
                              stroke: 2.2,
                              style: { transform: `rotate(45deg)` },
                            }),
                          }),
                        ],
                      }),
                    }),
                    _
                      ? r &&
                        /*#__PURE__*/ s(`div`, {
                          className: `av-fq-a`,
                          id: i,
                          role: `region`,
                          children: /*#__PURE__*/ s(`p`, { children: e.a }),
                        })
                      : /*#__PURE__*/ s(p, {
                          initial: !1,
                          children:
                            r &&
                            /*#__PURE__*/ s(d.div, {
                              className: `av-fq-a`,
                              id: i,
                              role: `region`,
                              initial: { height: 0, opacity: 0 },
                              animate: { height: `auto`, opacity: 1 },
                              exit: { height: 0, opacity: 0 },
                              transition: { duration: 0.4, ease: L },
                              children: /*#__PURE__*/ s(`p`, { children: e.a }),
                            }),
                        }),
                  ],
                },
                t
              );
            }),
          }),
        }),
      ],
    }),
  });
}
var me;
function he() {
  return (he = e(() => {
    (l(),
      u(),
      y(),
      h(),
      M(),
      (me = `
.av-fq-sec{overflow:clip!important}
.av-fq{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:72px;align-items:start}
.av-fq-side{position:sticky;top:120px;display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.av-fq-card{margin-top:16px;padding:24px;border-radius:22px;background:var(--card);display:grid;gap:10px;justify-items:start;width:100%}
.av-fq-card b{font-family:${V};font-weight:500;font-size:19px;color:var(--text)}
.av-fq-card p{font-size:15px;color:var(--text2);line-height:1.5}
.av-fq-list{border-top:1px solid var(--line)}
.av-fq-item{border-bottom:1px solid var(--line)}
.av-fq-q{display:flex;width:100%;align-items:center;justify-content:space-between;gap:20px;padding:24px 0;text-align:left;font-family:${V};font-weight:500;font-size:19px;line-height:1.3;color:var(--text)}
.av-fq-q:focus-visible{outline:2px solid var(--brand);outline-offset:4px;border-radius:8px}
.av-fq-ic{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:var(--card);color:var(--text);transition:transform .3s var(--e),background-color .3s var(--e),color .3s var(--e)}
.av-fq-item.open .av-fq-ic{transform:rotate(45deg);background:var(--btn-bg);color:var(--btn-fg)}
.av-fq-a{overflow:hidden}
.av-fq-a p{padding:0 56px 26px 0;font-size:16px;line-height:1.6;color:var(--text2)}
@container (max-width: 1000px){.av-fq{grid-template-columns:1fr;gap:40px}.av-fq-side{position:static}}
@container (max-width: 700px){.av-fq-q{font-size:17px;padding:20px 0}.av-fq-a p{padding-right:0}}
`),
      D(X, {
        theme: { type: A.Enum, title: `Theme`, ...P, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `faq` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `FAQ` },
        title: {
          type: A.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Questions,
*answered.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: {
          type: A.String,
          title: `Subtitle`,
          displayTextArea: !0,
          defaultValue: `Everything you need to know about plans, billing and getting set up.`,
        },
        items: {
          type: A.String,
          title: `Questions`,
          displayTextArea: !0,
          description: `One per line: Question | Answer`,
          defaultValue: `Can I change plans later? | Yes. Upgrade or downgrade any time from settings. Changes take effect immediately and billing is prorated.
Do you support global teams? | Yes. Issue cards in 42 countries, pay vendors in 18 currencies and manage multiple entities from one account.
Can I connect my accounting software? | Avvyren syncs two ways with popular accounting, ERP and payroll tools, so transactions arrive coded and receipted.
Is AI included? | AI receipt matching and expense coding are included on Growth and Enterprise. Starter includes smart categorization.
Can I control employee spending? | Set limits per card, team, merchant or category. Cards lock automatically when a budget runs out.
How long does setup take? | Most teams are live in a day. Connect your bank, invite your team and issue cards in minutes.
Is my data secure? | Data is encrypted in transit and at rest, access is role-based and every action is recorded in the audit log.
Is there a contract? | Starter and Growth are month-to-month or yearly. Enterprise plans are custom agreements.`,
        },
        contactTitle: {
          type: A.String,
          title: `Contact title`,
          defaultValue: `Still have questions?`,
        },
        contactText: {
          type: A.String,
          title: `Contact text`,
          displayTextArea: !0,
          defaultValue: `Our team usually replies within a few hours.`,
        },
        contactLabel: { type: A.String, title: `Contact button`, defaultValue: `Talk to sales` },
        contactLink: { type: A.Link, title: `Contact link`, defaultValue: `#` },
      }));
  }))();
}
function Z(e) {
  let {
      theme: t = `light`,
      sectionId: n = `plans`,
      eyebrow: i = ``,
      title: a = ``,
      subtitle: c = ``,
      monthlyLabel: l = `Monthly`,
      yearlyLabel: u = `Yearly`,
      saveLabel: f = `Save 20%`,
      plans: m = ``,
      featured: h = 2,
      featuredTag: g = `Most popular`,
      note: _ = ``,
      style: v,
    } = e,
    y = re(),
    [b, x] = r(!1),
    S = N(m).map((e) => {
      let [t, n = ``, r = ``, i = ``, a = ``, o = ``, s = ``, c = ``] = F(e);
      return {
        name: t,
        monthly: n,
        year: r || n,
        per: i,
        desc: a,
        feats: o
          .split(`;`)
          .map((e) => e.trim())
          .filter(Boolean),
        cta: s,
        href: c || `#`,
      };
    });
  return /*#__PURE__*/ s(I, {
    theme: t,
    id: n,
    css: ge,
    style: v,
    children: /*#__PURE__*/ o(`div`, {
      className: `av-wrap`,
      children: [
        (a || i || c) && /*#__PURE__*/ s(z, { eyebrow: i, title: a, subtitle: c, align: `center` }),
        /*#__PURE__*/ s(K, {
          delay: 0.05,
          children: /*#__PURE__*/ s(`div`, {
            className: `av-pp-tg`,
            children: /*#__PURE__*/ s(`div`, {
              className: `av-pp-sw`,
              role: `radiogroup`,
              "aria-label": `Billing period`,
              children: [l, u].map((e, t) => {
                let r = (t === 1) === b;
                return /*#__PURE__*/ o(
                  `button`,
                  {
                    role: `radio`,
                    "aria-checked": r,
                    className: `av-focus${r ? ` on` : ``}`,
                    onClick: () => x(t === 1),
                    children: [
                      r &&
                        (y
                          ? /*#__PURE__*/ s(`span`, { className: `p` })
                          : /*#__PURE__*/ s(d.span, {
                              className: `p`,
                              layoutId: `av-pp-${n}`,
                              transition: { type: `spring`, stiffness: 420, damping: 36 },
                            })),
                      e,
                      t === 1 &&
                        f &&
                        /*#__PURE__*/ s(`span`, { className: `av-pp-save`, children: f }),
                    ],
                  },
                  t
                );
              }),
            }),
          }),
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-pp-grid`,
          style: { "--n": Math.max(1, S.length) },
          children: S.map((e, t) => {
            let n = t === h - 1,
              r = b ? e.year : e.monthly;
            return /*#__PURE__*/ s(
              K,
              {
                delay: t * 0.08,
                children: /*#__PURE__*/ o(`article`, {
                  className: `av-pp-card${n ? ` feat` : ``}`,
                  "aria-label": `${e.name} plan`,
                  children: [
                    /*#__PURE__*/ o(`div`, {
                      className: `av-pp-top`,
                      children: [
                        /*#__PURE__*/ s(`h3`, { className: `av-pp-name`, children: e.name }),
                        n &&
                          g &&
                          /*#__PURE__*/ o(`span`, {
                            className: `av-pp-tag`,
                            children: [/*#__PURE__*/ s(R, { name: `sparkles`, size: 12 }), g],
                          }),
                      ],
                    }),
                    e.desc && /*#__PURE__*/ s(`p`, { className: `av-pp-desc`, children: e.desc }),
                    /*#__PURE__*/ o(`div`, {
                      className: `av-pp-price`,
                      "aria-live": `polite`,
                      children: [
                        y
                          ? /*#__PURE__*/ s(`b`, { children: r })
                          : /*#__PURE__*/ s(p, {
                              mode: `wait`,
                              initial: !1,
                              children: /*#__PURE__*/ s(
                                d.b,
                                {
                                  initial: { y: `60%`, opacity: 0 },
                                  animate: { y: 0, opacity: 1 },
                                  exit: { y: `-60%`, opacity: 0 },
                                  transition: { duration: 0.3, ease: L },
                                  children: r,
                                },
                                r
                              ),
                            }),
                        e.per &&
                          /*#__PURE__*/ s(`span`, {
                            children: b && /month/i.test(e.per) ? e.per + `, billed yearly` : e.per,
                          }),
                      ],
                    }),
                    /*#__PURE__*/ s(B, {
                      label: e.cta,
                      href: e.href,
                      variant: n ? `primary` : `secondary`,
                    }),
                    /*#__PURE__*/ s(`ul`, {
                      className: `av-pp-list`,
                      children: e.feats.map((e, t) =>
                        /*#__PURE__*/ o(
                          `li`,
                          {
                            children: [
                              /*#__PURE__*/ s(`i`, {
                                children: /*#__PURE__*/ s(R, {
                                  name: `check`,
                                  size: 12,
                                  stroke: 2.6,
                                }),
                              }),
                              e,
                            ],
                          },
                          t
                        )
                      ),
                    }),
                  ],
                }),
              },
              t
            );
          }),
        }),
        _ && /*#__PURE__*/ s(`p`, { className: `av-pp-note`, children: _ }),
      ],
    }),
  });
}
var ge;
function _e() {
  return (_e = e(() => {
    (l(),
      u(),
      y(),
      h(),
      M(),
      (ge = `
.av-pp-tg{display:flex;justify-content:center;margin-top:36px}
.av-pp-sw{position:relative;display:inline-flex;padding:4px;border-radius:9999px;background:var(--sunk)}
.av-pp-sw button{position:relative;height:42px;padding:0 22px;border-radius:9999px;font-family:${V};font-size:15px;font-weight:500;color:var(--text2);isolation:isolate;display:inline-flex;align-items:center;gap:8px}
.av-pp-sw button.on{color:var(--text)}
.av-pp-sw button>span.p{position:absolute;inset:0;border-radius:inherit;background:var(--inner);box-shadow:var(--sh-2);z-index:-1}
.av-pp-save{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:9999px;background:rgba(9,190,103,.14);color:#05874A;font-size:11.5px;font-weight:700}
.av-pp-grid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:16px;margin-top:48px;align-items:stretch}
.av-pp-card{position:relative;display:flex;flex-direction:column;gap:22px;height:100%;padding:32px;border-radius:28px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
.av-pp-card.feat{background:${G.ink};color:#fff;box-shadow:0 30px 70px -24px rgba(6,40,120,.55)}
.av-pp-card.feat::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(60% 50% at 100% 0%,rgba(61,139,255,.35),transparent 70%),radial-gradient(50% 50% at 0% 100%,rgba(121,82,246,.25),transparent 70%)}
.av-pp-card>*{position:relative}
.av-pp-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.av-pp-name{font-family:${V};font-weight:500;font-size:22px;color:var(--text)}
.av-pp-card.feat .av-pp-name{color:#fff}
.av-pp-tag{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:9999px;background:var(--blue);color:#fff;font-size:12px;font-weight:600}
.av-pp-desc{font-size:15px;color:var(--text2);margin-top:-12px}
.av-pp-card.feat .av-pp-desc{color:#B4BAC3}
.av-pp-price{display:flex;align-items:baseline;gap:8px;min-height:64px;overflow:hidden}
.av-pp-price b{font-family:${V};font-weight:500;font-size:56px;line-height:1.1;letter-spacing:-.03em;color:var(--text);display:inline-block}
.av-pp-card.feat .av-pp-price b{color:#fff}
.av-pp-price span{font-size:14px;color:var(--muted);line-height:1.3}
.av-pp-card .av-btn{width:100%}
.av-pp-card.feat .av-btn-primary{background:#fff;color:${G.ink}}
.av-pp-card.feat .av-btn-primary:hover{background:#E2E2E7}
.av-pp-list{display:grid;gap:12px;padding-top:22px;border-top:1px solid var(--line)}
.av-pp-card.feat .av-pp-list{border-top-color:rgba(255,255,255,.12)}
.av-pp-list li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.4;color:var(--text)}
.av-pp-card.feat .av-pp-list li{color:#E2E5EA}
.av-pp-list li i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:var(--brand-soft);color:var(--brand);margin-top:1px}
.av-pp-card.feat .av-pp-list li i{background:rgba(61,139,255,.2);color:#8DB8FF}
.av-pp-note{text-align:center;font-size:13.5px;color:var(--muted);margin-top:28px}
@container (max-width: 1000px){.av-pp-grid{grid-template-columns:1fr;max-width:560px;margin-left:auto;margin-right:auto}}
@container (max-width: 700px){.av-pp-card{padding:24px;border-radius:24px}.av-pp-price b{font-size:46px}.av-pp-sw button{padding:0 16px}}
`),
      D(Z, {
        theme: { type: A.Enum, title: `Theme`, ...P, defaultValue: `light` },
        sectionId: { type: A.String, title: `Section ID`, defaultValue: `plans` },
        eyebrow: { type: A.String, title: `Eyebrow`, defaultValue: `` },
        title: { type: A.String, title: `Title`, displayTextArea: !0, defaultValue: `` },
        subtitle: { type: A.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        monthlyLabel: { type: A.String, title: `Monthly label`, defaultValue: `Monthly` },
        yearlyLabel: { type: A.String, title: `Yearly label`, defaultValue: `Yearly` },
        saveLabel: { type: A.String, title: `Save badge`, defaultValue: `Save 20%` },
        plans: {
          type: A.String,
          title: `Plans`,
          displayTextArea: !0,
          description: `One per line: Name | Monthly price | Yearly price | Per | Description | Feature; Feature | Button | Link`,
          defaultValue: `Starter | $0 | $0 | / month | For growing teams. | Basic spend controls; Expense tracking; Team cards; Standard integrations | Start free | #
Growth | $49 | $39 | / user / month | For scaling companies. | Advanced spend controls; Automated approvals; AI expense management; Financial insights; Premium integrations | Get started | #
Enterprise | Custom | Custom |  | For complex finance teams. | Global controls; Advanced security; Custom workflows; Dedicated support; Enterprise integrations | Talk to sales | #`,
        },
        featured: {
          type: A.Number,
          title: `Featured plan`,
          min: 0,
          max: 6,
          step: 1,
          defaultValue: 2,
          displayStepper: !0,
          description: `0 = none`,
        },
        featuredTag: { type: A.String, title: `Featured tag`, defaultValue: `Most popular` },
        note: {
          type: A.String,
          title: `Note`,
          defaultValue: `All plans include unlimited virtual cards and 24/7 support. Prices in USD, taxes may apply.`,
        },
      }));
  }))();
}
var ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Q, Ae, je, $, Me;
function Ne() {
  return (Ne = e(() => {
    (l(),
      y(),
      h(),
      u(),
      pe(),
      he(),
      ae(),
      ce(),
      oe(),
      se(),
      _e(),
      de(),
      (ve = g(W)),
      (ye = g(H)),
      (be = g(Z)),
      (xe = g(q)),
      (Se = g(X)),
      (Ce = g(U)),
      (we = g(ie)),
      (Te = {
        fs7VFTyLt: `(max-width: 809.98px)`,
        j6GA_P5P9: `(min-width: 810px) and (max-width: 1439.98px)`,
        Yrk6Z0Dyh: `(min-width: 1440px)`,
      }),
      (Ee = []),
      (De = `framer-uk765`),
      (Oe = {
        fs7VFTyLt: `framer-v-1d69uw2`,
        j6GA_P5P9: `framer-v-1f2a7lv`,
        Yrk6Z0Dyh: `framer-v-1wzk8f2`,
      }),
      (ke = (e, t, n) => (e && t ? `position` : n)),
      (Q = { Desktop: `Yrk6Z0Dyh`, Phone: `fs7VFTyLt`, Tablet: `j6GA_P5P9` }),
      (Ae = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (je = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `Yrk6Z0Dyh`,
      })),
      ($ = te(
        /* @__PURE__ */ c(function (e, r) {
          let c = i(null),
            l = r ?? c,
            u = n(),
            { activeLocale: p, setLocale: h } = ne();
          x();
          let { style: g, className: _, layoutId: y, variant: te, ...D } = je(e),
            O = a(() => fe({}, p), [p]);
          v(O);
          let [A, re] = S(te, Te, !1),
            M = C(De),
            N = t(w)?.isLayoutTemplate,
            P = !!t(f)?.transition?.layout,
            F = ke(N, P);
          return (
            ee(),
            b({}),
            /*#__PURE__*/ s(w.Provider, {
              value: {
                activeVariantId: A,
                humanReadableVariantMap: Q,
                primaryVariantId: `Yrk6Z0Dyh`,
                variantClassNames: Oe,
              },
              children: /*#__PURE__*/ o(m, {
                id: y ?? u,
                children: [
                  /*#__PURE__*/ s(Ae, {
                    value: `html body { background: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, rgb(255, 255, 255)); }`,
                  }),
                  /*#__PURE__*/ o(d.div, {
                    ...D,
                    className: C(M, `framer-1wzk8f2`, _),
                    ref: l,
                    style: { ...g },
                    children: [
                      /*#__PURE__*/ s(d.div, {
                        className: `framer-1nox3pt`,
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
                                className: `framer-1nh2981-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `icQMSMzmq`,
                                scopeId: `zHtpT14bt`,
                                children: /*#__PURE__*/ s(T, {
                                  breakpoint: A,
                                  overrides: {
                                    fs7VFTyLt: {
                                      ctaLink: e[8],
                                      loginLink: e[6],
                                      secondaryLink: e[7],
                                    },
                                    j6GA_P5P9: {
                                      ctaLink: e[5],
                                      loginLink: e[3],
                                      secondaryLink: e[4],
                                    },
                                  },
                                  children: /*#__PURE__*/ s(W, {
                                    announcement: `Smarter finance operations with AI`,
                                    announcementLink: `#ai`,
                                    announcementTag: `New`,
                                    brand: `Avvyren`,
                                    ctaLabel: `Get started`,
                                    ctaLink: e[2],
                                    height: `100%`,
                                    id: `icQMSMzmq`,
                                    layoutId: `icQMSMzmq`,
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
                          className: `framer-w47kc6-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `jpeaWr9P_`,
                          scopeId: `zHtpT14bt`,
                          children: /*#__PURE__*/ s(H, {
                            action: `buttons`,
                            badge: ``,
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
                              transactions: `Cloudbase | Software · $1,240.00 | 2m ago | card
Northwind Logistics | Bill paid · $8,920.00 | 18m ago | file
Metro Office Co. | Office · $386.40 | 1h ago | receipt`,
                              txTitle: `Recent transactions`,
                              xLabels: `Oct 1, Oct 5, Oct 9, Oct 13, Oct 17, Oct 21, Oct 25, Oct 29`,
                              yLabels: `$60K, $40K, $20K, 0`,
                            },
                            description: `Start free. Upgrade when your finance team needs more control. No hidden fees.`,
                            glowColor: `rgb(6, 102, 235)`,
                            height: `100%`,
                            id: `jpeaWr9P_`,
                            layoutId: `jpeaWr9P_`,
                            primaryLabel: `Start free →`,
                            primaryLink: `#plans`,
                            promptChips: `Avvyren AI, All accounts, Last 30 days, USD`,
                            promptText: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
                            secondaryLabel: `Compare plans`,
                            secondaryLink: `#compare`,
                            sectionId: `top`,
                            showCursors: !1,
                            showDashboard: !1,
                            stars: !0,
                            style: { width: `100%` },
                            title: `Simple pricing for
_smarter finance._`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-10gzrew-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `fR6SWm4Cr`,
                          scopeId: `zHtpT14bt`,
                          children: /*#__PURE__*/ s(Z, {
                            eyebrow: ``,
                            featured: 2,
                            featuredTag: `Most popular`,
                            height: `100%`,
                            id: `fR6SWm4Cr`,
                            layoutId: `fR6SWm4Cr`,
                            monthlyLabel: `Monthly`,
                            note: `All plans include unlimited virtual cards and 24/7 support. Prices in USD, taxes may apply.`,
                            plans: `Starter | $0 | $0 | / month | For growing teams. | Basic spend controls; Expense tracking; Team cards; Standard integrations | Start free | #
Growth | $49 | $39 | / user / month | For scaling companies. | Advanced spend controls; Automated approvals; AI expense management; Financial insights; Premium integrations | Get started | #
Enterprise | Custom | Custom |  | For complex finance teams. | Global controls; Advanced security; Custom workflows; Dedicated support; Enterprise integrations | Talk to sales | #`,
                            saveLabel: `Save 20%`,
                            sectionId: `plans`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `light`,
                            title: ``,
                            width: `100%`,
                            yearlyLabel: `Yearly`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-17iqtm1-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `JkfN91vgb`,
                          scopeId: `zHtpT14bt`,
                          children: /*#__PURE__*/ s(q, {
                            eyebrow: `Compare plans`,
                            height: `100%`,
                            highlight: 2,
                            id: `JkfN91vgb`,
                            layoutId: `JkfN91vgb`,
                            plans: `Starter | $0 / month | Start free | #
Growth | $49 / user / month | Get started | #
Enterprise | Custom | Talk to sales | #`,
                            rows: `# Spend management
Corporate cards | ✓ | ✓ | ✓
Virtual cards | 10 | Unlimited | Unlimited
Budgets & spend limits | Basic | Advanced | Advanced
Merchant & category controls | — | ✓ | ✓
# Expenses & payments
Receipt capture | ✓ | ✓ | ✓
AI expense coding | — | ✓ | ✓
Multi-level approvals | — | ✓ | ✓
Bill pay & invoices | — | ✓ | ✓
International payments | — | — | ✓
# Intelligence
Real-time dashboards | ✓ | ✓ | ✓
Forecasts & insights | — | ✓ | ✓
Custom reports | — | — | ✓
# Security & support
SSO & SCIM | — | — | ✓
Custom roles | — | Standard | Custom
Audit logs | 30 days | 1 year | Unlimited
Support | Email | Priority chat | Dedicated manager`,
                            sectionId: `compare`,
                            style: { width: `100%` },
                            subtitle: ``,
                            theme: `subtle`,
                            title: `Find the plan
*that fits.*`,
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
                              className: `framer-1rf1ofr-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: F,
                              nodeId: `ZIknEWjl6`,
                              scopeId: `zHtpT14bt`,
                              children: /*#__PURE__*/ s(T, {
                                breakpoint: A,
                                overrides: {
                                  fs7VFTyLt: { contactLink: e[2] },
                                  j6GA_P5P9: { contactLink: e[1] },
                                },
                                children: /*#__PURE__*/ s(X, {
                                  contactLabel: `Talk to sales`,
                                  contactLink: e[0],
                                  contactText: `Our team usually replies within a few hours.`,
                                  contactTitle: `Still have questions?`,
                                  eyebrow: `FAQ`,
                                  height: `100%`,
                                  id: `ZIknEWjl6`,
                                  items: `Can I change plans later? | Yes. Upgrade or downgrade any time from settings. Changes take effect immediately and billing is prorated.
Do you support global teams? | Yes. Issue cards in 42 countries, pay vendors in 18 currencies and manage multiple entities from one account.
Can I connect my accounting software? | Avvyren syncs two ways with popular accounting, ERP and payroll tools, so transactions arrive coded and receipted.
Is AI included? | AI receipt matching and expense coding are included on Growth and Enterprise. Starter includes smart categorization.
Can I control employee spending? | Set limits per card, team, merchant or category. Cards lock automatically when a budget runs out.
How long does setup take? | Most teams are live in a day. Connect your bank, invite your team and issue cards in minutes.
Is my data secure? | Data is encrypted in transit and at rest, access is role-based and every action is recorded in the audit log.
Is there a contract? | Starter and Growth are month-to-month or yearly. Enterprise plans are custom agreements.`,
                                  layoutId: `ZIknEWjl6`,
                                  sectionId: `faq`,
                                  style: { width: `100%` },
                                  subtitle: `Everything you need to know about plans, billing and getting set up.`,
                                  theme: `light`,
                                  title: `Questions,
*answered.*`,
                                  width: `100%`,
                                }),
                              }),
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
                              className: `framer-1drnnwv-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              layout: F,
                              nodeId: `AhzUVEjoU`,
                              scopeId: `zHtpT14bt`,
                              children: /*#__PURE__*/ s(T, {
                                breakpoint: A,
                                overrides: {
                                  fs7VFTyLt: { primaryLink: e[4], secondaryLink: e[5] },
                                  j6GA_P5P9: { primaryLink: e[2], secondaryLink: e[3] },
                                },
                                children: /*#__PURE__*/ s(U, {
                                  description: `Bring spending, payments, and financial intelligence into one powerful platform.`,
                                  glow: !0,
                                  height: `100%`,
                                  id: `AhzUVEjoU`,
                                  layoutId: `AhzUVEjoU`,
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
                                  title: `Start free.
Scale when you're ready.`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                      }),
                      /*#__PURE__*/ s(j, {
                        children: /*#__PURE__*/ s(k, {
                          className: `framer-1k1zwb7-container`,
                          "data-code-component-plugin-id": `mcp001`,
                          isAuthoredByUser: !0,
                          layout: F,
                          nodeId: `g44T08GRE`,
                          scopeId: `zHtpT14bt`,
                          children: /*#__PURE__*/ s(ie, {
                            brand: `Avvyren`,
                            columns: `Product: Spend Management=/product, Corporate Cards=/product, Expenses=/product, Bill Pay=/product, Avvyren AI=/#ai
Solutions: Startups=/solutions, Mid-market=/solutions, Enterprise=/solutions, Pricing=/pricing
Resources: Customer stories=/#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=/about, Careers=/about#careers, Press=#, Security=/about#security, Contact=#`,
                            copyright: `© {year} Avvyren, Inc. All rights reserved.`,
                            disclaimer: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
                            height: `100%`,
                            id: `g44T08GRE`,
                            layoutId: `g44T08GRE`,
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
          `.framer-uk765.framer-phb480, .framer-uk765 .framer-phb480 { display: block; }`,
          `.framer-uk765.framer-1wzk8f2 { align-content: center; align-items: center; background-color: var(--token-9bb24292-da33-4f72-9070-d64c5b3fc5eb, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1440px; }`,
          `.framer-uk765 .framer-1nox3pt { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; padding: 0px; position: fixed; right: 0px; top: 0px; z-index: 10; }`,
          `.framer-uk765 .framer-1nh2981-container, .framer-uk765 .framer-w47kc6-container, .framer-uk765 .framer-10gzrew-container, .framer-uk765 .framer-17iqtm1-container, .framer-uk765 .framer-1rf1ofr-container, .framer-uk765 .framer-1drnnwv-container, .framer-uk765 .framer-1k1zwb7-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `@media (min-width: 810px) and (max-width: 1439.98px) { .framer-uk765.framer-1wzk8f2 { width: 810px; }}`,
          `@media (max-width: 809.98px) { .framer-uk765.framer-1wzk8f2 { width: 390px; }}`,
        ],
        `framer-uk765`
      )),
      ($.displayName = `Pricing`),
      ($.defaultProps = { height: 5597.5, width: 1440 }),
      O($, [{ explicitInter: !0, fonts: [] }, ...ve, ...ye, ...be, ...xe, ...Se, ...Ce, ...we], {
        supportsExplicitInterCodegen: !0,
      }),
      (Me = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerzHtpT14bt`,
            slots: [],
            annotations: {
              framerIntrinsicHeight: `5597.5`,
              framerContractVersion: `1`,
              framerColorSyntax: `true`,
              framerDisplayContentsDiv: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"j6GA_P5P9":{"layout":["fixed","auto"]},"fs7VFTyLt":{"layout":["fixed","auto"]}}}`,
              framerScrollSections: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicWidth: `1440`,
              framerImmutableVariables: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Ne();
export { Me as __FramerMetadata__, $ as default, Ee as queryParamNames };
//# sourceMappingURL=wLr5to8EpngROHGYyAQ2u-6r5oJ6u1wGWlajOgyad3Q.4oZkAPyN.mjs.map

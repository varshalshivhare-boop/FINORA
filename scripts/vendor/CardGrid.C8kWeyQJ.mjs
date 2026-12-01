import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { c as t, l as n, o as r, s as i } from "./react.Dxe_2v0O.mjs";
import { O as a, h as o, r as s } from "./framer.CJxa5uZ9.mjs";
import {
  D as c,
  E as l,
  O as u,
  S as d,
  T as f,
  b as p,
  g as m,
  h,
  k as g,
  m as _,
  y as v,
} from "./Navbar.CrgqlQ_K.mjs";
function y(e) {
  let {
      theme: i = `light`,
      sectionId: a = ``,
      eyebrow: o = ``,
      title: s,
      subtitle: c = ``,
      items: d = ``,
      variant: _ = `icon`,
      columns: y = 3,
      align: x = `center`,
      style: S,
    } = e,
    C = u(d).map((e) => {
      let [t, n = ``, r = ``] = f(e);
      return { icon: l(t, `sparkles`), t: g(t), x: n, tag: r };
    });
  return /*#__PURE__*/ r(p, {
    theme: i,
    id: a,
    css: b,
    style: S,
    className: `av-cg ${_}`,
    children: /*#__PURE__*/ n(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ r(h, { eyebrow: o, title: s, subtitle: c, align: x }),
        /*#__PURE__*/ r(`ul`, {
          className: `av-cg-grid`,
          style: { "--c": Math.max(1, Math.min(4, y)) },
          children: C.map((e, i) =>
            /*#__PURE__*/ r(
              v,
              {
                as: `li`,
                delay: (i % 4) * 0.07,
                children: /*#__PURE__*/ n(`div`, {
                  className: `av-cg-card`,
                  children: [
                    _ === `numbered`
                      ? /*#__PURE__*/ r(`span`, {
                          className: `av-cg-num`,
                          children: String(i + 1).padStart(2, `0`),
                        })
                      : _ === `role`
                        ? /*#__PURE__*/ n(t, {
                            children: [
                              /*#__PURE__*/ n(`span`, {
                                className: `av-cg-tag`,
                                children: [
                                  /*#__PURE__*/ r(`i`, {
                                    children: /*#__PURE__*/ r(m, {
                                      name: `user`,
                                      size: 12,
                                      stroke: 2.2,
                                    }),
                                  }),
                                  e.tag || e.t,
                                ],
                              }),
                              /*#__PURE__*/ r(`span`, {
                                className: `av-cg-vis`,
                                "aria-hidden": `true`,
                                children: /*#__PURE__*/ r(m, { name: e.icon, size: 24 }),
                              }),
                            ],
                          })
                        : /*#__PURE__*/ r(`span`, {
                            className: `av-cg-ic`,
                            "aria-hidden": `true`,
                            children: /*#__PURE__*/ r(m, { name: e.icon, size: 22 }),
                          }),
                    /*#__PURE__*/ r(`h3`, { children: e.t }),
                    e.x && /*#__PURE__*/ r(`p`, { children: e.x }),
                  ],
                }),
              },
              i
            )
          ),
        }),
      ],
    }),
  });
}
var b;
function x() {
  return (x = e(() => {
    (i(),
      a(),
      c(),
      (b = `
.av-cg-grid{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:16px;margin-top:64px}
.av-cg-card{position:relative;display:flex;flex-direction:column;gap:14px;height:100%;padding:32px;border-radius:24px;background:var(--card);transition:translate .35s var(--e),box-shadow .2s var(--e-shadow)}
.av-cg-card:hover{translate:0 -4px;box-shadow:var(--sh-4)}
.av-cg-ic{width:48px;height:48px;border-radius:15px;display:grid;place-items:center;background:var(--inner);color:var(--text);box-shadow:0 0 0 1px var(--line)}
.av-cg-card h3{font-family:${_};font-weight:500;font-size:22px;line-height:1.2;letter-spacing:-.01em;color:var(--text);margin-top:auto}
.av-cg-card p{font-size:15.5px;line-height:1.5;color:var(--text2)}
.av-cg.numbered .av-cg-card{min-height:320px;padding:36px}
.av-cg-num{font-family:${_};font-weight:500;font-size:72px;line-height:1;letter-spacing:-.04em;color:var(--brand)}
.av-cg.numbered .av-cg-card h3{font-size:clamp(28px,2.6cqi,40px);margin-top:auto}
.av-cg.numbered .av-cg-card p{font-size:17px}
.av-cg-tag{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px 0 4px;border-radius:9999px;background:var(--inner);box-shadow:0 0 0 1px var(--line);font-size:13px;font-weight:600;color:var(--text)}
.av-cg-tag i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--brand);color:#fff}
.av-cg.role .av-cg-card{min-height:240px}
.av-cg.role .av-cg-card h3{font-size:24px}
.av-cg-vis{position:absolute;right:24px;top:24px;width:56px;height:56px;border-radius:18px;display:grid;place-items:center;color:var(--brand);background:var(--brand-soft)}
.av-cg.security .av-cg-card{background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px var(--line);min-height:240px}
.av-cg.security .av-cg-ic{background:linear-gradient(135deg,color-mix(in srgb,var(--brand) 30%,transparent),transparent);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.av-root[data-theme="dark"] .av-cg-card:hover{box-shadow:inset 0 0 0 1px var(--line2),0 20px 50px -20px rgba(61,139,255,.35)}
@container (max-width: 1000px){.av-cg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.av-cg.numbered .av-cg-grid{grid-template-columns:1fr}.av-cg.numbered .av-cg-card{min-height:0}}
@container (max-width: 640px){.av-cg-grid{grid-template-columns:1fr;margin-top:40px}.av-cg-card{padding:24px}.av-cg-num{font-size:56px}}
`),
      o(y, {
        theme: { type: s.Enum, title: `Theme`, ...d, defaultValue: `light` },
        sectionId: { type: s.String, title: `Section ID`, defaultValue: `` },
        eyebrow: { type: s.String, title: `Eyebrow`, defaultValue: `Built for every role` },
        title: {
          type: s.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `One platform,
*every seat at the table.*`,
          description: `\\n = line break · *text* = muted`,
        },
        subtitle: { type: s.String, title: `Subtitle`, displayTextArea: !0, defaultValue: `` },
        variant: {
          type: s.Enum,
          title: `Style`,
          options: [`icon`, `numbered`, `role`, `security`],
          optionTitles: [`Icon cards`, `Numbered`, `Role cards`, `Security (use Dark theme)`],
          defaultValue: `role`,
        },
        items: {
          type: s.String,
          title: `Cards`,
          displayTextArea: !0,
          description: `One per line: [icon] Title | Text | Tag (tag = role cards only)`,
          defaultValue: `[chart] Real-time financial visibility. | Every account, card and commitment in one live view. | CFO
[refresh] Automated workflows. | Approvals, coding and reconciliation run themselves. | Finance Manager
[card] Frictionless spending. | Cards and reimbursements without the paperwork. | Employee
[shield] Better purchasing controls. | Vendors, POs and budgets checked before money moves. | Procurement`,
        },
        columns: {
          type: s.Number,
          title: `Columns`,
          min: 1,
          max: 4,
          step: 1,
          defaultValue: 4,
          displayStepper: !0,
        },
        align: {
          type: s.Enum,
          title: `Heading`,
          options: [`center`, `left`],
          optionTitles: [`Center`, `Left`],
          defaultValue: `center`,
        },
      }));
  }))();
}
export { x as n, y as t };
//# sourceMappingURL=CardGrid.C8kWeyQJ.mjs.map

import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  E as t,
  I as n,
  P as r,
  R as i,
  _ as a,
  b as o,
  l as s,
  o as c,
  s as l,
  w as u,
  y as d,
} from "./react.Dxe_2v0O.mjs";
import { H as f, N as p, S as m, W as h, p as g, t as _, z as v } from "./motion.Bjpni4f-.mjs";
import { K as y, O as b, Y as x, h as S, r as C } from "./framer.CJxa5uZ9.mjs";
function w() {
  let e = y ? y() : !1,
    t = v();
  return !!e || !!t;
}
function T(e = ``) {
  return String(e)
    .split(
      `
`
    )
    .map((e, t) =>
      /*#__PURE__*/ s(
        r,
        {
          children: [
            t > 0 && /*#__PURE__*/ c(`br`, {}),
            e
              .split(/(\*[^*]+\*|_[^_]+_)/g)
              .map((e, t) =>
                e.length > 2 && e.startsWith(`*`) && e.endsWith(`*`)
                  ? /*#__PURE__*/ c(`span`, { className: `av-dim`, children: e.slice(1, -1) }, t)
                  : e.length > 2 && e.startsWith(`_`) && e.endsWith(`_`)
                    ? /*#__PURE__*/ c(`em`, { className: `av-it`, children: e.slice(1, -1) }, t)
                    : /*#__PURE__*/ c(r, { children: e }, t)
              ),
          ],
        },
        t
      )
    );
}
function ee() {
  let e = ie(),
    t = o(e);
  ((t.current = e),
    d(() => {
      if (typeof document > `u`) return;
      let e = (e) => {
        let n = t.current;
        if (
          !n ||
          !n.routes ||
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        let r = e.target?.closest?.(`a`);
        if (!r || !r.closest(`.av-root`) || r.target === `_blank`) return;
        let a = r.getAttribute(`href`) || ``;
        if (!a.startsWith(`/`)) return;
        let o = n.routes[n.currentRouteId];
        if (o && o.path && K(o.path) === K(i.location.pathname)) return;
        let [s, c] = a.split(`#`),
          l = K(s.split(`?`)[0] || `/`),
          u = Object.keys(n.routes).find((e) => n.routes[e].path && K(n.routes[e].path) === l);
        u && (e.preventDefault(), n.navigate(u, c || void 0));
      };
      return (
        document.addEventListener(`click`, e),
        () => document.removeEventListener(`click`, e)
      );
    }, []));
}
function E({
  theme: e = `light`,
  id: t,
  label: n,
  css: r = ``,
  className: i = ``,
  style: l,
  children: u,
  as: f = `section`,
  pad: p = !0,
}) {
  let m = f;
  ee();
  let h = o(null),
    [g, _] = a(void 0),
    [v, y] = a(!1);
  return (
    d(() => {
      let e = h.current;
      if (!e || typeof IntersectionObserver > `u`) return;
      let t = new IntersectionObserver(([e]) => y(!e.isIntersecting), { rootMargin: `200px 0px` });
      return (t.observe(e), () => t.disconnect());
    }, []),
    ae(() => {
      let e = h.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = new ResizeObserver(([e]) => {
        let t = e.contentRect.width;
        _(t <= 700 ? `sm` : t <= 1e3 ? `md` : `lg`);
      });
      return (t.observe(e), () => t.disconnect());
    }, []),
    /*#__PURE__*/ s(m, {
      ref: h,
      "data-w": g,
      "data-off": v ? `` : void 0,
      className: `av-root${p ? ` av-section` : ``} ${i}`,
      "data-theme": e,
      id: t || void 0,
      "aria-label": n || void 0,
      style: l,
      children: [/*#__PURE__*/ c(`style`, { dangerouslySetInnerHTML: { __html: U + r } }), u],
    })
  );
}
function D({ name: e, size: t = 18, stroke: n = 1.7, className: r, style: i }) {
  return /*#__PURE__*/ c(`svg`, {
    className: r,
    style: i,
    width: t,
    height: t,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: n,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    focusable: `false`,
    dangerouslySetInnerHTML: { __html: q[e] || q.sparkles },
  });
}
function O(e = ``, t = `sparkles`) {
  let n = String(e).match(/^\s*\[([a-z_-]+)\]/i);
  if (n && q[n[1]]) return n[1];
  for (let [t, n] of J) if (t.test(e)) return n;
  return t;
}
function k({ size: e = 28, tile: t = `var(--text)`, fg: n = `var(--bg)` }) {
  return /*#__PURE__*/ s(`svg`, {
    width: e,
    height: e,
    viewBox: `0 0 32 32`,
    "aria-hidden": `true`,
    focusable: `false`,
    children: [
      /*#__PURE__*/ c(`rect`, { width: `32`, height: `32`, rx: `10`, fill: t }),
      /*#__PURE__*/ c(`path`, {
        d: `M8.5 23 16 8.5 23.5 23`,
        fill: `none`,
        stroke: n,
        strokeWidth: `2.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
      /*#__PURE__*/ c(`path`, {
        d: `M12.2 18.2h9.6`,
        stroke: I.blue,
        strokeWidth: `2.8`,
        strokeLinecap: `round`,
      }),
    ],
  });
}
function te({
  name: e = `Avvyren`,
  href: t = `/`,
  image: n,
  size: r = 28,
  color: i = `var(--text)`,
}) {
  return /*#__PURE__*/ s(`a`, {
    href: t,
    className: `av-focus`,
    "aria-label": `${e} home`,
    style: { display: `inline-flex`, alignItems: `center`, gap: 9, borderRadius: 8, color: i },
    children: [
      n?.src
        ? /*#__PURE__*/ c(`img`, {
            src: n.src,
            alt: ``,
            style: { height: r, width: `auto`, display: `block` },
          })
        : /*#__PURE__*/ c(k, { size: r, tile: `currentColor`, fg: `var(--logo-fg, var(--bg))` }),
      e &&
        /*#__PURE__*/ c(`span`, {
          style: {
            fontFamily: `"Switzer", "Switzer Placeholder", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif`,
            fontWeight: 600,
            fontSize: Math.round(r * 0.78),
            lineHeight: 1,
            letterSpacing: `-0.03em`,
            color: i,
          },
          children: e,
        }),
    ],
  });
}
function A({ label: e, href: t, variant: n = `primary`, size: r = `md`, arrow: i, newTab: a }) {
  if (!e) return null;
  let o = e.replace(/\s*[→]\s*$/, ``);
  return /*#__PURE__*/ s(`a`, {
    className: `av-btn av-btn-${n}${r === `sm` ? ` av-btn-sm` : ``}`,
    href: t || `#`,
    target: a ? `_blank` : void 0,
    rel: a ? `noopener noreferrer` : void 0,
    children: [
      /*#__PURE__*/ c(`span`, { children: o }),
      (i || /→\s*$/.test(e)) &&
        /*#__PURE__*/ c(D, {
          name: `arrow-right`,
          size: r === `sm` ? 15 : 17,
          className: `av-arrow`,
        }),
    ],
  });
}
function ne({ label: e, href: t }) {
  return e
    ? /*#__PURE__*/ s(`a`, {
        className: `av-link`,
        href: t || `#`,
        children: [
          /*#__PURE__*/ c(`span`, { children: e.replace(/\s*[→>]\s*$/, ``) }),
          /*#__PURE__*/ c(D, { name: `arrow-right`, size: 16 }),
        ],
      })
    : null;
}
function re({ text: e, className: t = `` }) {
  return e
    ? /*#__PURE__*/ s(`span`, {
        className: `av-eyebrow ${t}`,
        children: [/*#__PURE__*/ c(`i`, { "aria-hidden": `true` }), e],
      })
    : null;
}
function j({ children: e, delay: t = 0, y: n = 24, className: r, style: i, as: a = `div` }) {
  if (w()) return /*#__PURE__*/ c(a, { className: r, style: i, children: e });
  let o = m[a];
  return /*#__PURE__*/ c(o, {
    className: r,
    style: i,
    initial: { opacity: 0, y: n },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: !0, margin: `0px 0px -8% 0px` },
    transition: { duration: 0.8, delay: t, ease: V },
    children: e,
  });
}
function M({
  text: e,
  as: t = `h2`,
  className: n = `av-h2`,
  delay: r = 0,
  stagger: i = 0.08,
  style: a,
}) {
  let s = w(),
    l = o(null),
    u = p(l, { once: !0, margin: `0px 0px -10% 0px` }),
    d = t;
  return e
    ? s
      ? /*#__PURE__*/ c(d, { className: n, style: a, children: T(e) })
      : /*#__PURE__*/ c(d, {
          ref: l,
          className: n,
          style: a,
          children: String(e)
            .split(
              `
`
            )
            .map((e, t) =>
              /*#__PURE__*/ c(
                `span`,
                {
                  style: {
                    display: `block`,
                    overflow: `hidden`,
                    paddingBottom: `0.1em`,
                    marginBottom: `-0.1em`,
                  },
                  children: /*#__PURE__*/ c(m.span, {
                    style: { display: `block` },
                    initial: { y: `110%` },
                    animate: u ? { y: `0%` } : void 0,
                    transition: { duration: 1, delay: r + t * i, ease: V },
                    children: T(e),
                  }),
                },
                t
              )
            ),
        })
    : null;
}
function N({ value: e, duration: t = 1.6, delay: n = 0, start: r }) {
  let i = w(),
    a = o(null),
    s = p(a, { once: !0 }),
    l = r === void 0 ? s : r,
    u = String(e).match(/^([^\d]{0,3})([\d,]*\.?\d+)(.*)$/);
  return (
    d(() => {
      if (i || !l || !u || !a.current) return;
      let e = a.current,
        r = u[2],
        o = parseFloat(r.replace(/,/g, ``)),
        s = r.includes(`.`) ? r.split(`.`)[1].length : 0,
        c = r.includes(`,`),
        d = (e) => {
          let t = e.toFixed(s);
          if (!c) return t;
          let [n, r] = t.split(`.`);
          return n.replace(/\B(?=(\d{3})+(?!\d))/g, `,`) + (r ? `.` + r : ``);
        };
      e.textContent = u[1] + d(0) + u[3];
      let f = g(0, o, {
        duration: t,
        delay: n,
        ease: V,
        onUpdate: (t) => (e.textContent = u[1] + d(t) + u[3]),
      });
      return () => f.stop();
    }, [l, i, e]),
    /*#__PURE__*/ c(`span`, { ref: a, className: `av-num`, children: e })
  );
}
function P({ children: e, speed: t = 40, className: n = `` }) {
  let r = w();
  return /*#__PURE__*/ s(`div`, {
    className: `av-fade-x ${n}`,
    style: { overflow: `hidden`, width: `100%` },
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `av-mq-track`,
        style: {
          display: `flex`,
          width: `max-content`,
          animation: r ? void 0 : `av-marquee ${t}s linear infinite`,
        },
        children: [
          /*#__PURE__*/ c(`div`, { style: { display: `flex`, flexShrink: 0 }, children: e }),
          /*#__PURE__*/ c(`div`, {
            style: { display: `flex`, flexShrink: 0 },
            "aria-hidden": `true`,
            children: e,
          }),
        ],
      }),
      /*#__PURE__*/ c(`style`, {
        children: `.av-mq-track:hover{animation-play-state:paused!important}`,
      }),
    ],
  });
}
function F({
  eyebrow: e,
  title: t,
  subtitle: n,
  align: r = `left`,
  size: i = `h2`,
  children: a,
  maxWidth: o = 860,
}) {
  let l = r === `center`;
  return /*#__PURE__*/ s(`div`, {
    style: {
      display: `flex`,
      flexDirection: `column`,
      alignItems: l ? `center` : `flex-start`,
      textAlign: l ? `center` : `left`,
      gap: 20,
      maxWidth: o,
      margin: l ? `0 auto` : void 0,
    },
    children: [
      e && /*#__PURE__*/ c(j, { children: /*#__PURE__*/ c(re, { text: e }) }),
      /*#__PURE__*/ c(M, { text: t, className: i === `h1` ? `av-h1` : `av-h2` }),
      n &&
        /*#__PURE__*/ c(j, {
          delay: 0.12,
          children: /*#__PURE__*/ c(`p`, {
            className: `av-lead`,
            style: { maxWidth: 600 },
            children: n,
          }),
        }),
      a,
    ],
  });
}
var I, L, R, z, B, V, H, U, W, G, ie, K, ae, q, J, oe;
function Y() {
  return (Y = e(() => {
    (n(),
      l(),
      u(),
      b(),
      _(),
      (I = {
        black: `#000000`,
        ink: `#191C1F`,
        text: `#1F1F1F`,
        text2: `#717173`,
        muted: `#8B8B8F`,
        white: `#FFFFFF`,
        subtle: `#F7F7F7`,
        mutedBg: `#EBEBF0`,
        line: `#EBEBF0`,
        strong: `#C9C9CD`,
        blue: `#0666EB`,
        blueHover: `#0552BD`,
        blueSoft: `#E6F0FD`,
        purple: `#7952F6`,
        pink: `#E950A4`,
        teal: `#00A17A`,
        sky: `#008FE1`,
        orange: `#D97400`,
        green: `#09BE67`,
        red: `#F54C3E`,
      }),
      (L = `"Switzer", "Switzer Placeholder", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif`),
      (R = `"Inter", "Inter Placeholder", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`),
      (z = {
        options: [`light`, `subtle`, `dark`],
        optionTitles: [`Light`, `Subtle grey`, `Dark`],
      }),
      (B = {
        light: `--bg:${I.white};--card:${I.subtle};--inner:${I.white};--sunk:${I.mutedBg};--line:${I.line};--line2:${I.strong};--text:${I.text};--text2:${I.text2};--muted:${I.muted};--btn-bg:${I.ink};--btn-fg:${I.white};--btn-hover:#33373B;--soft:${I.mutedBg};--soft-hover:#E0E0E6;--brand:${I.blue};--brand-soft:${I.blueSoft};color-scheme:light`,
        subtle: `--bg:${I.subtle};--card:${I.white};--inner:${I.white};--sunk:${I.mutedBg};--line:${I.line};--line2:${I.strong};--text:${I.text};--text2:${I.text2};--muted:${I.muted};--btn-bg:${I.ink};--btn-fg:${I.white};--btn-hover:#33373B;--soft:${I.white};--soft-hover:${I.mutedBg};--brand:${I.blue};--brand-soft:${I.blueSoft};color-scheme:light`,
        dark: `--bg:${I.black};--card:${I.ink};--inner:#23272B;--sunk:#0E1012;--line:rgba(255,255,255,.1);--line2:rgba(255,255,255,.2);--text:${I.white};--text2:#C9C9CD;--muted:#8B8B8F;--btn-bg:${I.white};--btn-fg:${I.black};--btn-hover:#E2E2E7;--soft:rgba(255,255,255,.1);--soft-hover:rgba(255,255,255,.18);--brand:#3D8BFF;--brand-soft:rgba(61,139,255,.16);color-scheme:dark`,
      }),
      (V = [0.22, 1, 0.36, 1]),
      (H = [0.175, 0.885, 0.21, 1.65]),
      (U = `
@import url('../../styles/css-6633b6.css');
@import url('../../styles/css2-66f3f8.css');
.av-root{position:relative;width:100%;box-sizing:border-box;container-type:inline-size;font-family:${R};font-size:16px;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;background:var(--bg);color:var(--text2);
  --sh-1:0 2px 3px rgba(0,0,0,.05);--sh-2:0 3px 8px rgba(0,0,0,.1);--sh-3:0 3px 30px rgba(0,0,0,.08);--sh-4:0 16px 64px rgba(0,0,0,.12);--sh-pop:0 4px 4px rgba(0,0,0,0),0 16px 48px rgba(0,0,0,.16);
  --e:cubic-bezier(.15,.5,.5,1);--e-out:cubic-bezier(.22,1,.36,1);--e-shadow:cubic-bezier(.4,.3,.8,.6);--e-toast:cubic-bezier(.175,.885,.21,1.65);
  --blue:${I.blue};--purple:${I.purple};--pink:${I.pink};--teal:${I.teal};--sky:${I.sky};--orange:${I.orange};--green:${I.green};--red:${I.red}}
${Object.keys(B).map((e) => `.av-root[data-theme="${e}"],.av-root [data-av-theme="${e}"]{${B[e]}}`)
  .join(`
`)}
.av-root *,.av-root *::before,.av-root *::after{box-sizing:border-box}
:where(.av-root) a{color:inherit;text-decoration:none}
:where(.av-root) button{font-family:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:where(.av-root) p,:where(.av-root) h1,:where(.av-root) h2,:where(.av-root) h3,:where(.av-root) h4,:where(.av-root) h5,:where(.av-root) h6,:where(.av-root) ul,:where(.av-root) ol,:where(.av-root) blockquote,:where(.av-root) figure{margin:0;padding:0}
:where(.av-root) ul,:where(.av-root) ol{list-style:none}
.av-wrap{position:relative;width:100%;max-width:1360px;margin:0 auto;padding:0 40px}
:where(.av-section){position:relative;padding:120px 0;overflow:hidden}

.av-display,.av-h1,.av-h2,.av-h3,.av-h4,.av-h5,.av-h6,.av-lead,.av-btn,.av-num-xl{font-family:${L}}
.av-display{font-weight:500;font-size:clamp(52px,7.4cqi,104px);line-height:1;letter-spacing:-0.02em;color:var(--text);text-wrap:balance}
.av-h1{font-weight:500;font-size:clamp(44px,5.6cqi,80px);line-height:1;letter-spacing:-0.015em;color:var(--text);text-wrap:balance}
.av-h2{font-weight:500;font-size:clamp(36px,4cqi,56px);line-height:1;letter-spacing:-0.012em;color:var(--text);text-wrap:balance}
.av-h3{font-weight:500;font-size:clamp(28px,2.9cqi,40px);line-height:1.05;letter-spacing:-0.0125em;color:var(--text);text-wrap:balance}
.av-h4{font-weight:500;font-size:clamp(24px,2.3cqi,32px);line-height:1.125;letter-spacing:-0.011em;color:var(--text)}
.av-h5{font-weight:500;font-size:22px;line-height:1.18;letter-spacing:-0.01em;color:var(--text)}
.av-h6{font-weight:500;font-size:18px;line-height:1.33;color:var(--text)}
.av-dim{color:var(--muted)}
.av-it{font-style:italic;letter-spacing:-0.025em}
.av-lead{font-weight:400;font-size:18px;line-height:1.33;color:var(--text2);text-wrap:pretty}
.av-lead.lg{font-size:20px;line-height:1.4}
.av-body{font-size:16px;line-height:1.375;color:var(--text2);text-wrap:pretty}
.av-sm{font-size:14px;line-height:1.57;letter-spacing:-0.005em;color:var(--text2)}
.av-cap{font-size:12px;line-height:1.5;letter-spacing:.015em;color:var(--muted)}
.av-num{font-variant-numeric:tabular-nums}
.av-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;line-height:1.5;letter-spacing:.06em;text-transform:uppercase;color:var(--text2)}
.av-eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--brand)}

.av-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 24px;border-radius:9999px;font-weight:500;font-size:16px;line-height:1;white-space:nowrap;cursor:pointer;border:0;outline:none;transition:background-color .3s var(--e),color .3s var(--e),box-shadow .2s var(--e-shadow)}
.av-btn svg{flex-shrink:0;transition:translate .3s var(--e)}
.av-btn:hover svg.av-arrow{translate:3px 0}
.av-btn:focus-visible,.av-focus:focus-visible{outline:2px solid var(--brand);outline-offset:3px}
.av-btn-primary{background:var(--btn-bg);color:var(--btn-fg)}
.av-btn-primary:hover{background:var(--btn-hover)}
.av-btn-secondary{background:var(--soft);color:var(--text)}
.av-btn-secondary:hover{background:var(--soft-hover)}
.av-btn-accent{background:${I.blue};color:${I.white}}
.av-btn-accent:hover{background:${I.blueHover}}
.av-btn-light{background:${I.white};color:${I.black}}
.av-btn-light:hover{background:#E2E2E7}
.av-btn-ghost{background:transparent;color:var(--text);box-shadow:inset 0 0 0 1px var(--line2)}
.av-btn-ghost:hover{background:var(--soft)}
.av-btn-sm{height:40px;padding:0 18px;font-size:15px}

.av-link{display:inline-flex;align-items:center;gap:6px;color:var(--text);font-family:${L};font-weight:500;font-size:16px;border-radius:4px;transition:color .15s}
.av-link:hover{color:var(--brand)}
.av-link svg{transition:translate .3s var(--e)}
.av-link:hover svg{translate:3px 0}
.av-link:focus-visible{outline:2px solid var(--brand);outline-offset:4px}

.av-card{position:relative;border-radius:24px;background:var(--card)}
.av-panel{position:relative;border-radius:20px;background:var(--inner);box-shadow:0 0 0 1px var(--line),var(--sh-3);overflow:hidden;text-align:left}
.av-root[data-theme="dark"] .av-panel{box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 30px 60px -20px rgba(0,0,0,.6)}
.av-chip{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:9999px;font-size:12px;font-weight:500;line-height:1;white-space:nowrap;background:var(--card);color:var(--text)}
.av-chip.up{background:rgba(9,190,103,.12);color:#05874A}
.av-chip.down{background:rgba(9,190,103,.12);color:#05874A}
.av-chip.warn{background:rgba(217,116,0,.12);color:#A85A00}
.av-chip.bad{background:rgba(245,76,62,.12);color:#C8352A}
.av-chip.info{background:var(--brand-soft);color:var(--brand)}
.av-root[data-theme="dark"] .av-chip.up,.av-root[data-theme="dark"] .av-chip.down{color:#3DDC8E}
.av-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:${I.green};flex-shrink:0}
.av-dot.live{position:relative}
.av-dot.live::after{content:"";position:absolute;inset:0;border-radius:50%;background:inherit;animation:av-ping 1.8s cubic-bezier(0,0,.2,1) infinite}
.av-fade-x{-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.av-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.av-typing{display:inline-flex;gap:3px}
.av-typing i{width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.35;animation:av-jump 1.1s infinite}
.av-typing i:nth-child(2){animation-delay:.15s}
.av-typing i:nth-child(3){animation-delay:.3s}

@keyframes av-ping{0%{transform:scale(1);opacity:.6}80%,100%{transform:scale(2.8);opacity:0}}
@keyframes av-jump{0%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
@keyframes av-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@keyframes av-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes av-dash{to{stroke-dashoffset:var(--dash-to,-240)}}
@keyframes av-ring{0%{transform:scale(.6);opacity:.8}100%{transform:scale(2.4);opacity:0}}
.av-bob{animation:av-float var(--bd,6s) ease-in-out infinite var(--bdl,0s)}
/* Off-screen sections pause every looping animation so scrolling stays smooth. */
.av-root[data-off] *,.av-root[data-off] *::before,.av-root[data-off] *::after{animation-play-state:paused!important}

/* A section can't container-query itself, so <Section> also sets data-w (md ≤1000 \xb7 sm ≤700). */
:where(.av-section[data-w="md"]){padding:96px 0}
:where(.av-section[data-w="sm"]){padding:64px 0}
@media (max-width: 1000px){:where(.av-section:not([data-w])){padding:96px 0}}
@media (max-width: 700px){:where(.av-section:not([data-w])){padding:64px 0}}
@container (max-width: 1000px){.av-wrap{padding:0 24px}}
@container (max-width: 700px){
  .av-wrap{padding:0 16px}
  .av-lead.lg{font-size:18px}
  .av-btn{height:46px}
}
@media (prefers-reduced-motion: reduce){
  .av-root *,.av-root *::before,.av-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
}
`),
      (W = (e = ``) =>
        String(e)
          .split(`|`)
          .map((e) => e.trim())),
      (G = (e = ``) =>
        String(e)
          .split(
            `
`
          )
          .map((e) => e.trim())
          .filter(Boolean)),
      (ie = x || (() => null)),
      (K = (e) => e.replace(/\/$/, ``) || `/`),
      (ae = i === void 0 ? d : t),
      (q = {
        "arrow-right": `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,
        "arrow-up-right": `<path d="M7 7h10v10"/><path d="M7 17 17 7"/>`,
        "arrow-down-right": `<path d="m7 7 10 10"/><path d="M17 7v10H7"/>`,
        "chevron-down": `<path d="m6 9 6 6 6-6"/>`,
        "chevron-right": `<path d="m9 18 6-6-6-6"/>`,
        check: `<path d="M20 6 9 17l-5-5"/>`,
        "check-circle": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
        x: `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
        menu: `<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>`,
        search: `<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.3-4.3"/>`,
        bell: `<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>`,
        sparkles: `<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>`,
        card: `<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>`,
        receipt: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>`,
        wallet: `<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>`,
        bank: `<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>`,
        file: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
        chart: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
        pie: `<path d="M21 12c.55 0 1-.45.98-1A10 10 0 0 0 13 2.02c-.55-.04-1 .41-1 .97V11a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>`,
        trend: `<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>`,
        layers: `<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>`,
        hand: `<path d="M18 11V6a2 2 0 0 0-4 0v1"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`,
        eye: `<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>`,
        "eye-off": `<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>`,
        shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>`,
        user: `<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>`,
        users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
        send: `<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.03.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>`,
        refresh: `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
        globe: `<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>`,
        plane: `<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>`,
        briefcase: `<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>`,
        cloud: `<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>`,
        megaphone: `<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>`,
        coffee: `<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>`,
        building: `<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>`,
        calculator: `<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>`,
        plug: `<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>`,
        clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
        zap: `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>`,
        grid: `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,
        home: `<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`,
        settings: `<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="m4.93 4.93 2.12 2.12"/><path d="m16.95 16.95 2.12 2.12"/><path d="M2 12h3"/><path d="M19 12h3"/><path d="m4.93 19.07 2.12-2.12"/><path d="m16.95 7.05 2.12-2.12"/>`,
        lock: `<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
        alert: `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
        puzzle: `<path d="M15.39 4.39a1 1 0 0 0 1.68-.47 2.5 2.5 0 1 1 3.01 3.01 1 1 0 0 0-.47 1.68l1.68 1.68a2.41 2.41 0 0 1 0 3.42l-1.61 1.61a.98.98 0 0 1-.84.28c-.47-.07-.8-.48-.97-.92a2.5 2.5 0 1 0-3.21 3.21c.44.17.85.5.92.97a.98.98 0 0 1-.28.84l-1.61 1.61a2.41 2.41 0 0 1-3.42 0L8.3 19.67a1 1 0 0 0-1.68.47 2.5 2.5 0 1 1-3.01-3.01 1 1 0 0 0 .47-1.68L2.4 13.77a2.41 2.41 0 0 1 0-3.42l1.61-1.61a.98.98 0 0 1 .84-.28c.47.07.8.48.97.92a2.5 2.5 0 1 0 3.21-3.21c-.44-.17-.85-.5-.92-.97a.98.98 0 0 1 .28-.84l1.61-1.61a2.41 2.41 0 0 1 3.42 0z"/>`,
        linkedin: `<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>`,
        x_social: `<path d="M4 4l11.73 16H20L8.27 4z"/><path d="M4 20l6.77-6.77"/><path d="M13.23 10.77 20 4"/>`,
        instagram: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>`,
        youtube: `<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>`,
        play: `<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5Z"/>`,
      }),
      Object.keys(q),
      (J = [
        [/spend|card/i, `card`],
        [/expense|receipt/i, `receipt`],
        [/bill|invoice|vendor|pay(?!roll)/i, `file`],
        [/intelligen|insight|analytic|report/i, `chart`],
        [/tool|integrat/i, `puzzle`],
        [/manual|work|busy/i, `hand`],
        [/visib|see|track/i, `eye-off`],
        [/accounting|ledger/i, `calculator`],
        [/payroll/i, `wallet`],
        [/\bhr\b|people|team/i, `users`],
        [/erp|operation/i, `layers`],
        [/bank|cash/i, `bank`],
        [/travel/i, `plane`],
        [/request/i, `send`],
        [/polic|ai\b|check/i, `sparkles`],
        [/approv|manager/i, `check-circle`],
        [/sync|reconcil/i, `refresh`],
        [/global|country|currenc/i, `globe`],
        [/secur/i, `shield`],
      ]),
      (oe = (e = ``) => String(e).replace(/^\s*\[[a-z_-]+\]\s*/i, ``)));
  }))();
}
function se(e) {
  let {
      theme: t = `light`,
      sectionId: n = `get-started`,
      title: r,
      description: i = ``,
      primaryLabel: a = `Get started →`,
      primaryLink: l = `#`,
      secondaryLabel: u = ``,
      secondaryLink: d = `#`,
      note: p = ``,
      panelColor: m = `#000000`,
      glow: g = !0,
      showCards: _ = !0,
      style: v,
    } = e,
    y = w(),
    b = o(null),
    { scrollYProgress: x } = f({ target: b, offset: [`start end`, `center center`] }),
    S = h(x, [0, 1], [0, 1]);
  return /*#__PURE__*/ c(E, {
    theme: t,
    id: n,
    css: le,
    style: v,
    children: /*#__PURE__*/ c(`div`, {
      className: `av-wrap`,
      children: /*#__PURE__*/ c(j, {
        children: /*#__PURE__*/ s(`div`, {
          className: `av-cta-panel`,
          style: { background: m },
          ref: b,
          children: [
            g && /*#__PURE__*/ c(`div`, { className: `av-cta-glow`, "aria-hidden": `true` }),
            /*#__PURE__*/ s(`div`, {
              className: `av-cta-copy`,
              children: [
                /*#__PURE__*/ c(M, { text: r, className: `av-h1` }),
                i && /*#__PURE__*/ c(`p`, { className: `av-lead lg`, children: i }),
                /*#__PURE__*/ s(`div`, {
                  className: `av-cta-btns`,
                  children: [
                    /*#__PURE__*/ c(A, { label: a, href: l, variant: `light` }),
                    /*#__PURE__*/ c(A, { label: u, href: d, variant: `secondary` }),
                  ],
                }),
                p && /*#__PURE__*/ c(`p`, { className: `av-cta-note`, children: p }),
              ],
            }),
            _ &&
              /*#__PURE__*/ c(`div`, {
                className: `av-cta-cards`,
                "aria-hidden": `true`,
                children: ue.map((e, t) => /*#__PURE__*/ c(ce, { c: e, still: y, spread: S }, t)),
              }),
          ],
        }),
      }),
    }),
  });
}
function ce({ c: e, still: t, spread: n }) {
  let r = h(n, [0, 1], [0, e.x]),
    i = h(n, [0, 1], [40, e.y]),
    a = h(n, [0, 1], [0, e.r]),
    o = t
      ? { transform: `translate(${e.x}px,${e.y}px) rotate(${e.r}deg)` }
      : { x: r, y: i, rotate: a };
  return /*#__PURE__*/ s(m.div, {
    className: `av-cta-card`,
    style: { background: e.bg, color: e.fg, ...o },
    children: [
      /*#__PURE__*/ s(`div`, {
        className: `r`,
        children: [
          /*#__PURE__*/ s(`span`, {
            style: { display: `flex`, alignItems: `center`, gap: 8 },
            children: [
              /*#__PURE__*/ c(k, { size: 22, tile: e.fg, fg: e.fg === `#fff` ? `#000` : `#fff` }),
              e.label,
            ],
          }),
          /*#__PURE__*/ c(`span`, { children: `VISA` }),
        ],
      }),
      /*#__PURE__*/ c(`span`, { className: `av-cta-chip` }),
      /*#__PURE__*/ s(`div`, {
        className: `r`,
        children: [
          /*#__PURE__*/ c(`span`, { className: `n`, children: e.n }),
          /*#__PURE__*/ c(`span`, { style: { opacity: 0.7 }, children: `12/29` }),
        ],
      }),
    ],
  });
}
var le, ue;
function de() {
  return (de = e(() => {
    (l(),
      u(),
      b(),
      _(),
      Y(),
      (le = `
.av-cta-panel{position:relative;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;gap:40px;min-height:560px;padding:80px;border-radius:40px;overflow:hidden;isolation:isolate;color:#fff}
.av-cta-glow{position:absolute;inset:0;z-index:-1;background:radial-gradient(50% 70% at 85% 60%,rgba(6,102,235,.6),transparent 70%),radial-gradient(40% 60% at 65% 100%,rgba(121,82,246,.5),transparent 70%),radial-gradient(30% 40% at 100% 10%,rgba(233,80,164,.35),transparent 70%)}
.av-cta-copy{display:flex;flex-direction:column;align-items:flex-start;gap:24px}
.av-cta-copy .av-h1{color:#fff;font-size:clamp(40px,4.8cqi,72px)}
.av-cta-copy .av-lead{color:rgba(255,255,255,.75);max-width:520px}
.av-cta-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
.av-cta-btns .av-btn-secondary{background:rgba(255,255,255,.12);color:#fff}
.av-cta-btns .av-btn-secondary:hover{background:rgba(255,255,255,.2)}
.av-cta-note{font-size:13px;color:rgba(255,255,255,.55)}
.av-cta-cards{position:relative;height:380px}
.av-cta-card{position:absolute;left:50%;top:50%;width:300px;height:190px;margin:-95px 0 0 -150px;border-radius:20px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 30px 60px -15px rgba(0,0,0,.5),inset 0 1px 1px rgba(255,255,255,.3)}
.av-cta-card .r{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;letter-spacing:.02em}
.av-cta-card .n{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px;letter-spacing:.14em}
.av-cta-chip{width:38px;height:28px;border-radius:6px;background:linear-gradient(135deg,#F3D58A,#C79A3B)}
@container (max-width: 1000px){.av-cta-panel{grid-template-columns:1fr;padding:56px 40px;gap:24px}.av-cta-cards{height:300px}}
@container (max-width: 700px){.av-cta-panel{padding:40px 24px;border-radius:28px;min-height:0}.av-cta-cards{height:240px;transform:scale(.78)}}
`),
      (ue = [
        {
          bg: `linear-gradient(135deg,#2B2F33,#0E1012)`,
          fg: `#fff`,
          label: `Corporate`,
          n: `•••• 2210`,
          r: -14,
          x: -70,
          y: 30,
        },
        {
          bg: `linear-gradient(135deg,#7952F6,#4B2BD0)`,
          fg: `#fff`,
          label: `Travel`,
          n: `•••• 1180`,
          r: 6,
          x: 60,
          y: -10,
        },
        {
          bg: `linear-gradient(135deg,#FFFFFF,#E9ECF2)`,
          fg: I.text,
          label: `Virtual`,
          n: `•••• 4821`,
          r: -3,
          x: 0,
          y: -40,
        },
      ]),
      S(se, {
        theme: { type: C.Enum, title: `Theme`, ...z, defaultValue: `light` },
        sectionId: { type: C.String, title: `Section ID`, defaultValue: `get-started` },
        title: {
          type: C.String,
          title: `Title`,
          displayTextArea: !0,
          defaultValue: `Make finance your
competitive advantage.`,
          description: `\\n = line break`,
        },
        description: {
          type: C.String,
          title: `Subtext`,
          displayTextArea: !0,
          defaultValue: `Bring spending, payments, and financial intelligence into one powerful platform.`,
        },
        primaryLabel: { type: C.String, title: `Primary`, defaultValue: `Get started →` },
        primaryLink: { type: C.Link, title: `Primary link`, defaultValue: `#` },
        secondaryLabel: { type: C.String, title: `Secondary`, defaultValue: `Talk to sales` },
        secondaryLink: { type: C.Link, title: `Secondary link`, defaultValue: `#` },
        note: {
          type: C.String,
          title: `Note`,
          defaultValue: `Free to start · No credit check · Set up in minutes`,
        },
        panelColor: { type: C.Color, title: `Panel color`, defaultValue: `#000000` },
        glow: { type: C.Boolean, title: `Glow`, defaultValue: !0 },
        showCards: { type: C.Boolean, title: `Cards`, defaultValue: !0 },
      }));
  }))();
}
function fe(e) {
  return G(e).map((e) => {
    let t = e.match(/^([^:=]+):\s*(.*)$/);
    return {
      head: t ? t[1].trim() : ``,
      items: (t ? t[2] : e)
        .split(`,`)
        .map((e) => e.trim())
        .filter(Boolean)
        .map((e) => {
          let t = e.indexOf(`=`);
          return t > 0
            ? { label: e.slice(0, t).trim(), href: e.slice(t + 1).trim() || `#` }
            : { label: e, href: `#` };
        }),
    };
  });
}
function pe(e) {
  let {
      theme: t = `dark`,
      brand: n = `Avvyren`,
      logo: r,
      tagline: i = ``,
      columns: a = ``,
      socials: o = ``,
      disclaimer: l = ``,
      copyright: u = ``,
      legalLinks: d = ``,
      style: f,
    } = e,
    p = fe(a),
    m = fe(o)[0]?.items || [],
    h = fe(d)[0]?.items || [],
    g = /* @__PURE__ */ new Date().getFullYear();
  return /*#__PURE__*/ c(E, {
    as: `footer`,
    theme: t,
    css: me,
    className: `av-ft`,
    style: f,
    children: /*#__PURE__*/ s(`div`, {
      className: `av-wrap`,
      children: [
        /*#__PURE__*/ s(`div`, {
          className: `av-ft-top`,
          children: [
            /*#__PURE__*/ s(`div`, {
              className: `av-ft-brand`,
              children: [
                /*#__PURE__*/ c(te, { name: n, image: r }),
                i && /*#__PURE__*/ c(`p`, { className: `av-ft-tag`, children: i }),
                m.length > 0 &&
                  /*#__PURE__*/ c(`div`, {
                    className: `av-ft-soc`,
                    children: m.map((e) =>
                      /*#__PURE__*/ c(
                        `a`,
                        {
                          href: e.href,
                          "aria-label": e.label,
                          className: `av-focus`,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          children: /*#__PURE__*/ c(D, {
                            name: he[e.label.toLowerCase()] || `globe`,
                            size: 17,
                          }),
                        },
                        e.label
                      )
                    ),
                  }),
              ],
            }),
            /*#__PURE__*/ c(`nav`, {
              className: `av-ft-cols`,
              style: { "--n": Math.max(1, p.length) },
              "aria-label": `Footer`,
              children: p.map((e, t) =>
                /*#__PURE__*/ s(
                  `div`,
                  {
                    className: `av-ft-col`,
                    children: [
                      e.head && /*#__PURE__*/ c(`h4`, { children: e.head }),
                      /*#__PURE__*/ c(`ul`, {
                        children: e.items.map((e, t) =>
                          /*#__PURE__*/ c(
                            `li`,
                            { children: /*#__PURE__*/ c(`a`, { href: e.href, children: e.label }) },
                            t
                          )
                        ),
                      }),
                    ],
                  },
                  t
                )
              ),
            }),
          ],
        }),
        /*#__PURE__*/ c(`div`, {
          className: `av-ft-legal`,
          children: G(l).map((e, t) => /*#__PURE__*/ c(`p`, { children: e }, t)),
        }),
        /*#__PURE__*/ s(`div`, {
          className: `av-ft-bot`,
          children: [
            /*#__PURE__*/ c(`span`, { children: u.replace(`{year}`, String(g)) }),
            /*#__PURE__*/ c(`nav`, {
              "aria-label": `Legal`,
              children: h.map((e) =>
                /*#__PURE__*/ c(`a`, { href: e.href, children: e.label }, e.label)
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
var me, he;
function ge() {
  return (ge = e(() => {
    (l(),
      b(),
      Y(),
      (me = `
.av-ft{padding:96px 0 40px!important}
.av-ft-top{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,3fr);gap:64px}
.av-ft-brand{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.av-ft-tag{font-family:${L};font-size:22px;font-weight:500;line-height:1.25;color:var(--text);max-width:300px}
.av-ft-soc{display:flex;gap:8px}
.av-ft-soc a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--text);transition:background-color .3s var(--e)}
.av-ft-soc a:hover{background:var(--soft-hover)}
.av-ft-cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:32px}
.av-ft-col h4{font-size:12px;font-weight:600;letter-spacing:.01em;color:var(--text);margin-bottom:16px}
.av-ft-col ul{display:grid;gap:10px}
.av-ft-col a{font-size:14px;line-height:1.5;color:var(--text2);transition:color .15s}
.av-ft-col a:hover{color:var(--text)}
.av-ft-legal{margin-top:72px;padding-top:32px;border-top:1px solid var(--line);display:grid;gap:12px}
.av-ft-legal p{font-size:12px;line-height:1.5;letter-spacing:.015em;color:var(--muted);max-width:1100px}
.av-ft-bot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:28px;font-size:12px;color:var(--muted)}
.av-ft-bot nav{display:flex;flex-wrap:wrap;gap:8px 20px}
.av-ft-bot a{color:var(--text2)}
.av-ft-bot a:hover{color:var(--text)}
@container (max-width: 1000px){.av-ft-top{grid-template-columns:1fr;gap:48px}.av-ft-cols{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (max-width: 640px){.av-ft{padding:64px 0 32px!important}.av-ft-cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 16px}.av-ft-legal{margin-top:48px}}
`),
      (he = {
        linkedin: `linkedin`,
        x: `x_social`,
        twitter: `x_social`,
        instagram: `instagram`,
        youtube: `youtube`,
      }),
      S(pe, {
        theme: { type: C.Enum, title: `Theme`, ...z, defaultValue: `dark` },
        brand: { type: C.String, title: `Brand`, defaultValue: `Avvyren` },
        logo: { type: C.ResponsiveImage, title: `Logo image` },
        tagline: {
          type: C.String,
          title: `Tagline`,
          displayTextArea: !0,
          defaultValue: `Finance operations for teams that move fast.`,
        },
        columns: {
          type: C.String,
          title: `Columns`,
          displayTextArea: !0,
          description: `One column per line: Heading: Label=/link, Label=/link`,
          defaultValue: `Product: Spend Management=#solutions, Corporate Cards=#, Expenses=#, Bill Pay=#, Avvyren AI=#ai
Solutions: Startups=#, Mid-market=#, Enterprise=#, Accounting firms=#
Resources: Customer stories=#story, Guides=#, Help center=#, API docs=#, Changelog=#
Company: About=#, Careers=#, Press=#, Security=#, Contact=#`,
        },
        socials: {
          type: C.String,
          title: `Socials`,
          description: `Name=link, … (linkedin, x, instagram, youtube)`,
          defaultValue: `LinkedIn=https://linkedin.com, X=https://x.com, Instagram=https://instagram.com, YouTube=https://youtube.com`,
        },
        disclaimer: {
          type: C.String,
          title: `Disclaimer`,
          displayTextArea: !0,
          defaultValue: `Avvyren is a financial technology company, not a bank. Banking services are provided by partner banks; cards are issued by partner issuers pursuant to a license from the card network. Template content: replace this disclaimer with your own legal text.
All figures, customers and testimonials shown on this site are fictional and for demonstration purposes only.`,
        },
        copyright: {
          type: C.String,
          title: `Copyright`,
          defaultValue: `© {year} Avvyren, Inc. All rights reserved.`,
        },
        legalLinks: {
          type: C.String,
          title: `Legal links`,
          defaultValue: `Privacy=#, Terms=#, Cookies=#, Accessibility=#`,
        },
      }));
  }))();
}
function _e(e) {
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
function X({ play: e, i: t = 0, className: n, style: r, children: i }) {
  return w()
    ? /*#__PURE__*/ c(`div`, { className: n, style: r, children: i })
    : /*#__PURE__*/ c(m.div, {
        className: n,
        style: r,
        initial: { opacity: 0, y: 20 },
        animate: e ? { opacity: 1, y: 0 } : void 0,
        transition: { duration: 0.8, delay: 0.1 + t * 0.1, ease: V },
        children: i,
      });
}
function ve({ play: e, i: t = 0, className: n, children: r }) {
  return w()
    ? /*#__PURE__*/ c(`div`, { className: n, children: r })
    : /*#__PURE__*/ c(m.div, {
        className: n,
        initial: { opacity: 0, x: -16 },
        animate: e ? { opacity: 1, x: 0 } : void 0,
        transition: { duration: 0.6, delay: 1.1 + t * 0.12, ease: V },
        children: r,
      });
}
function ye({ d: e, play: t, accent: n }) {
  let r = w(),
    i = Te(e.budget),
    a = Te(e.actual),
    o = Math.max(i.length, a.length, 2),
    l = Math.max(...i, ...a, 1) * 1.15,
    u = (e, t) => [(t / (o - 1)) * 760, 210 - (e / l) * 210],
    d = i.length > 1 ? _e(i.map(u)) : ``,
    f = a.length > 1 ? _e(a.map(u)) : ``,
    p = f ? `${f} L760,210 L0,210 Z` : ``,
    [h, g, _] = W(e.tooltip),
    v = Math.min(a.length - 1, Math.max(0, parseInt(h, 10) || 0)),
    y = a.length ? u(a[v], v) : [0, 0],
    b = $(e.xLabels),
    x = $(e.yLabels),
    S = (e) =>
      r
        ? {}
        : {
            initial: { pathLength: 0 },
            animate: t ? { pathLength: 1 } : void 0,
            transition: { duration: 1.8, delay: e, ease: [0.45, 0, 0.2, 1] },
          };
  return /*#__PURE__*/ s(`div`, {
    className: `hd-plot`,
    children: [
      /*#__PURE__*/ c(`div`, {
        className: `hd-yl`,
        children: x.map((e) => /*#__PURE__*/ c(`span`, { children: e }, e)),
      }),
      /*#__PURE__*/ s(`div`, {
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `hd-svgw`,
            children: [
              /*#__PURE__*/ s(`svg`, {
                viewBox: `0 0 760 210`,
                "aria-hidden": `true`,
                children: [
                  /*#__PURE__*/ s(`defs`, {
                    children: [
                      /*#__PURE__*/ c(`pattern`, {
                        id: `hd-dots`,
                        width: `9`,
                        height: `9`,
                        patternUnits: `userSpaceOnUse`,
                        children: /*#__PURE__*/ c(`circle`, {
                          cx: `2`,
                          cy: `2`,
                          r: `1.4`,
                          fill: I.purple,
                          opacity: `.55`,
                        }),
                      }),
                      /*#__PURE__*/ s(`linearGradient`, {
                        id: `hd-fade`,
                        x1: `0`,
                        x2: `0`,
                        y1: `0`,
                        y2: `1`,
                        children: [
                          /*#__PURE__*/ c(`stop`, {
                            offset: `0`,
                            stopColor: `#fff`,
                            stopOpacity: `0`,
                          }),
                          /*#__PURE__*/ c(`stop`, {
                            offset: `1`,
                            stopColor: `#fff`,
                            stopOpacity: `.7`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  b.map((e, t) =>
                    /*#__PURE__*/ c(
                      `line`,
                      {
                        x1: (t / Math.max(1, b.length - 1)) * 760,
                        x2: (t / Math.max(1, b.length - 1)) * 760,
                        y1: `0`,
                        y2: 210,
                        stroke: I.subtle,
                        strokeWidth: `1.5`,
                      },
                      t
                    )
                  ),
                  p &&
                    /*#__PURE__*/ s(m.g, {
                      initial: !r && { opacity: 0 },
                      animate: t || r ? { opacity: 1 } : void 0,
                      transition: { duration: 1, delay: 1.4 },
                      children: [
                        /*#__PURE__*/ c(`path`, { d: p, fill: `url(#hd-dots)` }),
                        /*#__PURE__*/ c(`path`, { d: p, fill: `url(#hd-fade)` }),
                      ],
                    }),
                  d &&
                    /*#__PURE__*/ c(m.path, {
                      d,
                      fill: `none`,
                      stroke: n,
                      strokeWidth: `2.6`,
                      strokeLinecap: `round`,
                      ...S(0.5),
                    }),
                  f &&
                    /*#__PURE__*/ c(m.path, {
                      d: f,
                      fill: `none`,
                      stroke: I.purple,
                      strokeWidth: `2.6`,
                      strokeLinecap: `round`,
                      ...S(0.7),
                    }),
                  a.length > 0 &&
                    /*#__PURE__*/ c(m.circle, {
                      cx: y[0],
                      cy: y[1],
                      r: `6`,
                      fill: Z,
                      stroke: `#fff`,
                      strokeWidth: `2.5`,
                      initial: !r && { scale: 0 },
                      animate: t || r ? { scale: 1 } : void 0,
                      transition: { delay: 2.2, duration: 0.4 },
                      style: { transformBox: `fill-box`, transformOrigin: `center` },
                    }),
                ],
              }),
              _ &&
                /*#__PURE__*/ s(m.div, {
                  className: `hd-tip`,
                  style: { left: `${(y[0] / 760) * 100}%`, top: `${(y[1] / 210) * 100}%` },
                  initial: !r && { opacity: 0, y: 6 },
                  animate: t || r ? { opacity: 1, y: 0 } : void 0,
                  transition: { delay: 2.3, duration: 0.5, ease: V },
                  children: [
                    /*#__PURE__*/ c(`small`, { children: g }),
                    /*#__PURE__*/ c(`b`, { children: _ }),
                  ],
                }),
            ],
          }),
          /*#__PURE__*/ c(`div`, {
            className: `hd-xl`,
            children: b.map((e) => /*#__PURE__*/ c(`span`, { children: e }, e)),
          }),
        ],
      }),
    ],
  });
}
function be({ d: e, play: t, accent: n = I.blue, avatar: r }) {
  let i = $(e.tabs),
    a = G(e.kpis).map((e) => {
      let [t, n = ``, r = ``, i = ``] = W(e);
      return { label: t, delta: n, value: r, sub: i };
    }),
    o = G(e.summary).map((e) => {
      let [t, n = ``] = W(e);
      return { k: t, v: n };
    }),
    [l, u, d] = W(e.actions),
    f = G(e.activity).map((e) => {
      let [t, n = ``, r = ``, i = `ok`] = W(e);
      return { t, s: n, time: r, tone: i };
    }),
    p = G(e.transactions).map((e) => {
      let [t, n = ``, r = ``, i = `card`] = W(e);
      return { t, s: n, time: r, icon: i };
    });
  return /*#__PURE__*/ s(`div`, {
    className: `hd`,
    style: { "--hd-accent": n },
    role: `img`,
    "aria-label": `${e.brand} finance dashboard preview: ${a.map((e) => `${e.label} ${e.value}`).join(`, `)}`,
    children: [
      /*#__PURE__*/ s(X, {
        play: t,
        i: 0,
        className: `hd-top`,
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `hd-brand`,
            children: [/*#__PURE__*/ c(k, { size: 26, tile: `#fff`, fg: Z }), e.brand],
          }),
          /*#__PURE__*/ c(`div`, {
            className: `hd-tabs`,
            children: i.map((e, t) =>
              /*#__PURE__*/ c(`span`, { className: t === 0 ? `on` : ``, children: e }, e)
            ),
          }),
          /*#__PURE__*/ s(`div`, {
            className: `hd-tr`,
            children: [
              /*#__PURE__*/ c(`span`, {
                className: `hd-ib s`,
                children: /*#__PURE__*/ c(D, { name: `search`, size: 16 }),
              }),
              /*#__PURE__*/ s(`span`, {
                className: `hd-ib`,
                children: [
                  /*#__PURE__*/ c(D, { name: `bell`, size: 16 }),
                  /*#__PURE__*/ c(`i`, {}),
                ],
              }),
              r
                ? /*#__PURE__*/ c(`img`, { className: `hd-av`, src: r, alt: `` })
                : /*#__PURE__*/ c(`span`, { className: `hd-av` }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ s(X, {
        play: t,
        i: 1,
        className: `hd-ban`,
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `hd-bh`,
            children: [
              /*#__PURE__*/ s(`div`, {
                children: [
                  /*#__PURE__*/ c(`h4`, { children: e.greeting }),
                  /*#__PURE__*/ c(`p`, { children: e.snapshot }),
                ],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `hd-bb`,
                children: [
                  e.secondaryAction &&
                    /*#__PURE__*/ s(`span`, {
                      className: `hd-btn glass`,
                      children: [
                        /*#__PURE__*/ c(D, { name: `arrow-up-right`, size: 15 }),
                        e.secondaryAction,
                      ],
                    }),
                  e.primaryAction &&
                    /*#__PURE__*/ s(`span`, {
                      className: `hd-btn white`,
                      children: [
                        /*#__PURE__*/ c(`span`, {
                          style: { fontSize: 16, lineHeight: 1 },
                          children: `+`,
                        }),
                        e.primaryAction,
                      ],
                    }),
                ],
              }),
            ],
          }),
          /*#__PURE__*/ c(`div`, {
            className: `hd-kpis`,
            children: a.map((e, n) =>
              /*#__PURE__*/ s(
                `div`,
                {
                  className: `hd-k`,
                  children: [
                    /*#__PURE__*/ s(`span`, {
                      children: [
                        e.label,
                        e.delta &&
                          /*#__PURE__*/ c(`b`, {
                            className: /^\s*[-−]/.test(e.delta) ? `neg` : ``,
                            children: e.delta,
                          }),
                      ],
                    }),
                    /*#__PURE__*/ c(`strong`, {
                      children: /*#__PURE__*/ c(N, {
                        value: e.value,
                        start: t,
                        delay: 0.6 + n * 0.1,
                        duration: 1.8,
                      }),
                    }),
                    /*#__PURE__*/ c(`small`, { children: e.sub }),
                  ],
                },
                n
              )
            ),
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `hd-low`,
        children: [
          /*#__PURE__*/ s(X, {
            play: t,
            i: 2,
            className: `hd-c hd-sum`,
            children: [
              /*#__PURE__*/ c(`div`, { className: `hd-ct`, children: e.summaryTitle }),
              /*#__PURE__*/ c(`div`, { className: `hd-cs`, children: e.summarySub }),
              /*#__PURE__*/ c(`dl`, {
                className: `hd-dl`,
                children: o.map((e, n) =>
                  /*#__PURE__*/ s(
                    `div`,
                    {
                      children: [
                        /*#__PURE__*/ c(`dt`, { children: e.k }),
                        /*#__PURE__*/ c(`dd`, {
                          className: /^\+/.test(e.v) ? `pos` : ``,
                          children: /*#__PURE__*/ c(N, {
                            value: e.v,
                            start: t,
                            delay: 0.8 + n * 0.06,
                          }),
                        }),
                      ],
                    },
                    n
                  )
                ),
              }),
              /*#__PURE__*/ s(`div`, {
                className: `hd-acts`,
                children: [
                  l &&
                    /*#__PURE__*/ s(`span`, {
                      className: `hd-btn o`,
                      children: [/*#__PURE__*/ c(D, { name: `send`, size: 15 }), l],
                    }),
                  u &&
                    /*#__PURE__*/ s(`span`, {
                      className: `hd-btn a`,
                      children: [/*#__PURE__*/ c(D, { name: `check`, size: 15, stroke: 2.2 }), u],
                    }),
                  d &&
                    /*#__PURE__*/ s(`span`, {
                      className: `hd-btn d`,
                      children: [/*#__PURE__*/ c(D, { name: `card`, size: 15 }), d],
                    }),
                ],
              }),
            ],
          }),
          /*#__PURE__*/ s(`div`, {
            className: `hd-right`,
            children: [
              /*#__PURE__*/ s(X, {
                play: t,
                i: 3,
                className: `hd-c`,
                children: [
                  /*#__PURE__*/ s(`div`, {
                    className: `hd-ch-h`,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        children: [
                          /*#__PURE__*/ c(`div`, { className: `hd-ct`, children: e.chartTitle }),
                          /*#__PURE__*/ c(`div`, { className: `hd-cs`, children: e.chartSub }),
                        ],
                      }),
                      /*#__PURE__*/ s(`div`, {
                        style: { display: `flex`, alignItems: `center`, gap: 14 },
                        children: [
                          /*#__PURE__*/ s(`span`, {
                            className: `hd-leg`,
                            children: [
                              /*#__PURE__*/ s(`span`, {
                                children: [
                                  /*#__PURE__*/ c(`i`, { style: { background: n } }),
                                  e.legendA,
                                ],
                              }),
                              /*#__PURE__*/ s(`span`, {
                                children: [
                                  /*#__PURE__*/ c(`i`, { style: { background: I.purple } }),
                                  e.legendB,
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`span`, {
                            className: `hd-sel`,
                            children: [
                              e.period,
                              /*#__PURE__*/ c(D, { name: `chevron-down`, size: 13 }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  /*#__PURE__*/ c(ye, { d: e, play: t, accent: n }),
                ],
              }),
              /*#__PURE__*/ s(`div`, {
                className: `hd-pair`,
                children: [
                  /*#__PURE__*/ s(X, {
                    play: t,
                    i: 4,
                    className: `hd-c`,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `hd-lh`,
                        children: [
                          /*#__PURE__*/ c(`span`, {
                            className: `hd-ct`,
                            children: e.activityTitle,
                          }),
                          /*#__PURE__*/ c(`span`, { className: `hd-va`, children: `View all` }),
                        ],
                      }),
                      /*#__PURE__*/ c(`div`, {
                        className: `hd-list`,
                        children: f.map((e, n) =>
                          /*#__PURE__*/ s(
                            ve,
                            {
                              play: t,
                              i: n,
                              className: `hd-row`,
                              children: [
                                /*#__PURE__*/ c(`span`, {
                                  className: `hd-dot`,
                                  style: { background: we[e.tone] || I.green },
                                }),
                                /*#__PURE__*/ s(`span`, {
                                  style: { minWidth: 0 },
                                  children: [
                                    /*#__PURE__*/ c(`strong`, { children: e.t }),
                                    /*#__PURE__*/ c(`span`, { className: `s`, children: e.s }),
                                  ],
                                }),
                                /*#__PURE__*/ c(`time`, { children: e.time }),
                              ],
                            },
                            n
                          )
                        ),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ s(X, {
                    play: t,
                    i: 5,
                    className: `hd-c`,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `hd-lh`,
                        children: [
                          /*#__PURE__*/ c(`span`, { className: `hd-ct`, children: e.txTitle }),
                          /*#__PURE__*/ s(`span`, {
                            className: `hd-sel`,
                            children: [
                              `Today`,
                              /*#__PURE__*/ c(D, { name: `chevron-down`, size: 13 }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(`div`, {
                        className: `hd-list`,
                        children: p.map((e, n) =>
                          /*#__PURE__*/ s(
                            ve,
                            {
                              play: t,
                              i: n + 1,
                              className: `hd-row`,
                              children: [
                                /*#__PURE__*/ c(`span`, {
                                  className: `hd-sq`,
                                  style: {
                                    background: Q[n % Q.length][0],
                                    color: Q[n % Q.length][1],
                                  },
                                  children: /*#__PURE__*/ c(D, { name: e.icon, size: 15 }),
                                }),
                                /*#__PURE__*/ s(`span`, {
                                  style: { minWidth: 0 },
                                  children: [
                                    /*#__PURE__*/ c(`strong`, { children: e.t }),
                                    /*#__PURE__*/ c(`span`, { className: `s`, children: e.s }),
                                  ],
                                }),
                                /*#__PURE__*/ c(`time`, { children: e.time }),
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
          }),
        ],
      }),
    ],
  });
}
var Z, xe, Se, Ce, we, Q, Te, $, Ee;
function De() {
  return (De = e(() => {
    (l(),
      _(),
      Y(),
      (Z = `#14171B`),
      (xe = `#EDEFF3`),
      (Se = `
.hd{position:relative;container-type:inline-size;display:grid;gap:10px;padding:10px;border-radius:24px;background:${xe};color:${I.text};text-align:left;font-family:inherit;box-shadow:0 0 0 1px rgba(255,255,255,.6) inset,0 30px 80px -20px rgba(6,40,120,.35),0 12px 32px rgba(0,0,0,.12)}
.hd *{box-sizing:border-box}
.hd-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:54px;padding:0 10px 0 16px;border-radius:16px;background:${Z};color:#fff}
.hd-brand{display:flex;align-items:center;gap:10px;font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
.hd-tabs{display:flex;gap:2px;padding:3px;border-radius:12px;background:rgba(255,255,255,.06)}
.hd-tabs span{height:30px;padding:0 14px;border-radius:9px;display:grid;place-items:center;font-size:12.5px;font-weight:500;color:#C5CAD3;white-space:nowrap}
.hd-tabs span.on{background:var(--hd-accent);color:#fff}
.hd-tr{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.hd-ib{position:relative;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07);color:#E2E5EA}
.hd-ib i{position:absolute;top:7px;right:8px;width:7px;height:7px;border-radius:50%;background:${I.green};box-shadow:0 0 0 2px ${Z}}
.hd-av{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#2A2E35;box-shadow:0 0 0 2px rgba(255,255,255,.12)}
.hd-ban{position:relative;overflow:hidden;isolation:isolate;padding:24px 26px 22px;border-radius:18px;background:${Z};color:#fff}
.hd-ban::before{content:"";position:absolute;z-index:-1;left:34%;top:-110%;width:70%;aspect-ratio:1.5;border-radius:50%;background:conic-gradient(from 210deg,transparent 0deg,var(--hd-accent) 40deg,#E950A4 90deg,#7952F6 130deg,#3DDC8E 170deg,transparent 220deg);-webkit-mask:radial-gradient(closest-side,transparent 86%,#000 89%,#000 91%,transparent 96%);mask:radial-gradient(closest-side,transparent 86%,#000 89%,#000 91%,transparent 96%);opacity:.75;transform:rotate(-14deg)}
.hd-ban::after{content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(40% 90% at 62% 0%,rgba(61,139,255,.22),transparent 70%),radial-gradient(30% 70% at 90% 100%,rgba(121,82,246,.18),transparent 70%)}
.hd-bh{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.hd-bh h4{font-size:24px;font-weight:600;letter-spacing:-.02em;line-height:1.2}
.hd-bh p{font-size:12.5px;color:#9AA1AB;margin-top:4px}
.hd-bb{display:flex;gap:8px}
.hd-btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:12px;font-size:13px;font-weight:600;white-space:nowrap}
.hd-btn.glass{background:rgba(255,255,255,.08);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.hd-btn.white{background:#fff;color:${Z}}
.hd-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:28px}
.hd-k>span{display:flex;align-items:center;gap:8px;font-size:12.5px;color:#B4BAC3}
.hd-k>span b{font-weight:600;color:#3DDC8E}
.hd-k>span b.neg{color:#FF8A7E}
.hd-k strong{display:block;font-size:32px;font-weight:600;letter-spacing:-.025em;line-height:1.15;margin-top:6px;font-variant-numeric:tabular-nums;white-space:nowrap}
.hd-k small{display:block;font-size:12px;color:#8B929C;margin-top:2px}
.hd-low{display:grid;grid-template-columns:270px minmax(0,1fr);gap:10px}
.hd-c{position:relative;background:#fff;border-radius:18px;padding:18px;min-width:0}
.hd-ct{font-size:15px;font-weight:600;letter-spacing:-.01em}
.hd-cs{font-size:12px;color:${I.muted};margin-top:3px}
.hd-sum{display:flex;flex-direction:column}
.hd-dl{display:grid;grid-template-columns:1fr 1fr;gap:16px 12px;margin-top:18px}
.hd-dl div:first-child{grid-column:1/-1}
.hd-dl dt{font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:${I.muted}}
.hd-dl dd{margin:4px 0 0;font-size:18px;font-weight:600;letter-spacing:-.015em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hd-dl dd.pos{color:#05874A}
.hd-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;padding-top:18px}
.hd-acts .hd-btn{justify-content:center;height:42px}
.hd-acts .o{background:#fff;color:${I.text};box-shadow:inset 0 0 0 1px ${I.line}}
.hd-acts .a{background:var(--hd-accent);color:#fff}
.hd-acts .d{grid-column:1/-1;background:${Z};color:#fff}
.hd-right{display:grid;gap:10px;min-width:0}
.hd-ch-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.hd-leg{display:flex;align-items:center;gap:14px;font-size:10.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:${I.text2}}
.hd-leg i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;vertical-align:1px}
.hd-sel{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:9px;box-shadow:inset 0 0 0 1px ${I.line};font-size:12px;font-weight:500;color:${I.text2};white-space:nowrap}
.hd-plot{position:relative;display:grid;grid-template-columns:34px minmax(0,1fr);gap:6px;margin-top:12px}
.hd-yl{display:flex;flex-direction:column;justify-content:space-between;font-size:10px;color:${I.muted};padding-bottom:20px;text-align:right}
.hd-svgw{position:relative}
.hd-svgw svg{display:block;width:100%;height:auto;overflow:visible}
.hd-xl{display:flex;justify-content:space-between;font-size:10px;color:${I.muted};margin-top:6px}
.hd-tip{position:absolute;transform:translate(-50%,calc(-100% - 12px));padding:6px 10px;border-radius:9px;background:${Z};color:#fff;text-align:center;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,.2);pointer-events:none}
.hd-tip small{display:block;font-size:9.5px;color:#9AA1AB}
.hd-tip b{display:block;font-size:13px;font-weight:600}
.hd-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hd-lh{display:flex;justify-content:space-between;align-items:center;gap:8px}
.hd-va{font-size:12px;font-weight:600;color:var(--hd-accent)}
.hd-list{display:grid;margin-top:8px}
.hd-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:9px 0}
.hd-row+.hd-row{border-top:1px solid ${I.subtle}}
.hd-row strong{display:block;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hd-row span.s{display:block;font-size:11.5px;color:${I.muted};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hd-row time{font-size:11.5px;color:${I.muted};white-space:nowrap}
.hd-dot{width:7px;height:7px;border-radius:50%}
.hd-sq{width:32px;height:32px;border-radius:9px;display:grid;place-items:center}
@container (max-width: 1000px){
  .hd-low{grid-template-columns:1fr}
  .hd-dl{grid-template-columns:repeat(3,minmax(0,1fr))}
  .hd-dl div:first-child{grid-column:auto}
  .hd-acts{grid-template-columns:1fr 1fr 1fr}
  .hd-acts .d{grid-column:auto}
}
@container (max-width: 700px){
  .hd{padding:6px;gap:6px;border-radius:18px}
  .hd-top{grid-template-columns:1fr auto;height:48px}
  .hd-tabs{display:none}
  .hd-ban{padding:18px}
  .hd-bh h4{font-size:19px}
  .hd-bb .glass{display:none}
  .hd-kpis{grid-template-columns:1fr 1fr;gap:16px}
  .hd-kpis .hd-k:nth-child(3){display:none}
  .hd-k strong{font-size:24px}
  .hd-pair{grid-template-columns:1fr}
  .hd-dl{grid-template-columns:1fr 1fr}
  .hd-dl div:first-child{grid-column:1/-1}
  .hd-acts{grid-template-columns:1fr 1fr}
  .hd-acts .d{grid-column:1/-1}
  .hd-ib.s{display:none}
  .hd-leg{display:none}
  .hd-sum,.hd-pair>div:first-child,.hd-tip{display:none}
}
`),
      (Ce = {
        brand: `Avvyren`,
        tabs: `Overview, Spend, Bill Pay, Reports`,
        greeting: `Good morning, Alex`,
        snapshot: `Finance snapshot · 8 October 2026`,
        secondaryAction: `Export`,
        primaryAction: `New payment`,
        kpis: `Total spend | ↓ 8.4% | $842,620 | vs $919,880 last month
Cash position | +3.1% | $2.4M | Across 4 accounts
Expenses | +214 receipts | $42,890 | Submitted this month`,
        summaryTitle: `Account summary`,
        summarySub: `Balances, cards and approvals`,
        summary: `Operating account | •• 2210
Balance | $1.84M
Active cards | 128
Pending approvals | 18
Top category | Software
Under budget | +8.4%`,
        actions: `Send | Approve 18 | Issue a card`,
        chartTitle: `Spend vs budget`,
        chartSub: `Daily spending this month`,
        legendA: `Budget`,
        legendB: `Actual spend`,
        period: `This month`,
        budget: `30, 32, 33, 34, 36, 37, 38, 40, 41, 42, 44, 45, 46, 48`,
        actual: `8, 14, 22, 19, 16, 24, 30, 34, 28, 33, 40, 38, 36, 44`,
        xLabels: `Oct 1, Oct 5, Oct 9, Oct 13, Oct 17, Oct 21, Oct 25, Oct 29`,
        yLabels: `$60K, $40K, $20K, 0`,
        tooltip: `11 | Oct 21 | $40.2K`,
        activityTitle: `Recent activity`,
        activity: `Expense approved | Skyline Air · $2,860 · Sarah K. | 2m | ok
Card issued | Marketing team · •• 4821 | 18m | info
Policy alert | Brightads went over budget | 1h | bad`,
        txTitle: `Recent transactions`,
        transactions: `Cloudbase | Software · $1,240.00 | 2m ago | card
Northwind Logistics | Bill paid · $8,920.00 | 18m ago | file
Metro Office Co. | Office · $386.40 | 1h ago | receipt`,
      }),
      (we = { ok: I.green, info: I.blue, warn: I.orange, bad: I.red }),
      (Q = [
        [`rgba(9,190,103,.12)`, `#05874A`],
        [`rgba(121,82,246,.12)`, I.purple],
        [`rgba(217,116,0,.12)`, `#A85A00`],
        [`rgba(6,102,235,.10)`, I.blue],
      ]),
      (Te = (e = ``) =>
        String(e)
          .split(/[,\s]+/)
          .map(Number)
          .filter((e) => !isNaN(e))),
      ($ = (e = ``) =>
        String(e)
          .split(`,`)
          .map((e) => e.trim())
          .filter(Boolean)),
      (Ee = {
        tabs: `Comma-separated, first is active`,
        kpis: `One per line: Label | Change | Value | Note`,
        summary: `One per line: Label | Value (a + value turns green)`,
        actions: `Outline | Accent | Dark`,
        budget: `Comma-separated line values`,
        actual: `Comma-separated values (dotted area)`,
        xLabels: `Comma-separated`,
        yLabels: `Comma-separated, top → bottom`,
        tooltip: `Point index | Label | Value`,
        activity: `One per line: Title | Detail | Time | ok/info/warn/bad`,
        transactions: `One per line: Title | Detail | Time | icon (card, file, receipt, bank…)`,
      }));
  }))();
}
function Oe(e) {
  let {
      sectionId: t = `top`,
      badgeTag: n = `NEW`,
      badge: r = `Smarter finance operations with AI`,
      badgeLink: i = `#ai`,
      title: l = `Your company's finances,
_finally under control._`,
      description:
        u = `Manage spending, expenses, payments, and financial operations from one intelligent platform built for modern teams.`,
      action: p = `buttons`,
      primaryLabel: g = `Get started →`,
      primaryLink: _ = `#`,
      secondaryLabel: v = `See how it works`,
      secondaryLink: y = `#product`,
      promptText: b = `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
      promptChips: x = `Avvyren AI, All accounts, Last 30 days, USD`,
      showCursors: S = !0,
      cursors: C = `Sarah K. · Finance
jamie_ops`,
      stars: T = !0,
      beams: ee = !0,
      glowColor: O = `#0666EB`,
      showDashboard: k = !0,
      avatar: te,
      dashboard: ne,
      style: re,
    } = e,
    N = { ...Ce, ...(ne || {}) },
    P = w(),
    F = o(null),
    I = o(null),
    L = o(null),
    [R, z] = a(null),
    [B, H] = a(!1);
  (d(() => {
    if (P) return;
    let e = setTimeout(() => H(!0), 450);
    return () => clearTimeout(e);
  }, [P]),
    ke(() => {
      let e = F.current,
        t = I.current;
      if (!e || !t || typeof ResizeObserver > `u`) return;
      let n = () => {
        let n = e.closest(`.av-hero`);
        if (!n) return;
        let r = t.getBoundingClientRect(),
          i = n.getBoundingClientRect(),
          a = t.querySelector(`.av-hero-prompt`),
          o = a
            ? a.getBoundingClientRect().top - i.top + a.offsetHeight * 0.35
            : r.bottom - i.top + 36;
        z(Math.round(o));
      };
      n();
      let r = new ResizeObserver(n);
      return (r.observe(t), r.observe(e), () => r.disconnect());
    }, [p]));
  let { scrollYProgress: U } = f({ target: L, offset: [`start end`, `end start`] }),
    W = h(U, [0, 1], [40, -80]),
    ie = G(C),
    K = String(x)
      .split(`,`)
      .map((e) => e.trim())
      .filter(Boolean),
    ae = p !== `prompt`,
    q = p !== `buttons`,
    J = te?.src || Ae;
  return /*#__PURE__*/ s(E, {
    theme: `dark`,
    id: t,
    css: je,
    className: `av-hero${k ? `` : ` nodash`}`,
    style: { ...re, "--glow": O, ...(R ? { "--arc-top": `${R}px` } : {}) },
    children: [
      /*#__PURE__*/ c(`div`, { className: `av-hero-sky`, "aria-hidden": `true` }),
      T &&
        /*#__PURE__*/ c(`div`, {
          className: `av-hero-stars`,
          "aria-hidden": `true`,
          children: Me.map((e, t) =>
            /*#__PURE__*/ c(
              `i`,
              {
                className: `${e.b ? `b` : ``}${e.t ? ` t` : ``}`,
                style: { left: `${e.x}%`, top: `${e.y * 0.92}%`, "--d": `${e.d}s` },
              },
              t
            )
          ),
        }),
      ee &&
        Ne.map((e, t) =>
          /*#__PURE__*/ c(
            `span`,
            {
              className: `av-hero-beam`,
              "aria-hidden": `true`,
              style: { left: `${e.x}%`, height: e.h, "--d": `${e.d}s` },
            },
            t
          )
        ),
      /*#__PURE__*/ c(`div`, { className: `av-hero-arc`, "aria-hidden": `true` }),
      /*#__PURE__*/ c(`div`, { className: `av-hero-fill`, "aria-hidden": `true` }),
      /*#__PURE__*/ s(`div`, {
        className: `av-wrap`,
        ref: F,
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `av-hero-copy`,
            ref: I,
            children: [
              r &&
                /*#__PURE__*/ c(j, {
                  children: /*#__PURE__*/ s(`a`, {
                    className: `av-hero-badge av-focus`,
                    href: i || `#`,
                    children: [
                      n && /*#__PURE__*/ c(`b`, { children: n }),
                      r,
                      /*#__PURE__*/ c(D, { name: `arrow-right`, size: 14 }),
                    ],
                  }),
                }),
              /*#__PURE__*/ c(M, { as: `h1`, text: l, className: `av-display`, stagger: 0.1 }),
              u &&
                /*#__PURE__*/ c(j, {
                  delay: 0.25,
                  children: /*#__PURE__*/ c(`p`, { className: `av-lead lg`, children: u }),
                }),
              q &&
                /*#__PURE__*/ c(j, {
                  delay: 0.32,
                  style: { width: `100%`, display: `flex`, justifyContent: `center` },
                  children: /*#__PURE__*/ s(`div`, {
                    className: `av-hero-prompt`,
                    "data-av-theme": `light`,
                    children: [
                      /*#__PURE__*/ s(`div`, {
                        className: `av-hero-pt`,
                        children: [/*#__PURE__*/ c(`i`, { "aria-hidden": `true` }), b],
                      }),
                      /*#__PURE__*/ s(`div`, {
                        className: `av-hero-pr`,
                        children: [
                          /*#__PURE__*/ c(`span`, {
                            className: `av-hero-chip ic`,
                            "aria-hidden": `true`,
                            children: /*#__PURE__*/ c(`span`, {
                              style: { fontSize: 18, lineHeight: 1 },
                              children: `+`,
                            }),
                          }),
                          K.map((e, t) =>
                            /*#__PURE__*/ s(
                              `span`,
                              {
                                className: `av-hero-chip`,
                                children: [
                                  t === 0 && /*#__PURE__*/ c(D, { name: `sparkles`, size: 14 }),
                                  e,
                                ],
                              },
                              e
                            )
                          ),
                          /*#__PURE__*/ c(`a`, {
                            className: `av-hero-send av-focus`,
                            href: _ || `#`,
                            "aria-label": g.replace(/\s*→\s*$/, ``) || `Get started`,
                            children: /*#__PURE__*/ c(D, {
                              name: `arrow-right`,
                              size: 17,
                              stroke: 2.2,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ae &&
                /*#__PURE__*/ c(j, {
                  delay: 0.38,
                  children: /*#__PURE__*/ s(`div`, {
                    className: `av-hero-ctas`,
                    children: [
                      /*#__PURE__*/ c(A, { label: g, href: _, variant: `primary` }),
                      /*#__PURE__*/ c(A, { label: v, href: y, variant: `secondary` }),
                    ],
                  }),
                }),
              S &&
                ie.slice(0, Pe.length).map((e, t) => {
                  let n = Pe[t];
                  return /*#__PURE__*/ s(
                    m.div,
                    {
                      className: `av-hero-cur`,
                      "aria-hidden": `true`,
                      style: {
                        left: n.left,
                        right: n.right,
                        top: n.top,
                        "--d": `${n.d}s`,
                        flexDirection: n.flip ? `row-reverse` : `row`,
                      },
                      initial: !P && { opacity: 0, scale: 0.6 },
                      animate: { opacity: 1, scale: 1 },
                      transition: { duration: 0.6, delay: 1.2 + t * 0.4, ease: V },
                      children: [
                        /*#__PURE__*/ c(`svg`, {
                          width: `22`,
                          height: `22`,
                          viewBox: `0 0 24 24`,
                          style: { transform: n.flip ? `scaleX(-1)` : void 0 },
                          children: /*#__PURE__*/ c(`path`, {
                            d: `M4 3l7 18 2.5-7.5L21 11z`,
                            fill: O,
                            stroke: `#fff`,
                            strokeWidth: `1.6`,
                            strokeLinejoin: `round`,
                          }),
                        }),
                        /*#__PURE__*/ c(`span`, { children: e }),
                      ],
                    },
                    t
                  );
                }),
            ],
          }),
          k &&
            /*#__PURE__*/ c(`div`, {
              className: `av-hero-stage`,
              ref: L,
              children: P
                ? /*#__PURE__*/ c(`div`, {
                    className: `av-hero-dash`,
                    children: /*#__PURE__*/ c(be, { d: N, play: !0, accent: O, avatar: J }),
                  })
                : /*#__PURE__*/ c(m.div, {
                    style: { y: W },
                    children: /*#__PURE__*/ c(m.div, {
                      className: `av-hero-dash`,
                      initial: { opacity: 0, y: 120, scale: 0.97 },
                      animate: { opacity: 1, y: 0, scale: 1 },
                      transition: { duration: 1.4, delay: 0.3, ease: V },
                      children: /*#__PURE__*/ c(be, { d: N, play: B, accent: O, avatar: J }),
                    }),
                  }),
            }),
        ],
      }),
    ],
  });
}
var ke, Ae, je, Me, Ne, Pe, Fe;
function Ie() {
  return (Ie = e(() => {
    (n(),
      l(),
      u(),
      b(),
      _(),
      Y(),
      De(),
      (ke = i === void 0 ? d : t),
      (Ae = `../../assets/images/photo-1573496359142-b8d87734a5a2-bb1f36.avif`),
      (je = `
.av-hero{--glow:${I.blue};--arc-top:600px;padding:176px 0 56px!important;overflow:hidden;background:#fff!important}
.av-hero-sky{position:absolute;inset:0;background:radial-gradient(70% 45% at 50% 0%,color-mix(in srgb,var(--glow) 38%,transparent),transparent 70%),radial-gradient(40% 30% at 15% 30%,color-mix(in srgb,var(--glow) 14%,transparent),transparent 70%),#01040C;pointer-events:none}
.av-hero-sky::after{content:"";position:absolute;inset:0;background:radial-gradient(70% 420px at 50% var(--arc-top),color-mix(in srgb,var(--glow) 70%,#01040C) 0%,color-mix(in srgb,var(--glow) 30%,transparent) 45%,transparent 75%)}
.av-hero-arc{position:absolute;left:calc(50% - 85cqi);width:170cqi;aspect-ratio:1.6;top:var(--arc-top);border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,#fff 74%,#F3F7FF 84%,color-mix(in srgb,var(--glow) 18%,#fff) 91%,color-mix(in srgb,var(--glow) 55%,#fff) 96.5%,color-mix(in srgb,var(--glow) 85%,#fff) 99%);
  box-shadow:0 0 24px 6px color-mix(in srgb,var(--glow) 85%,#fff),0 0 90px 36px color-mix(in srgb,var(--glow) 85%,transparent),0 -30px 220px 120px color-mix(in srgb,var(--glow) 60%,transparent),0 -80px 420px 200px color-mix(in srgb,var(--glow) 30%,transparent)}
.av-hero-fill{position:absolute;left:0;right:0;bottom:0;top:calc(var(--arc-top) + 53cqi);background:#fff;pointer-events:none}
.av-hero-stars{position:absolute;inset:0;bottom:auto;height:var(--arc-top);pointer-events:none}
.av-hero-stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.5}
.av-hero-stars i.b{width:3px;height:3px;opacity:.8;box-shadow:0 0 6px rgba(160,200,255,.9)}
.av-hero-stars i.t{animation:av-tw 3.4s ease-in-out infinite var(--d,0s)}
@keyframes av-tw{0%,100%{opacity:.15}50%{opacity:.9}}
.av-hero-beam{position:absolute;top:0;width:2px;border-radius:2px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--glow) 80%,#fff),transparent);opacity:.25;animation:av-beam 6s ease-in-out infinite var(--d,0s);pointer-events:none}
@keyframes av-beam{0%,100%{opacity:.08;transform:translateY(-12px)}50%{opacity:.55;transform:translateY(12px)}}
.av-hero-copy{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px;max-width:1080px;margin:0 auto}
.av-hero-copy .av-display{color:#fff;font-size:clamp(46px,6.4cqi,92px);letter-spacing:-0.03em;line-height:1.02}
.av-hero-copy .av-lead{color:rgba(232,238,255,.82);max-width:600px}
.av-hero-badge{display:inline-flex;align-items:center;gap:10px;height:36px;padding:0 14px 0 4px;border-radius:9999px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 0 24px color-mix(in srgb,var(--glow) 35%,transparent);color:rgba(255,255,255,.9);font-size:13.5px;font-weight:500;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background-color .3s var(--e)}
.av-hero-badge:hover{background:rgba(255,255,255,.12)}
.av-hero-badge b{display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:9999px;background:#fff;color:var(--glow);font-size:11.5px;font-weight:700;letter-spacing:.04em}
.av-hero-badge svg{transition:translate .3s var(--e)}
.av-hero-badge:hover svg{translate:3px 0}
.av-hero-ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:8px}
.av-hero-ctas .av-btn-secondary{background:rgba(255,255,255,.1);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.av-hero-ctas .av-btn-secondary:hover{background:rgba(255,255,255,.18)}
.av-hero-prompt{position:relative;width:100%;max-width:640px;margin-top:8px;padding:14px 14px 12px;border-radius:24px;text-align:left;background:linear-gradient(180deg,rgba(236,243,255,.86),rgba(216,230,255,.78));box-shadow:inset 0 0 0 1px rgba(255,255,255,.75),0 20px 60px -10px color-mix(in srgb,var(--glow) 55%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.av-hero-pt{display:flex;align-items:center;min-height:30px;padding:0 6px;font-size:15px;color:#6C7A96}
.av-hero-pt i{width:1.5px;height:18px;background:var(--glow);margin-right:2px;animation:av-caret 1s steps(1) infinite}
@keyframes av-caret{50%{opacity:0}}
.av-hero-pr{display:flex;align-items:center;gap:6px;margin-top:10px}
.av-hero-chip{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:9999px;background:rgba(255,255,255,.7);color:#1F2A44;font-size:13px;font-weight:500;white-space:nowrap}
.av-hero-chip.ic{width:32px;padding:0;justify-content:center}
.av-hero-send{margin-left:auto;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--glow);color:#fff;box-shadow:0 6px 16px color-mix(in srgb,var(--glow) 50%,transparent);transition:transform .3s var(--e)}
.av-hero-send:hover{transform:scale(1.06)}
.av-hero-cur{position:absolute;z-index:2;display:flex;align-items:flex-start;gap:2px;pointer-events:none;animation:av-cur 9s ease-in-out infinite var(--d,0s)}
.av-hero-cur span{margin-top:16px;padding:3px 8px;border-radius:6px;background:color-mix(in srgb,var(--glow) 70%,#0B1B3F);color:#fff;font-size:11.5px;font-weight:500;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.25)}
@keyframes av-cur{0%,100%{transform:translate(0,0)}30%{transform:translate(14px,-10px)}60%{transform:translate(-8px,8px)}}
.av-hero-stage{position:relative;z-index:1;max-width:1240px;margin:80px auto 0}
.av-hero-dash{position:relative}
.av-hero[data-w="md"]{padding-top:150px!important}
.av-hero[data-w="sm"]{padding-top:128px!important;padding-bottom:40px!important}
.av-hero[data-w="sm"] .av-hero-stage{margin-top:56px}
@media (max-width:700px){.av-hero:not([data-w]){padding-top:128px!important}}
.av-hero.nodash,.av-hero.nodash[data-w]{padding-bottom:170px!important}
.av-hero.nodash .av-hero-copy .av-display{font-size:clamp(42px,5.4cqi,80px)}
.av-hero.nodash[data-w="sm"]{padding-bottom:120px!important}
@container (max-width: 900px){.av-hero-cur{display:none}}
@container (max-width: 700px){.av-hero-pr .av-hero-chip:nth-child(n+3){display:none}.av-hero-badge{font-size:12.5px}}
${Se}
`),
      (Me = (() => {
        let e = 7,
          t = () => (e = (e * 9301 + 49297) % 233280) / 233280;
        return Array.from({ length: 64 }, (e, n) => ({
          x: t() * 100,
          y: t() * 100,
          b: n % 9 == 0,
          t: n % 3 == 0,
          d: t() * 3.4,
        }));
      })()),
      (Ne = [
        { x: 21, h: 180, d: 0 },
        { x: 33, h: 120, d: 1.6 },
        { x: 47, h: 90, d: 3.1 },
        { x: 58, h: 160, d: 0.8 },
        { x: 72, h: 220, d: 2.2 },
        { x: 84, h: 130, d: 4 },
      ]),
      (Pe = [
        { left: `-2%`, top: `34%`, d: 0 },
        { right: `-4%`, top: `50%`, d: 2.5, flip: !0 },
        { left: `6%`, top: `76%`, d: 4.2 },
      ]),
      (Fe = {}));
    for (let [e, t] of Object.entries(Ce)) {
      let n = /\n/.test(t) || (/,/.test(t) && t.length > 40);
      Fe[e] = {
        type: C.String,
        title: e.replace(/([A-Z])/g, ` $1`).replace(/^./, (e) => e.toUpperCase()),
        defaultValue: t,
        ...(n ? { displayTextArea: !0 } : {}),
        ...(Ee[e] ? { description: Ee[e] } : {}),
      };
    }
    S(Oe, {
      sectionId: { type: C.String, title: `Section ID`, defaultValue: `top` },
      badgeTag: { type: C.String, title: `Badge tag`, defaultValue: `NEW` },
      badge: { type: C.String, title: `Badge`, defaultValue: `Smarter finance operations with AI` },
      badgeLink: {
        type: C.String,
        title: `Badge link`,
        defaultValue: `#ai`,
        description: `Page path, #section or URL`,
      },
      title: {
        type: C.String,
        title: `Title`,
        displayTextArea: !0,
        defaultValue: `Your company's finances,
_finally under control._`,
        description: `\\n = line break · _text_ = italic · *text* = muted`,
      },
      description: {
        type: C.String,
        title: `Subtext`,
        displayTextArea: !0,
        defaultValue: `Manage spending, expenses, payments, and financial operations from one intelligent platform built for modern teams.`,
      },
      action: {
        type: C.Enum,
        title: `Action`,
        options: [`buttons`, `prompt`, `both`],
        optionTitles: [`Buttons`, `AI prompt bar`, `Both`],
        defaultValue: `buttons`,
      },
      primaryLabel: { type: C.String, title: `Primary`, defaultValue: `Get started →` },
      primaryLink: {
        type: C.String,
        title: `Primary link`,
        defaultValue: `#get-started`,
        description: `Page path, #section or URL`,
      },
      secondaryLabel: {
        type: C.String,
        title: `Secondary`,
        defaultValue: `See how it works`,
        hidden: (e) => e.action === `prompt`,
      },
      secondaryLink: {
        type: C.String,
        title: `Secondary link`,
        defaultValue: `#product`,
        description: `Page path, #section or URL`,
        hidden: (e) => e.action === `prompt`,
      },
      promptText: {
        type: C.String,
        title: `Prompt text`,
        defaultValue: `Ask Avvyren AI: “Show Q3 travel spend over budget”…`,
        hidden: (e) => e.action === `buttons`,
      },
      promptChips: {
        type: C.String,
        title: `Prompt chips`,
        defaultValue: `Avvyren AI, All accounts, Last 30 days, USD`,
        description: `Comma-separated`,
        hidden: (e) => e.action === `buttons`,
      },
      showCursors: { type: C.Boolean, title: `Cursors`, defaultValue: !0 },
      cursors: {
        type: C.String,
        title: `Cursor names`,
        displayTextArea: !0,
        defaultValue: `Sarah K. · Finance
jamie_ops`,
        description: `Up to 3, one per line`,
        hidden: (e) => !e.showCursors,
      },
      stars: { type: C.Boolean, title: `Stars`, defaultValue: !0 },
      beams: { type: C.Boolean, title: `Light beams`, defaultValue: !0 },
      glowColor: { type: C.Color, title: `Glow color`, defaultValue: `#0666EB` },
      showDashboard: {
        type: C.Boolean,
        title: `Dashboard`,
        defaultValue: !0,
        description: `Off = compact page hero (inner pages).`,
      },
      avatar: {
        type: C.ResponsiveImage,
        title: `Avatar`,
        description: `Dashboard profile photo (default: Unsplash).`,
        hidden: (e) => !e.showDashboard,
      },
      dashboard: {
        type: C.Object,
        title: `Dashboard data`,
        controls: Fe,
        hidden: (e) => !e.showDashboard,
      },
    });
  }))();
}
function Le(e) {
  let {
      showAnnouncement: t = !1,
      announcement: n = `Smarter finance operations with AI`,
      announcementTag: r = `New`,
      announcementLink: o = `#ai`,
      brand: l = `Avvyren`,
      logo: u,
      links: f = ``,
      loginLabel: p = `Log in`,
      loginLink: m = `#`,
      secondaryLabel: h = `Talk to sales`,
      secondaryLink: g = `#`,
      ctaLabel: _ = `Get started`,
      ctaLink: v = `#`,
      overDark: y = !0,
      style: b,
    } = e,
    [x, S] = a(!1),
    [C, w] = a(!1);
  d(() => {
    if (i === void 0) return;
    let e = () => S(i.scrollY > 8);
    return (
      e(),
      i.addEventListener(`scroll`, e, { passive: !0 }),
      () => i.removeEventListener(`scroll`, e)
    );
  }, []);
  let T = G(f).map((e) => {
      let [t, n] = W(e);
      return { label: t, href: n || `#` };
    }),
    ee = `av-nav${x ? ` scrolled` : ``}${C ? ` open` : ``}${y ? ` dark-top` : ``}`;
  return /*#__PURE__*/ c(E, {
    as: `header`,
    pad: !1,
    theme: `light`,
    css: Re,
    style: { ...b, background: `transparent` },
    className: ``,
    children: /*#__PURE__*/ s(`div`, {
      className: ee,
      children: [
        t &&
          n &&
          /*#__PURE__*/ c(`div`, {
            className: `av-ann`,
            children: /*#__PURE__*/ s(`a`, {
              href: o || `#`,
              className: `av-focus`,
              children: [
                r && /*#__PURE__*/ c(`b`, { children: r }),
                /*#__PURE__*/ c(`span`, { children: n.replace(/\s*→\s*$/, ``) }),
                /*#__PURE__*/ c(D, { name: `arrow-right`, size: 15 }),
              ],
            }),
          }),
        /*#__PURE__*/ s(`div`, {
          className: `av-bar`,
          children: [
            /*#__PURE__*/ s(`div`, {
              className: `av-wrap av-bar-in`,
              children: [
                /*#__PURE__*/ c(`span`, {
                  className: `av-nav-logo`,
                  children: /*#__PURE__*/ c(te, { name: l, image: u, color: `currentColor` }),
                }),
                /*#__PURE__*/ c(`nav`, {
                  className: `av-links`,
                  "aria-label": `Main`,
                  children: T.map((e, t) =>
                    /*#__PURE__*/ c(
                      `a`,
                      { href: e.href, className: `av-focus`, children: e.label },
                      t
                    )
                  ),
                }),
                /*#__PURE__*/ s(`div`, {
                  className: `av-act`,
                  children: [
                    p &&
                      /*#__PURE__*/ c(`a`, {
                        className: `av-login av-focus`,
                        href: m || `#`,
                        children: p,
                      }),
                    h &&
                      /*#__PURE__*/ c(`a`, {
                        className: `av-nav-sec av-focus`,
                        href: g || `#`,
                        children: h,
                      }),
                    /*#__PURE__*/ c(A, { label: _, href: v, size: `sm` }),
                    /*#__PURE__*/ c(`button`, {
                      className: `av-burger av-focus`,
                      "aria-label": C ? `Close menu` : `Open menu`,
                      "aria-expanded": C,
                      onClick: () => w(!C),
                      children: /*#__PURE__*/ c(D, { name: C ? `x` : `menu`, size: 20 }),
                    }),
                  ],
                }),
              ],
            }),
            /*#__PURE__*/ c(`div`, {
              className: `av-menu`,
              "aria-hidden": !C,
              children: /*#__PURE__*/ s(`div`, {
                className: `av-menu-in`,
                children: [
                  T.map((e, t) =>
                    /*#__PURE__*/ s(
                      `a`,
                      {
                        className: `l`,
                        href: e.href,
                        tabIndex: C ? 0 : -1,
                        onClick: () => w(!1),
                        children: [
                          e.label,
                          /*#__PURE__*/ c(D, { name: `chevron-right`, size: 18 }),
                        ],
                      },
                      t
                    )
                  ),
                  /*#__PURE__*/ s(`div`, {
                    className: `av-menu-btns`,
                    children: [
                      /*#__PURE__*/ c(A, { label: _, href: v }),
                      h && /*#__PURE__*/ c(A, { label: h, href: g, variant: `secondary` }),
                      p && /*#__PURE__*/ c(A, { label: p, href: m, variant: `ghost` }),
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
var Re;
function ze() {
  return (ze = e(() => {
    (n(),
      l(),
      u(),
      b(),
      Y(),
      (Re = `
.av-nav{position:relative;width:100%;background:transparent}
.av-ann{display:block;overflow:hidden;max-height:44px;background:${I.ink};color:#fff;transition:max-height .45s var(--e)}
.av-nav.scrolled .av-ann{max-height:0}
.av-ann a{display:flex;align-items:center;justify-content:center;gap:10px;height:44px;padding:0 16px;font-size:14px;font-weight:500;white-space:nowrap}
.av-ann a b{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:9999px;background:${I.blue};font-size:11.5px;font-weight:600;letter-spacing:.02em}
.av-ann a span{overflow:hidden;text-overflow:ellipsis;color:#E2E2E7}
.av-ann a svg{transition:translate .3s var(--e)}
.av-ann a:hover svg{translate:3px 0}
.av-ann a:hover span{color:#fff}
.av-bar{position:relative;transition:background-color .3s var(--e),box-shadow .3s var(--e)}
.av-nav.scrolled .av-bar,.av-nav.open .av-bar{background:rgba(255,255,255,.92);-webkit-backdrop-filter:saturate(180%) blur(16px);backdrop-filter:saturate(180%) blur(16px);box-shadow:0 1px 0 ${I.line}}
.av-bar-in{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;height:72px}
.av-links{display:flex;align-items:center;gap:2px}
.av-links a{display:inline-flex;align-items:center;height:40px;padding:0 14px;border-radius:9999px;font-family:${L};font-weight:500;font-size:15px;color:var(--nav-fg);transition:background-color .3s var(--e),color .3s var(--e)}
.av-links a:hover{background:var(--nav-hover)}
.av-act{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.av-nav-sec{display:inline-flex;align-items:center;height:40px;padding:0 18px;border-radius:9999px;font-family:${L};font-weight:500;font-size:15px;color:var(--nav-fg);background:var(--nav-hover);box-shadow:inset 0 0 0 1px var(--nav-line);transition:background-color .3s var(--e)}
.av-nav-sec:hover{background:var(--nav-hover2)}
.av-login{display:inline-flex;align-items:center;height:40px;padding:0 16px;border-radius:9999px;font-family:${L};font-weight:500;font-size:15px;color:var(--nav-fg);transition:background-color .3s var(--e)}
.av-login:hover{background:var(--nav-hover)}
.av-burger{display:none;width:40px;height:40px;border-radius:50%;place-items:center;color:var(--nav-fg);background:var(--nav-hover)}
.av-nav{--nav-fg:${I.text};--nav-hover:rgba(0,0,0,.05);--nav-hover2:rgba(0,0,0,.09);--nav-line:rgba(0,0,0,.06)}
.av-nav.dark-top:not(.scrolled):not(.open){--nav-fg:#fff;--nav-hover:rgba(255,255,255,.1);--nav-hover2:rgba(255,255,255,.18);--nav-line:rgba(255,255,255,.12)}
.av-nav.dark-top:not(.scrolled):not(.open) .av-nav-logo{color:#fff;--logo-fg:#000}
.av-nav.dark-top:not(.scrolled):not(.open) .av-btn-primary{background:#fff;color:#000}
.av-nav.dark-top:not(.scrolled):not(.open) .av-btn-primary:hover{background:#E2E2E7}
.av-nav-logo{display:inline-flex;color:${I.text}}
.av-menu{display:none}
@container (max-width: 960px){
  .av-links,.av-login,.av-act .av-btn,.av-nav-sec{display:none}
  .av-burger{display:grid}
  .av-bar-in{height:64px;grid-template-columns:1fr auto}
  .av-menu{display:block;overflow:hidden;max-height:0;background:#fff;transition:max-height .45s var(--e)}
  .av-nav.open .av-menu{max-height:calc(100vh - 64px)}
  .av-menu-in{display:flex;flex-direction:column;gap:4px;padding:8px 16px 24px}
  .av-menu-in>a.l{display:flex;align-items:center;justify-content:space-between;height:56px;font-family:${L};font-size:22px;font-weight:500;color:${I.text};border-bottom:1px solid ${I.line}}
  .av-menu-btns{display:grid;gap:10px;margin-top:16px}
  .av-menu-btns .av-btn{display:flex;width:100%}
  .av-ann a{font-size:13px}
}
`),
      S(Le, {
        showAnnouncement: {
          type: C.Boolean,
          title: `Announcement`,
          defaultValue: !1,
          description: `Top bar. The hero badge already carries the announcement.`,
        },
        announcementTag: {
          type: C.String,
          title: `Tag`,
          defaultValue: `New`,
          hidden: (e) => !e.showAnnouncement,
        },
        announcement: {
          type: C.String,
          title: `Message`,
          defaultValue: `Smarter finance operations with AI`,
          hidden: (e) => !e.showAnnouncement,
        },
        announcementLink: {
          type: C.Link,
          title: `Message link`,
          defaultValue: `#ai`,
          hidden: (e) => !e.showAnnouncement,
        },
        brand: { type: C.String, title: `Brand`, defaultValue: `Avvyren` },
        logo: { type: C.ResponsiveImage, title: `Logo image` },
        links: {
          type: C.String,
          title: `Links`,
          displayTextArea: !0,
          description: `One per line: Label | /link`,
          defaultValue: `Product | #product
Solutions | #solutions
AI | #ai
Customers | #customers
Integrations | #integrations`,
        },
        loginLabel: { type: C.String, title: `Login label`, defaultValue: `Log in` },
        loginLink: { type: C.Link, title: `Login link`, defaultValue: `#` },
        secondaryLabel: { type: C.String, title: `Second button`, defaultValue: `Talk to sales` },
        secondaryLink: { type: C.Link, title: `Second link`, defaultValue: `#` },
        ctaLabel: { type: C.String, title: `Button`, defaultValue: `Get started` },
        ctaLink: { type: C.Link, title: `Button link`, defaultValue: `#` },
        overDark: {
          type: C.Boolean,
          title: `Over dark hero`,
          defaultValue: !0,
          description: `White text until the page scrolls.`,
        },
      }));
  }))();
}
export {
  w as A,
  ne as C,
  Y as D,
  O as E,
  G as O,
  z as S,
  W as T,
  k as _,
  pe as a,
  E as b,
  de as c,
  V as d,
  H as f,
  D as g,
  F as h,
  Ie as i,
  oe as k,
  A as l,
  L as m,
  ze as n,
  ge as o,
  re as p,
  Oe as r,
  se as s,
  Le as t,
  N as u,
  P as v,
  M as w,
  I as x,
  j as y,
};
//# sourceMappingURL=Navbar.CrgqlQ_K.mjs.map

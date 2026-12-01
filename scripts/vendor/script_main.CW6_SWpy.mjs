import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as ee,
} from "./react.Dxe_2v0O.mjs";
import {
  B as b,
  D as x,
  E as S,
  F as C,
  H as te,
  I as w,
  L as T,
  M as E,
  O as D,
  P as O,
  R as k,
  Y as A,
  i as j,
  j as M,
  k as N,
  l as P,
  nt as F,
  o as I,
  q as L,
  s as R,
  tt as z,
  u as B,
} from "./framer.CJxa5uZ9.mjs";
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= w({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  (k({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    T(Y));
  let g = !X && G[e].abTestingParentId ? { ...G } : G;
  g !== G && O(g, e);
  let _ = G[e].page.preload(),
    v = G[e];
  if (m && u === void 0 && v.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let y = f(B, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: g,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: N(() => import(`./SitesNotFoundPage.js@1.4.JWpmmG6V.mjs`)),
      isReducedMotion: void 0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://yummy-english-254483.framer.app`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return N(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: te, useLocaleInfo: L, useRouter: A },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: ee,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !0,
      loadSnippetsModule: new R(
        () => import("./aohXcfCEH7eLshUz3Ru8hwERbjwVtxq5cCDnwgn579k.U1APg39v.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    b = f(I, { children: y }),
    x = f(P, { children: b, value: { routes: {} } });
  return (await _, x);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = O(G, r)));
    else {
      O(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = S(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await F({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let p = await f;
    e
      ? (z(`framer-rewrite-breakpoints`, () => {
          (C(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (E(), b(), v(t, p, { onRecoverableError: n }));
        }))
      : (await M(), _(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      D(),
      y(),
      u(),
      g(),
      (G = {
        augiA20Il: {
          elements: {},
          page: N(() => import("./OEWp17bR4Q1wGRVwwcTk8mkT0TcUunG_jlxsWpJx5d4.DWwVpZl7.mjs")),
          path: `/`,
        },
        gJpUUBqef: {
          elements: {},
          page: N(() => import("./Zg6dgUSEYkcRiOrEep9PYMNrvSaTewP_GZCA2HUj7MI.Jlvp2NvX.mjs")),
          path: `/product`,
        },
        ctjZrJLzY: {
          elements: {},
          page: N(() => import("./Ie5i5alSjYmf1U-mAdmP4gTKAR5ewXWD9BryIPTiYKU.x0wu2xRP.mjs")),
          path: `/solutions`,
        },
        zHtpT14bt: {
          elements: {},
          page: N(() => import("./wLr5to8EpngROHGYyAQ2u-6r5oJ6u1wGWlajOgyad3Q.4oZkAPyN.mjs")),
          path: `/pricing`,
        },
        Of4iPrqbF: {
          elements: {},
          page: N(() => import("./tsGvHLPBq2XeFTrf0ydjUSbn3SR4KJRinZg9qGwt8Bc.Cm-tfcBx.mjs")),
          path: `/about`,
        },
        PWyh7zBLK: {
          elements: {},
          page: N(() => import("./swLk9_JLkA4ROEgnHoC21-ZP_Yyz1syGsUil1iXVTBg.B1R89ARC.mjs")),
          path: `/dashboard`,
        },
      }),
      (K = [{ code: `en-US`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = {}),
      (J = void 0),
      (Y = `a43124e921a53b540f3968deb94c8cdcc9330a95f8a64fdd8e4837ca4ae5f5d2`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(j, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        x());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { H as getPageRoot };
//# sourceMappingURL=script_main.CW6_SWpy.mjs.map

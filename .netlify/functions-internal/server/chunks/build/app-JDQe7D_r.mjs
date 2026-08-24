import { createComponent, ssr, ssrHydrationKey, escape, isServer, getRequestEvent, delegateEvents } from 'solid-js/web';
import { f as fo } from '../nitro/nitro.mjs';
import { createSignal, onCleanup, children, createMemo, getOwner, sharedConfig, createRenderEffect, on, useContext, runWithOwner, createContext, untrack, Show, createRoot, startTransition, resetErrorBoundaries, batch, createComponent as createComponent$1 } from 'solid-js';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:async_hooks';
import 'vinxi/lib/invariant';
import 'vinxi/lib/path';
import 'node:url';
import 'solid-js/web/storage';
import 'vinxi/http';

function re() {
  let e = /* @__PURE__ */ new Set();
  function t(n) {
    return e.add(n), () => e.delete(n);
  }
  let r = false;
  function o(n, a) {
    if (r) return !(r = false);
    const s = { to: n, options: a, defaultPrevented: false, preventDefault: () => s.defaultPrevented = true };
    for (const i of e) i.listener({ ...s, from: i.location, retry: (h) => {
      h && (r = true), i.navigate(n, { ...a, resolve: false });
    } });
    return !s.defaultPrevented;
  }
  return { subscribe: t, confirm: o };
}
let M;
function H() {
  (!window.history.state || window.history.state._depth == null) && window.history.replaceState({ ...window.history.state, _depth: window.history.length - 1 }, ""), M = window.history.state._depth;
}
isServer || H();
function Fe(e) {
  return { ...e, _depth: window.history.state && window.history.state._depth };
}
function ke(e, t) {
  let r = false;
  return () => {
    const o = M;
    H();
    const n = o == null ? null : M - o;
    if (r) {
      r = false;
      return;
    }
    n && t(n) ? (r = true, window.history.go(-n)) : e();
  };
}
const qe = /^(?:[a-z0-9]+:)?\/\//i, _e = /^\/+|(\/)\/+$/g, oe = "http://sr";
function j(e, t = false) {
  const r = e.replace(_e, "$1");
  return r ? t || /^[?#]/.test(r) ? r : "/" + r : "";
}
function D(e, t, r) {
  if (qe.test(t)) return;
  const o = j(e), n = r && j(r);
  let a = "";
  return !n || t.startsWith("/") ? a = o : n.toLowerCase().indexOf(o.toLowerCase()) !== 0 ? a = o + n : a = n, (a || "/") + j(t, !a);
}
function je(e, t) {
  return j(e).replace(/\/*(\*.*)?$/g, "") + j(t);
}
function ae(e) {
  const t = {};
  return e.searchParams.forEach((r, o) => {
    o in t ? Array.isArray(t[o]) ? t[o].push(r) : t[o] = [t[o], r] : t[o] = r;
  }), t;
}
function Be(e, t, r) {
  const [o, n] = e.split("/*", 2), a = o.split("/").filter(Boolean), s = a.length;
  return (i) => {
    const h = i.split("/").filter(Boolean), c = h.length - s;
    if (c < 0 || c > 0 && n === void 0 && !t) return null;
    const d = { path: s ? "" : "/", params: {} }, y = (m) => r === void 0 ? void 0 : r[m];
    for (let m = 0; m < s; m++) {
      const g = a[m], b = g[0] === ":", u = b ? h[m] : h[m].toLowerCase(), l = b ? g.slice(1) : g.toLowerCase();
      if (b && K(u, y(l))) d.params[l] = u;
      else if (b || !K(u, l)) return null;
      d.path += `/${u}`;
    }
    if (n) {
      const m = c ? h.slice(-c).join("/") : "";
      if (K(m, y(n))) d.params[n] = m;
      else return null;
    }
    return d;
  };
}
function K(e, t) {
  const r = (o) => o === e;
  return t === void 0 ? true : typeof t == "string" ? r(t) : typeof t == "function" ? t(e) : Array.isArray(t) ? t.some(r) : t instanceof RegExp ? t.test(e) : false;
}
function Ie(e) {
  const [t, r] = e.pattern.split("/*", 2), o = t.split("/").filter(Boolean);
  return o.reduce((n, a) => n + (a.startsWith(":") ? 2 : 3), o.length - (r === void 0 ? 0 : 1));
}
function se(e) {
  const t = /* @__PURE__ */ new Map(), r = getOwner();
  return new Proxy({}, { get(o, n) {
    return t.has(n) || runWithOwner(r, () => t.set(n, createMemo(() => e()[n]))), t.get(n)();
  }, getOwnPropertyDescriptor() {
    return { enumerable: true, configurable: true };
  }, ownKeys() {
    return Reflect.ownKeys(e());
  }, has(o, n) {
    return n in e();
  } });
}
function ie(e) {
  let t = /(\/?\:[^\/]+)\?/.exec(e);
  if (!t) return [e];
  let r = e.slice(0, t.index), o = e.slice(t.index + t[0].length);
  const n = [r, r += t[1]];
  for (; t = /^(\/\:[^\/]+)\?/.exec(o); ) n.push(r += t[1]), o = o.slice(t[0].length);
  return ie(o).reduce((a, s) => [...a, ...n.map((i) => i + s)], []);
}
const We = 100, De = createContext(), ce = createContext();
function Te(e, t = "") {
  const { component: r, preload: o, load: n, children: a, info: s } = e, i = !a || Array.isArray(a) && !a.length, h = { key: e, component: r, preload: o || n, info: s };
  return ue(e.path).reduce((c, d) => {
    for (const y of ie(d)) {
      const m = je(t, y);
      let g = i ? m : m.split("/*", 1)[0];
      g = g.split("/").map((b) => b.startsWith(":") || b.startsWith("*") ? b : encodeURIComponent(b)).join("/"), c.push({ ...h, originalPath: d, pattern: g, matcher: Be(g, !i, e.matchFilters) });
    }
    return c;
  }, []);
}
function $e(e, t = 0) {
  return { routes: e, score: Ie(e[e.length - 1]) * 1e4 - t, matcher(r) {
    const o = [];
    for (let n = e.length - 1; n >= 0; n--) {
      const a = e[n], s = a.matcher(r);
      if (!s) return null;
      o.unshift({ ...s, route: a });
    }
    return o;
  } };
}
function ue(e) {
  return Array.isArray(e) ? e : [e];
}
function le(e, t = "", r = [], o = []) {
  const n = ue(e);
  for (let a = 0, s = n.length; a < s; a++) {
    const i = n[a];
    if (i && typeof i == "object") {
      i.hasOwnProperty("path") || (i.path = "");
      const h = Te(i, t);
      for (const c of h) {
        r.push(c);
        const d = Array.isArray(i.children) && i.children.length === 0;
        if (i.children && !d) le(i.children, c.pattern, r, o);
        else {
          const y = $e([...r], o.length);
          o.push(y);
        }
        r.pop();
      }
    }
  }
  return r.length ? o : o.sort((a, s) => s.score - a.score);
}
function B(e, t) {
  for (let r = 0, o = e.length; r < o; r++) {
    const n = e[r].matcher(t);
    if (n) return n;
  }
  return [];
}
function Ke(e, t, r) {
  const o = new URL(oe), n = createMemo((d) => {
    const y = e();
    try {
      return new URL(y, o);
    } catch {
      return console.error(`Invalid path ${y}`), d;
    }
  }, o, { equals: (d, y) => d.href === y.href }), a = createMemo(() => n().pathname), s = createMemo(() => n().search, true), i = createMemo(() => n().hash), h = () => "", c = on(s, () => ae(n()));
  return { get pathname() {
    return a();
  }, get search() {
    return s();
  }, get hash() {
    return i();
  }, get state() {
    return t();
  }, get key() {
    return h();
  }, query: r ? r(c) : se(c) };
}
let x;
function Me() {
  return x;
}
function Ne(e, t, r, o = {}) {
  const { signal: [n, a], utils: s = {} } = e, i = s.parsePath || ((f) => f), h = s.renderPath || ((f) => f), c = s.beforeLeave || re(), d = D("", o.base || "");
  if (d === void 0) throw new Error(`${d} is not a valid base path`);
  d && !n().value && a({ value: d, replace: true, scroll: false });
  const [y, m] = createSignal(false);
  let g;
  const b = (f, p) => {
    p.value === u() && p.state === v() || (g === void 0 && m(true), x = f, g = p, startTransition(() => {
      g === p && (l(g.value), w(g.state), resetErrorBoundaries(), isServer || E[1]((R) => R.filter((C) => C.pending)));
    }).finally(() => {
      g === p && batch(() => {
        x = void 0, f === "navigate" && pe(g), m(false), g = void 0;
      });
    }));
  }, [u, l] = createSignal(n().value), [v, w] = createSignal(n().state), A = Ke(u, v, s.queryWrapper), P = [], E = createSignal(isServer ? we() : []), q = createMemo(() => typeof o.transformUrl == "function" ? B(t(), o.transformUrl(A.pathname)) : B(t(), A.pathname)), z = () => {
    const f = q(), p = {};
    for (let R = 0; R < f.length; R++) Object.assign(p, f[R].params);
    return p;
  }, fe = s.paramsWrapper ? s.paramsWrapper(z, t) : se(z), V = { pattern: d, path: () => d, outlet: () => null, resolvePath(f) {
    return D(d, f);
  } };
  return createRenderEffect(on(n, (f) => b("native", f), { defer: true })), { base: V, location: A, params: fe, isRouting: y, renderPath: h, parsePath: i, navigatorFactory: me, matches: q, beforeLeave: c, preloadRoute: ge, singleFlight: o.singleFlight === void 0 ? true : o.singleFlight, submissions: E };
  function de(f, p, R) {
    untrack(() => {
      if (typeof p == "number") {
        p && (s.go ? s.go(p) : console.warn("Router integration does not support relative routing"));
        return;
      }
      const C = !p || p[0] === "?", { replace: I, resolve: O, scroll: W, state: U } = { replace: false, resolve: !C, scroll: true, ...R }, F = O ? f.resolvePath(p) : D(C && A.pathname || "", p);
      if (F === void 0) throw new Error(`Path '${p}' is not a routable path`);
      if (P.length >= We) throw new Error("Too many redirects");
      const J = u();
      if (F !== J || U !== v()) if (isServer) {
        const X = getRequestEvent();
        X && (X.response = { status: 302, headers: new Headers({ Location: F }) }), a({ value: F, replace: I, scroll: W, state: U });
      } else c.confirm(F, R) && (P.push({ value: J, replace: I, scroll: W, state: v() }), b("navigate", { value: F, state: U }));
    });
  }
  function me(f) {
    return f = f || useContext(ce) || V, (p, R) => de(f, p, R);
  }
  function pe(f) {
    const p = P[0];
    p && (a({ ...f, replace: p.replace, scroll: p.scroll }), P.length = 0);
  }
  function ge(f, p) {
    const R = B(t(), f.pathname), C = x;
    x = "preload";
    for (let I in R) {
      const { route: O, params: W } = R[I];
      O.component && O.component.preload && O.component.preload();
      const { preload: U } = O;
      p && U && runWithOwner(r(), () => U({ params: W, location: { pathname: f.pathname, search: f.search, hash: f.hash, query: ae(f), state: null, key: "" }, intent: "preload" }));
    }
    x = C;
  }
  function we() {
    const f = getRequestEvent();
    return f && f.router && f.router.submission ? [f.router.submission] : [];
  }
}
function He(e, t, r, o) {
  const { base: n, location: a, params: s } = e, { pattern: i, component: h, preload: c } = o().route, d = createMemo(() => o().path);
  h && h.preload && h.preload();
  const y = c ? c({ params: s, location: a, intent: x || "initial" }) : void 0;
  return { parent: t, pattern: i, path: d, outlet: () => h ? createComponent$1(h, { params: s, location: a, data: y, get children() {
    return r();
  } }) : r(), resolvePath(g) {
    return D(n.path(), g, d());
  } };
}
const he = (e) => (t) => {
  const { base: r } = t, o = children(() => t.children), n = createMemo(() => le(o(), t.base || ""));
  let a;
  const s = Ne(e, n, () => a, { base: r, singleFlight: t.singleFlight, transformUrl: t.transformUrl });
  return e.create && e.create(s), createComponent(De.Provider, { value: s, get children() {
    return createComponent(ze, { routerState: s, get root() {
      return t.root;
    }, get preload() {
      return t.rootPreload || t.rootLoad;
    }, get children() {
      return [(a = getOwner()) && null, createComponent(Ve, { routerState: s, get branches() {
        return n();
      } })];
    } });
  } });
};
function ze(e) {
  const t = e.routerState.location, r = e.routerState.params, o = createMemo(() => e.preload && untrack(() => {
    e.preload({ params: r, location: t, intent: Me() || "initial" });
  }));
  return createComponent(Show, { get when() {
    return e.root;
  }, keyed: true, get fallback() {
    return e.children;
  }, children: (n) => createComponent(n, { params: r, location: t, get data() {
    return o();
  }, get children() {
    return e.children;
  } }) });
}
function Ve(e) {
  if (isServer) {
    const n = getRequestEvent();
    if (n && n.router && n.router.dataOnly) {
      Je(n, e.routerState, e.branches);
      return;
    }
    n && ((n.router || (n.router = {})).matches || (n.router.matches = e.routerState.matches().map(({ route: a, path: s, params: i }) => ({ path: a.originalPath, pattern: a.pattern, match: s, params: i, info: a.info }))));
  }
  const t = [];
  let r;
  const o = createMemo(on(e.routerState.matches, (n, a, s) => {
    let i = a && n.length === a.length;
    const h = [];
    for (let c = 0, d = n.length; c < d; c++) {
      const y = a && a[c], m = n[c];
      s && y && m.route.key === y.route.key ? h[c] = s[c] : (i = false, t[c] && t[c](), createRoot((g) => {
        t[c] = g, h[c] = He(e.routerState, h[c - 1] || e.routerState.base, G(() => o()[c + 1]), () => {
          var _a;
          const b = e.routerState.matches();
          return (_a = b[c]) != null ? _a : b[0];
        });
      }));
    }
    return t.splice(n.length).forEach((c) => c()), s && i ? s : (r = h[0], h);
  }));
  return G(() => o() && r)();
}
const G = (e) => () => createComponent(Show, { get when() {
  return e();
}, keyed: true, children: (t) => createComponent(ce.Provider, { value: t, get children() {
  return t.outlet();
} }) });
function Je(e, t, r) {
  const o = new URL(e.request.url), n = B(r, new URL(e.router.previousUrl || e.request.url).pathname), a = B(r, o.pathname);
  for (let s = 0; s < a.length; s++) {
    (!n[s] || a[s].route !== n[s].route) && (e.router.dataOnly = true);
    const { route: i, params: h } = a[s];
    i.preload && i.preload({ params: h, location: t.location, intent: "preload" });
  }
}
function Xe([e, t], r, o) {
  return [e, o ? (n) => t(o(n)) : t];
}
function Ge(e) {
  let t = false;
  const r = (n) => typeof n == "string" ? { value: n } : n, o = Xe(createSignal(r(e.get()), { equals: (n, a) => n.value === a.value && n.state === a.state }), void 0, (n) => (!t && e.set(n), sharedConfig.registry && !sharedConfig.done && (sharedConfig.done = true), n));
  return e.init && onCleanup(e.init((n = e.get()) => {
    t = true, o[1](r(n)), t = false;
  })), he({ signal: o, create: e.create, utils: e.utils });
}
function Qe(e, t, r) {
  return e.addEventListener(t, r), () => e.removeEventListener(t, r);
}
function Ye(e, t) {
  const r = e && document.getElementById(e);
  r ? r.scrollIntoView() : t && window.scrollTo(0, 0);
}
function Ze(e) {
  const t = new URL(e);
  return t.pathname + t.search;
}
function et(e) {
  let t;
  const r = { value: e.url || (t = getRequestEvent()) && Ze(t.request.url) || "" };
  return he({ signal: [() => r, (o) => Object.assign(r, o)] })(e);
}
const tt = /* @__PURE__ */ new Map();
function nt(e = true, t = false, r = "/_server", o) {
  return (n) => {
    const a = n.base.path(), s = n.navigatorFactory(n.base);
    let i, h;
    function c(u) {
      return u.namespaceURI === "http://www.w3.org/2000/svg";
    }
    function d(u) {
      if (u.defaultPrevented || u.button !== 0 || u.metaKey || u.altKey || u.ctrlKey || u.shiftKey) return;
      const l = u.composedPath().find((q) => q instanceof Node && q.nodeName.toUpperCase() === "A");
      if (!l || t && !l.hasAttribute("link")) return;
      const v = c(l), w = v ? l.href.baseVal : l.href;
      if ((v ? l.target.baseVal : l.target) || !w && !l.hasAttribute("state")) return;
      const P = (l.getAttribute("rel") || "").split(/\s+/);
      if (l.hasAttribute("download") || P && P.includes("external")) return;
      const E = v ? new URL(w, document.baseURI) : new URL(w);
      if (!(E.origin !== window.location.origin || a && E.pathname && !E.pathname.toLowerCase().startsWith(a.toLowerCase()))) return [l, E];
    }
    function y(u) {
      const l = d(u);
      if (!l) return;
      const [v, w] = l, A = n.parsePath(w.pathname + w.search + w.hash), P = v.getAttribute("state");
      u.preventDefault(), s(A, { resolve: false, replace: v.hasAttribute("replace"), scroll: !v.hasAttribute("noscroll"), state: P ? JSON.parse(P) : void 0 });
    }
    function m(u) {
      const l = d(u);
      if (!l) return;
      const [v, w] = l;
      o && (w.pathname = o(w.pathname)), n.preloadRoute(w, v.getAttribute("preload") !== "false");
    }
    function g(u) {
      clearTimeout(i);
      const l = d(u);
      if (!l) return h = null;
      const [v, w] = l;
      h !== v && (o && (w.pathname = o(w.pathname)), i = setTimeout(() => {
        n.preloadRoute(w, v.getAttribute("preload") !== "false"), h = v;
      }, 20));
    }
    function b(u) {
      if (u.defaultPrevented) return;
      let l = u.submitter && u.submitter.hasAttribute("formaction") ? u.submitter.getAttribute("formaction") : u.target.getAttribute("action");
      if (!l) return;
      if (!l.startsWith("https://action/")) {
        const w = new URL(l, oe);
        if (l = n.parsePath(w.pathname + w.search), !l.startsWith(r)) return;
      }
      if (u.target.method.toUpperCase() !== "POST") throw new Error("Only POST forms are supported for Actions");
      const v = tt.get(l);
      if (v) {
        u.preventDefault();
        const w = new FormData(u.target, u.submitter);
        v.call({ r: n, f: u.target }, u.target.enctype === "multipart/form-data" ? w : new URLSearchParams(w));
      }
    }
    delegateEvents(["click", "submit"]), document.addEventListener("click", y), e && (document.addEventListener("mousemove", g, { passive: true }), document.addEventListener("focusin", m, { passive: true }), document.addEventListener("touchstart", m, { passive: true })), document.addEventListener("submit", b), onCleanup(() => {
      document.removeEventListener("click", y), e && (document.removeEventListener("mousemove", g), document.removeEventListener("focusin", m), document.removeEventListener("touchstart", m)), document.removeEventListener("submit", b);
    });
  };
}
function rt(e) {
  if (isServer) return et(e);
  const t = () => {
    const o = window.location.pathname.replace(/^\/+/, "/") + window.location.search, n = window.history.state && window.history.state._depth && Object.keys(window.history.state).length === 1 ? void 0 : window.history.state;
    return { value: o + window.location.hash, state: n };
  }, r = re();
  return Ge({ get: t, set({ value: o, replace: n, scroll: a, state: s }) {
    n ? window.history.replaceState(Fe(s), "", o) : window.history.pushState(s, "", o), Ye(decodeURIComponent(window.location.hash.slice(1)), a), H();
  }, init: (o) => Qe(window, "popstate", ke(o, (n) => {
    if (n) return !r.confirm(n);
    {
      const a = t();
      return !r.confirm(a.value, { state: a.state });
    }
  })), create: nt(e.preload, e.explicitLinks, e.actionBase, e.transformUrl), utils: { go: (o) => window.history.go(o), beforeLeave: r } })(e);
}
var ot = ["<div", ' class="vh-100 vw-100 overflow-hidden bg-paper-0 text-ink-0 font-sans">', "</div>"];
function ft() {
  return createComponent(rt, { root: (e) => ssr(ot, ssrHydrationKey(), escape(e.children)), get children() {
    return createComponent(fo, {});
  } });
}

export { ft as default };
//# sourceMappingURL=app-JDQe7D_r.mjs.map

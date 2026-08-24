import { ssr, ssrHydrationKey, escape, createComponent, ssrStyleProperty, ssrAttribute } from 'file:///data/valoric-solidstart/node_modules/.pnpm/solid-js@1.9.15/node_modules/solid-js/web/dist/server.js';
import { createSignal, onMount, For, Show, createMemo, batch } from 'file:///data/valoric-solidstart/node_modules/.pnpm/solid-js@1.9.15/node_modules/solid-js/dist/server.js';
import { nanoid } from 'file:///data/valoric-solidstart/node_modules/.pnpm/nanoid@5.1.16/node_modules/nanoid/index.js';

var H = ["<button", ' class="', '">', "</button>"], N = ["<div", ' class="chrome-row hairline-b" style="', '"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><div class="flex-1"></div><span class="chrome-btn crayon-alive">\u25CF Alive</span></div>'];
const j = (e) => {
  const t = (n) => ssr(H, ssrHydrationKey(), `chrome-btn ${e.mode === n.id ? "chrome-btn--active" : ""}`, escape(n.label));
  return ssr(N, ssrHydrationKey(), ssrStyleProperty("height:", "var(--toolbar-h)"), escape(createComponent(t, { id: "design", label: "Design" })), escape(createComponent(t, { id: "logic", label: "Logic" })), escape(createComponent(t, { id: "motion", label: "Motion" })));
}, A = (e) => e, L = (e) => e, k = (e) => e;
function _(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return (t >>> 0).toString(16).padStart(8, "0");
}
function V(e, t) {
  switch (t.kind) {
    case "add-node":
      return { ...e, nodes: [...e.nodes, t.node] };
    case "remove-node":
      return { ...e, nodes: e.nodes.filter((n) => n.id !== t.id) };
    case "set-prop":
      return { ...e, nodes: e.nodes.map((n) => n.id === t.id ? { ...n, [t.prop]: { ...n[t.prop], value: t.value } } : n) };
    case "add-wire":
      return { ...e, wires: [...e.wires, t.wire] };
    case "set-cell":
      return { ...e, cells: e.cells.map((n) => n.name === t.name ? { ...n, expr: t.expr } : n) };
    case "morph":
      return t.to;
  }
}
function O(e) {
  const t = { ...e, nodes: [...e.nodes].sort((n, i) => n.id.localeCompare(i.id)), wires: [...e.wires].sort((n, i) => `${n.from}:${n.slot}`.localeCompare(`${i.from}:${i.slot}`)), cells: [...e.cells].sort((n, i) => n.name.localeCompare(i.name)) };
  return JSON.stringify(t, Object.keys(t).sort());
}
const [a, T] = createSignal(F()), [C, B] = createSignal(J(a().id)), [w, K] = createSignal([]), [g, z] = createSignal(null);
function F() {
  return { id: L("doc_genesis"), name: "Untitled", nodes: [], wires: [], cells: [], schema: 1 };
}
function J(e) {
  const t = Date.now();
  return { id: k(nanoid(8)), parent: null, hash: _(""), ts: t };
}
function S(e) {
  const t = C(), n = V(a(), e), i = { id: nanoid(12), docId: n.id, parent: t.id, op: e, ts: Date.now(), hash: _(O(n)) };
  return batch(() => {
    T(n), K((b) => [...b, i]);
    const $ = { id: k(nanoid(8)), parent: t.id, hash: i.hash, ts: i.ts };
    B($);
  }), i;
}
const I = createMemo(() => a().nodes.length), R = createMemo(() => a().cells.length), U = createMemo(() => w().length);
function x(e) {
  var _a, _b, _c, _d;
  const t = { x: 0, y: 0, w: 100, h: 40 }, n = ($, b, D) => ({ name: $, type: "number", domain: D, value: b }), i = { id: A(nanoid(6)), kind: e.kind, x: n("x", (_a = e.x) != null ? _a : t.x, [0, 1440]), y: n("y", (_b = e.y) != null ? _b : t.y, [0, 900]), w: n("w", (_c = e.w) != null ? _c : t.w, [10, 1440]), h: n("h", (_d = e.h) != null ? _d : t.h, [10, 900]), ...e.txt ? { txt: e.txt } : {}, ...e.color ? { color: e.color } : {} };
  S({ kind: "add-node", node: i }), z(i.id);
}
function u(e, t, n) {
  S({ kind: "set-prop", id: e, prop: t, value: n });
}
var W = ["<div", ' class="', '" style="', '"><div class="node-label"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></div>"], q = ["<div", ' class="absolute inset-0 flex items-center justify-center"><div class="text-ink-30 text-xs font-mono">empty canvas \u2014 add nodes from the palette</div></div>'], E = ["<div", ' class="canvas-bg flex-1 relative overflow-auto"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
const G = (e) => {
  const t = createMemo(() => g() === e.node.id);
  return ssr(W, ssrHydrationKey(), `node ${t() ? "node--selected" : ""}`, ssrStyleProperty("left:", `${escape(e.node.x.value, true)}px`) + ssrStyleProperty(";top:", `${escape(e.node.y.value, true)}px`) + ssrStyleProperty(";width:", `${escape(e.node.w.value, true)}px`) + ssrStyleProperty(";height:", `${escape(e.node.h.value, true)}px`), escape(e.node.kind), e.node.txt ? `: ${escape(e.node.txt.value)}` : "");
}, Q = () => ssr(E, ssrHydrationKey(), escape(createComponent(For, { get each() {
  return a().nodes;
}, children: (e) => createComponent(G, { node: e }) })), escape(createComponent(Show, { get when() {
  return I() === 0;
}, get children() {
  return ssr(q, ssrHydrationKey());
} })));
var X = ["<div", ' class="chrome-panel w-full"><div class="chrome-row hairline-b font-medium">Parts</div><div class="flex flex-col p-1">', "</div></div>"], Y = ["<button", ' class="chrome-btn justify-start">', "</button>"];
const Z = [{ id: "stack", label: "Stack" }, { id: "text", label: "Text" }, { id: "img", label: "Image" }, { id: "btn", label: "Button" }, { id: "list", label: "List" }, { id: "input", label: "Input" }], ee = () => ssr(X, ssrHydrationKey(), escape(createComponent(For, { each: Z, children: (e) => ssr(Y, ssrHydrationKey(), escape(e.label)) })));
var te = ["<input", ' class="bg-transparent border-none outline-none text-xs flex-1 font-mono" type="number"', ">"], ne = ["<div", ' class="chrome-row hairline-b"><span class="w-8 text-ink-30 font-mono text-[10px]">', "</span><!--$-->", "<!--/--></div>"], le = ["<input", ' class="bg-transparent border-none outline-none text-xs flex-1 font-mono" type="text"', ">"], se = ["<div", ' class="chrome-panel w-full"><div class="chrome-row hairline-b font-medium">Inspector</div><!--$-->', "<!--/--></div>"], oe = ["<div", ' class="p-2 text-ink-30 text-[10px] font-mono">nothing selected</div>'], re = ["<div", ' class="flex flex-col"><div class="chrome-row hairline-b"><span class="font-mono text-[10px] crayon-grammar">', '</span><div class="flex-1"></div><button class="chrome-btn crayon-refusal">Delete</button></div><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div>"];
const v = (e) => ssr(ne, ssrHydrationKey(), escape(e.label), escape(createComponent(Show, { get when() {
  return e.type === "number";
}, get fallback() {
  return ssr(le, ssrHydrationKey(), ssrAttribute("value", escape(e.value, true), false));
}, get children() {
  return ssr(te, ssrHydrationKey(), ssrAttribute("value", escape(e.value, true), false));
} }))), ie = () => {
  const e = createMemo(() => {
    var _a;
    const t = g();
    return t ? (_a = a().nodes.find((n) => n.id === t)) != null ? _a : null : null;
  });
  return ssr(se, ssrHydrationKey(), escape(createComponent(Show, { get when() {
    return e();
  }, get fallback() {
    return ssr(oe, ssrHydrationKey());
  }, children: (t) => ssr(re, ssrHydrationKey(), escape(t().kind), escape(createComponent(v, { label: "x", get value() {
    return t().x.value;
  }, type: "number", onChange: (n) => u(t().id, "x", n) })), escape(createComponent(v, { label: "y", get value() {
    return t().y.value;
  }, type: "number", onChange: (n) => u(t().id, "y", n) })), escape(createComponent(v, { label: "w", get value() {
    return t().w.value;
  }, type: "number", onChange: (n) => u(t().id, "w", n) })), escape(createComponent(v, { label: "h", get value() {
    return t().h.value;
  }, type: "number", onChange: (n) => u(t().id, "h", n) })), escape(createComponent(Show, { get when() {
    return t().txt;
  }, get children() {
    return createComponent(v, { label: "txt", get value() {
      return t().txt.value;
    }, type: "string", onChange: (n) => u(t().id, "txt", n) });
  } }))) })));
};
var ae = ["<div", ' class="status-strip"><span>Valoric</span><span class="flex-1"></span><span class="status-value">', "</span></div>"];
const de = () => {
  const e = createMemo(() => `${I()} nodes \xB7 ${R()} cells \xB7 ${U()} events \xB7 head ${C().hash.slice(0, 6)}`);
  return ssr(ae, ssrHydrationKey(), escape(e()));
};
var ce = ["<div", ' class="flex flex-col vh-100 vw-100 overflow-hidden"><!--$-->', '<!--/--><div class="flex flex-1 overflow-hidden"><div class="w-[var(--panel-w)] flex flex-col hairline-r overflow-y-auto"><div class="chrome-panel m-1">', "</div><!--$-->", '<!--/--><div class="flex-1"></div></div><div class="flex-1 flex flex-col overflow-hidden">', '</div><div class="w-[var(--panel-w)] flex flex-col hairline-l overflow-y-auto"><!--$-->', '<!--/--><div class="flex-1"></div><!--$-->', "<!--/--></div></div><!--$-->", "<!--/--></div>"], ue = ["<div", ' class="p-2 text-ink-30 text-[10px] font-mono">no layers</div>'], ve = ["<div", ' class="chrome-panel w-full"><div class="chrome-row hairline-b font-medium">Layers</div><div class="flex flex-col p-1"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></div>"], me = ["<button", ' class="', '">', "</button>"], he = ["<div", ' class="p-2 text-ink-30 text-[10px] font-mono">ledger empty</div>'], xe = ["<div", ' class="chrome-panel w-full mb-1"><div class="chrome-row hairline-b font-medium">History</div><div class="flex flex-col p-1 max-h-32 overflow-y-auto"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></div>"], fe = ["<div", ' class="chrome-row font-mono text-[10px] text-ink-30">', "</div>"];
const pe = () => {
  const [e, t] = createSignal("design");
  return onMount(() => {
    a().nodes.length === 0 && (x({ kind: "stack", x: 80, y: 60, w: 320, h: 200 }), x({ kind: "text", x: 100, y: 90, w: 120, h: 32, txt: { name: "txt", type: "string", domain: [], value: "Hero Title" } }), x({ kind: "btn", x: 100, y: 140, w: 80, h: 32 }), x({ kind: "img", x: 240, y: 90, w: 120, h: 80 }));
  }), ssr(ce, ssrHydrationKey(), escape(createComponent(j, { get mode() {
    return e();
  }, onModeChange: t })), escape(createComponent($e, {})), escape(createComponent(ee, {})), escape(createComponent(Q, {})), escape(createComponent(ie, {})), escape(createComponent(be, {})), escape(createComponent(de, {})));
}, $e = () => ssr(ve, ssrHydrationKey(), escape(createComponent(For, { get each() {
  return a().nodes;
}, children: (e) => ssr(me, ssrHydrationKey(), `chrome-btn justify-start font-mono text-[10px] ${g() === e.id ? "chrome-btn--active" : ""}`, escape(e.kind)) })), escape(createComponent(Show, { get when() {
  return a().nodes.length === 0;
}, get children() {
  return ssr(ue, ssrHydrationKey());
} }))), be = () => ssr(xe, ssrHydrationKey(), escape(createComponent(For, { get each() {
  return w();
}, children: (e) => ssr(fe, ssrHydrationKey(), escape(e.op.kind)) })), escape(createComponent(Show, { get when() {
  return w().length === 0;
}, get children() {
  return ssr(he, ssrHydrationKey());
} })));
var we = ["<div", ' class="vh-100 vw-100 overflow-hidden bg-paper-0 text-ink-0 font-sans">', "</div>"];
function _e() {
  return ssr(we, ssrHydrationKey(), escape(createComponent(pe, {})));
}

export { _e as default };
//# sourceMappingURL=app-LPsrh7rD.mjs.map

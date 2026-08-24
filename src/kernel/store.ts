/** Reactive store — SolidJS bindings over the kernel. Client-safe (no native deps). */

import { createSignal, createMemo, batch } from "solid-js";
import { nanoid } from "nanoid";
import {
  type IrDoc,
  type SceneNode,
  type Op,
  type LedgerEvent,
  type Version,
  type DocId,
  nodeId,
  docId,
  versionId,
  type Param,
} from "./ir";
import { fnv1a, applyOp } from "./ledger";
import { canonicalize } from "./evaluator";

// ── Signals ─────────────────────────────────────────────────
const [doc, setDoc] = createSignal<IrDoc>(genesisDoc());
const [head, setHead] = createSignal<Version>(genesisVersion(doc().id));
const [history, setHistory] = createSignal<LedgerEvent[]>([]);
const [selected, setSelected] = createSignal<string | null>(null);

export { doc, head, history, selected, setSelected };

// ── Genesis ─────────────────────────────────────────────────
function genesisDoc(): IrDoc {
  return {
    id: docId("doc_genesis"),
    name: "Untitled",
    nodes: [],
    wires: [],
    cells: [],
    schema: 1,
  };
}

function genesisVersion(docIdVal: DocId): Version {
  const now = Date.now();
  return {
    id: versionId(nanoid(8)),
    parent: null,
    hash: fnv1a(""),
    ts: now,
  };
}

// ── Commit an op ────────────────────────────────────────────
export function commit(op: Op): LedgerEvent {
  const parent = head();
  const nextDoc = applyOp(doc(), op);
  const ev: LedgerEvent = {
    id: nanoid(12),
    docId: nextDoc.id,
    parent: parent.id,
    op,
    ts: Date.now(),
    hash: fnv1a(canonicalize(nextDoc)),
  };

  batch(() => {
    setDoc(nextDoc);
    setHistory((h) => [...h, ev]);
    const v: Version = {
      id: versionId(nanoid(8)),
      parent: parent.id,
      hash: ev.hash,
      ts: ev.ts,
    };
    setHead(v);
  });

  return ev;
}

// ── Derived ─────────────────────────────────────────────────
export const nodeCount = createMemo(() => doc().nodes.length);
export const cellCount = createMemo(() => doc().cells.length);
export const eventCount = createMemo(() => history().length);

// ── CRUD helpers ────────────────────────────────────────────
export function addNode(
  partial: Partial<SceneNode> & { kind: SceneNode["kind"] },
): void {
  const base = { x: 0, y: 0, w: 100, h: 40 };
  const numParam = (
    name: string,
    val: number,
    domain: readonly [number, number],
  ): Param<number> => ({ name, type: "number", domain, value: val });

  const node: SceneNode = {
    id: nodeId(nanoid(6)),
    kind: partial.kind,
    x: numParam("x", partial.x ?? base.x, [0, 1440]),
    y: numParam("y", partial.y ?? base.y, [0, 900]),
    w: numParam("w", partial.w ?? base.w, [10, 1440]),
    h: numParam("h", partial.h ?? base.h, [10, 900]),
    ...(partial.txt ? { txt: partial.txt } : {}),
    ...(partial.color ? { color: partial.color } : {}),
  };
  commit({ kind: "add-node", node });
  setSelected(node.id);
}

export function removeNode(id: string): void {
  commit({ kind: "remove-node", id });
  if (selected() === id) setSelected(null);
}

export function setProp(id: string, prop: string, value: unknown): void {
  commit({ kind: "set-prop", id, prop, value });
}

export function addCell(
  name: string,
  init: number | string | boolean,
  expr: string,
): void {
  commit({ kind: "set-cell", name, expr });
}

/** Ledger — append-only typed events. State = fold(ledger). */

import { docId, versionId, type DocId, type VersionId, type IrDoc } from "./ir";

export type Op =
  | { kind: "add-node"; node: IrDoc["nodes"][number] }
  | { kind: "remove-node"; id: string }
  | { kind: "set-prop"; id: string; prop: string; value: unknown }
  | { kind: "add-wire"; wire: IrDoc["wires"][number] }
  | { kind: "set-cell"; name: string; expr: string }
  | { kind: "morph"; from: IrDoc; to: IrDoc };

export interface LedgerEvent {
  readonly id: string;
  readonly docId: DocId;
  readonly parent: VersionId | null;
  readonly op: Op;
  readonly ts: number;
  readonly hash: string;
}

export interface Version {
  readonly id: VersionId;
  readonly parent: VersionId | null;
  readonly hash: string;
  readonly ts: number;
}

// ── Deterministic hash (FNV-1a over canonical JSON) ────────
export function fnv1a(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

// ── Pure fold ───────────────────────────────────────────────
export function applyOp(doc: IrDoc, op: Op): IrDoc {
  switch (op.kind) {
    case "add-node":
      return { ...doc, nodes: [...doc.nodes, op.node] };
    case "remove-node":
      return { ...doc, nodes: doc.nodes.filter((n) => n.id !== op.id) };
    case "set-prop":
      return {
        ...doc,
        nodes: doc.nodes.map((n) =>
          n.id === op.id
            ? { ...n, [op.prop]: { ...n[op.prop as keyof typeof n], value: op.value } }
            : n,
        ),
      };
    case "add-wire":
      return { ...doc, wires: [...doc.wires, op.wire] };
    case "set-cell":
      return {
        ...doc,
        cells: doc.cells.map((c) =>
          c.name === op.name ? { ...c, expr: op.expr } : c,
        ),
      };
    case "morph":
      return op.to;
  }
}

export function fold(events: readonly LedgerEvent[], base: IrDoc): IrDoc {
  return events.reduce((doc, ev) => applyOp(doc, ev.op), base);
}

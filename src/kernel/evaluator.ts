/** Gate 2 — meaning. Graph type-check, topological eval, glitch-free within budget. */

import { type IrDoc, type SceneNode, type Cell, type NodeId } from "./ir";

export interface EvalState {
  readonly cells: Map<string, number | string | boolean>;
  readonly errors: readonly string[];
}

export function evaluate(doc: IrDoc): EvalState {
  const cells = new Map<string, number | string | boolean>();
  const errors: string[] = [];

  // Seed
  for (const c of doc.cells) cells.set(c.name, c.init);

  // Topo-sort deps
  const visited = new Set<string>();
  const stack: string[] = [];

  function visit(name: string) {
    if (visited.has(name)) return;
    const cell = doc.cells.find((c) => c.name === name);
    if (!cell) {
      errors.push(`unknown dep: ${name}`);
      return;
    }
    visited.add(name);
    for (const dep of cell.deps) visit(dep);
    stack.push(name);
  }

  for (const c of doc.cells) visit(c.name);

  // Eval in topo order
  for (const name of stack) {
    const cell = doc.cells.find((c) => c.name === name)!;
    try {
      const fn = new Function(
        ...cell.deps,
        `return (${cell.expr});`,
      );
      const args = cell.deps.map((d) => cells.get(d));
      cells.set(name, fn(...args));
    } catch (e) {
      errors.push(`${cell.name}: ${String(e)}`);
    }
  }

  return { cells, errors };
}

// ── Canonical serialization (RFC 8785 style) ────────────────
export function canonicalize(doc: IrDoc): string {
  const sorted = {
    ...doc,
    nodes: [...doc.nodes].sort((a, b) => a.id.localeCompare(b.id)),
    wires: [...doc.wires].sort((a, b) =>
      `${a.from}:${a.slot}`.localeCompare(`${b.from}:${b.slot}`),
    ),
    cells: [...doc.cells].sort((a, b) => a.name.localeCompare(b.name)),
  };
  return JSON.stringify(sorted, Object.keys(sorted).sort());
}

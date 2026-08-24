/** Gate 1 — shape. Parse, don't validate; reject early with path-qualified errors. */

import { z } from "zod";
import { type IrDoc, type SceneNode, type Wire, type Cell, nodeId, docId } from "./ir";

const ParamSchema = z.union([
  z.object({
    name: z.string().min(1),
    type: z.literal("string"),
    domain: z.array(z.string()),
    value: z.string(),
  }),
  z.object({
    name: z.string().min(1),
    type: z.literal("number"),
    domain: z.tuple([z.number(), z.number()]),
    value: z.number(),
  }),
  z.object({
    name: z.string().min(1),
    type: z.literal("boolean"),
    domain: z.tuple([z.boolean(), z.boolean()]),
    value: z.boolean(),
  }),
  z.object({
    name: z.string().min(1),
    type: z.literal("color"),
    domain: z.array(z.string()),
    value: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  }),
]);

const NodeSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["stack", "text", "img", "btn", "list", "input"]),
  x: ParamSchema,
  y: ParamSchema,
  w: ParamSchema,
  h: ParamSchema,
  txt: ParamSchema.optional(),
  color: ParamSchema.optional(),
});

const WireSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  slot: z.string().min(1),
});

const CellSchema = z.object({
  name: z.string().min(1),
  init: z.union([z.number(), z.string(), z.boolean()]),
  deps: z.array(z.string()),
  expr: z.string().min(1),
});

export const IrDocSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  nodes: z.array(NodeSchema),
  wires: z.array(WireSchema),
  cells: z.array(CellSchema),
  schema: z.literal(1),
});

export type ParseResult =
  | { ok: true; doc: IrDoc }
  | { ok: false; errors: readonly string[] };

export function parseIrDoc(input: unknown): ParseResult {
  const r = IrDocSchema.safeParse(input);
  if (!r.success) {
    return {
      ok: false,
      errors: r.error.issues.map(
        (i) => `${i.path.join(".")}: ${i.message}`,
      ),
    };
  }
  const d = r.data;
  return {
    ok: true,
    doc: {
      id: docId(d.id),
      name: d.name,
      nodes: d.nodes.map((n) => ({ ...n, id: nodeId(n.id) })),
      wires: d.wires as Wire[],
      cells: d.cells as Cell[],
      schema: 1,
    },
  };
}

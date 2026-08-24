/** IR — the closed algebra. Apps are data, not code. */

// ── Closed enums ─────────────────────────────────────────────
export const NodeKind = ["stack", "text", "img", "btn", "list", "input"] as const;
export type NodeKind = (typeof NodeKind)[number];

export const ActionKind = ["set", "push", "remove", "toggle", "navigate"] as const;
export type ActionKind = (typeof ActionKind)[number];

export const EmitTarget = ["react", "vue", "svelte", "swift"] as const;
export type EmitTarget = (typeof EmitTarget)[number];

// ── Branded types ────────────────────────────────────────────
type Brand<T, B extends string> = T & { readonly __brand: B };
export type NodeId = Brand<string, "NodeId">;
export type DocId = Brand<string, "DocId">;
export type VersionId = Brand<string, "VersionId">;

export const nodeId = (id: string): NodeId => id as NodeId;
export const docId = (id: string): DocId => id as DocId;
export const versionId = (id: string): VersionId => id as VersionId;

// ── Parametric property ──────────────────────────────────────
export type Param<T> = {
  readonly name: string;
  readonly type: "string" | "number" | "boolean" | "color";
  readonly domain: readonly [number, number] | readonly string[];
  readonly value: T;
};

// ── Layout algebra ──────────────────────────────────────────
export type LayoutDir = "row" | "col";

export interface LayoutNode {
  readonly dir: LayoutDir;
  readonly gap: Param<number>;
  readonly children: readonly string[]; // NodeId[]
}

// ── Scene node ──────────────────────────────────────────────
export interface SceneNode {
  readonly id: NodeId;
  readonly kind: NodeKind;
  readonly x: Param<number>;
  readonly y: Param<number>;
  readonly w: Param<number>;
  readonly h: Param<number>;
  readonly txt?: Param<string>;
  readonly color?: Param<string>;
  readonly layout?: LayoutNode;
}

// ── Logic graph ─────────────────────────────────────────────
export interface Wire {
  readonly from: NodeId;
  readonly to: NodeId;
  readonly slot: string;
}

// ── Logic cell ──────────────────────────────────────────────
export interface Cell {
  readonly name: string;
  readonly init: number | string | boolean;
  readonly deps: readonly string[];
  readonly expr: string;
}

// ── Document ────────────────────────────────────────────────
export interface IrDoc {
  readonly id: DocId;
  readonly name: string;
  readonly nodes: readonly SceneNode[];
  readonly wires: readonly Wire[];
  readonly cells: readonly Cell[];
  readonly schema: 1;
}

// ── Motion tokens ───────────────────────────────────────────
export type Easing = "linear" | "ease-in" | "ease-out" | "spring";

export interface MotionToken {
  readonly easing: Easing;
  readonly duration: Param<number>; // ms
}

// ── Lexicon ─────────────────────────────────────────────────
export const LEXICON = [
  "stack",
  "text",
  "img",
  "btn",
  "list",
  "input",
  "set",
  "push",
  "remove",
  "toggle",
  "navigate",
  "hero",
  "feat",
  "price",
  "foot",
  "nav",
  "head",
  "body",
  "card",
  "row",
  "col",
  "gap",
  "grid",
] as const;

export type LexiconWord = (typeof LEXICON)[number];

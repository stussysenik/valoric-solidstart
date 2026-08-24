import { For, type VoidComponent, Show, createMemo } from "solid-js";
import { doc, selected, setProp, removeNode } from "~/kernel/store";
import type { SceneNode } from "~/kernel/ir";

const PropRow: VoidComponent<{
  readonly label: string;
  readonly value: number | string;
  readonly type: "number" | "string";
  readonly onChange: (v: number | string) => void;
}> = (props) => {
  return (
    <div class="chrome-row hairline-b">
      <span class="w-8 text-ink-30 font-mono text-[10px]">{props.label}</span>
      <Show
        when={props.type === "number"}
        fallback={
          <input
            class="bg-transparent border-none outline-none text-xs flex-1 font-mono"
            type="text"
            value={props.value as string}
            onInput={(e) => props.onChange(e.currentTarget.value)}
          />
        }
      >
        <input
          class="bg-transparent border-none outline-none text-xs flex-1 font-mono"
          type="number"
          value={props.value as number}
          onInput={(e) => props.onChange(Number(e.currentTarget.value))}
        />
      </Show>
    </div>
  );
};

const Inspector: VoidComponent = () => {
  const selNode = createMemo((): SceneNode | null => {
    const id = selected();
    if (!id) return null;
    return doc().nodes.find((n) => n.id === id) ?? null;
  });

  return (
    <div class="chrome-panel w-full">
      <div class="chrome-row hairline-b font-medium">Inspector</div>
      <Show
        when={selNode()}
        fallback={
          <div class="p-2 text-ink-30 text-[10px] font-mono">
            nothing selected
          </div>
        }
      >
        {(node) => (
          <div class="flex flex-col">
            <div class="chrome-row hairline-b">
              <span class="font-mono text-[10px] crayon-grammar">
                {node().kind}
              </span>
              <div class="flex-1" />
              <button
                class="chrome-btn crayon-refusal"
                onClick={() => removeNode(node().id)}
              >
                Delete
              </button>
            </div>
            <PropRow
              label="x"
              value={node().x.value}
              type="number"
              onChange={(v) => setProp(node().id, "x", v)}
            />
            <PropRow
              label="y"
              value={node().y.value}
              type="number"
              onChange={(v) => setProp(node().id, "y", v)}
            />
            <PropRow
              label="w"
              value={node().w.value}
              type="number"
              onChange={(v) => setProp(node().id, "w", v)}
            />
            <PropRow
              label="h"
              value={node().h.value}
              type="number"
              onChange={(v) => setProp(node().id, "h", v)}
            />
            <Show when={node().txt}>
              <PropRow
                label="txt"
                value={node().txt!.value}
                type="string"
                onChange={(v) => setProp(node().id, "txt", v)}
              />
            </Show>
          </div>
        )}
      </Show>
    </div>
  );
};

export default Inspector;

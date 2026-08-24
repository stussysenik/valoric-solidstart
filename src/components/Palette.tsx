import { For, type VoidComponent } from "solid-js";
import { addNode } from "~/kernel/store";
import type { Param } from "~/kernel/ir";

const KINDS = [
  { id: "stack", label: "Stack" },
  { id: "text", label: "Text" },
  { id: "img", label: "Image" },
  { id: "btn", label: "Button" },
  { id: "list", label: "List" },
  { id: "input", label: "Input" },
] as const;

function makeTxt(value: string): Param<string> {
  return { name: "txt", type: "string", domain: [] as string[], value };
}

const Palette: VoidComponent = () => {
  return (
    <div class="chrome-panel w-full">
      <div class="chrome-row hairline-b font-medium">Parts</div>
      <div class="flex flex-col p-1">
        <For each={KINDS}>
          {(kind) => (
            <button
              class="chrome-btn justify-start"
              onClick={() =>
                addNode({
                  kind: kind.id,
                  x: 40,
                  y: 40,
                  ...(kind.id === "text" ? { txt: makeTxt("Text") } : {}),
                })
              }
            >
              {kind.label}
            </button>
          )}
        </For>
      </div>
    </div>
  );
};

export default Palette;

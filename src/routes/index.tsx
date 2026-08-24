import { createSignal, onMount, For, Show, type VoidComponent } from "solid-js";
import Toolbar from "~/components/Toolbar";
import Canvas from "~/components/Canvas";
import Palette from "~/components/Palette";
import Inspector from "~/components/Inspector";
import StatusStrip from "~/components/StatusStrip";
import {
  doc,
  selected,
  setSelected,
  addNode,
  history,
  head,
  persistCurrent,
} from "~/kernel/store";

const Workbench: VoidComponent = () => {
  const [mode, setMode] = createSignal<"design" | "logic" | "motion">("design");

  onMount(() => {
    if (doc().nodes.length === 0) {
      addNode({ kind: "stack", x: 80, y: 60, w: 320, h: 200 });
      addNode({
        kind: "text",
        x: 100,
        y: 90,
        w: 120,
        h: 32,
        txt: {
          name: "txt",
          type: "string",
          domain: [] as never as readonly string[],
          value: "Hero Title",
        },
      });
      addNode({ kind: "btn", x: 100, y: 140, w: 80, h: 32 });
      addNode({ kind: "img", x: 240, y: 90, w: 120, h: 80 });
    }
  });

  return (
    <div class="flex flex-col vh-100 vw-100 overflow-hidden">
      <Toolbar mode={mode()} onModeChange={setMode} />

      <div class="flex flex-1 overflow-hidden">
        {/* Left: Layers + Palette */}
        <div class="w-[var(--panel-w)] flex flex-col hairline-r overflow-y-auto">
          <div class="chrome-panel m-1">
            <LayersPanel />
          </div>
          <Palette />
          <div class="flex-1" />
        </div>

        {/* Center: Canvas */}
        <div class="flex-1 flex flex-col overflow-hidden">
          <Canvas />
        </div>

        {/* Right: Inspector + History */}
        <div class="w-[var(--panel-w)] flex flex-col hairline-l overflow-y-auto">
          <Inspector />
          <div class="flex-1" />
          <HistoryPanel />
        </div>
      </div>

      <StatusStrip />
    </div>
  );
};

const LayersPanel: VoidComponent = () => {
  return (
    <div class="chrome-panel w-full">
      <div class="chrome-row hairline-b font-medium">Layers</div>
      <div class="flex flex-col p-1">
        <For each={doc().nodes}>
          {(node) => (
            <button
              class="chrome-btn justify-start font-mono text-[10px]"
              classList={{ "chrome-btn--active": selected() === node.id }}
              onClick={() => setSelected(node.id)}
            >
              {node.kind}
            </button>
          )}
        </For>
        <Show when={doc().nodes.length === 0}>
          <div class="p-2 text-ink-30 text-[10px] font-mono">no layers</div>
        </Show>
      </div>
    </div>
  );
};

const HistoryPanel: VoidComponent = () => {
  return (
    <div class="chrome-panel w-full mb-1">
      <div class="chrome-row hairline-b font-medium">History</div>
      <div class="flex flex-col p-1 max-h-32 overflow-y-auto">
        <For each={history()}>
          {(ev) => (
            <div class="chrome-row font-mono text-[10px] text-ink-30">
              {ev.op.kind}
            </div>
          )}
        </For>
        <Show when={history().length === 0}>
          <div class="p-2 text-ink-30 text-[10px] font-mono">
            ledger empty
          </div>
        </Show>
      </div>
    </div>
  );
};

export default Workbench;

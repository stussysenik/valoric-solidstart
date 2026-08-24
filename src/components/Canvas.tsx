import { For, type VoidComponent, Show, createMemo } from "solid-js";
import { doc, selected, nodeCount } from "~/kernel/store";
import { type SceneNode } from "~/kernel/ir";

const NodeView: VoidComponent<{ node: SceneNode }> = (props) => {
  const isSelected = createMemo(() => selected() === props.node.id);

  return (
    <div
      class="node"
      classList={{ "node--selected": isSelected() }}
      style={{
        left: `${props.node.x.value}px`,
        top: `${props.node.y.value}px`,
        width: `${props.node.w.value}px`,
        height: `${props.node.h.value}px`,
      }}
    >
      <div class="node-label">
        {props.node.kind}
        {props.node.txt ? `: ${props.node.txt.value}` : ""}
      </div>
    </div>
  );
};

const Canvas: VoidComponent = () => {
  return (
    <div class="canvas-bg flex-1 relative overflow-auto">
      <For each={doc().nodes}>{(node) => <NodeView node={node} />}</For>
      <Show when={nodeCount() === 0}>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-ink-30 text-xs font-mono">
            empty canvas — add nodes from the palette
          </div>
        </div>
      </Show>
    </div>
  );
};

export default Canvas;

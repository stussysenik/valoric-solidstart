import { type VoidComponent, createMemo } from "solid-js";
import { nodeCount, cellCount, eventCount, head } from "~/kernel/store";

const StatusStrip: VoidComponent = () => {
  const stats = createMemo(
    () =>
      `${nodeCount()} nodes · ${cellCount()} cells · ${eventCount()} events · head ${head().hash.slice(0, 6)}`,
  );

  return (
    <div class="status-strip">
      <span>Valoric</span>
      <span class="flex-1" />
      <span class="status-value">{stats()}</span>
    </div>
  );
};

export default StatusStrip;

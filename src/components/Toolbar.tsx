import { type VoidComponent } from "solid-js";

interface ToolbarProps {
  readonly mode: "design" | "logic" | "motion";
  readonly onModeChange: (mode: "design" | "logic" | "motion") => void;
}

const Toolbar: VoidComponent<ToolbarProps> = (props) => {
  const ModeBtn = (p: { id: "design" | "logic" | "motion"; label: string }) => (
    <button
      class="chrome-btn"
      classList={{ "chrome-btn--active": props.mode === p.id }}
      onClick={() => props.onModeChange(p.id)}
    >
      {p.label}
    </button>
  );

  return (
    <div class="chrome-row hairline-b" style={{ height: "var(--toolbar-h)" }}>
      <ModeBtn id="design" label="Design" />
      <ModeBtn id="logic" label="Logic" />
      <ModeBtn id="motion" label="Motion" />
      <div class="flex-1" />
      <span class="chrome-btn crayon-alive">● Alive</span>
    </div>
  );
};

export default Toolbar;

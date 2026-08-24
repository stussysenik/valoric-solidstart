import Workbench from "./routes/index";
import "tachyons/css/tachyons.min.css";
import "~/styles.css";

export default function App() {
  return (
    <div class="vh-100 vw-100 overflow-hidden bg-paper-0 text-ink-0 font-sans">
      <Workbench />
    </div>
  );
}

import { mount, StartClient } from "@solidjs/start/client";

export default function App() {
  return <StartClient />;
}

mount(() => <App />, document.getElementById("app")!);

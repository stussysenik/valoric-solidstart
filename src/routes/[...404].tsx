import { type VoidComponent } from "solid-js";

const NotFound: VoidComponent = () => (
  <div class="flex items-center justify-center vh-100">
    <div class="text-center">
      <div class="font-serif text-4xl mb-2">404</div>
      <div class="text-ink-30 text-xs">Page not found</div>
    </div>
  </div>
);

export default NotFound;

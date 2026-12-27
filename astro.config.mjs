// @ts-check
import { defineConfig } from "astro/config";

// Set `site` to your real domain once you deploy (used for absolute URLs).
export default defineConfig({
  // The resume used to live here.
  redirects: { "/resume": "/" },
});

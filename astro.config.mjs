import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://buildlittleworlds.github.io",
  base: "/hugging-face-hacking-rhetorical-forms",
  output: "static",
  build: {
    assets: "assets"
  }
});

import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  fonts: [{
    cssVariable: "--font-inconsolata",
    name: "Inconsolata",
    provider: fontProviders.fontsource(),
    styles: ["normal"],
    weights: ["400 700"],
  }]
});
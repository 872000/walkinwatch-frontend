// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })


// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// });


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),

      // 🔥 Force Vite to use the same React instance everywhere
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
    },

    // 🔥 Prevent Vite from bundling react twice
    dedupe: ["react", "react-dom"],
  },

  optimizeDeps: {
    // 🔥 Forces Vite to prebundle ONLY the canonical install
    include: ["react", "react-dom"],
    exclude: [],
  },

  build: {
    commonjsOptions: {
      // @walkinwatch/common is a linked (file:) CommonJS package whose
      // real path sits outside node_modules, so Rollup must be told to
      // run the CommonJS transform on it or named imports such as
      // WEBSOCKET_EVENT cannot be traced.
      include: [/walkinwatch-common/, /node_modules/],
    },
  },
});

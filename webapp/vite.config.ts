import fs from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

const tlsKey = "./artifacts/tls/localhost.key";
const tlsCert = "./artifacts/tls/localhost.crt";
const hasTls = fs.existsSync(tlsKey) && fs.existsSync(tlsCert);

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true
      },
      sass: {
        quietDeps: true
      }
    }
  },
  server: {
    host: "localhost",
    https: hasTls
      ? {
          key: fs.readFileSync(tlsKey),
          cert: fs.readFileSync(tlsCert)
        }
      : undefined,
    port: 5002,
    proxy: {
      "/api": {
        target: "https://localhost:5001",
        xfwd: true
      },
      "/security": {
        target: "https://localhost:5001",
        xfwd: true
      },
      "/signin-twitch": {
        target: "https://localhost:5001",
        xfwd: true
      }
    }
  },
  test: {
    environment: "jsdom"
  }
});

import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://localhost:5002/",
    specPattern: "tests/e2e/specs/**/*.js",
    supportFile: "tests/e2e/support/index.js",
    fixturesFolder: "tests/e2e/fixtures",
    screenshotsFolder: "tests/e2e/screenshots",
    videosFolder: "tests/e2e/videos"
  }
});

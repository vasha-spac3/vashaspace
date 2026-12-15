import { defineConfig } from "@playwright/test";
export default defineConfig({
  workers: 1,
  webServer: {
    command: "pnpm dev --port 5174 --strictPort",
    env:{VITE_PUBLIC_INDEXING:'false',VITE_BASE_PATH:'/'},
    url: "http://localhost:5174",
    reuseExistingServer: false,
    timeout: 60000,
  },
  testDir: "./tests",
  timeout: 60000,
  use: {
    reducedMotion: "reduce",
    baseURL: "http://localhost:5174",
    headless: true,
    launchOptions: {
      args: [
        "--enable-webgl",
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
      ],
    },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  reporter: "list",
});

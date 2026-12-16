import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    // document, window, localStorage 같은 브라우저 환경을 흉내 냅니다
    environment: "happy-dom",
    setupFiles: ["./test/setup.js"],
  },
});

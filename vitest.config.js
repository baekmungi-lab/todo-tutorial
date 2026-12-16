import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // jsconfig.json의 "@/*" 별칭과 같게 맞춤 (shadcn 컴포넌트가 @/lib/utils 등을 import)
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // document, window, localStorage 같은 브라우저 환경을 흉내 냅니다
    environment: "happy-dom",
    setupFiles: ["./test/setup.js"],
  },
});

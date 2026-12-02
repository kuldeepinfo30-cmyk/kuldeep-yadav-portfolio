import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["frontend/src/**/*.test.ts", "backend/**/*.test.ts"],
    environment: "node",
  },
});

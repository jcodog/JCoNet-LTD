import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  preview: {
    realtime: {
      allowedOrigins: ["https://jconet.co.uk", "https://www.jconet.co.uk", "http://localhost:3000"],
    },
  },
  functions: {
    highlights: { name: "Product highlights", source: "./src/functions/highlights.ts" },
  },
  buckets: { uploads: { access: "private" } },
});

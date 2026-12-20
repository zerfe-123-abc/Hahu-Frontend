import { defineConfig } from "orval";

export default defineConfig({
  hahuApi: {
    input: {
      target: "./openapi.json",
    },
    output: {
      mode: "tags-split",
      target: "./src/api/generated/endpoints",
      schemas: "./src/api/generated/models",
      client: "axios",
      httpClient: "axios",
      override: {
        mutator: {
          path: "./src/services/axiosInstance.js",
          name: "default",
        },
      },
    },
  },
});

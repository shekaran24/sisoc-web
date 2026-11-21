import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig } from "drizzle-kit";

const databasePath = process.env["DATABASE_PATH"] ?? "./data/sisoc.sqlite";
mkdirSync(dirname(resolve(databasePath)), { recursive: true });

export default defineConfig({
  dialect: "sqlite",
  schema: "./drizzle/schema.ts",
  out: "./drizzle/sqlite",
  dbCredentials: {
    url: databasePath,
  },
});

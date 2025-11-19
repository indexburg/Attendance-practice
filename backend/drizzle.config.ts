import { defineConfig } from "drizzle-kit";
import "dotenv/config"; // So Drizzle reads your .env automatically

export default defineConfig({
  schema: "./src/schema.ts",  // This points to your schema file
  out: "./drizzle",           // Migration output folder (created automatically)
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

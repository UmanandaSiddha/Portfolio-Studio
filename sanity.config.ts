import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

if (!projectId) {
  // eslint-disable-next-line no-console
  console.warn(
    "Missing SANITY_STUDIO_PROJECT_ID — set it in .env or sanity-studio/.env.local before running `sanity dev`.",
  );
}

export default defineConfig({
  name: "portfolio-cms",
  title: "Umananda Portfolio CMS",
  projectId: projectId ?? "missing-project-id",
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});

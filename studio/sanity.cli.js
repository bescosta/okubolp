import { defineCliConfig } from "sanity/cli";
export default defineCliConfig({
  api: { projectId: "SEU_PROJECT_ID", dataset: "production" },
  studioHost: "okubo-painel",
});

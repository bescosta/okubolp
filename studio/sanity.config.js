import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
export default defineConfig({
  name: "default",
  title: "Okubo – Painel",
  projectId: "jgjyjyib",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Conteúdo")
          .items([
            S.listItem()
              .title("Informações do site")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.documentTypeListItem("package").title("Pacotes"),
            S.documentTypeListItem("galleryItem").title("Galeria"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});

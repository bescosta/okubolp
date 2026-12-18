import { defineType, defineField } from "sanity";
const img = (name, title, desc) =>
  defineField({ name, title, type: "image", options: { hotspot: true }, description: desc });
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Informações do site",
  type: "document",
  fields: [
    defineField({ name: "tagline", title: "Frase do topo", type: "string" }),
    defineField({
      name: "heroFoto",
      title: "Foto de fundo do topo (horizontal, de preferência)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "sobre1", title: "Sobre mim – parágrafo 1", type: "text", rows: 4 }),
    defineField({ name: "sobre2", title: "Sobre mim – parágrafo 2", type: "text", rows: 4 }),
    defineField({
      name: "sobreFotos",
      title: "Fotos da seção Sobre (2)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (r) => r.max(2),
    }),
    defineField({
      name: "telefone",
      title: "Telefone (exibido)",
      type: "string",
      description: "Ex.: (18) 99101-7888",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp (só números, com 55)",
      type: "string",
      description: "Ex.: 5518991017788",
    }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "instagram", title: "Instagram (sem @)", type: "string" }),
    defineField({ name: "pagamentoAvista", title: "Pagamento à vista", type: "text", rows: 2 }),
    defineField({
      name: "pagamentoParcelado",
      title: "Pagamento parcelado",
      type: "text",
      rows: 2,
    }),
  ],
});
export const pacote = defineType({
  name: "package",
  title: "Pacotes",
  type: "document",
  fields: [
    defineField({
      name: "grupo",
      title: "Grupo",
      type: "string",
      options: {
        list: [
          { title: "Retratos & Lifestyle", value: "lifestyle" },
          { title: "Casamentos & Pré-wedding", value: "casamentos" },
        ],
        layout: "radio",
      },
      initialValue: "lifestyle",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "nome",
      title: "Nome do pacote",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "detalhes",
      title: "Detalhes (uma linha por item)",
      type: "text",
      rows: 3,
      description: "Ex.: 1 hora (Enter) 15 fotos finais, editadas profissionalmente.",
    }),
    defineField({
      name: "preco",
      title: "Preço (R$)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "aPartirDe",
      title: 'Mostrar "a partir de"',
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "destaque",
      title: 'Destacar como "Mais escolhido"',
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "pretoEBranco",
      title: "Foto em preto e branco",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "foto",
      title: "Foto do pacote",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "ordem", title: "Ordem de exibição", type: "number", initialValue: 10 }),
  ],
  preview: { select: { title: "nome", subtitle: "grupo", media: "foto" } },
});
export const galeria = defineType({
  name: "galleryItem",
  title: "Galeria",
  type: "document",
  fields: [
    defineField({
      name: "foto",
      title: "Foto",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categoria",
      title: "Sessão",
      type: "string",
      options: {
        list: [
          { title: "Retratos & Lifestyle", value: "ret" },
          { title: "Casais & Casamentos", value: "cas" },
          { title: "Still", value: "stl" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "alt", title: "Descrição da foto (acessibilidade)", type: "string" }),
    defineField({ name: "ordem", title: "Ordem de exibição", type: "number", initialValue: 10 }),
  ],
  preview: { select: { title: "alt", subtitle: "categoria", media: "foto" } },
});
export const schemaTypes = [siteSettings, pacote, galeria];

import { defineType, defineField } from "sanity";

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code block",
  type: "object",
  fields: [
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      options: {
        list: [
          { title: "Plain text", value: "text" },
          { title: "TypeScript", value: "typescript" },
          { title: "JavaScript", value: "javascript" },
          { title: "Python", value: "python" },
          { title: "SQL", value: "sql" },
          { title: "Bash / Shell", value: "bash" },
          { title: "JSON", value: "json" },
          { title: "YAML", value: "yaml" },
          { title: "Lua", value: "lua" },
          { title: "Rust", value: "rust" },
          { title: "Go", value: "go" },
        ],
      },
      initialValue: "text",
    }),
    defineField({
      name: "filename",
      title: "Filename (optional)",
      type: "string",
    }),
    defineField({
      name: "code",
      title: "Code",
      type: "text",
      rows: 10,
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { language: "language", filename: "filename", code: "code" },
    prepare({ language, filename, code }) {
      const firstLine = (code ?? "").split("\n", 1)[0] ?? "";
      return {
        title: filename || `code (${language ?? "text"})`,
        subtitle: firstLine.slice(0, 60),
      };
    },
  },
});

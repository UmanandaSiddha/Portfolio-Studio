import { defineType, defineField } from "sanity";

export const diaryEntry = defineType({
  name: "diaryEntry",
  title: "Diary Entry",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required().min(3).max(160),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "mood",
      title: "Mood",
      type: "string",
      options: {
        list: [
          { title: "Flow", value: "flow" },
          { title: "Content", value: "content" },
          { title: "Tired", value: "tired" },
          { title: "Frazzled", value: "frazzled" },
          { title: "Happy", value: "happy" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "moodLabel",
      title: "Mood label (display)",
      type: "string",
    }),
    defineField({
      name: "weather",
      title: "Weather",
      type: "string",
      description: "e.g. '28°C · overcast'",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "wins",
      title: "Wins",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "breaks",
      title: "Breakage",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "playing",
      title: "Playing",
      type: "object",
      fields: [
        { name: "track", type: "string", title: "Track" },
        { name: "artist", type: "string", title: "Artist" },
      ],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "URL",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", mood: "mood", date: "publishedAt" },
    prepare({ title, mood, date }) {
      const d = date ? new Date(date as string).toLocaleDateString() : "";
      return { title, subtitle: `${d} · ${mood ?? "—"}` };
    },
  },
});

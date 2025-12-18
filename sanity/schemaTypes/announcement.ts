import { defineField, defineType } from "sanity";

export const announcement = defineType({
  name: "announcement",
  title: "Pengumuman",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "date",
      title: "Tanggal",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Isi",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "isPinned",
      title: "Pin (tampil di atas)",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

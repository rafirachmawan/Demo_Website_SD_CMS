import { defineField, defineType } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Galeri",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Album",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "date",
      title: "Tanggal",
      type: "date",
    }),
    defineField({
      name: "images",
      title: "Foto-foto",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (r) => r.required().min(1),
    }),
  ],
});

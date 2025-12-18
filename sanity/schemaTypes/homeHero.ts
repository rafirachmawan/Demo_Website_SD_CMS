import { defineField, defineType } from "sanity";

export const homeHero = defineType({
  name: "homeHero",
  title: "Beranda - Hero",
  type: "document",
  fields: [
    defineField({
      name: "badgeText",
      title: "Teks Info (Badge)",
      type: "string",
      initialValue: "Tidak ada informasi penting saat ini.",
    }),
    defineField({
      name: "titleLine1",
      title: "Judul Baris 1",
      type: "string",
      initialValue: "Selamat Datang di",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleLine2",
      title: "Judul Baris 2",
      type: "string",
      initialValue: "SD Negeri",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleLine3",
      title: "Judul Baris 3",
      type: "string",
      initialValue: "Kedungrejo",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Sub Judul",
      type: "string",
      initialValue: "Beriman, Kreatif, Berprestasi, Berkarakter, dan Berbudaya",
    }),
    defineField({
      name: "images",
      title: "4 Foto Kolase",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (r) => r.required().min(4).max(4),
      description: "Wajib tepat 4 foto.",
    }),
  ],
});

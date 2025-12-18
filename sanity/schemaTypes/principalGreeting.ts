import { defineField, defineType } from "sanity";

export const principalGreeting = defineType({
  name: "principalGreeting",
  title: "Beranda - Sambutan Kepala Sekolah",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Section",
      type: "string",
      initialValue: "Sambutan Kepala Sekolah",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "name",
      title: "Nama Kepala Sekolah",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "position",
      title: "Jabatan (opsional)",
      type: "string",
      initialValue: "Kepala Sekolah",
    }),
    defineField({
      name: "photo",
      title: "Foto Kepala Sekolah",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "message",
      title: "Isi Sambutan",
      type: "array",
      of: [{ type: "block" }],
      validation: (r) => r.required(),
    }),
  ],
});

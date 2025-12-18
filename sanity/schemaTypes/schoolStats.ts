import { defineField, defineType } from "sanity";

export const schoolStats = defineType({
  name: "schoolStats",
  title: "Beranda - Statistik Sekolah",
  type: "document",
  fields: [
    defineField({
      name: "items",
      title: "Item Statistik (4 kotak)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "value",
              title: "Nilai (contoh: 63+ / 11 / A)",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "label",
              title: "Label (contoh: Siswa Aktif)",
              type: "string",
              validation: (r) => r.required(),
            }),
          ],
        },
      ],
      validation: (r) => r.required().min(4).max(4),
      description: "Wajib tepat 4 item.",
    }),
  ],
});

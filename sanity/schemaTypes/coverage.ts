import { defineType, defineField } from "sanity";

export const coverage = defineType({
  name: "coverage",
  title: "Geographic Coverage",
  type: "document",

  fields: [
    defineField({
      name: "province",
      title: "Province Name",
      type: "string",
      options: {
        list: [
          { title: "Sindh", value: "Sindh" },
          { title: "Balochistan", value: "Balochistan" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "districts",
      title: "Operational Districts",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
});

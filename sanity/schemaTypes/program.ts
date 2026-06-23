import { defineType, defineField } from "sanity";

export const program = defineType({
  name: "program",
  title: "Programs",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Program Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),

    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
    }),

    defineField({
      name: "longDescription",
      title: "Full Description",
      type: "text",
    }),

    defineField({
      name: "image",
      title: "Program Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Education", value: "education" },
          { title: "Women Empowerment", value: "women" },
          { title: "Health", value: "health" },
          { title: "Relief", value: "relief" },
          { title: "Community", value: "community" },
        ],
      },
    }),

    defineField({
      name: "active",
      title: "Is Active",
      type: "boolean",
      initialValue: true,
    }),
  ],
});
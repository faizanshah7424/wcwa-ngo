import { defineType, defineField } from "sanity";

export const gallery = defineType({
  name: "gallery",
  title: "Gallery Items",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Image Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Education", value: "Education" },
          { title: "Women Empowerment", value: "Women" },
          { title: "Health & Nutrition", value: "Health" },
          { title: "Humanitarian Relief", value: "Relief" },
          { title: "Community Development", value: "Community" },
          { title: "Climate Resilience", value: "Climate" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Gallery Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
});

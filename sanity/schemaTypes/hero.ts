import { defineType, defineField } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",

  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
    }),

    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "buttonOne",
      title: "Primary Button Text",
      type: "string",
    }),

    defineField({
      name: "buttonTwo",
      title: "Secondary Button Text",
      type: "string",
    }),
  ],
});
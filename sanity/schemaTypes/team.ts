import { defineType, defineField } from "sanity";

export const team = defineType({
  name: "team",
  title: "Team Members",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "role",
      title: "Role / Designation",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Profile Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "bio",
      title: "Brief Biography",
      type: "text",
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Low numbers will appear first in the leadership grid.",
      initialValue: 10,
    }),
  ],
});

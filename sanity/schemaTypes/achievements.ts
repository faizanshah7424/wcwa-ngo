import { defineType, defineField } from "sanity";

export const achievements = defineType({
  name: "achievements",
  title: "Achievements & Impact",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Impact Metric Label (e.g. Lives Impacted)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "number",
      title: "Impact Value",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "suffix",
      title: "Value Suffix (e.g. +)",
      type: "string",
      initialValue: "+",
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
});

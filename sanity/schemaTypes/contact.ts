import { defineType, defineField } from "sanity";

export const contact = defineType({
  name: "contact",
  title: "Contact Settings",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Contact Title / Headline",
      type: "string",
      initialValue: "Contact WCWA",
    }),

    defineField({
      name: "email",
      title: "Primary Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: "phone",
      title: "Primary Phone Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "workingHours",
      title: "Working Hours",
      type: "string",
      initialValue: "Mon - Fri | 9AM - 5PM",
    }),

    defineField({
      name: "mapUrl",
      title: "Google Map Embed Query URL",
      type: "text",
      description: "Simple query parameter or iframe source URL (e.g. 'Karachi,Pakistan').",
      initialValue: "Karachi,Pakistan",
    }),

    defineField({
      name: "regionalPresence",
      title: "Regional Office Locations",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Karachi",
        "Jacobabad",
        "Sukkur",
        "Larkana",
        "Hyderabad",
        "Quetta",
      ],
    }),
  ],
});

import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "WCWA NGO",
    }),

    defineField({
      name: "description",
      title: "Site Description (SEO)",
      type: "text",
      initialValue: "Women Children Welfare Association (WCWA) is dedicated to empowering marginalized communities in Pakistan.",
    }),

    defineField({
      name: "logo",
      title: "Website Logo",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "primaryEmail",
      title: "Primary Contact Email",
      type: "string",
    }),

    defineField({
      name: "primaryPhone",
      title: "Primary Contact Phone",
      type: "string",
    }),

    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "platform", type: "string", title: "Platform Name (e.g. Facebook)" },
            { name: "url", type: "string", title: "URL" },
          ],
        },
      ],
    }),
  ],
});

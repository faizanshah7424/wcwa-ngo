import { defineField, defineType } from "sanity";

export const volunteer = defineType({
  name: "volunteer",
  title: "Volunteer Applications",
  type: "document",

  fields: [
    defineField({
      name: "fullName",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "city",
      title: "City",
      type: "string",
    }),

    defineField({
      name: "interest",
      title: "Area of Interest",
      type: "string",
      options: {
        list: [
          { title: "Education", value: "education" },
          {
            title: "Women Empowerment",
            value: "women-empowerment",
          },
          {
            title: "Health & Nutrition",
            value: "health",
          },
          {
            title: "Community Support",
            value: "community",
          },
          {
            title: "Emergency Response",
            value: "emergency",
          },
        ],
      },
    }),

    defineField({
      name: "availability",
      title: "Availability",
      type: "string",
      options: {
        list: [
          {
            title: "Part Time",
            value: "part-time",
          },
          {
            title: "Full Time",
            value: "full-time",
          },
          {
            title: "Weekends",
            value: "weekends",
          },
        ],
      },
    }),

    defineField({
      name: "message",
      title: "Why do you want to volunteer?",
      type: "text",
    }),

    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: () =>
        new Date().toISOString(),
    }),
  ],
});
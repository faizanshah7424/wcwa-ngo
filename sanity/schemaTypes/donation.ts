import { defineType, defineField } from "sanity";

export const donation = defineType({
  name: "donation",
  title: "Donations",
  type: "document",

  fields: [
    defineField({
      name: "name",
      type: "string",
    }),
    defineField({
      name: "email",
      type: "string",
    }),
    defineField({
      name: "amount",
      type: "number",
    }),
    defineField({
      name: "stripeSessionId",
      type: "string",
    }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Paid", value: "paid" },
        ],
      },
    }),
    defineField({
      name: "createdAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
});
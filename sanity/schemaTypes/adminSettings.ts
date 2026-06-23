import { defineType, defineField } from "sanity";

export const adminSettings = defineType({
  name: "adminSettings",
  title: "Admin Settings",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Settings Label",
      type: "string",
      initialValue: "System Configuration",
    }),

    defineField({
      name: "allowRegistrations",
      title: "Allow Online Volunteer Registrations",
      type: "boolean",
      initialValue: true,
    }),

    defineField({
      name: "systemStatus",
      title: "System Status Banner",
      type: "string",
      initialValue: "All systems operational",
    }),
  ],
});

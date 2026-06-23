import { defineType, defineField } from "sanity";

export const about = defineType({
  name: "about",
  title: "About Section",
  type: "document",

  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Building Stronger Communities Across Pakistan",
    }),

    defineField({
      name: "heroDescription",
      title: "Hero Description",
      type: "text",
      validation: (Rule) => Rule.required(),
      initialValue: "Women Children Welfare Association (WCWA) is a humanitarian and non-profit organization committed to empowering marginalized communities through education, women empowerment, child protection, healthcare, livelihoods, humanitarian assistance, and climate resilience.",
    }),

    defineField({
      name: "title",
      title: "Story Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Since 2010, Creating Sustainable Impact",
    }),

    defineField({
      name: "highlightText",
      title: "Story Highlight Text",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Our Story",
    }),

    defineField({
      name: "descriptionOne",
      title: "Description One",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "descriptionTwo",
      title: "Description Two",
      type: "text",
    }),

    defineField({
      name: "image",
      title: "Story Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "keyFocusAreas",
      title: "Key Focus Areas",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Education & Literacy",
        "Women Empowerment",
        "Humanitarian Assistance",
        "Climate Resilience",
      ],
    }),

    defineField({
      name: "vision",
      title: "Vision",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "mission",
      title: "Mission",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "goal",
      title: "Goal",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
      initialValue: "Contact Us",
    }),

    defineField({
      name: "values",
      title: "Core Values",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Transparency",
        "Gender Equality",
        "Inclusiveness",
        "Community Participation",
        "Sustainability",
        "Innovation",
      ],
    }),

    defineField({
      name: "timeline",
      title: "Our Journey / Timeline",
      type: "array",
      of: [
        {
          type: "object",
          name: "milestone",
          title: "Milestone",
          fields: [
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Milestone Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Milestone Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),

    // CEO Specific Fields
    defineField({
      name: "ceoName",
      title: "CEO Full Name",
      type: "string",
      initialValue: "Abdul Rasheed Khoso",
    }),

    defineField({
      name: "ceoRole",
      title: "CEO Designation / Role",
      type: "string",
      initialValue: "Founder & Chief Executive Officer (CEO)",
    }),

    defineField({
      name: "ceoImage",
      title: "CEO Profile Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "ceoBio",
      title: "CEO Biography",
      type: "text",
    }),

    defineField({
      name: "ceoMessage",
      title: "CEO Message",
      type: "text",
    }),

    defineField({
      name: "ceoJourney",
      title: "CEO Journey / Timeline Summary",
      type: "text",
    }),

    defineField({
      name: "ceoStats",
      title: "CEO Section Stats",
      type: "array",
      of: [
        {
          type: "object",
          name: "ceoStat",
          title: "CEO Stat Card",
          fields: [
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "value", type: "string", title: "Value" }),
          ],
        },
      ],
      initialValue: [
        { label: "Years Leadership", value: "15+" },
        { label: "Lives Impacted", value: "10K+" },
        { label: "Community Service", value: "Since 2010" },
      ],
    }),
  ],
});

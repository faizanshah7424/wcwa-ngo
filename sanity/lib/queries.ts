import { groq } from "next-sanity";

// HERO SECTION QUERY
export const heroQuery = groq`
  *[_type == "hero"][0]{
    heroTitle,
    heroSubtitle,
    heroImage,
    buttonOne,
    buttonTwo
  }
`;

// ABOUT SECTION QUERY
export const aboutQuery = groq`
  *[_type == "about"][0]{
    heroTitle,
    heroDescription,
    title,
    highlightText,
    descriptionOne,
    descriptionTwo,
    image,
    keyFocusAreas,
    vision,
    mission,
    goal,
    buttonText,
    values,
    timeline[] {
      year,
      title,
      description
    },
    ceoName,
    ceoRole,
    ceoImage,
    ceoBio,
    ceoMessage,
    ceoJourney,
    ceoStats[] {
      label,
      value
    }
  }
`;

// ACTIVE PROGRAMS QUERY
export const programsQuery = groq`
  *[_type == "program" && active == true]{
    _id,
    title,
    "slug": slug.current,
    description,
    longDescription,
    image,
    category
  }
`;

// LEADERSHIP/TEAM MEMBER QUERY
export const teamQuery = groq`
  *[_type == "team"] | order(order asc, name asc){
    _id,
    name,
    role,
    image,
    bio
  }
`;

// GALLERY IMAGES QUERY
export const galleryQuery = groq`
  *[_type == "gallery"] | order(order asc, _createdAt desc){
    _id,
    title,
    category,
    image
  }
`;

// CONTACT INFO SETTINGS QUERY
export const contactQuery = groq`
  *[_type == "contact"][0]{
    title,
    email,
    phone,
    address,
    workingHours,
    mapUrl,
    regionalPresence
  }
`;

// SITE META & BRANDING SETTINGS QUERY
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    title,
    description,
    logo,
    primaryEmail,
    primaryPhone,
    socialLinks
  }
`;

// ACHIEVEMENTS/STATS QUERY
export const achievementsQuery = groq`
  *[_type == "achievements"] | order(order asc, title asc){
    _id,
    title,
    number,
    suffix
  }
`;

// GEOGRAPHIC COVERAGE QUERY
export const coverageQuery = groq`
  *[_type == "coverage"] | order(order asc, province asc){
    _id,
    province,
    districts,
    description
  }
`;
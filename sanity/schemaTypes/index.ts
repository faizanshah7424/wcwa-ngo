import { type SchemaTypeDefinition } from "sanity";

import { volunteer } from "./volunteer";
import { hero } from "./hero";
import { about } from "./about";
import { program } from "./program";
import { donation } from "./donation";
import { team } from "./team";
import { gallery } from "./gallery";
import { contact } from "./contact";
import { siteSettings } from "./siteSettings";
import { achievements } from "./achievements";
import { coverage } from "./coverage";
import { adminSettings } from "./adminSettings";

export const schema: {
  types: SchemaTypeDefinition[];
} = {
  types: [
    hero,
    about,
    program,
    donation,
    volunteer,
    team,
    gallery,
    contact,
    siteSettings,
    achievements,
    coverage,
    adminSettings,
  ],
};
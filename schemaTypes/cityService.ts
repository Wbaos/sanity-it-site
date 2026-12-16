import { defineField, defineType } from "sanity";

// City x service landing pages (pilot, Dec 2026).
//
// One document per city x service page (pilot: Davie, Pembroke Pines
// and Miramar x new sprinkler installation / new irrigation well).
// Like the `city` documents, one document carries both languages:
// plain fields for English and *Es twins for Spanish, and the website
// renders both from a single template (CityServiceTemplate).
//
// Sprinkler repair is NOT a cityService: the city page itself
// (/sprinkler-repair-{city}) is already the repair landing for its
// city, so a second repair document would compete with it. Only the
// two dedicated subpages per city live here.
//
// The URL pair for a document is registered in the website repo
// (lib/cityServicePages.ts): the English page lives at /{slug} and the
// Spanish twin at /es/{esSlug}.

const faqObject = {
  type: "object",
  fields: [
    defineField({ name: "q", type: "string", title: "Question" }),
    defineField({ name: "a", type: "text", title: "Answer", rows: 4 }),
  ],
};

const sectionObject = {
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string", title: "Heading (EN)" }),
    defineField({ name: "headingEs", type: "string", title: "Heading (ES)" }),
    defineField({ name: "intro", type: "text", title: "Intro (EN)", rows: 3 }),
    defineField({ name: "introEs", type: "text", title: "Intro (ES)", rows: 3 }),
    defineField({
      name: "items",
      type: "array",
      title: "Items (EN)",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "itemsEs",
      type: "array",
      title: "Items (ES)",
      of: [{ type: "string" }],
    }),
  ],
};

const galleryImage = {
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({ name: "alt", type: "string", title: "Alt (EN)" }),
    defineField({ name: "altEs", type: "string", title: "Alt (ES)" }),
    defineField({ name: "caption", type: "string", title: "Caption (EN)" }),
    defineField({ name: "captionEs", type: "string", title: "Caption (ES)" }),
  ],
};

export default defineType({
  name: "cityService",
  title: "City x Service Page",
  type: "document",

  fields: [
    defineField({
      name: "citySlug",
      title: "City Slug",
      type: "string",
      description: "Matches the slug of the parent city document, e.g. davie.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "cityName",
      title: "City Name",
      type: "string",
      description: "e.g. Davie, Pembroke Pines, Miramar.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "serviceKey",
      title: "Service Key",
      type: "string",
      description: "installation (new sprinkler system) or well (new irrigation well).",
      options: { list: ["installation", "well"] },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "English URL Segment",
      type: "slug",
      description:
        "Full English URL segment, e.g. sprinkler-installation-davie. The page lives at /{slug}. Must match lib/cityServicePages.ts in the website repo.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "esSlug",
      title: "Spanish URL Segment",
      type: "string",
      description:
        "Full Spanish URL segment, e.g. instalacion-de-sprinklers-davie. The page lives at /es/{esSlug}.",
      validation: (Rule) => Rule.required(),
    }),

    // HERO
    defineField({ name: "heroTitle1", type: "string", title: "Hero Title Line 1 (EN)" }),
    defineField({ name: "heroTitle1Es", type: "string", title: "Hero Title Line 1 (ES)" }),
    defineField({ name: "heroTitle2", type: "string", title: "Hero Title Line 2 (EN)" }),
    defineField({ name: "heroTitle2Es", type: "string", title: "Hero Title Line 2 (ES)" }),
    defineField({ name: "heroSubtitle", type: "text", title: "Hero Subtitle (EN)", rows: 3 }),
    defineField({ name: "heroSubtitleEs", type: "text", title: "Hero Subtitle (ES)", rows: 3 }),
    defineField({ name: "heroBadge", type: "string", title: "Hero Badge (EN)" }),
    defineField({ name: "heroBadgeEs", type: "string", title: "Hero Badge (ES)" }),
    defineField({ name: "heroImageAlt", type: "string", title: "Hero Image Alt (EN)" }),
    defineField({ name: "heroImageAltEs", type: "string", title: "Hero Image Alt (ES)" }),

    // INTRO
    defineField({ name: "seoIntroTitle", type: "string", title: "Intro Title (EN)" }),
    defineField({ name: "seoIntroTitleEs", type: "string", title: "Intro Title (ES)" }),
    defineField({
      name: "introP1",
      type: "text",
      title: "Intro (EN)",
      rows: 8,
      description: "Separate paragraphs with a blank line.",
    }),
    defineField({ name: "introP1Es", type: "text", title: "Intro (ES)", rows: 8 }),

    // CONTENT SECTIONS (local rules block, what the job includes, ...)
    defineField({
      name: "sections",
      type: "array",
      title: "Content Sections",
      of: [sectionObject],
    }),

    // FAQS
    defineField({
      name: "localFaqs",
      type: "array",
      title: "Local FAQs (EN)",
      of: [faqObject],
    }),
    defineField({
      name: "localFaqsEs",
      type: "array",
      title: "Local FAQs (ES)",
      of: [faqObject],
    }),

    // GALLERY — real photos taken in this city only, never another
    // city's photos and never the shared filler set.
    defineField({
      name: "gallery",
      type: "array",
      title: "Gallery (real photos from this city only)",
      of: [galleryImage],
    }),

    // META
    defineField({
      name: "metaTitle",
      type: "string",
      title: "Meta Title (EN)",
      description: "60 characters or fewer.",
    }),
    defineField({ name: "metaDescription", type: "text", title: "Meta Description (EN)", rows: 3 }),
    defineField({
      name: "metaTitleEs",
      type: "string",
      title: "Meta Title (ES)",
      description: "60 characters or fewer.",
    }),
    defineField({ name: "metaDescriptionEs", type: "text", title: "Meta Description (ES)", rows: 3 }),
  ],

  preview: {
    select: { title: "cityName", subtitle: "serviceKey" },
  },
});

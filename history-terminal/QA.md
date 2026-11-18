# Verification — 18 November 2026

Run from the repository root with Node.js 22 or newer:

```sh
npm run build
npm run check
npm test
```

## Current checks

- A clean build generates 10 chapters, 32 selected chronology milestones, and 20 selected reference sources. All build/syntax checks and four test files pass.
- Coverage checks retain all 28 original section/subheading mappings and all 705 archived bibliography records in the hosted and portable editions. Tests do not independently prove semantic completeness or historical priority.
- Numerical and reading tests cover the four experiment models, mounting, taking a gradient step without answering the optional prediction, search by location (including unaccented queries), unique identifiers, internal anchors, and portable code/font embedding.
- Deployment checks resolve HTML, CSS, and dynamic JavaScript asset references beneath both a site root and `/deep-learning-annotated/`.
- All nine original portrait files were downloaded and visually inspected. `content/portraits.json` records their source URLs and true dimensions. They are bundled with the hosted site and embedded in the portable HTML, alongside Liberation Mono and its license.
- Opening portraits use a consistent frame with `object-fit: contain`; chapter portraits retain their native aspect ratio. Fixed-height cover cropping has been removed across responsive breakpoints. Original image pixels are unchanged.

## Browser checks

Rendered and inspected the four open demos with the built scripts and styles in headless Chromium. The desktop previews used a 1440px viewport. Phone previews used 390px, with the convolution grid checked at 320px. These were focused demo previews. The full-page design checker could not complete in this environment.

## Editorial scope

The linked 2025 history is the content boundary. Independent later research sections, reference additions, and chronology records have been removed. Every article subsection maps to at least one original section, and chronology years do not exceed 2025. See [editorial scope notes](RESEARCH-NOTES.md) for retained clarifications and provenance. The website remains undeployed by this task.

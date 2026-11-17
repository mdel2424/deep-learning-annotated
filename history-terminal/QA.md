# Verification — 17 November 2026

Run from the repository root with Node.js 22 or newer:

```sh
npm run build
npm run check
npm test
```

## Current checks

- A clean build generates 13 chapters, 76 selected chronology milestones, and 66 selected reference sources. All build/syntax checks and four test files pass.
- Coverage checks retain all 28 original section/subheading mappings and all 705 archived bibliography records in the hosted and portable editions. Tests do not independently prove semantic completeness or historical priority.
- Numerical and reading tests cover the four experiment models, mounting, search, unique identifiers, internal anchors, and portable code/font embedding.
- Deployment checks resolve HTML, CSS, and dynamic JavaScript asset references beneath both a site root and `/deep-learning-annotated/`.
- All nine original portrait files were downloaded and visually inspected. `content/portraits.json` records their source URLs and true dimensions. They are bundled with the hosted site and embedded in the portable HTML, alongside Liberation Mono and its license.
- Opening portraits use a consistent frame with `object-fit: contain`; chapter portraits retain their native aspect ratio. Fixed-height cover cropping has been removed across responsive breakpoints. Original image pixels are unchanged.

## Browser limitation

The final automated desktop/mobile browser pass could not complete in this environment. Chromium repeatedly stalled during renderer startup or navigation, and the connected browser host was unavailable. No new responsive screenshot pass is claimed. Static checks, original-image inspection, and build/tests completed; a real browser layout review remains the verification limitation.

Earlier verification notes recorded a desktop/mobile pass before these final revisions. The design skill’s earlier gate also failed to execute child processes in its sandbox; neither record is presented as validation of the final layout.

## Research scope

Evidence was checked through 16 November 2026. See [RESEARCH-NOTES.md](RESEARCH-NOTES.md) for the 2015 framework, integrated primary research, publication/version distinctions, and the separation of documented capabilities from long-range scenarios. The website remains undeployed by this task.

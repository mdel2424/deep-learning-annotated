# Verification

Run from the repository root with Node.js 22 or newer:

```sh
npm run build
npm run check
npm test
```

- The build starts with a clean `dist/`, copies versioned assets from `src/`, generates the article, and exports a portable HTML edition.
- Syntax checks cover application, lab, model, data, motion, build, export, and development server scripts.
- Numerical tests cover finite-difference derivatives, stable and unstable learning updates, gradient products, attention normalization and masking, convolution behavior, and chronology references.
- Reading/export tests cover eleven chapters, nine original portrait references, unique IDs, internal anchors, four inline demos, chronology filtering, and embedded portable scripts and fonts.
- Coverage tests verify all 28 original main-section/subheading records, every historical subsection’s source mapping, and all 705 bibliography records and annotations in the static and portable editions. The editorial review is documented in `SOURCE-COVERAGE.md`; these tests do not independently prove semantic completeness or historical priority.
- Deployment tests check every local HTML, CSS, and JavaScript asset reference under both root and repository-subpath URLs. They also check that the artifact excludes development files and contains the static entry point and `.nojekyll` marker.

The reading unit tests use a minimal DOM adapter. They do not establish complete keyboard access or remote portrait availability. Historical portraits load from the original source website. No live GitHub Pages deployment is claimed by these local checks.

## Content audit and browser verification — 16 November 2026

The source-to-edition audit covers all 20 main discussion sections, the abstract, acknowledgments, substantive footnotes and subheadings, and the complete bibliography. The 705 bibliography records were compared with the downloaded source: all 137,666 non-whitespace characters of original reference/annotation text are retained. Editorial synthesis and historical interpretation still require human judgment; the section map makes those decisions reviewable.

A local Chromium 145 run served the production output beneath `/deep-learning-annotated/` and checked widths of 1440, 1024, 768, and 390 pixels. The article had no horizontal overflow. All four experiments mounted, chronology filtering worked, and the bibliography expanded with all 705 records. The portable edition retained the bibliography and a working attention experiment. No JavaScript exceptions or local asset HTTP errors occurred. Desktop and phone screenshots of the article and bibliography were inspected. This does not establish the availability of every external citation or portrait.

The existing scholarly reading layout is retained. The longer desktop contents list can scroll within the viewport, and the bibliography is a native, keyboard-operable details element with wrapping links.

The design skill's automated checker could not execute its child processes in the sandbox. Independent browser checks above completed outside that restriction. Its recorded result is:

`GATE: ERROR (copy-lint.mjs could not run (exit 1: spawnSync node EPERM); consistency.mjs gave no report (exit 2); check.mjs could not run (exit 2))`


## Monospace theme verification

The embedded Liberation Mono font is used throughout prose, headings, navigation, references, controls, and experiment text. Computed browser styles confirmed the shared monospace family. Production build, syntax checks, and all tests pass. Chromium checks at 1440, 1024, 768, and 390 pixels found no horizontal overflow; all four experiments, chronology filtering, bibliography expansion, and the portable export still work. Desktop/mobile typography screenshots were inspected. Remote portraits remain dependent on the original host and did not load in this browser environment.

# The Long History of Deep Learning

An annotated technical history of deep learning, researched through 16 November 2026, following the dated format and credit-assignment framework of the [2015 survey](https://arxiv.org/abs/1404.7828). Thirteen chapters cover all sections of the source essay, combining rewritten prose, nine historical portraits, source citations, four optional experiments, and a searchable chronology of 76 milestones.

## Run locally

Use Node.js 22 or newer (`nvm use` selects the project version). No dependencies or API keys are required.

```sh
npm run dev
```

Visit <http://localhost:5173>. The command builds the site before starting the server. After editing, restart it or run `npm run build` and refresh. Set `PORT` to change the port.

## Deploy to GitHub Pages

1. Commit the project and push it to the repository's `main` branch.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. Open the **GitHub Pages** workflow in the Actions tab. If the initial run preceded the settings change, rerun it or use **Run workflow** on `main`.

The [workflow](.github/workflows/pages.yml) builds, checks syntax, runs the tests, and publishes only `history-terminal/dist/`. Pull requests to `main` run the same checks without deploying. Later pushes to `main` deploy automatically. If you rename the default branch, update the workflow's branch filters and deployment conditions.

Asset paths are relative, so the same output works at `https://OWNER.github.io/REPOSITORY/`, a user site, or a custom domain. No base-path configuration is needed. This uses GitHub's [custom Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Edit and verify

- `history-terminal/chapters.cjs`: chapter text and portrait selection.
- `history-terminal/src/`: browser scripts, styles, chronology data, fonts, and artwork.
- `history-terminal/build-reading.cjs`: copies source assets into a clean `dist/` and generates the article.
- `history-terminal/export-standalone.cjs`: generates a portable HTML edition with embedded scripts, styles, and font.

```sh
npm run build
npm run check
npm test
```

Both `history-terminal/dist/` and `history-terminal/deep-learning-history.html` are generated and ignored by Git. Build before running tests. Open the generated portable HTML directly for local reading, or serve `dist/` using any static host. See [verification notes](history-terminal/QA.md) for coverage and limitations.

## Source coverage

The [coverage audit](history-terminal/SOURCE-COVERAGE.md) maps every original section and substantive subheading to the reading edition. It includes the technical history, footnotes, hardware and theoretical foundations, and the author’s speculative concluding perspective. All 705 original bibliography records and their annotations appear in an expandable appendix. Research updates are integrated by topic and cite primary papers. Long-range scenarios are labeled as hypotheses. See [research notes](history-terminal/RESEARCH-NOTES.md) for scope and provenance. The 76-item chronology remains a selected index.

## Attribution

Historical text is an attributed adaptation under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); image rights remain with their original sources. Portraits are bundled locally with source credits and retain their full image frames. The portable HTML embeds all nine portraits and Liberation Mono, so the reading edition and experiments also work offline. Font licensing is included in `history-terminal/src/assets/FONT-LICENSE.txt`.

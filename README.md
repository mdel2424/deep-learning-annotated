# The Long History of Deep Learning

A reading edition of [Annotated History of Modern AI and Deep Learning](https://people.idsia.ch/~juergen/deep-learning-history.html) by Jürgen Schmidhuber, version 3 (2025). Ten chapters reorganize its subjects into continuous prose with dated headings, nine historical portraits, four optional experiments, and a searchable chronology of 32 selected milestones.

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

The [coverage audit](history-terminal/SOURCE-COVERAGE.md) maps the original sections and substantive subheadings to the reading edition. The page follows the linked 2025 history, including its theory, hardware, and long-range perspective. The broad independent research expansion has been removed. Only brief explanatory clarifications supplement the source; forecasts remain labeled as hypotheses. All 705 original bibliography records and their annotations are preserved in an expandable appendix. See [editorial scope notes](history-terminal/RESEARCH-NOTES.md). The 32-item chronology is a selected index.

## Attribution

The opening byline credits Jürgen Schmidhuber as the original history’s author and identifies this page as an adapted reading edition. Historical text is an attributed adaptation under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); image rights remain with their original sources. Portraits are bundled locally with source credits and retain their full image frames. The portable HTML embeds all nine portraits and Liberation Mono, so the reading edition and experiments also work offline. Font licensing is included in `history-terminal/src/assets/FONT-LICENSE.txt`.

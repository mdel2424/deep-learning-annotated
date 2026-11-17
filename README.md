# The Long History of Deep Learning

Open the [reading edition](history-terminal/deep-learning-history.html), or run `npm run dev` and visit `http://localhost:5173`. No dependency installation or API key is needed.

A mostly black-and-white, reading-first reorganization of [Jürgen Schmidhuber’s annotated history](https://people.idsia.ch/~juergen/deep-learning-history.html). Seven chapters present continuous prose, with nine original historical portraits, source citations, four optional inline experiments, and a searchable chronology of 42 selected milestones. Recent research has its own final chapter.

The portrait images load directly from the original site and require an internet connection. Article text, navigation, embedded fonts, chronology, and numerical experiments work locally. The core historical text is an attributed adaptation under CC BY-NC-SA 4.0; image rights remain with their original sources.

## Editing

- `history-terminal/chapters.cjs`: long-form chapter text and image selection.
- `history-terminal/build-reading.cjs`: builds the static, fully readable HTML.
- `history-terminal/dist/style.css`: editorial layout and experiment styling.
- `history-terminal/dist/app.js`: chapter navigation, chronology search, and opening inline demos.
- `history-terminal/dist/reading-labs.js`: experiment UI; pure calculations are in `model.js`.
- `history-terminal/dist/data.js`: chronology and bibliography.

Run `npm run build` after changes to update the static article and portable HTML. The static hosting output is `history-terminal/dist/`.

Run `npm run check` and `npm test` for syntax, numerical-model, article-structure, search, and export checks. See [verification notes](history-terminal/QA.md). Browser rendering and live image loading could not be inspected in this environment. No live deployment is claimed.

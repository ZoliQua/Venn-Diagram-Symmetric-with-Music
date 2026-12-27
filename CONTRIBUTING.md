# Contributing

Corrections of a description or a source are as welcome as code. You can write in English or Hungarian.

## Report something

Open an [issue](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/issues). For a wrong origin, please add the source that shows the right one. Report security problems [privately](SECURITY.md).

## Change something

1. Fork the repository and create a branch from `develop`.
2. Install the tools as described in the [README](README.md#run-it-locally).
3. Make the change, with a test if it changes behaviour.
4. Run `ruff check src test`, `pytest`, `npm run lint`, `npm test` and `npm run e2e`.
5. Open a pull request against `develop` of this repository.

Texts of the app are in `app/js/i18n.js` and `content/diagrams.json`. Every text needs an English and a Hungarian version; if you speak only one of them, say so in the pull request.

## Add a diagram

1. Put the SVG into `models/`, one shape per set, with the ids `ShapeA`, `ShapeB` and so on.
2. Describe it in `content/diagrams.json`. New sources go into `content/references.json` with a DOI or a stable link.
3. Set `origin` to `verified` only if you have seen the diagram in the source. Otherwise use `partial` or `unverified`, and explain in `note` what is missing.
4. Run `python -m venn7.build_atlas` and commit the generated files too.

You must have the right to publish the drawing under the MIT licence. A diagram that is not a Venn diagram may be added as long as it is labelled as such; the check does that by itself.

## Deploy (maintainer)

The site is deployed by hand from a clone, because the sounds are stored with Git LFS and must be real files:

```bash
git lfs pull
head -c 40 app/sounds/bell/note_0.mp3 | grep -q git-lfs && echo "Stop: only LFS pointers"
vercel deploy --prod
```

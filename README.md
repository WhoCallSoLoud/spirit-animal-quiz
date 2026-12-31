# Spirit animal assay

A personality quiz: 32 questions (plus up to three tie-breakers) score eight behavioral traits and match you to one of 24 animals.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

`engine.js` holds the quiz data and scoring and has no page code, so it can be tested on its own (`require('./engine.js')` in Node).

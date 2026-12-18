# Moon Bakaya Hazarika personal website

This is a simple static website designed to be published as a GitHub Pages personal site.

## Files

- `index.html`: page structure
- `styles.css`: colors, layout, and responsive design
- `script.js`: renders the page content
- `site-data.js`: the easiest place to edit your text
- `.nojekyll`: tells GitHub Pages to serve the site as plain static files

## How to customize the text

Open `site-data.js` and edit these parts:

- `profile.role`: subtitle under your name
- `profile.summary`: research and background below your designation; use a blank line to start a new paragraph
- `profile.location`: location shown beneath your designation
- `customMessage.heading` and `customMessage.body`: the personal text block at the bottom of the right column
- `news`: short updates
- `researchHighlights`: featured research/project cards

For longer text, prefer backticks instead of quotes:

```js
summary: `This is a longer paragraph.
You can even split it across lines if you want.`
```

Example:

```js
customMessage: {
  heading: "What I am building right now",
  body: `I am currently interested in...
You can write multiple sentences here safely.`
}
```

If you want to add a new news item, copy one object in the `news` array and change the text:

```js
{
  date: "Jun 2026",
  text: "Started a new project on ..."
}
```

For `experience`, each entry has this shape:

```js
{
  title: "Role name",
  place: "University or company",
  date: "Jan 2026 - Present",
  details: `One or two sentences about the work.`
}
```

For `publications`, each entry is just one citation string:

```js
`Author 1, Author 2. Paper title. Venue, Year.`
```

## How to publish on GitHub Pages

GitHub Pages user sites must use a repository named exactly `<account>.github.io`.

Examples:

- If your GitHub username is `moonbakayahazarika`, the repository must be `moonbakayahazarika.github.io`, and the site URL will be `https://moonbakayahazarika.github.io/`.
- If your GitHub username is still `MoonBH-UoM`, the repository must be `MoonBH-UoM.github.io`, and the site URL will be `https://moonbh-uom.github.io/`.

### Recommended steps

1. On GitHub, create a new public repository with the exact required name for your GitHub username.
2. Upload all files from this folder to the root of that repository.
3. Commit and push to the `main` branch.
4. On GitHub, open the repository `Settings` page, then `Pages`.
5. Set the publishing source to `Deploy from a branch`, select branch `main`, and folder `/ (root)`.
6. Wait a few minutes, then visit the published site URL.

If the site does not appear immediately, GitHub notes that publishing can take up to 10 minutes after you push changes.

### Local git setup from this folder

If you want to publish from this exact folder, you can run:

```bash
git init -b main
git add .
git commit -m "Initial personal site"
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

Replace `<your-username>` with your actual GitHub username.

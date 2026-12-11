# Alish Christian Portfolio

A single-page portfolio built with Vite, React, and custom CSS. No backend is required.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Edit the content

All portfolio text, projects, experience, skills, social links, and mascot messages live in [`src/data/content.js`](src/data/content.js). Components read from that file, so everyday content edits do not require changing component code.

Only add facts or project links you can verify. Set unavailable profile URLs to a real URL when ready; the current content intentionally omits LinkedIn, Instagram, LeetCode, and per-project links because they were not present in the supplied resume.

## Photo and resume

- Add your portrait at `public/assets/img/profile.webp`. The portrait frame uses the included illustrated placeholder if that file is missing.
- Add your PDF at `public/assets/resume.pdf`. The Resume button already points there.

## Theme and accent

The dark and light palettes are CSS custom properties at the top of `src/styles.css`. Change `--accent` in both `:root` and `:root[data-theme='light']` to update the yellow accent consistently. Theme selection follows the browser preference on first visit, then persists in local storage.

## Mascot

Replace `public/assets/mascot/spritesheet.svg` with your own sprite asset and update `sprite`, `frameWidth`, `frameHeight`, `framesPerState`, or `fps` in `content.mascot`. For a PNG sprite sheet, preserve the horizontal frame strip used by the component and update the asset path. The mascot toggle and optional sound preference are remembered between visits; the mascot is hidden below 650px to keep small screens clear.

The mascot is original pixel art and uses CSS emotes for idle, walking, waving, flexing, shield throw, thinking, surprise, sleep, and salute states. Sound is muted by default.

## Deploy

The generated `dist/` folder is static and can be deployed to Vercel or Netlify by connecting the repository and using `npm run build` as the build command with `dist` as the output directory.

For GitHub Pages, configure the Vite `base` option in `vite.config.js` to match the repository path, then publish the `dist/` directory with GitHub Actions. If you use a custom domain or root deployment, the default base path is already suitable.

## Self-review

- Design: editorial grid, asymmetric hero, varied section layouts, matte palette, and restrained yellow emphasis.
- Content: resume-supplied experience, education, skills, achievements, and projects included; unknown links and claims remain unset.
- Mobile: responsive layouts down to 320px; mascot hidden on narrow screens.
- Contrast: dark text on yellow actions; light and dark theme variables use readable muted text and focus rings.
- Mascot: original sprite sheet, editable messages and config, persistent on/off and sound settings, reduced-motion handling.
- Performance: no heavy animation dependency, lazy browser defaults for below-fold content, and static build output. Lighthouse scores should be measured against the deployed URL.
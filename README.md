# For Her

An interactive love letter in the browser. Break a wax seal, then walk through animated 3D chapters: a universe of words, a lake of paper lanterns, one tree through four seasons (and a couple growing old on its bench), a rose in a glass dome, birds that draw a heart, the Earth at night saying "I love you" in thirty languages, a panda in a gift box, a heart you can hold, lilies, a Christmas tree, a night garden, a letter, and fireworks over water.

Plain static files. No build step, no server code. Everything is in `public/`.

## Run it locally

Open `public/index.html` in Chrome or Edge. Sound on. It works offline.

Jump to a chapter with `#n`, for example `index.html#8`. Arrow keys go forward and back.

## Deploy on Vercel

1. Import this repository at vercel.com/new.
2. Leave the framework as **Other**. `vercel.json` already sets the output directory to `public`.
3. Deploy.

Or from a terminal: `npx vercel --prod`

## Deploy on Cloudflare

**Workers (recommended):** `npx wrangler deploy`. `wrangler.jsonc` serves `public/` as static assets.

**Pages:** create a Pages project from this repository with no build command and `public` as the build output directory.

Both use `public/_headers` for caching and security headers.

## Photos

Her three photos are built into `public/config.js` and drawn as full-screen portraits made of words (chapters 1, 5 and 11). To change them, open `setup.html` from a local copy, pick new photos, and replace `public/config.js` with the file it saves.

## Phone

Works on phones in portrait and landscape: safe areas for notches, no pull-to-refresh or bounce mid-story, no double-tap zoom, lighter effects on small screens. Best in Chrome or Safari with sound on.

## Built with

[three.js](https://threejs.org). Earth textures: NASA Blue Marble and Black Marble, via the three.js examples.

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

This repository holds no photos on purpose, because it is public. To add photos for a private copy, put them next to `index.html` and list them in `config.js` (`photos` and `ascii`). Keep that copy off public repositories: anyone with the link can see whatever is deployed.

## Built with

[three.js](https://threejs.org). Earth textures: NASA Blue Marble and Black Marble, via the three.js examples.

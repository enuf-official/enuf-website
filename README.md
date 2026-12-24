# enuf

[enuf.cloud](https://enuf.cloud/) is the website of enuf, a mobile game studio. It includes game details, notices, the privacy policy, and the terms of service for Animal Defense in [English](https://enuf.cloud/animal-defense/) and [Korean](https://enuf.cloud/ko/animal-defense/).

## Run locally

Use Node.js 20 or later. No dependency installation is required.

```sh
npm run dev
```

Open [localhost:4173](http://localhost:4173/). Edit files in [site/](site/) and refresh the page to see changes. To use a different port, run `PORT=3000 npm run dev`.

## Update game notices

The website and in-game web view share [notice-data.js](site/assets/animal-defense-notices/notice-data.js). Keep the English and Korean versions together in each entry. Use UTC for publication dates (`YYYY-MM-DD`) and include the UTC time for deadlines in both languages.

Prepend each new notice with an integer `id` one higher than the last issued ID. Both languages share that ID. Never change or reuse a published ID, even after removing a notice. The build checks that IDs are positive and strictly descending in the source file.

Use **Copy link** in the detail dialog to share a notice in [English](https://enuf.cloud/animal-defense/notices/?id=2) or [Korean](https://enuf.cloud/ko/animal-defense/notices/?id=2).

Check the notice list, filters, direct links, and detail dialog in both languages with JavaScript enabled.

## Build and deploy

```sh
npm run build
npm run preview
```

The build copies `site/` into `dist/`. The preview server serves that copy. Rebuild after editing the source.

Each push to `main` runs the [GitHub Pages workflow](.github/workflows/deploy-pages.yml) and publishes `dist/`. In **Settings → Pages**, select **GitHub Actions** as the source, set the custom domain to `enuf.cloud`, and enable **Enforce HTTPS** when available.

## Assets

Game artwork remains subject to its original licenses. Do not redistribute it as standalone asset packs. The locally hosted Manrope font is distributed under the [SIL Open Font License](site/assets/manrope-OFL.txt).

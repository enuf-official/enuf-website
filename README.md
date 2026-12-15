# enuf

The English company website for **enuf**, a mobile game studio. It introduces the studio and its first game, **Animal Defense**, a mobile merge defense game in development for iOS and Android. The footer’s contact button opens an email to **support@enuf.cloud**.

## Local development

Requires Node.js 20 or newer. No dependency installation is needed.

```sh
npm run dev
```

Open http://localhost:4173. The server reads `site/` directly; refresh after editing.

```sh
npm run build
npm run preview
```

`build` copies the complete static website into `dist/`. It can be served by any static host. `PORT=3000 npm run dev` selects another local port.

## GitHub Pages deployment

The website is published at https://enuf.cloud using `.github/workflows/deploy-pages.yml`. Each push to `main` builds the site and deploys the contents of `dist/`.

One-time repository setup:

1. Open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Keep **Custom domain** set to `enuf.cloud`. Custom workflows use this repository setting; the root `CNAME` file alone does not configure the domain.
3. Commit and push the workflow and website changes to `main`.
4. Wait for **Actions → Deploy website to GitHub Pages** to succeed. The workflow can also be started with **Run workflow**.
5. Enable **Enforce HTTPS** in Pages settings when GitHub makes it available.

Publishing directly from `main / (root)` renders the README because the actual homepage is `site/index.html`. The workflow uploads `dist/index.html` as the root homepage instead. No dependency installation is required for the build.

## Files

- `site/index.html`: English content, navigation, metadata, and contact link.
- `site/animal-defense/index.html` and `site/ko/animal-defense/index.html`: English and Korean app details. Both use `site/animal-defense/game.css`. Keep descriptions independent of roster size and story length.
- `site/styles.css`: Responsive layout, locally hosted font, and reduced motion support.
- `site/main.js`: Copyright year and current navigation state.
- `site/assets/animal-defense-notices/notice-data.js`: Shared Korean and English notices for the website and in-game web view. Use UTC for publication dates (`YYYY-MM-DD`) and all deadlines in both languages. Keep both translations together and check game rules against `../d3/Docs/Gameplay/` and language options against `../d3/Docs/Development/Localization.md`.
- `site/assets/`: Game artwork and the Manrope font, with its OFL license.
- `.openai/hosting.json`: Sites identity and static output configuration.
- `.github/workflows/deploy-pages.yml`: Build and deploy `dist/` to GitHub Pages.

The website uses web-sized copies of the Animal Defense app icon from `../d3/Assets/Settings/AnimalDefense_AppIcon.png` and the Goofy Chicken, Moonlight Wolf, and Yuzu Bath Capybara illustrations from `../d3/Assets/Sprites/Boot/`. The roster, story, and challenge details come from `../d3/Docs/Gameplay/`. Game assets remain subject to their original licenses; do not redistribute them as standalone asset packs.

The app pages use web-sized copies of the localized headers from `../d3/app-store/` and Disco Buffalo from `../d3/Assets/Sprites/Units/disco_buffalo/`. The app descriptions follow `../d3/Docs/Development/AppStore.md`.

The website has no external font requests, analytics, or third-party runtime dependencies. The homepage, app details, policies, and email contact link work without JavaScript. The notice list, filters, and detail dialog require JavaScript.

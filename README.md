# Deploy a React app to GitHub Pages (Vite)

A tiny React portfolio for the Devlander tutorial. Click **Mobile** to filter two sample project cards down to one. Everything the app needs is bundled into the page; no API, accounts, or environment variables are needed to run it locally.

## Run it

Use Node.js 24. From the folder containing `package.json`:

```sh
npm ci
npm run dev
```

Open the **Local** URL Vite prints. To generate the production files, run `npm run build`; the output goes in `dist/`.

## Rehearse the blank page without deploying

This repo starts with the fix applied. For the before-and-after shot:

1. In `vite.config.js`, change `base: '/portfolio/'` to `base: '/'`.
2. Run `npm run rehearse`. Open **http://127.0.0.1:4173/portfolio/** (include the path). In DevTools → **Network**, reload and select the JavaScript request. The HTML returns **200**, but `/assets/index-….js` returns **404**. React never mounts.
3. Stop the server (Ctrl+C). Restore `base: '/portfolio/'` and run `npm run rehearse` again. Reload the **same URL**. The JavaScript now comes from `/portfolio/assets/index-….js` and returns **200**. Click **Mobile**: only *Offline field notes* remains.

The rehearsal builds the app under `.rehearsal/portfolio/` and serves its parent as the web root. This keeps the hosting path fixed while you change the asset URLs. For a different repo name, update both `base` and the folder name in the optional `rehearse` script.

## Deploy to GitHub Pages

1. Create a public repo named **portfolio**. Commit the contents of this folder to its `main` branch. The repo root should contain `package.json` and `.github/workflows/deploy.yml`; don't upload the outer folder or the zip itself.
2. In the repo, select **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push a change to `main`, or open **Actions → Deploy portfolio to Pages → Run workflow** and select `main`. The workflow installs from the lockfile, builds, and publishes `dist/`.
4. Open the URL in the completed deployment: `https://<owner>.github.io/portfolio/`. Click **Mobile** to check that React loaded.

The `base` setting matches the public URL **path**. A project at `/<repo>/` uses `base: '/<repo>/'`; a site served at the domain root uses `base: '/'`. If the HTML itself returns 404, first check the URL, Pages settings, and deployment status. This demo diagnoses a different symptom: the HTML loads but its JavaScript doesn't.

## Files to open on camera

| File | What to show |
| --- | --- |
| `src/App.jsx` | The project list and the filter that proves React mounted. |
| `vite.config.js` | One line changes the URL of the built assets. |
| `.github/workflows/deploy.yml` | A push to `main` builds the app and publishes only `dist/`. |

[Vite: GitHub Pages deployment](https://vite.dev/guide/static-deploy.html#github-pages) · [GitHub: how Pages project URLs work](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#types-of-github-pages-sites)

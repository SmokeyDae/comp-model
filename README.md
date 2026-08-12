# Comp Model

A sales compensation calculator for AE and BDR/SDR plans. Enter base, OTE, quota
and accelerators; see what you'd actually earn at any level of attainment.

Single static page, zero npm dependencies, one small Node server so Railway can
run it.

## Files

| File           | Purpose                                                       |
|----------------|---------------------------------------------------------------|
| `index.html`   | The whole app — markup, styles, and logic in one file          |
| `server.js`    | ~40-line static file server, binds `process.env.PORT`          |
| `package.json` | Tells Railway this is a Node service and how to start it       |

## Run it locally

```bash
node server.js
# open http://localhost:3000
```

Or just open `index.html` directly in a browser — the server only exists for hosting.

## Deploy to Railway

### From GitHub (recommended)

1. Push this folder to a new GitHub repo.
2. In Railway, open your existing project → **New** → **GitHub Repo** → pick the repo.
   (Adding it as a service inside your current project keeps it on the same bill.
   A separate project works too.)
3. Railway detects Node from `package.json`, installs (nothing to install), and
   runs `npm start`. No build command or environment variables needed.
4. Go to the service → **Settings** → **Networking** → **Generate Domain**.
   Pick port **8080** if it asks; the server reads `PORT` either way.
5. Open the `*.up.railway.app` URL. That link is public — anyone can use it.

Every push to the default branch redeploys automatically.

### From the CLI

```bash
npm i -g @railway/cli
railway login
railway link          # choose the existing project, create a new service
railway up            # uploads and deploys this directory
railway domain        # generates the public URL
```

### Custom domain

Service → **Settings** → **Networking** → **Custom Domain**. Railway gives you a
CNAME target; add it at your registrar. TLS is issued automatically.

## Notes

- Shareable state lives in the URL hash, so links work without a database.
  Nothing is stored server-side and no data leaves the browser.
- If the page ever 404s on a subpath, the server falls back to `index.html`.

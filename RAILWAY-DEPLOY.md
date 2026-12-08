# Deploying to Railway

1. In Railway: **New Project → Deploy from GitHub repo**, then pick this repository.
2. Railway detects Node from `package.json` and runs `npm start` (`node server.js`). There is nothing to install: the server has no dependencies.
3. Optional: in **Variables**, add `VENICE_API_KEY` so visitors can use the AI mentor and visuals without bringing their own key. See README.md for model and limit variables.
4. Health check: `GET /api/health` (already set in `railway.json`).

Verify after deploy:

```bash
curl https://<your-app>.up.railway.app/api/status
```

`serverKey: true` means the shared key is active. `cached` lists bias ids with a stored plate.

Then confirm the mentor really answers:

```bash
curl https://<your-app>.up.railway.app/api/diagnose
```

`"ok": true` with a `chat.model` and `chat.sample` means Venice responded. Otherwise `chat.error` and `hint` say what failed (missing key, rejected key, no credits, or an unknown model name in `VENICE_TEXT_MODEL`).

Railway's filesystem is reset on each deploy, so plates rendered at runtime are lost. To keep them, run `VENICE_API_KEY=... npm run images` locally and commit `images/biases/`.

# Deploying to Netlify

1. **Add new site → Import an existing project**, then pick this repository.
2. Build command: *(empty)*. Publish directory: `.`. Functions are picked up from `netlify/functions` via `netlify.toml`.
3. Optional: add `VENICE_API_KEY` under **Site configuration → Environment variables**.

`netlify.toml` routes:

| Path | Function |
|---|---|
| `/api/venice`, `/api/chat` | `venice-proxy` (chat, non-streaming) |
| `/api/venice/image`, `/api/image` | `venice-image` |
| `/api/status` | `status` |
| `/api/diagnose` | `diagnose` (one real chat round trip to check the key and models) |

Netlify functions have no persistent disk, so images are not cached server-side. Commit pre-rendered images (`npm run images`) so visitors load them as static files.

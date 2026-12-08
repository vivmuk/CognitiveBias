# Errata: a field guide to 99 errors of thought

An editorial learning site covering the 99 cognitive biases from Rolf Dobelli’s *The Art of Thinking Clearly*. Every chapter has:

- original content: a summary, how the bias works, a classic case from the research, how to spot it, three countermoves and a research note
- three scenario questions written for that bias, with an explanation for every answer
- an AI mentor (Venice AI) grounded in that chapter’s own studies and cases
- an image plate rendered with Venice, plus “Your own case”, which renders a learner’s situation

The site also has a light and dark theme, a ⌘K / `/` quick-jump palette, a list or plate view of the index, and a progress ledger stored in the browser.

## Run locally

```bash
node server.js                      # http://localhost:3000
VENICE_API_KEY=xxxx node server.js  # optional shared key for all visitors
npm test                            # content + API tests against a mock Venice (no key or network needed)
```

With no server key, learners can add their own Venice key from the header (or inline in the mentor panel). The key stays in their browser and is sent per request through the proxy.

**Check the mentor after deploying:** open `/api/diagnose`. It makes one real round trip to Venice with the server key and reports the model that answered, the latency and a sample. If something is wrong, it reports the error and a hint.

## Editing content

Chapter content lives in `content/biases-01.js` … `content/biases-10.js` (ten chapters per file). `lib/data.js` merges them and shuffles quiz options deterministically, so the correct answer isn’t always in the same position. After editing content or assets, run:

```bash
npm run build:pages   # regenerates every page, assets/data/index.js and the ?v= cache-busting hashes
npm test              # checks every chapter is complete and the generated files are in sync
```

## Venice

**Chat.** `POST /api/venice` with `{ biasId, messages }`. With a `biasId`, the server writes the mentor’s system prompt from that chapter and ignores any system prompt from the client. Models are tried in order. The next one is used if Venice rejects a model or a model returns an empty answer (for example a reasoning model that spends its budget on thinking). The streamed output is normalised: thinking is stripped, array content is joined, and a final `meta` event carries the model name. If a stream fails midway, the text received so far is kept and an `error` event follows.

**Images.** Plates are editorial still-life images at 4:5, falling back to square if a model rejects that ratio.

| Where | How plates are produced |
|---|---|
| Committed files | `VENICE_API_KEY=xxxx npm run images` pre-renders all 99 into `images/biases/` and writes `manifest.json`. Commit them, and every host serves them for free. |
| Node server (Railway) | **Render with Venice** on a chapter generates the plate and caches it on the server’s disk for every visitor. |
| Any host + learner key | The same button with the learner’s key. The image is also cached in that browser. |

`npm run images -- 5 12` renders only specific ids. `npm run images -- --force 7` re-renders one.

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `VENICE_API_KEY` | – | Optional shared key. A learner’s own key (sent as the `x-venice-key` header) takes precedence. |
| `VENICE_TEXT_MODEL` | `zai-org-glm-5-1,venice-uncensored,llama-3.3-70b` | Fallback chain for the mentor. |
| `VENICE_IMAGE_MODEL` | `nano-banana-2,z-image-turbo` | Fallback chain for images. |
| `IMAGE_DAILY_LIMIT` | `150` | Cap on images per day paid for by the server key. |
| `PORT` | `3000` | |

When the server’s key pays, per-IP rate limits apply: 40 chats and 8 images per 10 minutes, and 6 diagnose calls per 10 minutes.

## API

| Route | |
|---|---|
| `GET /api/health` | Liveness (Railway health check) |
| `GET /api/status` | Whether a server key is set, which plates are cached, and the model chains |
| `GET /api/diagnose` | One real chat round trip to Venice: shows the model that answered, or the error and a hint |
| `POST /api/venice` | Chat: `{ biasId?, messages, stream?, max_tokens?, venice_parameters: { enable_web_search } }` |
| `POST /api/venice/image` | `{ biasId }` for the canonical plate (cached), or `{ biasId, scenario }` for a learner’s own case |
| `GET /api/bias-image/:id` | Cached plate, or a one-time render with the server key |

## Deploy

- **Railway**: `railway.json` is ready (`npm start`, health check `/api/health`). Set `VENICE_API_KEY` for a shared key. See RAILWAY-DEPLOY.md.
- **Netlify**: `netlify.toml` routes `/api/*` to `netlify/functions/`. Chat there is not streamed, and images are not cached server-side. See NETLIFY-DEPLOY.md.

## Project layout

```
content/biases-*.js        chapter content (single source of truth)
lib/data.js                merges content, shuffles quiz options, categories
lib/mentor.js              per-chapter mentor system prompt
lib/venice.js              Venice client: model fallbacks, streaming, images
lib/image-prompts.js       plate and scenario prompts
server.js                  zero-dependency Node server + API proxy
netlify/functions/         the same API as Netlify functions
scripts/build-pages.js     generates every HTML page
scripts/generate-images.js batch-renders plates
assets/css/errata.css      design system (light + dark)
assets/js/core.js          shared runtime: data, progress, chat client, emblems, UI
assets/js/home.js | chapter.js | progress.js
test/                      node --test suites (content, server, Netlify)
```

## Acknowledgments

Concepts from Rolf Dobelli’s *The Art of Thinking Clearly*. The explanations, cases and questions are original and cite the underlying research. AI by [Venice](https://venice.ai).

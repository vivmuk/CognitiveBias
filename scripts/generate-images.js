#!/usr/bin/env node
// Pre-render the hero visual for every bias with Venice and save them to images/biases/.
// Commit the results and every visitor gets the images for free (no key, no latency).
//
//   VENICE_API_KEY=... npm run images                # render all missing (1–99)
//   VENICE_API_KEY=... npm run images -- 5 12 40     # only these ids
//   VENICE_API_KEY=... npm run images -- --force 7   # re-render even if present
//
// Optional: VENICE_IMAGE_MODEL=nano-banana-2,z-image-turbo  CONCURRENCY=3

const fs = require('fs');
const path = require('path');
const venice = require('../lib/venice');
const biases = require('../all-99-biases.js');

const DIR = path.join(__dirname, '..', 'images', 'biases');
const MANIFEST = path.join(DIR, 'manifest.json');

async function main() {
    const args = process.argv.slice(2);
    const force = args.includes('--force');
    const ids = args.filter(a => /^\d+$/.test(a)).map(Number);
    const key = String(process.env.VENICE_API_KEY || '').trim();
    if (!key) {
        console.error('Set VENICE_API_KEY first, e.g.  VENICE_API_KEY=xxxx npm run images');
        process.exit(1);
    }

    fs.mkdirSync(DIR, { recursive: true });
    const existing = new Map();
    for (const f of fs.readdirSync(DIR)) {
        const m = /^bias-(\d+)\.(webp|png|jpg)$/.exec(f);
        if (m) existing.set(Number(m[1]), f);
    }

    const queue = biases
        .filter(b => !ids.length || ids.includes(b.id))
        .filter(b => force || !existing.has(b.id));

    console.log(`Rendering ${queue.length} visual(s) with ${venice.IMAGE_MODELS().join(' → ')}`);
    const concurrency = Math.max(1, Number(process.env.CONCURRENCY) || 3);
    let done = 0, failed = 0;

    async function worker() {
        while (queue.length) {
            const bias = queue.shift();
            const { prompt } = venice.imagePromptFor({ biasId: bias.id });
            for (let attempt = 1; attempt <= 3; attempt++) {
                try {
                    const img = await venice.generateImage(key, prompt);
                    const file = `bias-${bias.id}.${venice.extFor(img.mime)}`;
                    const old = existing.get(bias.id);
                    if (old && old !== file) fs.rmSync(path.join(DIR, old), { force: true });
                    fs.writeFileSync(path.join(DIR, file), img.buffer);
                    existing.set(bias.id, file);
                    done++;
                    console.log(`  ✓ #${String(bias.id).padStart(2, '0')} ${bias.title}  (${img.model}, ${(img.buffer.length / 1024).toFixed(0)} KB)`);
                    break;
                } catch (err) {
                    const retry = attempt < 3 && (err.status === 429 || err.status >= 500 || !err.status);
                    if (!retry) {
                        failed++;
                        console.error(`  ✗ #${bias.id} ${bias.title}: ${err.message}`);
                        if (err.status === 401 || err.status === 402) process.exitCode = 1;
                        break;
                    }
                    await new Promise(r => setTimeout(r, 1500 * attempt));
                }
            }
        }
    }

    await Promise.all(Array.from({ length: concurrency }, worker));

    const images = {};
    [...existing.keys()].sort((a, b) => a - b).forEach(id => { images[id] = existing.get(id); });
    fs.writeFileSync(MANIFEST, JSON.stringify({ version: 1, images }, null, 2) + '\n');
    console.log(`Done: ${done} rendered, ${failed} failed, ${existing.size}/99 in manifest.`);
}

main().catch(err => { console.error(err); process.exit(1); });

[# Wouldliker Agent Layer

Official examples for using Wouldliker as a sound recommendation layer for short-form video workflows.

Wouldliker returns a recommended sound route, official TikTok sound URL, public proof, and a video brief/caption pack for a short-form clip description.

Public proof is evidence of fit and momentum, not a guarantee of views.

## Live Endpoints

- Developers page: https://wouldliker.com/developers/
- OpenAPI: https://wouldliker.com/api/openapi.json
- Sounds: https://wouldliker.com/api/sounds
- Recommend: `POST https://wouldliker.com/api/recommend`
- Brief: `POST https://wouldliker.com/api/brief`
- llms.txt: https://wouldliker.com/llms.txt

## Quick Test

```bash
curl -sS https://wouldliker.com/api/recommend \
  -H "content-type: application/json" \
  -d '{
    "description": "Unboxing a ceramic coffee mug in warm morning light, 22 seconds",
    "platform": "tiktok",
    "content_type": "product_reveal",
    "language": "en",
    "is_aigc": false
  }'
```

## Examples

- `examples/n8n/wouldliker-recommend.json` — importable n8n workflow.
- `examples/nodejs/wouldliker.js` — Node 18+ helper.
- `examples/python/wouldliker.py` — Python helper.
- `examples/comfyui/` — ComfyUI custom node.
- `examples/zapier-make/zapier-and-make.md` — Zapier and Make setup.
- `examples/curl/curl-examples.md` — copy/paste REST calls.

## Boundaries

- Wouldliker does not auto-post to TikTok.
- Wouldliker does not redistribute MP3/audio files.
- Wouldliker does not guarantee views.
- Workflows should attach the official TikTok sound URL/music ID in the user's own publishing step.
- If `is_aigc: true`, the publisher is responsible for platform disclosure and labeling.

## Why This Repo Exists

AI-video systems and workflow builders need a deterministic way to choose a sound route for generated or edited short-form clips.

This repo gives them:

- a stable public API contract,
- importable workflow examples,
- official TikTok sound URLs,
- proof-backed reasoning,
- and clear product boundaries.

## Source of Truth

The live Wouldliker site remains the source of truth:

- https://wouldliker.com/data/intent-taxonomy.json
- https://wouldliker.com/data/sound-health.json
- https://wouldliker.com/api/openapi.json

The files under `docs/` are mirrored snapshots for developer convenience.

](https://github.com/wouldliker/agent-layer/edit/main/README.md)

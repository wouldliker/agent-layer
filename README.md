# Wouldliker Agent Layer

Official examples for using Wouldliker as a sound recommendation layer for short-form video workflows.

Wouldliker returns a recommended sound route, official TikTok sound URL, public proof, and a video brief/caption pack for a short-form clip description.

Public proof is evidence of fit and momentum, not a guarantee of views.

## MCP server for short-form video music recommendations

Describe a TikTok, Reel or YouTube Short to find a track in the Wouldliker catalog. The server returns the recording title, official TikTok sound ID and sound page. Audio files and commercial licenses are separate.

Connect to `https://wouldliker.com/mcp` over Streamable HTTP. No API key is required.

### Connect with Claude Code

```bash
claude mcp add --transport http wouldliker https://wouldliker.com/mcp
```

### Try a product unboxing

Ask your agent to call `recommend_sound` with these arguments.

```json
{
  "description": "Find instrumental music for a 20-second product unboxing video without vocals.",
  "platform": "tiktok",
  "duration_seconds": 20
}
```

On December 22, 2026, the first match was [Product Reveal](https://www.tiktok.com/music/Product-reveal-7565922635143415825). The response included these fields in `primary_sound`.

```json
{
  "sound_slug": "product-reveal",
  "tiktok_music_id": "7565922635143415825",
  "instrumental": true,
  "contains_vocals": false,
  "contains_lyrics": false
}
```

Use `get_sound_profile` to check a recording, `get_proof_examples` to find posts that use it, or `compare_sounds` to choose between two tracks. Call `tools/list` for all eight tools and their input schemas.

[Connection guide and examples](https://wouldliker.com/developers/agents/#mcp) · [Claude Code MCP setup](https://code.claude.com/docs/en/mcp) · [Music licensing](https://wouldliker.com/license/)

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


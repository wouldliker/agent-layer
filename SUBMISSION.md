# Distribution Checklist

## GitHub

Recommended repository:

```text
wouldliker/agent-layer
```

Suggested description:

```text
Official Wouldliker examples for AI-video sound recommendation workflows.
```

Suggested topics:

```text
wouldliker
tiktok
short-form-video
ai-video
n8n
comfyui
mcp
openapi
workflow-automation
```

## n8n

Public file URLs after GitHub publish:

```text
https://raw.githubusercontent.com/wouldliker/agent-layer/main/examples/n8n/wouldliker-recommend.json
https://raw.githubusercontent.com/wouldliker/agent-layer/main/examples/n8n/wouldliker-fixed-sound-router.json
```

Submission title:

```text
Recommend a TikTok sound and caption pack for AI product videos with Wouldliker
```

Short description:

```text
Webhook workflow that turns a product or clip description into a Wouldliker sound recommendation, official TikTok sound URL, video brief, captions, hashtags, and boundary language.
```

Tags:

```text
AI video, TikTok, product video, content automation, HTTP Request, webhook
```

Boundary language:

```text
This workflow does not auto-post to TikTok and does not download or redistribute audio. It returns an official TikTok sound URL and guidance for the user's own publishing step. Public proof is evidence of fit and momentum, not a guarantee of views.
```

Long description:

```text
This n8n workflow turns a product or short-form clip description into a publishable Wouldliker sound pack.

Flow:
1. Webhook receives a product or clip description.
2. Normalize input into Wouldliker fields.
3. POST /api/recommend returns the recommended Wouldliker sound, official TikTok sound URL, TikTok music ID, public proof, and sound direction.
4. POST /api/brief returns a short video brief, caption variants, hashtag pack, and boundary copy.
5. The final node shapes a flat object for downstream tools.

Use it inside AI-video, ecommerce video, UGC, content ops, or product feed workflows. The workflow does not auto-post to TikTok, does not download audio, and does not promise views. It gives your existing publisher/uploader the official TikTok sound URL/music ID plus caption-ready copy.
```

Expected final fields:

```text
sound_name
sound_slug
tiktok_sound_url
tiktok_music_id
sound_direction
clip_brief
caption_short
caption_mid
caption_full
hashtag_pack
aigc_disclosure
copy_boundary
```

Creator hub notes:

```text
- Use the raw GitHub URL if the form accepts a URL import.
- If the Creator hub returns a 400, retry with the downloaded JSON file and no browser extensions.
- No credentials are required.
- No pinData is included.
- No secrets or API keys are included.
- The two outbound calls are POST https://wouldliker.com/api/recommend and POST https://wouldliker.com/api/brief.
```

## Manual n8n Import

1. Open n8n.
2. Create a workflow.
3. Use the workflow menu.
4. Choose **Import from File**.
5. Select `examples/n8n/wouldliker-recommend.json`.
6. Test the webhook with the payload in `examples/n8n/README.md`.

## n8n Fixed Sound Router

Submission title:

```text
Add a fixed Wouldliker TikTok sound to any content workflow
```

Short description:

```text
Webhook workflow that returns one fixed Wouldliker sound profile, TikTok sound URL, music ID, page URL, saturation state, and boundary copy for downstream publishers or autoposting systems.
```

Tags:

```text
TikTok, sound metadata, content automation, autoposting, webhook, HTTP Request
```

Long description:

```text
## How it works

This workflow adds one fixed Wouldliker TikTok sound to any downstream posting or content workflow.

1. A webhook receives an optional `sound_slug`.
2. The workflow defaults to `vlog` when no sound is provided.
3. It fetches the official sound profile from `GET /api/sounds/{slug}`.
4. The final node returns a flat object with TikTok sound URL, music ID, page URL, saturation state, and boundary copy.

Use this when another system already chooses, renders, uploads, or posts the video and only needs the official Wouldliker sound fields.

## Set up steps

Setup takes about 3 minutes.

1. Import the template.
2. Execute the workflow once to enable the test webhook.
3. Send a POST request with `sound_slug`, or omit it to use `vlog`.
4. Connect the final output to your own uploader, scheduler, browser automation, CMS, or content queue.

Valid slugs: `vlog`, `product-reveal`, `core`, `presentation`, `affirmation`, `hala-madrid`, `barcelona`.

No credentials or API keys are required.

## Boundaries

This workflow prepares sound metadata only.

- It does not auto-post to TikTok.
- It does not download or redistribute audio.
- It does not guarantee views.
- A downstream publisher must support attaching the returned `tiktok_sound_url` or `tiktok_music_id` for official TikTok sound usage.
- If the publisher only uploads an MP4, official sound usage may not be counted by TikTok.
```

Expected final fields:

```text
source_id
sound_name
sound_slug
tiktok_sound_url
tiktok_music_id
page_url
saturation_state
copy_boundary
```

## What To Do After Publishing

1. Add the GitHub repo URL to `/developers/`.
2. Add the raw n8n workflow URL to `/developers/examples/n8n/`.
3. Submit the workflow to n8n's template library / creator hub.
4. Send the GitHub URL in partner outreach instead of attaching files.

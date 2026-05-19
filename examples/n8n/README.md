# n8n Workflow

Import `wouldliker-recommend.json` into n8n.

Raw import URL:

```text
https://raw.githubusercontent.com/wouldliker/agent-layer/main/examples/n8n/wouldliker-recommend.json
```

The workflow has five nodes:

1. Webhook: product brief in.
2. Normalize input.
3. Wouldliker: recommend sound.
4. Wouldliker: generate brief + caption.
5. Shape final output.

## Import

n8n supports importing workflow JSON from file or URL. In the editor, use the workflow menu and choose **Import from File** or **Import from URL**.

## Test Payload

```json
{
  "description": "Unboxing our new ceramic coffee mug — pour shot, warm morning light, 22 seconds",
  "platform": "tiktok",
  "content_type": "product_reveal",
  "language": "en",
  "is_aigc": false
}
```

## Output

The final node returns:

- `sound_name`
- `sound_slug`
- `tiktok_sound_url`
- `tiktok_music_id`
- `sound_direction`
- `clip_brief`
- `caption_short`
- `caption_mid`
- `caption_full`
- `hashtag_pack`
- `aigc_disclosure`
- `copy_boundary`

## Boundary

The workflow stops at recommendation and brief generation. Your own publisher/uploader attaches the official TikTok sound URL in the final upload step.

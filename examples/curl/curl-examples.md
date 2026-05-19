# curl Examples

## Recommend a Product Sound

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

## Recommend a Vlog Sound

```bash
curl -sS https://wouldliker.com/api/recommend \
  -H "content-type: application/json" \
  -d '{
    "description": "A soft day-in-the-life vlog with coffee, street clips, and a quiet dinner",
    "platform": "tiktok",
    "content_type": "vlog",
    "language": "en",
    "is_aigc": false
  }'
```

## Generate a Brief

```bash
curl -sS https://wouldliker.com/api/brief \
  -H "content-type: application/json" \
  -d '{
    "sound_slug": "vlog",
    "description": "A soft day-in-the-life vlog with coffee, street clips, and a quiet dinner",
    "platform": "tiktok",
    "language": "en",
    "is_aigc": false
  }'
```

## Read Static Sound Data

```bash
curl -sS https://wouldliker.com/api/sounds
curl -sS https://wouldliker.com/api/momentum
curl -sS https://wouldliker.com/api/openapi.json
```


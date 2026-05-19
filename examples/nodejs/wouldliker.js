// wouldliker.js
//
// Minimal Node.js client for the Wouldliker API.
// One file, no deps, works on Node 18+ (built-in fetch).
//
//   node wouldliker.js "Unboxing my new ceramic mug, 22s, warm morning light"
//
// What it returns:
//   { sound: { slug, name, tiktok_sound_url, page_url },
//     why, avoid_if, saturation_state,
//     proof: [...], brief, captions, hashtags,
//     aigc_disclosure, copy_boundary }
//
// Hand `tiktok_sound_url` to whatever already attaches sounds at upload
// time. Wouldliker never publishes on your users' behalf.
//
// Public proof is evidence of fit and momentum, not a guarantee of views.

const API = "https://wouldliker.com/api";

export async function recommendSound({
  description,
  platform = "tiktok",
  duration_seconds,
  content_type,
  tone = [],
  is_aigc = false,
  language = "en",
} = {}) {
  const r = await fetch(`${API}/recommend`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ description, platform, duration_seconds, content_type, tone, is_aigc, language }),
  });
  if (!r.ok) throw new Error(`Wouldliker recommend ${r.status}: ${await r.text()}`);
  return r.json();
}

export async function generateBrief({
  sound_slug,
  description,
  platform = "tiktok",
  duration_seconds,
  language = "en",
  is_aigc = false,
} = {}) {
  const r = await fetch(`${API}/brief`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ sound_slug, description, platform, duration_seconds, language, is_aigc }),
  });
  if (!r.ok) throw new Error(`Wouldliker brief ${r.status}: ${await r.text()}`);
  return r.json();
}

/**
 * The canonical pattern: clip in → publishable pack out.
 * Two calls, no SDK, deterministic.
 */
export async function describeToPublishablePack(clip) {
  const rec = await recommendSound(clip);
  const brief = await generateBrief({
    sound_slug:       rec.primary_sound.sound_slug,
    description:      clip.description,
    platform:         clip.platform,
    duration_seconds: clip.duration_seconds,
    language:         clip.language,
    is_aigc:          clip.is_aigc,
  });
  return {
    sound: {
      slug:             rec.primary_sound.sound_slug,
      name:             rec.primary_sound.name,
      tiktok_sound_url: rec.primary_sound.tiktok_sound_url,
      page_url:         rec.primary_sound.page_url,
    },
    why:              rec.why,
    avoid_if:         rec.avoid_if,
    saturation_state: rec.saturation_state,
    proof:            rec.proof_examples,
    brief:            brief.clip_brief,
    captions:         brief.caption_pack,
    hashtags:         brief.hashtag_pack,
    aigc_disclosure:  brief.aigc_disclosure_block,
    copy_boundary:    rec.copy_boundary,
  };
}

// --- CLI demo ---
if (import.meta.url === `file://${process.argv[1]}`) {
  const description = process.argv.slice(2).join(" ") || "morning routine vlog with oatmeal";
  describeToPublishablePack({ description, platform: "tiktok", duration_seconds: 22 })
    .then((p) => console.log(JSON.stringify(p, null, 2)))
    .catch((e) => { console.error(e); process.exit(1); });
}

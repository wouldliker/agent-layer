# Examples

These examples show how a workflow builder can turn a clip description into a publishable sound pack:

1. Call `POST /api/recommend`.
2. Read `primary_sound.tiktok_sound_url`.
3. Call `POST /api/brief`.
4. Pass the sound URL, brief, captions, and boundary language to the next publishing or review step.

Wouldliker returns official TikTok sound URLs and guidance. It does not post videos or provide audio files.


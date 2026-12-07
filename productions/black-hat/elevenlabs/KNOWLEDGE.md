# What this seat knows about ElevenLabs (F-0021)

- Tools: the ElevenLabs connector (creative_generate_speech, creative_generate_in_flow for sfx and music, creative_get_flow_run_status to read results, account_get_usage for credits). Every generation starts at once and is polled; never call twice to retry, as each call is charged.
- Cost seen: eleven_v4 narration about 14 to 15 credits a second of speech (about 0.16 USD for a 60 s clip). eleven_music_v2_5 about 904 credits for 80 s, per take.
- Default takes are 2; this seat asks for 1 unless more are wanted.
- Download URLs are signed and expire (about 3 hours); re-read the flow for fresh ones.
- Narration results carry word timings (start and end per word), useful to the editor for captions and cuts.
- Voice rule: only library or designed voices; never a clone of a real person without consent.

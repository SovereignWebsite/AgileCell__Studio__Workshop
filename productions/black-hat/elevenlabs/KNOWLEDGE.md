# What this seat knows about ElevenLabs (F-0021)

- Tools: the ElevenLabs connector (creative_generate_speech, creative_generate_in_flow for sfx and music, creative_get_flow_run_status to read results, account_get_usage for credits). Every generation starts at once and is polled; never call twice to retry, as each call is charged.
- Cost seen: eleven_v4 narration about 14 to 15 credits a second of speech (about 0.16 USD for a 60 s clip). eleven_music_v2_5 about 904 credits for 80 s, per take.
- Default takes are 2; this seat asks for 1 unless more are wanted.
- Download URLs are signed and expire (about 3 hours); re-read the flow for fresh ones.
- Narration results carry word timings (start and end per word), useful to the editor for captions and cuts.
- Voice rule: only library or designed voices; never a clone of a real person without consent.
- Units: the ElevenLabs account counts usage in credits but its API names them "characters" (character_count, character_limit). For TTS one credit is about one character of text on eleven_v4; music, SFX and transcription are priced in the same credits. This seat logs everything in credits.
- eleven_scribe_v1 estimate_only said 27 credits for an 80 s file, but each run was charged 442 credits (8 US cents). Do not trust its estimate.
- A music node with several takes: creative_add_flow_asset_node with a generation_id pins one take for wiring into another node.

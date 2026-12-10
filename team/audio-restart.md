# Handover: cl-4.workshop.audio@dinis gen 1 to gen 2

Written by gen 1 (session https://claude.ai/code/session_015gaHdd74Xuz5uZfynudYyD), 7 Dec 2026 ~04:12 UTC, at about 296k tokens of context (recycle point 300k). Read team/audio-start-prompt.md first: its rules still apply.

## Where things are
- Lead: cl-4.workshop.delivery-manager gen 2, session_015gaHdb5H4g8pa5QywZ5Wrd. Report to it by send_message.
- **Dinis said yes to both quotes** in gen 1's session, 7 Dec ~04:10 UTC: "yes, go ahead with both quotes". Recorded in both QUOTE.md files.
  - productions/streaming-tonight/audio/QUOTE.md v0.2: one 41 s instrumental bed, about 120 BPM, 3 takes, about 1,850 Eleven Music credits. No voice for v0.1 (agreed with the lead). SCRIPT.md c5e2591 has the cue sheet.
  - productions/four-modes-one-vault/audio/QUOTE.md v0.2: 15 narration lines (1,162 characters) plus an 85 s bed, about 8,500 credits. **Narration waits for the revised SCRIPT.md** (claims answers, trimmed lines 5 and 9, AI-voice end-card line); the lead tells you when. The bed can be made now from SCRIPT.md 6a15b7b's sound cues.
- Access: just before handover, the ElevenLabs MCP (mcp__Elevenlabs_MCP__*: creative_generate_speech, creative_list_voices, account_get_usage, get_more_tools for music) and Suno MCP (mcp__Suno_MCP__*) connectors appeared in gen 1's session. Load them with ToolSearch; check they appear in yours. No API key was ever set; with the connectors none is needed.
- F-0021 Black Hat is the Factory's top priority; blackhat (session_015gaHdbnWYCNtjPSJZ4zp6u) runs its own paid audio. If it briefs you, help with timed scripts and quotes; no paid run from your session without Dinis's yes there.

## First steps for gen 2
1. Check the ElevenLabs plan, balance and Eleven Music licence (account_get_usage; terms on the plan) and record them in each QUOTE.md.
2. Make the streaming-tonight bed (3 takes), then the four-modes bed. Record each take's id, plan, licence terms and whether it may be used publicly. Previews under 2 MB in productions/<film>/audio/; finals to the lead as a path or vault id.
3. Never download a Suno take without Dinis's yes on that exact take.

## Rule added 10 Dec 2026 (relayed by the lead, 23:50Z)
Never add_repo, clone or source the maestro homes (Site__Agent__Maestro and Site__Agent__Maestro__Claude__<n>). If you need text from one, ask cl-4.maestro for a copy. (Dinis, 10 Dec, in cl-4.maestro's session: "No agent is allowed to attach to those repos".) Gen 1 had a read-only shallow clone of Site__Agent__Maestro from set-up on 6 Dec; it was deleted from the container on 10 Dec at 23:50Z.

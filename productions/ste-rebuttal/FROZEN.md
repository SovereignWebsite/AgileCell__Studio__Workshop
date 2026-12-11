# STE rebuttal reel: frozen versions

## v2 (current, for Dinis's choice): page at commit c761ae2 (dev), voiced, 1080x1920, H.264 + AAC, loudness -16 LUFS
| cut | query | length | frames | bytes | sha256 |
|---|---|---|---|---|---|
| full | `?export=1` | 120.5 s | 3614 | 19,170,481 | a6fea37a4bf442dfe379c4e1a8d1f86636bf3ced93e6bbc1bc4ae2a6b566d08a |
| reel | `?export=1&cut=reel` | 93.0 s | 2787 | 14,947,146 | e3a1355e85b943e7b444540c3f2fd03edd1f70a5d004f5ed1238db3f9eeae48f |

- Spoken lines: vo.json (full), vo.json with cut-reel.json (reel). Research lead: full v2 passed word for word (00:58Z); reel cut passed with three conditions (00:59Z), all on screen. Storyteller: passed (arc, headlines, frames).
- Voices: ElevenLabs eleven_v4 clips in audio/ (names in vo.json); word times audio/words.json.
- Rebuild: `MIX=mix.wav python3 tools/build_timeline.py` (and `CUT=reel MIX=mix-reel.wav ...` for the reel), serve productions/, record with record.js (VW=1080 VH=1920, SECS = timeline duration), mux the mix (`-c:a aac -b:a 160k -shortest`), then the loudness pass in README.
- Not in git (over 2 MB). Rebuilt byte-identical by the delivery manager and stored in vault 8h50qoci at ste-rebuttal/v2/ (01:24Z). Nothing posted to Instagram before Dinis's yes on one cut.

## v1 (record only): page at 1a1e352, silent, 53.0 s, 7,033,918 B, sha256 1d1d72b694ad369ca2495f36dc6338a812a8e758499d4e7980a12b57f21db653; in vault 8h50qoci at ste-rebuttal/v1/.

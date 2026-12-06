# Streaming tonight: production notes (draft v0.1)

## What was captured, and when

Source: https://data.promptugal.news/streaming/ (the page showed "Version v0.1.212", "data read 2026-12-05 18:14 UTC").
Captured on 6 Dec 2026 between 05:00:13Z and 05:00:36Z (UTC) by `film/capture.js`: headless Chromium (Playwright), phone viewport 430 x 932 CSS px, device scale factor 2.5 (1,075 px wide), header close-up at scale 5. Earlier test captures at about 04:57Z to 04:59Z were overwritten.

Saved outside git, in `/tmp/claude-0/s/288200242928/scratchpad/streaming-tonight/captures/` (JPEG screenshots plus `manifest.json`, which holds only clip rectangles, element positions and times, no page text):

| File | What it shows | Page y (CSS px), height |
| --- | --- | --- |
| header-hd.jpg | Header: logo, menu, version and data-read line | 0, 200 |
| top.jpg | Header, title, intro, TMDB logo and attribution, start of Explore | 0, 1320 |
| explore.jpg | Explore: filters, results table, charts (all services) | 656, 1760 |
| explore-filtered.jpg | Explore after choosing the first service in the Service filter (Netflix) | 656, 1708 |
| pivot.jpg | Pivot table (genre by service, count) | 2416, 1000 |
| lists-gb.jpg | The lists: United Kingdom, Netflix films | 5466, 2000 |
| svc-gb-2/3/4.jpg | United Kingdom, first rows of Disney+, Prime Video and Apple TV+ films | 9794 / 13600 / 17779, 1400 each |
| lists-pt.jpg | Portugal heading and its Netflix films list | 21648, 1600 |
| details-closed.jpg, details-open.jpg | The second row of the UK Netflix films list, before and after opening its Details | 5626, 1100 |
| sql-before.jpg | SQL with the default query, not run | 5040, 900 |
| sql-preset.jpg | After clicking the preset "UK and Portugal compared" (the site runs it at once: "8 row(s) in 2 ms") | 5040, 900 |
| sql-result.jpg | After pressing Run on the same query (captured, not used in the cut) | 5040, 900 |

How the film uses them: scrolls are made by panning these tall screenshots inside our phone frame (the page has no fixed or sticky parts in these areas, so a pan shows what a scroll shows); state changes (Details, filter, SQL) are cuts or reveals between the real before and after screenshots, with our tap marker. The return from the filtered view to all four services (22.6 s) is a cut back to the unfiltered capture, not a recorded action. Everything else on screen (captions, pills, chips, ribbons, phone, end card) is our own design layer and holds no data from the list.

## Rights flags (for Dinis)

1. The page says its list is "Shown on this page only: under TMDB's terms this list is not offered as data, through our API, as a download, or for use by AI systems". This film was made by AI agents driving a browser to screenshot the page. We kept to the brief (pictures of the page as the page; no titles, posters or details written into our files, data or graphics; manifest holds coordinates only), but whether an AI agent capturing the page at all fits TMDB's terms is a question for Dinis or counsel.
2. A public Instagram post shows TMDB-sourced titles, ratings, a synopsis and one poster (inside the captured page, in the Details beat 16.7 to 19.8 s). Needs Dinis's (or counsel's) yes before posting, as the brief says. Lower-risk option: blur titles and the poster in the footage, or choose a Details row without a poster.
3. TMDB attribution is visible on the page in 5.8 to 9.0 s (lifted out as a panel at 7.0 s) and again at 31.6 to 35.4 s on the receding phone; the end card carries "Data: TMDB and JustWatch, as shown on PrompTugal.news".
4. Service names (Netflix, Disney+, Prime Video, Apple TV+) appear as plain text in our pills and chips; no logos. The pill colours follow the site's own chart legend; Netflix red and Disney+ blue sit close to the brands' colours, so a reviewer may prefer neutral colours.
5. Brand: the end card writes "PrompTugal.news Data" in plain type, not the site's logo; the real logo appears only inside captures.
6. Address: the film shows data.promptugal.news/streaming. streaming.data.promptugal.news did not resolve on 6 Dec (brief); change both the pill (2.2 to 5.8 s) and the end card if Dinis picks another address.
7. "Film made by AI agents" is on the end card; no voice yet. The "Contact us" line from the brief was left out (no call to action of ours was agreed).

## Facts on screen and where they come from

- "Top 20 films and series. Every service. Both countries.": each list on the page reads "The 20 most popular of N films [or series] TMDB lists as included with a [service] subscription in [country]".
- "Average TMDB rating by service", "Pivot it, genre by service": chart and pivot titles as shown on the page.
- "SQLite, running in your browser", "Nothing leaves the page": the page's SQL section says "SQLite, running in this browser (sql.js) ... nothing leaves the page."
- "Answers in milliseconds": the captured preset reported "8 row(s) in 2 ms".
- "Read from TMDB when the site was built": the page says "Read from TMDB when this site was built, at 2026-12-05 18:14 UTC."

## Not done yet

- No audio (silent track). Beat sheet for the audio agent: SCRIPT.md.
- No critic's review recorded yet; my own still checks are below.
- The page may change (new version, new data read) before posting; capture again with `node film/capture.js` and render again so the proof beat matches the live site.

## How to rebuild

```
node film/capture.js /tmp/claude-0/s/288200242928/scratchpad/streaming-tonight/captures
node film/export.js /tmp/claude-0/s/288200242928/scratchpad/streaming-tonight/streaming-tonight-draft-v0.1.mp4 --jobs 4
node film/export.js --stills 1.5,7.5,18.5,30 /tmp/.../stills     # PNG stills for checking
```
Open `film/index.html` in Chromium to scrub (it reads the captures from the scratch folder by file URL; pass `?captures=<url>/` to point elsewhere). Needs the Inter Display, Inter and JetBrains Mono fonts installed locally.

## Self-check log

- Pass 1 (stills at 20 times): phone too small, version panel clipped at the sides, end card "What's on tonight?" wrapped into the address, chip over the TMDB panel. Fixed: phone 12 per cent larger, details zoom 1.5 to 1.6, header panel rebuilt with the logo and menu, end card re-spaced, chip moved.
- Pass 2: menu "API" clipped in the header panel, address too close to the edges. Fixed: wider crop at smaller scale, address 84 px.
- Pass 3 (stills from the first MP4, 112 MB at CRF 18): the promise rows still showed through the rising phone at 5.0 s; rows now leave by 4.8 s. Encoder set to CRF 20 with a 16 Mbit/s cap.
- Final MP4: 41.0 s, 1,230 frames, H.264 High 1080 x 1920 at 30 fps, silent AAC stereo, 58 MB. Stills at 4.7, 5.2, 8.0, 23.8, 30.0 and 33.8 s checked: captions inside the safe area and readable, no clipping.

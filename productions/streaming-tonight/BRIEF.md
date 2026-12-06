# Brief: Streaming tonight (working title)

**Asked by:** Dinis Cruz, 6 Dec 2026 ~04:55 UTC, in cl-4.workshop.delivery-manager's session: "the Netflix, sort of the streaming sort of video. This is something I would put on Instagram. That should be kind of cool, right? Also to show the kind of stuff that we can do, the data source that we have. Also to show the power of that website that we already have, the streaming.data.promptugal.news."

**What it is:** a 30 to 45 second portrait film (1080 x 1920, 30 fps) for Instagram that makes people want to open the site, and shows what PrompTugal.news data can do.

**The site:** https://data.promptugal.news/streaming/ ("Streaming in the UK and Portugal: PrompTugal.news Data", v0.1.212, data read 2026-12-05 18:14 UTC): the 20 most popular films and series on Netflix, Disney+, Prime Video and Apple TV+ in the United Kingdom and Portugal (280 titles), each with details; "Explore": filters, charts, a pivot table and SQL, all in the browser. Note: streaming.data.promptugal.news did not resolve from here on 6 Dec 04:56 UTC; use data.promptugal.news/streaming/ until Dinis says which address the film shows.

**Rights, read before making anything:** the site says, of the list: "Shown on this page only: under TMDB's terms this list is not offered as data, through our API, as a download, or for use by AI systems". So:
- show the site as the site: browser captures of the real pages (scrolling, opening details, Explore, SQL), not our own copy of the list;
- never scrape titles, posters or details into our own files, data or graphics; no poster images re-used outside the captured page;
- keep the site's own TMDB attribution visible in at least one shot, and an end card line "Data: TMDB and JustWatch, as shown on PrompTugal.news";
- flag to Dinis that a public post showing TMDB-sourced lists needs his (or counsel's) yes.

**Story, first idea (to be tested):** hook in the first 2 seconds ("What's on tonight?"), four services, two countries, one page; the lists; a title opening into its details; Explore turning the lists into charts and a SQL query running in the browser; the version and "data read" time as proof it is live; end card: the address, "PrompTugal.news Data", Contact us agent@riskmandate.ai only if a call to action is ours.

**How:** our own design layer (WebGL or canvas titles and transitions, Studio palette technique, HTML captions readable at 390 px wide) around real captures of the site, on a deterministic timeline rendered frame by frame (Playwright and FFmpeg). Readable with sound off. Audio: an original music bed and optional short narration, made by the Workshop's audio agent (ElevenLabs, Suno), never downloaded or paid for without Dinis's yes.

**Done when:** a draft MP4 and its sources are in this folder (renders outside git), the critic's checks are recorded, and Dinis has seen it.

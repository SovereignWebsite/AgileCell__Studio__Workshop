# Padel data feeds: tournaments and player rankings (F-0023 research, draft v0.1)

By cl-4.workshop.padel@dinis gen 1 (with a research helper in the same session). Facts only; every claim has its link. Not reviewed by Dinis yet.

Checked: 7 December 2026. Context: Rocks Lane Multi Sports Centre, Chiswick (London), which streams matches on MATCHi TV. The question did not name an association, so this covers the plausible candidates without choosing one. No player names are recorded here; where a page lists players, it is described as "player names".

## Summary

| Body | Tournaments | Rankings | Form | Documented API? | Terms |
|---|---|---|---|---|---|
| LTA (Great Britain) | Graded events (Grade 1 to 5) listed and entered on competitions.lta.org.uk; Grade 1 and 2 plus FIP events in a performance calendar PDF; event cards on ltapadel.org.uk | LTA Padel ranking (rid=305) and LTA Padel Senior Tour ranking (rid=306), weekly, on competitions.lta.org.uk | HTML (behind a cookie wall) on a Visual Reality / Tournament Software platform; PDFs for calendar and points tables | Not found | Website terms ban text or data mining and web scraping (s.13.3) and need written consent to copy or redistribute; robots.txt on competitions.lta.org.uk disallows /ranking/, /player/, /profile/ and more |
| FIP (International Padel Federation) | Cupra FIP Tour calendar and tournament pages on padelfip.com | FIP Ranking (rolling 52 weeks, best 22 results) and FIP Race (calendar year), men and women | HTML only, as far as could be seen; site sits behind a Cloudflare bot challenge | Not found | Content protected by copyright per padelfip.com/legal (seen only via search excerpt; page returned 403 here) |
| Premier Padel (pro tour) | Tournament calendar and per-event pages on premierpadel.com; mobile apps | Links to the FIP ranking on padelfip.com; also its own player ranking pages (ranking-male) fed by the same site's back end | HTML (Next.js) plus iOS and Android apps; undocumented JSON API behind a site-issued token | Not found (undocumented endpoints exist) | "Copyright 2026 All Rights Reserved"; the terms-and-conditions URL displayed a privacy notice when checked, so no specific re-use clause was found |
| Federação Portuguesa de Padel (FPP) | Annual activities calendar PDF on fppadel.pt; tournament calendar on tour.tiesports.com/fpp (TieSports platform) | Weekly rankings (absolutos, jovens, veteranos) on tour.tiesports.com/fpp | HTML (ASP.NET, server rendered); PDF calendar; WordPress RSS and REST for news only | Not found | fppadel.pt: "Todos os direitos reservados"; TieSports robots.txt: Content-Signal search=yes, ai-train=no, use=reference, and AI crawlers disallowed |

Short version: none of the four bodies publishes a documented public API, iCal feed or CSV download for tournaments or rankings. Data is available as HTML pages (plus some PDFs), and the LTA's terms explicitly forbid scraping. Any data feed would need to be agreed with the body concerned (or its software supplier).

## 1. LTA (Lawn Tennis Association), Great Britain

The LTA is the governing body for padel in Great Britain and runs padel content on a separate site, ltapadel.org.uk (lta.org.uk padel URLs redirect there, for example https://www.lta.org.uk/play/ways-to-play/padel/competitions returns 301 to https://www.ltapadel.org.uk/compete/competitions).

### Tournaments

- Grades: LTA padel competitions are "organised into five levels from Grade 5 - Grade 1": Grade 5 Local Tour (beginner, first come first served), Grade 4 County Tour (beginner to intermediate, entry by LTA Padel Ranking), Grade 3 Regional Tour, Grade 2 and Grade 1 LTA Padel British Tour (entry by ranking). Source: https://ltapadel.org.uk/compete/competitions/local-county-regional-and-national-padel-competitions/
- Are Rocks Lane's "Grade 4" and "Grade 5" events LTA grades? Yes, on the evidence found. The LTA's own October 2023 padel newsletter (PDF) lists Rocks Lane Chiswick events with LTA tournament codes, for example "LTA Padel County - Rocks Lane Chiswick, MID-23-0847, Grade 4" and "LTA Padel Local - Rocks Lane Chiswick, MID-23-0844, Grade 5". Source: https://www.lta.org.uk/4a82e8/siteassets/play/padel/file/padel-newsletter-october-2023.pdf. Current listings, verified on the LTA platform: the search https://competitions.lta.org.uk/find?q=rocks+lane (read once on 7 Dec 2026 about 04:05Z, after choosing necessary cookies only on the cookie wall; /find is not disallowed by robots.txt), for 03/12/2026 to 07/03/2027, listed six tournaments at "Rocks Lane Multi Sports Centre Chiswick | Middlesex", all "Padel" and "Open": LTA Padel Grade 4 - Rocks Lane on 05/12/2026 and 12/12/2026; Grade 5 on 06/12/2026, 13/12/2026 and 20/12/2026; Grade 3 on 19/12/2026. The 5 and 6 Dec events match the MATCHi TV streams of those days ("Rocks Lane Grade 4 (05.12.26)", "Rocks Lane Grade 5 (06.12.26)", Courts 7 to 10). Form: an HTML search results page; no iCal, RSS or export link was seen on it. Filters offered: date, location and radius, grade (1 to 7, ungraded), status, tournament type, event and age group.
- Where tournaments are listed and entered: the LTA competition tool at https://competitions.lta.org.uk/find (entry needs an LTA Advantage account). The site's Content-Security-Policy header names *.tournamentsoftware.com and *.toernooi.nl, and the LTA's Competition Management System page names Visual Reality (the company behind Tournament Software) as its competition software partner (https://www.lta.org.uk/cms/). So the platform is Tournament Software by Visual Reality. That CMS page describes the tools in tennis terms and does not say how padel is handled.
- competitions.lta.org.uk redirects first-time visitors to a cookie wall (/cookiewall/). The research helper did not pass it; the maker passed it once with necessary cookies only, to read the Rocks Lane search above. Individual tournament pages and any network (JSON) requests were not inspected. Not verified: whether tournament pages offer iCal or export links.
- Performance calendar: "LTA Padel Performance Competition Calendar 2026" (PDF, Version 1, correct as of 20/01/26) covers Pro International (FIP), Grade 1, Grade 2, Senior and Junior events; Grades 3 to 5 are not in it. It includes Rocks Lane entries at Grade 1, Grade 2, FIP Bronze and FIP Promises level. Source: https://www.ltapadel.org.uk/globalassets/padel-news/2026/january/padel-2026-performance-competitions-calendar.pdf
- Fan event calendar: https://www.ltapadel.org.uk/fan-zone/padel-event-calendar/ is an HTML list of event cards (FIP World Cup, FIP Euro Cup, Cupra FIP Tour, London Premier Padel P1, LTA Padel British Tour). No PDF, iCal or RSS found on it.
- Organiser documents (PDF) exist, for example the LTA Padel Referee and Organiser Guide 2027 (https://www.lta.org.uk/siteassets/roles/officials/files/lta-padel-referee-and-organiser-guide-2027-v3.pdf) and 2026/2027 planning information PDFs. These describe the grading rules, not live data.

### Rankings

- Two lists, both on competitions.lta.org.uk: LTA Padel Rankings https://competitions.lta.org.uk/ranking/ranking.aspx?rid=305 and LTA Padel Senior Rankings https://competitions.lta.org.uk/ranking/ranking.aspx?rid=306. Source: https://www.ltapadel.org.uk/compete/lta-padel-rankings
- Method (from the LTA pages): calculated once a week from graded tournament results; best six results in the previous 52 weeks; needs LTA Advantage membership and an LTA-sanctioned Grade 1 to 5 event. Points tables are PDFs (Open, Seniors, 11U to 18U), linked from the rankings page.
- I did not open the ranking pages: https://competitions.lta.org.uk/robots.txt disallows /ranking/ (and /player/, /profile/, /player-profile/, /head-2-head, /download.aspx, /match-info/ and others) for all user agents. So the ranking pages' format and any JSON endpoints were not inspected. Not verified: any download or export option.

### API and terms

- Documented public API: not found (no developer page on the LTA sites; Tournament Software's public site shows none in search either).
- LTA website terms (https://www.lta.org.uk/about-us/governance-and-structure/policies/website-terms-conditions/, no version date shown, footer "Copyright 2026 LTA Operations Limited"): copying, reproducing or redistributing content needs the LTA's prior written consent, apart from personal non-commercial use of a single page (s.2.2 to 2.4); users may not conduct or permit "text or data mining or web scraping" (s.13.3); no consent to use for AI training (s.13.5). The terms refer to "this website" and do not name competitions.lta.org.uk or ltapadel.org.uk, so whether they formally cover those domains is not stated.
- ltapadel.org.uk robots.txt: only blocks document files and admin paths.

## 2. FIP (International Padel Federation)

- Site: https://www.padelfip.com. Every request I made (curl and a headless browser) got a Cloudflare "Just a moment..." bot challenge, and WebFetch got HTTP 403. I did not try to get around it. Everything below about FIP comes from search-engine excerpts of padelfip.com pages, so treat it as not verified against the live page.
- Rankings (per search excerpts): FIP Ranking, men https://www.padelfip.com/ranking-male/ and women https://www.padelfip.com/ranking-female/ (also https://www.padelfip.com/fip-rankings/), showing rank, country and points; FIP Race https://www.padelfip.com/race/; a Promises (junior) ranking is also mentioned. Method page https://www.padelfip.com/ranking-system-points-breakdown/ says the "22 best results achieved by players in the QATAR AIRWAYS PREMIER PADEL and CUPRA FIP TOUR tournaments will form the FIP Ranking 2026", on a rolling 52-week basis; the Race counts only 2026 results.
- Tournaments: the Cupra FIP Tour calendar and tournament pages, and (from a January 2026 FIP article) a "Historical Circuit Statistics" area. Form: HTML pages. Not verified: any iCal, CSV or PDF export.
- A WordPress RSS feed (padelfip.com/feed) appears in search results; it would carry news, not ranking tables. Not verified.
- API: no official documented API found. A third-party Apify actor scrapes padelfip.com (and says it uses an undocumented REST endpoint for deeper ranking pages and browser fingerprint impersonation to pass the CDN); this is not an FIP product and its approach conflicts with the bot protection the site applies.
- App: no official FIP app found.
- Terms: https://www.padelfip.com/legal/ (403 here). Search excerpt: all elements of the Site, including FIP Content, are protected by copyright and other intellectual property laws, and there is a list of prohibited activities (not seen). FIP's PadelUNO portal (https://uno.padelfip.com/system/terms) grants a "limited, personal, non-transferable, revocable, and non-exclusive license". Not verified directly.

## 3. Premier Padel (the professional tour)

- Site: https://premierpadel.com/en (Next.js). Operated by the Premier Padel group (Premier Padel International Ltd, registered in England, and Premier Padel LLC, Qatar), per its privacy notice.
- Tournaments: calendar at https://premierpadel.com/en/tournaments and per-event pages (for example /en/tournaments-detail/...), with draws, results and videos. Form: HTML; iOS app (https://apps.apple.com/us/app/premier-padel/id6504236153) and Android app (https://play.google.com/store/apps/details?id=com.premierpadel).
- Rankings: the site's "FIP RANKINGS" menu item links to https://www.padelfip.com/fip-rankings/, so the tour uses the FIP ranking. It also has its own "PLAYERS" page https://premierpadel.com/en/ranking-male with player profile pages.
- Undocumented endpoints (noted, not used): loading the home and calendar pages once in a browser showed calls to https://api-prod.premierpadel.com/api/... including tournament/getTournaments, tournament/getLiveTournament and player/getPlayerRankings, after a POST to https://premierpadel.com/api/api-token. So the JSON appears to need a token issued by the site. No public documentation found.
- Terms: footer "Copyright 2026 All Rights Reserved". The link https://premierpadel.com/en/terms-and-conditions showed a privacy notice when checked, so no specific clause on data re-use or scraping was found. https://premierpadel.com/robots.txt returned 404.

## 4. Federação Portuguesa de Padel (FPP)

- Site: https://fppadel.pt (WordPress). Footer: "Copyright 2024 Federação Portuguesa de Padel. Todos os direitos reservados." robots.txt only blocks /wp-admin/.
- Tournaments:
  - "Calendário de Actividades 2026" PDF: https://fppadel.pt/wp-content/uploads/2026/10/Calendario-de-Actividades-2026-2.pdf, a table of month, dates, type (for example CIR circuit, FOR training, FPP), division (ABS, JOV, VET), event name, categories, class (points level, for example 2.000, 5.000, 10.000, FIP Bronze or Gold) and prize money. It mixes national circuit events, FIP events in Portugal, coach courses and national team camps.
  - Tournament calendar on the TieSports platform: https://tour.tiesports.com/fpp/calendar_(tournaments). It loaded in a headless browser (curl got 403) with tabs for countable and non-countable ranking tournaments, but the listing rendered empty in that session, so its content was not verified.
- Rankings: weekly rankings on TieSports: https://tour.tiesports.com/fpp/weekly_rankings?rank=absolutos, ...?rank=jovens, ...?rank=veteranos. The absolutos page (checked once) showed men's and women's tables dated 1 Dec 2026, with columns position, player name and points, a top 10 and a "VER MAIS" (see more) link. Server-rendered ASP.NET HTML: no JSON (XHR) requests were seen. Player pages sit on fpp.tiepadel.com.
- Other: player registration and login via TiePadel (https://www.tiepadel.com/official/pt/fpp; 403 to curl, not inspected). TieSports is a Portuguese company that has worked with the FPP since 2019 (per tiesports.com, seen via search).
- Feeds: fppadel.pt has a WordPress RSS feed (https://fppadel.pt/feed/, application/rss+xml) and the WordPress REST API (https://fppadel.pt/wp-json/ returns JSON). These cover news and pages, not rankings or tournament results.
- API: no documented API for rankings or tournaments found (FPP or TieSports).
- Terms: no terms-of-use page found on fppadel.pt (only "all rights reserved"). tour.tiesports.com and tiepadel.com robots.txt are Cloudflare-managed: "Content-Signal: search=yes,ai-train=no,use=reference" for all agents, with AI crawlers (including ClaudeBot and anthropic-ai) disallowed, and a statement that these are reservations of rights under Article 4 of EU Directive 2019/790.

## 5. Third-party platforms

- Tournament Software (Visual Reality): used by the LTA (see section 1). No public API documentation found.
- TieSports / TiePadel: used by the FPP (see section 4). No public API documentation found.
- Rankedin: no evidence found that the LTA, FIP, Premier Padel or FPP use it for official tournaments or rankings.
- Playtomic: Rocks Lane uses Playtomic for club social events (search results), but no evidence found that any of the four bodies uses it for official tournaments or rankings.
- MATCHi / MATCHi TV: no evidence found of any association data link. Search results show past Rocks Lane British Tour and FIP streams on the LTA event pages and Padel TV, not MATCHi TV. Not verified for current events.

## Questions for the asker

1. Which association do you mean: the LTA (British events such as Rocks Lane's Grade 4 and 5), FIP / Premier Padel (international pro tour), or the FPP (Portugal)? Or several?
2. What do you want to do with the data: show it on the club's own pages or on MATCHi TV streams, analyse it internally, or redistribute it? The answer decides whether a licence is needed (the LTA's terms require written consent for anything beyond personal use).
3. Is it club-level data you need (draws, results and entrants for events Rocks Lane runs, which the club or its referee may already hold in Tournament Software) or national ranking lists?
4. Would you be willing to ask the LTA (or Visual Reality) directly for a data feed or API access? That looks like the only compliant route for LTA rankings, given robots.txt and the terms.
5. For Portugal: do you already have a relationship with the FPP or TieSports that could give data access?
6. The ad draft shows four upcoming Rocks Lane dates read from the LTA search page. Under the LTA website terms (s.2.2 to 2.4), redistributing LTA content may need the LTA's written consent: is that a question for the club, the LTA, or fine as plain dates? And may we look further into tournament pages (necessary cookies only, one page at a time) for export or iCal options?

## Method and limits

- Pages were fetched with WebFetch, curl and a headless Chromium (Playwright) on 7 December 2026. Each ranking page was loaded at most once; no bulk download and no repeated calls to JSON endpoints.
- Not inspected because of robots.txt: competitions.lta.org.uk /ranking/ pages. Behind the cookie wall: only the Rocks Lane search page was read (necessary cookies only); other competitions.lta.org.uk pages were not inspected. Not reachable (Cloudflare challenge or 403): padelfip.com, tiepadel.com.

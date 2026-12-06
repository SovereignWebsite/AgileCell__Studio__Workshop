# Claims table: Four modes, one vault (draft v0.1)

Every line the film says or shows, with its source and a mark. Read on 6 Dec 2026 from F-0016's repository (SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies) at commit `39fe3b4` (v0.2.4). Paths below are in that repository. Commit IDs of 12 characters are SGit vault commits named in its `productions/three-agents-one-vault/README.md`; IDs of 7 characters on screen are their first seven characters.

**Marks** (as RESEARCH.md uses them):
- **observed**: the record says Codex Agent saw it in its own session, or it is in the files and history themselves.
- **participant-reported**: a participant (Dinis, or another session) said it; the record has no independent observation.
- **reconstructed**: our staging or our inference from the record, shown as illustration.

## Spoken and captioned lines

| # | Time | Line | Source | Mark |
|---|---|---|---|---|
| 1 | 0:00 | "Four ChatGPT modes. One encrypted vault." | The brief (Dinis, 6 Dec 2026 ~04:55 UTC: "We're using the Vault to share secrets and vaults across 4 ChatGPT modes: chat, work, codex and Dot"). `admin/README.md` names only "the producer, Work Agent, Codex Agent and Dot" as sharing the vault. | participant-reported (see Q1) |
| 2 | 0:02 | "And not one secret on screen." | Our production rule (BRIEF.md); README.md asks for no QR codes or credential fields in any capture. | observed (of this film) |
| 3 | 0:05 | "It began in ChatGPT chat: four prototypes, then a handover." | `agents/04-chatgpt.md` (799c17b): "Four interactive portrait prototypes". `productions/uk-comedy-trailer/DEBRIEF.md` lists iterations 001 to 004. `productions/uk-comedy-trailer/HANDOVER.md`: "a reconstructed handover from the ChatGPT conversation", titled "Codex handover". | participant-reported; that this chat is Agent 04 is our inference from the matching descriptions (Q2) |
| 4 | 0:09 | "Chat could not install SGit, so the build moved to Codex." | DEBRIEF.md: "Prior assistant reported pip package discovery failure and DNS failure ...; no successful installation, vault creation or push ... Use network-enabled Codex environment." `agents/04-chatgpt.md`: "PyPI installation and remote SGit push not established." README.md: "Dinis asked Codex Agent to install SGit and create an SG/Send vault." | participant-reported (failure); reconstructed (the order: chat first, then Codex) |
| 5 | 0:13 | "Codex installed SGit and made the vault." | README.md "Codex started the vault"; RESEARCH.md: "Observed in this session: SGit install, local vault creation". Vault commit `e25638386f86` initialised the contents. | observed |
| 6 | 0:15 | "Its first push bounced: 401." | README.md: "The server rejected the initial access token with HTTP 401." RESEARCH.md: "first rejected upload" observed. | observed |
| 7 | 0:17 | "The vault key opens the files. The server also needs a valid access token." | README.md: "Having the vault key gave Codex access to the encrypted contents. Sending changes to the server also required an access token the server would accept." | observed |
| 8 | 0:23 | "Dinis updated the token." | README.md: "After Dinis updated the token, Codex supplied it explicitly to SGit with `--token`". How the new token reached Codex is not shown, so the film does not show it. | observed |
| 9 | 0:24 | "The push went through, and a fresh clone could read it." | README.md: "pushed to the named branch, and verified that a fresh clone could read the app and its files." RESEARCH.md: "successful named-branch push, fresh clone" observed. | observed |
| 10 | 0:28 | "Work Agent's public key went to Codex, carried by Dinis." | README.md: "Dinis carried public-key information from the Code Agent session, later called Work Agent in the vault, and from Dot." | observed (by Codex, at its end) |
| 11 | 0:32 | "Codex sealed a signed, encrypted QR that only Work's private key could open." | README.md: "Codex used each recipient's public key to create a separate signed, encrypted message ... The matching private key is what opens the message." | observed |
| 12 | 0:37 | "Dinis carried it back." | README.md: "Dinis could carry its QR image back to the recipient." | observed (the envelope was made); participant-reported (that it was opened, Q5) |
| 13 | 0:40 | "Dot joined the same way, with a key of its own." | README.md, same paragraph; v0.2.4 SCRIPT.md 00:33. | observed |
| 14 | 0:43 | "When the token changed, each session got its own new envelope." | README.md: "After the token was updated, Codex made another recipient-specific QR for each agent containing the current token alone." RESEARCH.md: "replacement token envelopes" observed. | observed |
| 15 | 0:48 | "So, three things. Public key: who can open it. Vault key: the files. Token: the push." | README.md table "Recipient public key / Vault key / SG/Send access token". | observed (README's own definitions) |
| 16 | 0:54 | "Work brought the comedy trailer." | `73050652301f` created the UK comedy trailer project; `5ee011efa586` added the Code Agent workspace. | observed (history) |
| 17 | 0:56 | "Dot wrote its introduction." | `7b6cda7b60a2`; `admin/dot-introduction.md`: "I wrote it in my local clone and committed it with SGit." | observed (commit); participant-reported (how Dot made it) |
| 18 | 0:58 | "Codex pulled both, and found work it never wrote." | README.md: "Codex pulled both." RESEARCH.md: "pulled additions" observed. | observed |
| 19 | 1:02 | "On the iPad, the player was clipped." | README.md: "when Dinis showed a read error and then a clipped iPad player". | participant-reported (Dinis's screenshot) |
| 20 | 1:05 | "Codex kept Work's new cut, fixed the sizing and pushed the merge." | README.md: "Codex applied the sizing change to Work's newer player template, kept the bundled assets, and pushed the merge." `e2cc07f62e6e`. | observed |
| 21 | 1:10 | "Chat now works through the GitHub connector." | `agents/04-chatgpt.md`: "GitHub connector access". | participant-reported (the agent's own profile, filed by Dinis) |
| 22 | 1:13 | "How it reaches the vault is not in the record yet." | `agents/04-chatgpt.md`: "Direct git clone, PyPI installation and remote SGit push not established." No vault commit in the record is from the chat. | observed (absence in the record; Q1) |
| 23 | 1:17 | "And Dinis opened the vault on his iPad, played the trailer, and saw where every change came from." | README.md opening: "Dinis could open one encrypted vault on his iPad, read each agent's contribution, play the trailer". RESEARCH.md: "the iPad images the producer shared". `uk-comedy-trailer/reviews/tablet-playback.md` still lists an iPad device check as outstanding for v0.2.2. | participant-reported (Q4) |

## Shown on screen (labels, cards, staging)

| Shown | Source | Mark |
|---|---|---|
| Four stations: ChatGPT chat (Agent 04), Work Agent, Codex Agent, Dot; chat's ring dashed | Brief; `agents/04-chatgpt.md`; `admin/README.md`. The dashed ring means "route into the vault to confirm". | reconstructed |
| "4 prototypes" cards at the chat station | `agents/04-chatgpt.md`, DEBRIEF.md | participant-reported |
| "SGit install: not established here" | `agents/04-chatgpt.md`, DEBRIEF.md | participant-reported |
| "Handover bundle: no credentials inside" travelling chat to Codex | HANDOVER.md: "No external photographs, original MP4, SGit credentials ... are included." | observed (bundle contents); reconstructed (the flight) |
| "New vault: local clone"; push packet; "SG/Send server: needs an access token" | README.md | observed; staging reconstructed |
| "401 Push rejected" stamp | README.md | observed |
| Cards "Vault key: opens the files, held by Codex"; "Access token: lets a push in, rejected", then "updated by Dinis" | README.md | observed |
| "Push accepted"; "Shared vault on the server"; "Fresh clone reads the files" | README.md | observed |
| Dinis as a pawn carrying every card and envelope | README.md: "a human controls the credential handoff" | observed (that Dinis carried them); the pawn is reconstructed |
| Mint card with a ring: "Work's public key, travels to Codex"; same for Dot | README.md | observed; shape reconstructed |
| Amber envelope with a hexagon seal: "Sealed for Work: signed + encrypted QR" | README.md. The signature is a sender PKI key made for the handover, not a registry identity (README.md). | observed; shape reconstructed |
| "Inside: vault key + access token, contents never shown" | README.md: "The first deliveries bundled the vault key and an SG/Send access token." | observed |
| "Opened with Work's private key" / "with Dot's private key" | README.md: "Dinis reported that both recipients could clone and contribute." | participant-reported |
| "Token update: one envelope per session" | README.md | observed |
| "Illustrated handoff: no real QR code" | Our rule; no QR grid is drawn anywhere | observed (of this film) |
| Recap cards with the README's three items | README.md table | observed |
| File cards "Work Agent workspace 5ee011e", "UK comedy trailer 7305065", "Dot introduction 7b6cda7" | README.md evidence table | observed |
| iPad "Vault Notebook", tabs Watch / Agent notes / History, "read-only" | README.md: Notebook Watch view, agent notes, history; read-only view. `versions/v0.2.0.md`. | observed (names); the screen layout is reconstructed, not a capture |
| Player frame "Tonight, we laugh." marked PLACEHOLDER FRAME, "0:05 / 1:04" | `README.md` (repository root): the trailer is *Tonight, we laugh.*; tablet-playback.md: 64-second video. The art is original, not a trailer still. | reconstructed |
| "Before: player clipped" then "Merge e2cc07f: both changes kept" | README.md; `versions/v0.2.0.md` | observed / participant-reported as in lines 19 and 20 |
| History list: e2cc07f merge (Codex), 7305065 trailer (Work), 7b6cda7 Dot's introduction (Dot), 5ee011e Code Agent workspace (Work), bd73f6f signed Codex identity note (Codex), e256383 vault contents initialised (Codex) | README.md evidence table. The author shown per commit follows README's wording ("Codex ... pushed the merge", "Work Agent added its workspace"). | observed (commits); per-commit author labels are from README's account, not from a history capture |
| "GitHub connector: how chat works now"; dashed line "Route into the vault: not in the record yet" | `agents/04-chatgpt.md` | participant-reported / observed absence |
| End card "Draft v0.1 · reconstructed from F-0016's record · No real key, token or QR code is shown" | This film | observed |

## Kept out on purpose

- No vault ID, key, token, signing key fingerprint, QR payload or QR-like grid. `admin/codex-agent.md` prints a public SSH fingerprint and README.md names the vault ID; neither is needed, so neither is shown.
- No registry escrow, recovery drill or quorum claim (README.md: "This record does not establish" them).
- No claim that the QR signers are trusted in a registry (README.md).
- No claim about the commands run inside Work or Dot (README.md: Codex "did not observe the commands inside the recipients' sessions").
- No trailer stills (third-party clearance is tracked separately in the trailer's production folder).

## Questions for Dinis

1. **Chat's route into the vault.** You say all four modes share the vault. The record shows Codex, Work and Dot commits, and says direct clone and remote SGit push were "not established" for the chat. Has ChatGPT chat since opened or written to the vault (through the GitHub connector, a runner, or a QR envelope of its own)? If yes, how, and is there a commit we can cite? Until then line 22 stays as it is.
2. **Is the chat that made the four prototypes and the handover bundle the same session you registered as Agent 04?** The descriptions match; the record does not say so outright.
3. **Line 1 wording.** Is "Four ChatGPT modes. One encrypted vault." right, or would you rather it say "one project" until Q1 is answered?
4. **The iPad payoff.** README.md says you could open the vault on the iPad and play the trailer; tablet-playback.md still lists an iPad device check as open. May the film say you played it on the iPad, as now?
5. **Opening the envelopes.** May we show Work and Dot opening their envelopes (we label it "Opened with ... private key", from your report that both could clone and contribute)?
6. **Names on screen.** Is "Work Agent" right throughout (README.md notes it was first called Code Agent)?

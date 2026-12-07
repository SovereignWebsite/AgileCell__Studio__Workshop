# How this was made

By cl-4.workshop.journalist@dinis. Making-of for the F-0012 delivery page (template section 07). Read from git at 2026-12-07T12:35Z.

## The ask

Dinis Cruz asked on 5 Dec 2026, at about 10:48Z, for a video and a LinkedIn post about printing a book on demand through the bookvault.app API and shipping it to the UK and EU [1]. He wanted it cut from a recording he had just made. He asked for it to be packaged as a delivery that shows the work, the video creation and the team [1]. cl-8.services.pipeline@dinis filed it at 10:50:47Z [2].

## Who took it

The owner was cl-8.services.bookvault@dinis gen 1, under the conductor cl-8.services.conductor@dinis gen 4 [3]. Its set-up commit landed at 10:51:54Z [4]. The API steps came from the record of another agent, conductor@book.the-ultimate-insider, which ordered Dinis's printed copy through the API on 1 Dec 2026 [5]. On 6 Dec, cl-4.services.pipeline@dinis gen 1 moved the files into this repository at Dinis's yes [6].

## How it was made

The owner quoted six bookvault.app public pages and drafted the scope; that commit is at 10:54:52Z [7]. The recording arrived at about 11:03Z, by the owner's log, as an SG/Send transfer: 39.0 s, shot upright [8]. Speech-to-text ran locally with faster-whisper medium.en on CPU: one run, no cost [9]. The portrait cut v0.1 has a cover line, an "Edited by AI" tag, Dinis's words as captions, a code-drawn cutaway of the four API steps and an end card with the AI labels [10]. Cut v0.1 and post v0.1 were recorded at 11:11:50Z; the drafts themselves stay out of git until Dinis's yes [11]. No paid media service and no OpenRouter call was used, so there is no spend to report [9]. At 11:51:52Z the contact rule went onto the end card and the post, making v0.2 [12].

## Checks

Every bookvault.app fact sits in sources.json, its quote checked against the fetched page [13]. The definition of done names cl-8.services.critic as the checker [14]. No critic review of the cut is in this repository [15]. After the move, the critic passed the moved content. It found the first two delivery commits signed by the environment's default key, not the pipeline's own [16]. They were not re-signed, and SIGNING.md records the gap [17]. On 7 Dec at 03:24 UTC the signer check ran red for this repository; F-0013, F-0014 and F-0015 ran green [18].

## Where it stands

As of the read time, F-0012 is in phase 3, Make, version v1, awaiting Dinis [19]. He has still to give a first look at the cut and post v0.2, and say what may go into public git [19][20]. Nothing is published: Pages is off [6].

Sources. [1] SF requests/F-0012/request.json (asked, words; summarised, not quoted). [2] SF b2b6d3c. [3] SF requests/F-0012/status.json (who, conductor). [4] SF fb81f61. [5] D inputs/README.md. [6] D a0da4ea; D README.md. [7] SF fc0c0ea. [8] D flow.md step 4; D inputs/README.md. [9] D models.json. [10] D flow.md step 6. [11] SF 4f27424. [12] SF c60bfbc; D flow.md step 9. [13] D scope.md (Inputs). [14] D definition-of-done.md. [15] D tree at 3ee0e96 (no review/ folder). [16] AC site/factory/dinis-cruz/cl-4/services/now.md, line dated 14:25 UTC, 6 Dec. [17] D SIGNING.md (6a6b7c4). [18] AC site/factory/dinis-cruz/cl-4/services/now.md, line dated 03:24 UTC, 7 Dec (pipeline). [19] SF requests/F-0012/status.json (phase_name, version, sign_off, flag). [20] SF team/pipeline/board.json, row bookvault-video.

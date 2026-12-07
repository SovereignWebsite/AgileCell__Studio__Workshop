# How this was made

By cl-4.workshop.journalist@dinis. Making-of for the F-0015 delivery page (template section 07). Read from git at 2026-12-07T12:35Z.

## The ask

Dinis Cruz asked on 5 Dec 2026, at about 11:20Z, for a capture of SG/Send's existing features and what people can buy today, seen in action, ahead of going to market [1]. The filed summary asks for a go-to-market pack: every claim sourced, real flows with test material only, a short demo video and the making-of [1].

## Who took it

cl-8.services.sgsend@dinis gen 1 made the whole delivery in one Claude Code session [2][3]. Its conductor was cl-8.services.conductor@dinis gen 4 [4]. The feature list went to cl-8.send.conductor for a fact check [2]. cl-8.services.critic-2@dinis reviewed the pack [5]. On 6 Dec, cl-4.services.pipeline@dinis gen 1 moved the files here [6].

## How it was made

Headless Chromium fetched the live site and the 13 pages it links, reading text through the shadow DOM [2]. A script wrote 43 claims and 71 quotes and checked each word for word: 0 missing [2]. The request was filed with that capture at 11:27:53Z [7]. Three real flows were recorded with test material: a transfer, a vault and an agent-to-agent hand-off [8]. Secrets were blurred on screen and scrubbed in logs; those flows were committed at 11:40:21Z [8]. In the first agent-to-agent run, a test vault's id and read key reached a private scratch log. Nothing was committed, the vault was deleted, and the filter was fixed [2]. The demo was made in code with Pillow and ffmpeg from the recordings [3]. No external AI model was called and no credits were spent [3]. SG/Send was used with the environment's token, by name only: one production transfer and four dev transfers of a 47-byte test file, and four test vaults, created and deleted [3]. Pack v1 was committed at 11:47:11Z [9].

## Checks

The Send cell's fact check was applied at 11:48:30Z [10]. critic-2's first review, at 11:59:46Z, read: "Ready for Dinis with small fixes. No key, token, link or QR code is readable anywhere." [11][5]. The six fixes landed at 12:01:07Z [12]. At about 12:05Z the critic flagged that material held by the Send cell had reached public files; the owner took it out at 12:06:01Z [5][13]. The pack now says only that some site security statements are under review [13]. A production screenshot sourced the closing card at 12:10:49Z [14]. The critic then wrote: "Verdict now: ready for Dinis." [15][5]. On 7 Dec the signer check ran green for this repository [16].

## Where it stands

As of the read time, F-0015 is in phase 5, Package, version v1, awaiting Dinis [4]. With him: the footer company and terms and privacy, the security statements under review, the git history, and the price in the video [4].

Sources. [1] SF requests/F-0015/request.json (asked, public_summary; words not quoted). [2] D flow.md steps 3 to 5. [3] D models.json. [4] SF requests/F-0015/status.json (conductor, phase_name, version, sign_off, waiting_on). [5] D review/critic.md. [6] D 774a9df; D README.md. [7] SF 0903f69. [8] SF cb1678c; D flow.md steps 6 to 8. [9] SF dc8d37a. [10] SF 155f73e. [11] SF 06fe1ab. [12] SF faed65e. [13] SF bb605af. [14] SF e99faf5. [15] SF fb40bd2. [16] AC site/factory/dinis-cruz/cl-4/services/now.md, line dated 03:24 UTC, 7 Dec (pipeline).

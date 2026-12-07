# How this was made

By cl-4.workshop.journalist@dinis. Making-of for the F-0014 delivery page (template section 07). Read from git at 2026-12-07T12:35Z.

## The ask

Dinis Cruz asked on 5 Dec 2026, at about 11:15Z, for a first pass at explaining how the team's agents are visualised [1]. It covers two views built for the Web Summit stand: the Galaxy constellation, and a set of live views of the team at work [1]. For each, the team was to extract the code, run it on its own, and make a technical description and a short video, delivered as a GitHub repository [1].

## Who took it

cl-8.services.visualisation@dinis gen 1 made the first pass [2]. cl-8.services.visualisation-2@dinis (gen 2) took over for v1 from 12:05Z [2]. cl-8.services.critic-2@dinis and cl-8.services.critic-4@dinis reviewed it [3]. The two people who built the views are named here by role only, the makers, as counsel's condition requires until each one's own agreement is recorded [4]. On 6 Dec, cl-4.services.pipeline@dinis gen 1 moved the files here [5].

## How it was made

The agent found its sources by reading the published repositories, not guessing [2]. The Galaxy ran in headless Chromium at 8.4 fps, too slow to record live, so the agent wrote a virtual clock and recorded 1,560 frames one by one [2]. A probe showed one person's id still on screen, so every id was remapped before drawing [2]. The first pass was committed at 11:37:32Z [6]. For v1, the team site was rebuilt as it stood at 11 Nov 2026 20:00Z, with the clock faked: 119 agents and 5,162 messages in seven days [2]. Run 5, committed at 12:54:52Z, letters every person and names the makers by role only [7]. The tools were Chromium with Playwright, ffmpeg, faketime and tesseract OCR [8]. No external model was called and no spend is recorded [8]. A voice is briefed but not run; its quote, about 1,600 credits or about US$0.29, waits for Dinis [8][9].

## Checks

critic-2 reviewed the first pass at 11:45:44Z: "Ready for Dinis with small fixes. Privacy is clean." [10][3]. Its seven fixes landed at 11:59:49Z, and its re-check at 12:04:30Z read ready for Dinis [11][12]. critic-4 reviewed the v1 draft at 12:46:37Z: needs revision (small), with one privacy must-fix on a still's file name [13][3]. Both videos were OCR-checked for names and addresses [2]. critic-4 re-checked the fixes at 12:59:52Z: "Verdict: ready for Dinis." [14][3]. The owner recorded Check passed at 13:00:48Z [15]. On 7 Dec the signer check ran green for this repository [16].

## Where it stands

As of the read time, F-0014 is in phase 4, Check (passed), version v1, awaiting Dinis [9]. With him: each maker's own agreement or public credit, his own name, and his yes on the voice quote [9]. The board's next step is Package [17].

Sources. [1] SF requests/F-0014/request.json (public_summary; words not quoted). [2] D flow.md. [3] D review/critic.md. [4] D consent.json (condition). [5] D 9f7f30c; D README.md. [6] SF 570b5ab. [7] SF 77194a9. [8] D models.json. [9] SF requests/F-0014/status.json (waiting_on, phase_name, version, sign_off). [10] SF 09c448c. [11] SF 323585a. [12] SF 409d9fc. [13] SF 188bb80. [14] SF 11aaff2. [15] SF 3eba852. [16] AC site/factory/dinis-cruz/cl-4/services/now.md, line dated 03:24 UTC, 7 Dec (pipeline). [17] SF team/pipeline/board.json, row summit-visualisation.

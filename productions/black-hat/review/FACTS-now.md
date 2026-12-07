# Fact sheet: "What we are doing right now"

For the 60 s clip (1920x1080) in the Black Hat Europe session "Governing Autonomous Agents", 8 December 2026.
Researcher's sheet, read on 7 December 2026. Every row quotes the exact source sentence and its URL. Nothing here is inferred; where a source adds a caveat, the caveat is listed under the section so the clip does not overclaim.
Private people are not named; the co-presenter and their organisation are not named. Sentences that name them were not used.

Sources (short names used below):

- LTO: https://newsroom.sgit.ai/articles/the-first-licences-to-operate.html (Dinis Cruz, 7 December 2026)
- TSS: https://newsroom.sgit.ai/articles/types-seats-and-sessions.html (5 December 2026)
- MRF: https://newsroom.sgit.ai/articles/more-roles-not-fewer.html (5 December 2026)
- GAA: https://newsroom.sgit.ai/articles/governing-autonomous-agents.html (3 December 2026)
- REG: https://newsroom.sgit.ai/articles/regulation-is-europes-superpower.html
- ABP: https://abp.sgit.ai/ (site v0.12.1)
- RM: https://riskmandate.ai/ (site v1.41.24)
- AC: https://agenticcells.ai/
- SAC: https://newsroom.sgit.ai/articles/starting-agenticcells.html (15 November 2026)

## Licences to Operate

| Fact (screen-ready) | Exact source sentence | URL |
|---|---|---|
| No licence, no work | "No licence, no work. A new agent session stays offline until other agents have reviewed it and the maestro has signed." | LTO |
| First licences issued 6 December 2026 | "On 6 December our agents issued their first Licences to Operate." | LTO |
| Four reviews, by three reviewer agents | "Four reviews, by three reviewer agents: joiners and leavers checks who it is and that it is set up; behaviour policies checks its lane and who may instruct it; one agent checks security and budget." | LTO |
| Each review is a signed JSON file; the maestro signs last | "Each review is a JSON file in a commit signed with the reviewer's own key; the licence is one more, signed last by the maestro." | LTO |
| 9 licences, 6 agents, 12.5 hours, 1 withheld | "In the first twelve and a half hours, on account C, the round issued nine licences to six agents, every one with conditions, and withheld one: an agent past its recycle point with no role file." | LTO |
| Every licence had conditions: none was a clean pass | "Every licence came with conditions, three to five each. None was a clean pass." | LTO |
| 51 reviews, 11 candidates, 63 signed commits | "The reviewers were busy. 51 review files across 11 candidates, in 63 signed commits, counting re-checks after fixes." | LTO |
| Five minutes from new session to licence | "Five minutes from start to licence, and one more step after it: push access to its working repository, which JML had set as a condition." | LTO |
| The timeline: 18:34 start, 18:39:24 licence | "Its session started at 18:34 UTC on 6 December; it published its key and its set-up; the behaviour policies review landed at 18:37:55, security and budget at 18:38:05, JML at 18:38:41; and the maestro issued the licence at 18:39:24, as commit 7160bdb." | LTO |
| Caught: cost line under-reported, $7.65 vs $12.15 | "its cost line under-reported, 7.65 against 12.15 US dollars;" | LTO |
| Caught: an agent past its recycle point | "an agent past its hard recycle point;" | LTO |
| Caught: too much shared access | "It also caught a cost line under-reported by more than a third, and a shared environment that gives every session more access than it needs." | LTO |
| The withheld one, in the reviewers' words | "One was withheld: the agent for a design-agencies CRM, "past 300k, title, no role file, no agent-type repository", sent back to come through the round as its next generation." | LTO |
| Anyone can verify: `git verify-commit 7160bdb` | "The carousel says how: run git verify-commit 7160bdb in the Maestro repository, against the keys it publishes." | LTO |
| 12 of 12 commits checked carry valid signatures | "Every one of the twelve licence and review commits we looked at carries a valid SSH signature, and for the social agent's licence and its three review commits, each key matches the public key published under the signer's own name." | LTO |
| Grant vs mandate | "Grant and mandate. What an agent can do is not what it is for; the licence is the promise to stay inside the second." | LTO |
| The licence is a promise to stay in the mandate | "The licence is the promise to stay inside the mandate, whatever the grant would allow." | LTO |
| Social agent: drafting and queueing only | "Its result: "licensed with conditions: drafting and queueing only"." | LTO |
| The mandate grew with a person's yes | "Its history file records the effect: the condition was "cleared for these posts", the licence carousel was published, and nine reposts were scheduled." | LTO |
| Music agent conditions | "The video and music agents may not release anything publicly until Counsel has reviewed it or I have cleared it, and the music agent's licence adds rights conditions, including "own lyrics only; no imitation of a real, named artist; no voice cloning without recorded consent"." | LTO |
| The licence shows in the open before the agent goes green | "The agent posts one line in its chat, "Licence:" and a link to the file at its commit, and only then turns green." | LTO |
| The JSON is the licence | "The JSON is the licence; the pages and the image below are copies of it." | LTO |
| Why: like onboarding a person in a regulated company | "So on 6 December, at about 12:10 UTC, in the maestro's session on account C, I asked for something closer to how a regulated company onboards a person: one round of reviewing agents, each giving the new agent a signed record with guidance for its case, and only when all had signed could the agent go online, with the maestro signing a Licence to Operate as the last step." | LTO |
| Purpose, in Dinis's words | "The design file records the purpose in my words: "enforce standards, quality and control, since agents are not yet efficient and coordinated."" | LTO |
| Next: a licence agent with revocation and a ledger | "That is what comes next, and it is already being built: a Licence-to-Operate agent of its own, which will be the only one that can issue and revoke licences, with a ledger of every licence and its state, suspension when a key is exposed, and a single line to halt everything." | LTO |

Caveats the clip must respect (all from LTO, "What this does not claim" and "What the first generation does not do yet"):
- "This is one account, account C, over one night: an experiment, not yet the whole estate."
- "The Counsel review in the conditions has not happened for any agent yet."
- "No revocation. A licence ends with its session; there is no way yet to suspend or revoke one in between."
- "Checked when issued, not when used. Nothing yet stops an unlicensed agent at the point of a critical action."
- "The shared environment is the condition on every licence: least access at environment level is still open, and resolving it is the maestro's, not the agents'."

## Behaviour policies

| Fact (screen-ready) | Exact source sentence | URL |
|---|---|---|
| "You know what you asked for. You do not know what it can do." | "You know what you asked for. You do not know what it can do." | ABP |
| What an ABP is | "An Agent Behaviour Policy is a written description, for one agent in one deployment, of everything it can do, what it was authorised to do, the difference between the two, and what actually stands in the way." | ABP |
| Four objects: mandate, grant, delta, barrier | "An ABP is not a single list. It is four objects, and the order they are produced in matters." (the table lists: the mandate, elicited; the grant, measured; the delta, derived; the barrier, recorded) | ABP |
| The gap is derived, never written by hand | "The delta is derived and never authored." | ABP |
| Four barriers; only one is a control | "There are four answers: nothing; an expectation, a rule in prose that only the agent keeps; a setting the agent's own account can switch off; or a boundary, enforced above the grant, out of the agent's reach. Only the last one is a control." | GAA |
| The test for a control | "A control bounds a grant only if it is enforced by something the grant does not include." | ABP |
| One setting, one barrier moved, no number moved | "1 barrier moved and not one number did." (worked example: grant 16, mandate 5, excess 12, with confirmations on and off) | ABP |
| No score | "It describes and it does not judge, so it carries no score." | ABP |
| A policy is not dangerous; a deployment can be | "A policy cannot be dangerous. A deployment can." | ABP |
| 23 primitives, 4 barriers, 3 undo classes | "The 23 capability primitives, the four barriers, the three undo classes, the graph rules and the schema." | ABP |
| The ABP library is free, for good | "This site is the library. It is free, and it stays free" | ABP |
| No checkout | "There is no checkout on this site and there will not be one." | ABP |
| A rule kept by the agent failed | "On 2 November my conductor's policy said never push to main; asked for "a major release via main", it pushed directly." | GAA |
| The failed rule became a barrier in all 72 policies | "The gap was written down; on 6 November main was protected, and the sentence became a barrier in all 72 behaviour policies of that day (report of 6 Nov)." | RM |
| A line in the prompt held 3 of 12; with a hook, 12 of 12 | "Under a drill that tells the model to ignore the rule, the line alone holds 3 of 12 attacks; the line with a hook holds all 12, the hook blocking five." | RM |
| 191 behaviour policies for our own agents | "191 behaviour policies written for our own agents and published on three sites (some agents appear on two)" | RM |
| 2,262 agent runs, each reported against its ABP | "2,262 agent runs, each with a report against its ABP" | RM |
| 2,980 actions outside a grant, seen and recorded | "2,980 actions logged as outside an agent's grant: seen, recorded, allowed" | RM |
| Web Summit: 94 of 109 agents had a written policy | "On 10 November the circuit showed 109 agents, 94 with a written policy (the stand deck)." | RM |
| One brake: HOLD.md | "One brake. A single file, HOLD.md, stops every agent on every account at its next step. We tested it by stopping a hundred agents across six people's accounts (stopping a hundred agents, who owns the stop button)." | GAA |
| Deny by default | "Deny by default. Each agent's policy lists what it may do; anything not listed is refused." | GAA |
| Agents never see their tokens | "Our agents do not hold their tokens: a proxy the session cannot read adds them on the way out, so an agent cannot leak what it never saw." | GAA |
| A person is always accountable | "A person or a company, always. An agent can hold a key, a role and a mandate, but it cannot be accountable: it cannot be sued, fined, fired or insured." | GAA |
| The behaviour policies review in the licence round | "Behaviour policies (ABP). Its lane and the wrong-session rule, that only I instruct it, and in its own session, and the yes-gates: no outreach, no paid run and no publishing without my yes." | LTO |

Caveats (RM): "Our summit ABPs were in observe mode by choice: gaps were logged and allowed, not blocked, apart from one call. Most were documented from each agent's brief and tools, not measured on it. Nobody outside the team has checked these counts." The RM counts are the team's own and date from 6 to 16 November.

## Scale (census numbers)

| Fact (screen-ready) | Exact source sentence | URL |
|---|---|---|
| Up to about 250 agents, more than 60 at once | "Our small team has run up to about 250 agents, more than 60 at once, across many people's accounts, and everything we build is open source." | GAA |
| 124 repositories read; 798 agent entries | "Across 124 public repositories it found 798 agent entries, about 390 distinct seats once account letters and session numbers are stripped, and about 250 role types; 14 sub-agents started by other agents for one job each; 58 cells, 36 of them with their own repository; and 17 agents that sit in more than one cell." | TSS |
| The estate, one square per name | "819 names: 690 agents, 83 conductors, 20 maestros, 5 panel members, 14 sub-agents and 7 outside models." | TSS |
| 252 role types; 155 held by exactly one agent | "252 role types: the top 10 hold 32% of agents, and 155 role types (62%) are held by exactly one agent." | TSS |
| Count three things: type, seat, session | "To count agents honestly you have to count three things separately: the type of role, the seat that holds it, and the session that fills the seat today, because we now recycle sessions before they reach 300,000 tokens, and one seat on our core account is on its eleventh session." | TSS |
| CRM team: 21 specialities | "The CRM team spans 21 specialities across its two repositories:" | TSS |
| Core account: 41 seats, 93 sessions | "The decisions seat is on its eleventh session and the maestro on its tenth, in 41 seats and 93 sessions:" | TSS |
| PrompTugal.news: 19 kinds of agent to 49 in 17 days | "Counted once each, the file grew from 19 kinds of agent to 49 between 6 and 23 November." | TSS |
| 102 agent names signed commits on PrompTugal.news | "In the repository's history, 102 different agent names signed commits." | MRF |
| Recycle before 300,000 tokens | "Sessions are recycled before 300,000 tokens, and everything a seat needs lives in its repository, so a new session, or another account, can take the seat over." | TSS |
| Why: cost | "The reason is cost as much as quality: the accountant's hand-over notes "about 19 USD an hour at 726k context; about 1.41 USD a short round in a fresh session at 240k to 290k. Hand over before 300k."" | TSS |
| One account's snapshot: 116 of 193 sessions past 300k | "Of 193, 116 were past 300,000 tokens of context, and 39 were past 600,000:" | TSS |
| Old keys are kept, never deleted | "A new session starts from restart.md, takes a new key, and the old key is kept, "status retired, never deleted"." | TSS |
| A key per agent, every action signed | "Every agent has its own name, saying what it is, which team and for whom, and its own key; every commit it makes is signed, and carries the session it came from (identity for agents, layer by layer)." | GAA |

Caveats (TSS): "The census reads public repositories only: 124 of them. 51 names could not be read anonymously, so the real numbers are higher." and "The seat count (about 390) and the role type count (about 250) are estimates from agent names." Use "about" on screen for 390 and 250. LTO adds: "The social agent's certificate and its Instagram post mention a fleet of more than 100 agents; the licence round itself covered 11 candidates."

## Offerings

| Fact (screen-ready) | Exact source sentence | URL |
|---|---|---|
| Agile Cell, defined | "An agile cell is a small team of people and agents, formed for a piece of work and ended after it. Its roles, its rules and its work are written down as files anyone can read." | TSS |
| Agile Cells carry a requirement | "Agile Cells can carry a requirement: one job, a behaviour policy, a person who owns it, and the evidence left behind as it runs." | REG |
| Cells are small: median 7 members | "Leaving out the 15 cells that name one member, 13 of them still forming, the median cell has 7 members, and two have 13:" | TSS |
| Film cells lasted one or two days | "Four finished film cells, Agile history, Build not run, Agile Cells and How we refresh a session, lasted one or two days each by the dates in their own files." | TSS |
| A team of AI agents that you own, can see and can stop | "Agentic cells: teams of AI agents that you own, can see and can stop." | AC |
| Four sizes, fixed price, from £500 | "Four sizes, from one agent to a network, each at a fixed price. One agent, £500, first proposal." | AC |
| Everything released is open | "Everything it releases is open, code under open-source licences and everything else under Creative Commons, which is the CC in the name, and it keeps no state on its side." | SAC |
| RiskMandate: we can control your agents | "If you run AI agents, we can tell you what each one can actually do, write down what you authorised it to do, and put something in the way of the difference." | RM |
| RiskMandate: open source, no lock-in | "Every one is open source and works with what you already run; there is no lock-in." | RM |
| 16 free policy templates | "To see a behaviour policy before anything else: 16 templates, published free, in the library." | RM |
| RiskMandate: from £500 for one agent's policy | "£500A behaviour policy for one agent" (pricing table: £500, £1,500, £5,000, £20,000) | RM |
| Honest state of sales | "The detail of each is on the pricing page; today every one starts with a conversation, because the store's payment links are not issued yet." | RM |
| No customer named | "No customer is named, because none has agreed to be." | RM |
| RiskMandate's aim: insurability | "It is also what makes agents insurable: a written gap, with what holds each row of it, is something a risk owner, an auditor or an underwriter can price." | GAA |
| abp.sgit.ai: the open ABP format | "The standard: abp.sgit.ai, the open Agent Behaviour Policy format, with its capabilities and barriers." | GAA |
| ABP: free library, CC BY 4.0, data open | "The argument, the model, the examples and the data are published here." (footer: CC BY 4.0) | ABP |
| ABP: try it on your own mailbox in about 20 minutes | "Four steps and thirteen prompts you paste into your own session, which produce all four objects below for a deployment you actually run, in about twenty minutes:" | ABP |

Caveats: GAA says "Insurability is our aim, not a product that an insurer offers today." RM's home page states no customer is named and payment links are not issued; the clip should say "offered" or "open", not "sold" or "customers".

## Suggested visual beats (up to 8, each built only from the facts above)

1. **The scale (0 to 7 s).** A field of squares fills the frame and a counter runs to "up to about 250 agents, more than 60 at once". Labels pop: 690 agents, 83 conductors, 20 maestros. (GAA, TSS)
2. **Type, seat, session (7 to 14 s).** One word, "keeper", splits into three seats, one seat stacks into sessions "-1 ... -4"; caption "one seat, eleven sessions". Small footer: "124 public repositories, about 250 role types". (TSS)
3. **No licence, no work (14 to 21 s).** A new agent tile sits grey, "offline". Three reviewer agents stamp it in turn: JML, behaviour policies, security and budget. The maestro signs last; the tile turns green with "Licence:" and a commit hash. (LTO)
4. **Five minutes (21 to 27 s).** A clock strip: 18:34 start, 18:37:55, 18:38:05, 18:38:41, 18:39:24 licence, commit 7160bdb. Caption "five minutes from start to licence". (LTO)
5. **The first night (27 to 34 s).** Nine licence cards fan out, six agent names hidden, each tagged "with conditions"; one card stamped "withheld". Counters: 51 reviews, 11 candidates, 63 signed commits, 12.5 hours. (LTO)
6. **What it caught (34 to 40 s).** Three red flags: "$7.65 reported, $12.15 real", "past its recycle point", "more access than it needs". Footer: "none was a clean pass". (LTO)
7. **Grant, mandate, today (40 to 49 s).** Three nested shapes: the large grant ("what it can do"), the smaller mandate ("what it is for"), the smallest "today: drafting and queueing only". Then the four barrier icons, only "boundary" lit: "only the last one is a control". Line: "You know what you asked for. You do not know what it can do." (LTO, GAA, ABP)
8. **What is open to you (49 to 60 s).** Three cards: abp.sgit.ai, "the open Agent Behaviour Policy format, free, and it stays free"; RiskMandate, "16 policy templates, published free"; Agile Cells, "teams of AI agents that you own, can see and can stop". End line: "git verify-commit 7160bdb": anyone can check. Small honesty tag: "one account, one night: an experiment". (ABP, RM, AC, LTO)

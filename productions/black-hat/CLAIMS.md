# Claims table: Black Hat clips (draft v0.1)

Every factual line on screen, with its source. All sources are newsroom.sgit.ai articles by Dinis Cruz, read on 7 Dec 2026:
GAA `governing-autonomous-agents` (3 Dec), REG `regulation-is-europes-superpower` (3 Dec), CCI `classifying-our-own-control-incidents` (3 Dec),
STORM `see-the-storm-coming` (4 Dec), ACC `accountable-all-the-way-up` (4 Dec), LTO `the-first-licences-to-operate` (7 Dec).
Paraphrases are marked (p). The co-presenter is not named anywhere in the clips or the deck.

## Clip 1: governing (what we do), 71 s

| Time | On screen | Source |
|---|---|---|
| 0:00 | at our busiest, about 250 agents, run by one small team | GAA: "At our busiest our small team has run about 250 agents" |
| 0:05 | more than 60 at once | GAA: "more than 60 at once" |
| 0:08 | across many people's accounts, each one a wall | GAA: "across many people's accounts"; "each account is a wall" |
| 0:09 | Two months. Everything we build is open source. | GAA: "for the last two months"; "everything we build is open source" |
| 0:12 | 1 key per agent; every commit signed, with the session it came from | GAA: "its own key; every commit it makes is signed, and carries the session it came from" |
| 0:13 | more than 50 sub-agents started by the newsroom's own session, by October | GAA: "this newsroom's own session had started more than fifty sub-agents by October" |
| 0:14 | 106 hand-overs to fresh sessions, in 147 sessions (one team) | GAA (agents that retire themselves): "handed their roles to fresh sessions 106 times in 147 sessions" |
| 0:14 | 5 agents on a decision panel, each signs its opinion with its own key | GAA: "each of its five agents signs its opinion with its own key" |
| 0:15 | 100 agents stopped across six people's accounts, by one file | GAA: "stopping a hundred agents across six people's accounts"; "A single file, HOLD.md" |
| 0:15 | 99.4% of tokens a long session spent re-reading itself (11 Nov) | GAA: "On 11 November we measured a long session spending 99.4% of its tokens re-reading itself" |
| 0:22 | Mandate (what it was asked) and reach (what its keys and tools can do); the gap is where the risk lives | GAA (p): "the difference between the two is where the risk lives" |
| 0:26 | Our own site factory. Asked: one repository, one DNS change. Could: delete any repository in the organisation, change or delete any CNAME in the zone | GAA: "needed to create one repository and make one DNS change; the token ... could delete any repository in the organisation, and its cloud role could change or delete any CNAME in the zone" |
| 0:31 | nothing / an expectation / a setting / a boundary; only the last is a control | GAA: "There are four answers ... Only the last one is a control." |
| 0:35 | 2 November: never push to main; asked for "a major release via main", it pushed; the barrier was an expectation | GAA "A rule kept by the agent is not a control" |
| 0:40 | Three questions and our answers | GAA "In short" (p) |
| 0:49 | No licence, no work, 6 December; four reviews (joiners and leavers, behaviour policies, security, budget); the maestro signs | LTO abstract and "In short" |
| 0:52 | 9 licences to six agents in the first 12.5 hours, every one with conditions; one withheld | LTO: "the round issued nine licences to six agents, every one with conditions, and withheld one" |
| 0:53 | It caught a cost line under-reported by more than a third | LTO: "a cost line under-reported by more than a third" |
| 0:53 | There is no deny button: accept for a stated interval, fund the work, fix it; silence escalates; agent, operator, business owner, C-level | ACC "In short"; "from the operator to the business owners ... all the way to the C-Level" |
| 0:58 | One brake: HOLD.md stops every agent on every account at its next step | GAA "One brake" |
| 1:00 | 100 agents, 6 accounts, 9 November; pausing took seconds; hearing the order took 5 min to 2 h 36 min | GAA "Stopping is fast; hearing is slow" |
| 1b brake | "9 November: 100 agents, 6 accounts. The Big Stop was a message. Since 12 November, a stop is a file." | STOP (stopping-a-hundred-agents): "could we actually stop a hundred agents across six people's accounts?"; "The Big Stop was a message. The two stops that followed, on 12 November, were files" (fix from the journalist's fact-check, fda607d) |
| 1:03 | Since 2 December our conductors are woken by messages, not timers | GAA, same paragraph |
| 1:06 | An Agent Behaviour Policy: the mandate, the real reach, and what holds every row of the gap | GAA "The thread" (p) |

Staging, not fact: the swarm shows 250 dots and 62 lit ("more than 60"); the walls between accounts are drawn as seven sectors, not a count of accounts; the order in which the hundred agents go dark is illustrative.

## Clip 1a: now (what we are doing right now), 78 s, draft v0.2

Sources added: TSS `types-seats-and-sessions` (5 Dec), MRN `more-roles-not-fewer` (5 Dec). Research sheet with exact sentences: review/FACTS-now.md.

| Time | On screen | Source |
|---|---|---|
| 0:00 | One person. Six Claude accounts. | TSS: "Dinis Cruz owns six Claude accounts"; "Each account has a maestro" |
| 0:03 | 819 names across our team's public repositories: 690 agents, 83 conductors, 20 maestros, 14 sub-agents, 7 outside models, 5 panel members | TSS: "819 names: 690 agents, 83 conductors, 20 maestros, 5 panel members, 14 sub-agents and 7 outside models" |
| 0:15 | The census, 5 December 2026: 124 public repositories read, 798 agent entries, about 390 seats, about 250 role types | TSS "The census" (seats and role types are estimates, kept as "~") |
| 0:26 | 58 agile cells; a small team of people and agents, formed for a piece of work and ended after it; median 7 members; film cells lasted one or two days; 17 agents in more than one cell | TSS "Agile cells" |
| 0:36 | About 250 role types; the top 10 hold 32%; 155 (62%) held by exactly one agent | TSS: "252 role types: the top 10 hold 32% of agents, and 155 role types (62%) are held by exactly one agent". The column heights are drawn to that shape, not read per type. |
| 0:40 | PrompTugal.news, 17 days: 19 to 49 kinds of agent | MRN/TSS correction: "the file grew from 19 kinds of agent to 49 between 6 and 23 November" |
| 0:45 | Type keeper, seat cl-8.crm.keeper, session cl-8.crm.keeper-4 | TSS table |
| 0:47 | One seat, 11 sessions; the decisions seat on our core account, 10 keys retired, never deleted | TSS: "Our core account's decisions seat has 11 published keys, 10 of them retired"; "status retired, never deleted" |
| 0:50 | Recycled before 300,000 tokens; the seat lives in its repository | TSS "Why it holds" (p) |
| 0:51 | 193 sessions on one account (30 Nov): 116 past 300k, 39 past 600k | TSS: "Of 193, 116 were past 300,000 tokens of context, and 39 were past 600,000" |
| 0:55 | 6 December, one account, one night: a new session stays offline until reviewed and the maestro has signed; four reviews | LTO abstract; LTO "What this does not claim" (one account, an experiment) |
| 1:01 | 9 licences to six agents in the first 12.5 hours, every one with conditions, one withheld; it caught a cost line under-reported by more than a third, an agent past its recycle point, a shared environment with more access than it needs | LTO abstract |
| 1:04 | Each review a signed JSON file in a signed commit; the licence, one more | LTO "The record" (p) |

Staging, not fact: the galaxy, the disc sizes and the positions of the lights are illustrative; the 58 cell rings have illustrative sizes around the median of 7.

## Clip 2: superpower, 60 s

| Time | On screen | Source |
|---|---|---|
| 0:00 | Regulation is Europe's superpower; when the EU writes a rule, much of the world ends up following it | REG "The superpower" |
| 0:04 | The Brussels effect, named by Anu Bradford (2020) | REG: "Anu Bradford named this the Brussels effect in her 2020 book" |
| 0:10 | Its weakness: the cost of applying it; NIS2, CRA, AI Act published once, flat, the same for everyone; every company works out alone what applies, and then proves it | REG abstract and "In short" |
| 0:12 | a bank, a five-person software firm | REG: "from a bank to a five-person software firm". The other tiles say only "a company". |
| 0:15 | around 100 tech-focused laws, over 270 regulators (Draghi report, September 2024, as reported by Legal Dive) | REG, quoting Legal Dive; REG notes Dinis did not re-read the report |
| 0:20 | That work is a non-functional requirement, and NFRs never scaled. Now they can. | REG "In short" |
| 0:27 | An Agile Cell: one job, a behaviour policy, a person who owns it, evidence left as it works | REG "In short" |
| 0:29 | A sketch: the CRA vulnerability reporting cell; its five steps; a person approves and sends, a one-way door; each step a signed commit | REG "What changed: cells" |
| 0:33 | Reporting obligations since 11 September 2026; in full from 11 December 2027; we have not built this cell | REG, citing the European Commission; "we have not built a CRA cell" |
| 0:39 | The law as a fractal semantic graph: a directive, a national law, a standard, a company policy, a control, a line of code; down, up, across, since | REG "the law as a fractal semantic graph" |
| 0:43 | One control (signed commits with a required review) serves NIS2 risk-management measures, CRA secure development requirements and the company's own policy: one node, three edges, one piece of evidence | REG, same section |
| 0:45 | Our AI Act graph: 1,523 nodes | REG: "We built a graph of the AI Act with 1,523 nodes" |
| 0:51 | The agents need rules too: the policy before, the classification after; a European approach could ask for both | REG "The agents need rules too" |

## Clip 3: incidents, 63 s

| Time | On screen | Source |
|---|---|---|
| 0:00 | 16 November 2026: OpenAI, with MITRE, published a draft framework for classifying AI control incidents and their severity, v0.1 | CCI abstract |
| 0:03 | "an early proposal for discussion, not an agreed industry standard" | CCI, quoting the announcement |
| 0:07 | The incident test: 1a uninstructed, 1b beyond authorised scope (four sources), then 2 meaningful control compromise or 3 adverse consequence | CCI "What the draft says" (p) |
| 0:18 | finding, event, suspected incident, blocked attempt, near miss; a near miss needs evidence a final-stage safeguard stopped it | CCI, same section |
| 0:25 | Severity rated twice: actual and potential impact, L1 Low to L5 Critical, rated separately, never added | CCI "Two ratings on one scale" |
| 0:33 | Four of our own cases and their verdicts (our reading, not the draft's authors') | CCI "Four of our own cases" |
| 0:44 | Is a rule kept only by the agent a control boundary? | CCI abstract |
| 0:48 | Reconstructed after (a prompt, a role in a cloud console, a ticket, someone's memory) vs written down before (an Agent Behaviour Policy) | CCI "The scope should be written before" |
| 0:50 | Potential impact: from a post-mortem to a forecast | CCI abstract |
| 0:52 | See the storm coming: Yellow, Amber, Red, each a call to act; Met Office impact-based warnings since 2011 | STORM "A warning is a forecast of impact" (p of the three quotes) |
| 0:55 | I run P3s as P1s: a near miss and a disaster have the same causes; the only difference is luck | STORM abstract (p) |
| 0:56 | The real major incident is the one you did not see coming | STORM "In short" |

## Deck (title, questions, close), added by the maker gen 2, 7 Dec 2026

All from GAA (governing-autonomous-agents), read 7 Dec 2026 ~04:13Z; rows proposed by the copywriter (copy/v1.md 5a) and the critic.

| On screen | Source |
|---|---|
| 8 December 2026, 14:30 | GAA: "Next Tuesday, 8 December, at 14:30, I will be in Victoria 4, on Level 3 of Black Hat Europe in London" |
| Victoria 4, Level 3 | GAA: "The session page: Black Hat Europe 2026, AI Security Summit, 8 December, Victoria 4, Level 3" |
| The three session questions | GAA, quoting the session abstract: "It ends with three questions: Who is responsible when an autonomous agent causes harm? How do you audit decisions made at machine speed? ..." (slide 3's shorter third question is a paraphrase) |
| abp.sgit.ai, the open Agent Behaviour Policy format | GAA: "The standard: abp.sgit.ai, the open Agent Behaviour Policy format, with its capabilities and barriers." |

## Rows added after the critic's v0.2 frame check (d824188), 7 Dec 2026

| Where | On screen | Source |
|---|---|---|
| 3, four cases | Our secret-leak hook, tested: nine ways out · three missed | CCI: "We tested our hook against nine ways a secret tries to leave an agent. It denied three, redacted one, blocked one, let an ordinary command through, and missed three" |
| 1b, three questions card | No access unless granted (was "Deny by default", reworded in 73ecb43 because it read against "There is no deny button") | GAA, the controls answer (p): boundaries above the agent, tiered by what an action can reach and whether it can be undone |

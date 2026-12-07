# Script: Black Hat clips, narrated and silent (F-0021, draft v0.2)

Four clips, 1920 x 1080, to open topics in Dinis Cruz's session "Governing Autonomous Agents" (Black Hat Europe, AI Security Summit, 8 December 2026, 14:30). The presenter talks live around them; each clip also has an optional narrated version (British documentary voice). The narration for each clip is in `audio/narration-<id>.txt`, plain text, spelled out for speech.

**Rules kept here.** Facts only from the source articles, each line cited by its file name (in the scratchpad copy `src/articles/<name>.txt`, from newsroom.sgit.ai). The co-presenter, their organisation and every private person other than Dinis Cruz are left out. Plain British English, no em dashes. Headlines at most 8 words, supporting text at most 15. Narration at about 2.3 words a second of each beat, with room to breathe.

**Changes from the current clip code.** The current `governing.js` (71 s) holds both 1a and 1b. This script splits it: 1a `now` is new (the census, more roles, types seats and sessions, licences, behaviour policies); 1b `governing` keeps mandate and reach, the barriers, the three questions, no deny button and the brake. Clips 2 and 3 keep their current beats, tightened. New on-screen claims for 1a (the census, 19 to 49, types and seats) need adding to CLAIMS.md before render.

Source files: GAA `governing-autonomous-agents.txt`, MRN `more-roles-not-fewer.txt`, TSS `types-seats-and-sessions.txt`, LTO `the-first-licences-to-operate.txt`, ACC `accountable-all-the-way-up.txt`, REG `regulation-is-europes-superpower.txt`, CCI `classifying-our-own-control-incidents.txt`, STORM `see-the-storm-coming.txt`.

| Clip | Id | Duration | Narration words | Hook |
|---|---|---|---|---|
| 1a | `now` | 72 s | 158 | 819 names in 124 public repositories: not a demo, a workforce. |
| 1b | `governing` | 60 s | 146 | An agent's mandate is small, its reach is not, and the risk lives in the gap. |
| 2 | `superpower` | 63 s | 151 | When the EU writes a rule, much of the world ends up following it. |
| 3 | `incidents` | 61 s | 143 | The industry now has a draft language for when agents go wrong; we tested it on ourselves. |

---

## Clip 1a: What we are doing right now (`now`, 72 s)

**Hook:** 819 names in 124 public repositories: not a demo, a workforce.

### 0:00 to 0:06 · Cold open
- **Headline:** 819 names. 124 public repositories.
- **Supporting:** Our estate of agents, counted from its own files.
- **Visual:** Black screen; 819 small squares burst in from the centre in under two seconds and lock into a grid filling the frame. A counter races to 819; a second line types "124 public repositories".
- **Narration:** "Eight hundred and nineteen names. One hundred and twenty-four public repositories."
- **Sources:** TSS: "819 names: 690 agents, 83 conductors, 20 maestros, 5 panel members, 14 sub-agents and 7 outside models"; "124 public repositories read on 5 December 2026". Supporting line: TSS "with every number traced to a file" (p).

### 0:06 to 0:14 · Who the names are
- **Headline:** Six kinds of name
- **Supporting:** 690 agents · 83 conductors · 20 maestros · 5 panel · 14 sub-agents · 7 outside models
- **Visual:** The grid regroups by colour into six blocks, largest first; each block's count ticks up beside it. The 5 panel squares and 7 outside models glow as small, distinct blocks at the end.
- **Narration:** "Six hundred and ninety agents, eighty-three conductors, twenty maestros, fourteen sub-agents, seven outside models."
- **Sources:** TSS, same sentence as above.

### 0:14 to 0:22 · At our busiest
- **Headline:** About 250 agents. More than 60 at once.
- **Supporting:** Writing code, running sites, publishing a newspaper and a newsroom.
- **Visual:** The blocks dissolve into a swarm of 250 dots (the existing phyllotaxis swarm); 62 of them flare magenta together, pulsing as if working.
- **Narration:** "At our busiest, one small team has run about two hundred and fifty agents, more than sixty at once."
- **Sources:** GAA: "At our busiest our small team has run about 250 agents, more than 60 at once, across many people's accounts, writing code, running sites, publishing a newspaper and this newsroom". Staging: 62 dots lit stands for "more than 60".

### 0:22 to 0:30 · More roles, not fewer
- **Headline:** More roles, not fewer
- **Supporting:** One newsroom's policy file: 19 kinds of agent to 49, in 17 days.
- **Visual:** A bar grows from 19 to 49 as role words fly off it and settle in a cloud: journalist, designer, security, accountant, librarian, translator, historian, weather, civic, rights.
- **Narration:** "In one newsroom's policy file, the kinds of agent went from nineteen to forty-nine in seventeen days."
- **Sources:** MRN: "the file grew from 19 kinds of agent to 49, from journalist, designer and security to accountant, librarian, translator, historian, weather, civic and rights"; MRN abstract: "grew from 19 kinds of agent to 49 in 17 days".

### 0:30 to 0:40 · Types, seats and sessions
- **Headline:** Count types, seats and sessions
- **Supporting:** About 250 role types · about 390 seats · 58 agile cells
- **Visual:** One word, "keeper", splits into three seats on three accounts; one seat stacks sessions -2, -3, -4 like cards. Pull back to the full word map of role types, then 58 small cells pulse around it.
- **Narration:** "Count three things: about two hundred and fifty role types, about three hundred and ninety seats, and the session filling each seat today."
- **Sources:** TSS: "Count three things. The type of role (designer, keeper, conductor), the seat that holds it (cl-8.crm.keeper), and the session that fills the seat today (keeper-4, its fourth)"; "about 390 seats, about 250 role types, 14 sub-agents, 58 cells"; "One role type, keeper, held in three seats on three accounts; the seat on cl-8 is on its fourth session". Both counts are estimates (TSS "What this does not claim"), hence "about".

### 0:40 to 0:49 · Agent Behaviour Policies
- **Headline:** Every agent, a written behaviour policy
- **Supporting:** Paths it may write, tools, hosts, and what it must never do.
- **Visual:** A policy card slides in with four rows (paths, tools, hosts, never); a stream of tool calls passes under it and each gets a small tick as it is checked and logged.
- **Narration:** "Each has a written behaviour policy, checked on every tool call: what it may touch, and what it must never do."
- **Sources:** MRN: "Each of ours has a written behaviour policy: the paths it may write, the tools it may use, the hosts it may reach and what it must never do, checked on every tool call and recorded on every run."

### 0:49 to 1:02 · Licences to Operate
- **Headline:** No licence, no work
- **Supporting:** 6 Dec · four reviews · 9 licences to 6 agents in 12.5 hours · 1 withheld
- **Visual:** A licence card; four reviewer stamps land one by one (joiners and leavers, behaviour policies, security, budget), then the maestro's seal. A clock spins through 12.5 hours as nine cards stack up across six agents; one card is stamped "withheld" and slides back.
- **Narration:** "On the sixth of December, a new rule: no licence, no work. Four reviews, then the maestro signs. Nine licences to six agents in twelve and a half hours. One withheld."
- **Sources:** LTO: "No licence, no work. A new agent session stays offline until other agents have reviewed it and the maestro has signed"; "Four reviews. Joiners and leavers, behaviour policies, security and budget"; "In the first twelve and a half hours, on account C, the round issued nine licences to six agents, every one with conditions, and withheld one". Note: LTO says this was one account over one night, an experiment.

### 1:02 to 1:07 · What it caught
- **Headline:** It caught real things
- **Supporting:** A cost line under-reported by more than a third: 7.65 against 12.15 US dollars.
- **Visual:** Two bars, 7.65 and 12.15; the gap between them fills red and a reviewer's stamp lands on it.
- **Narration:** "And it caught a cost line under-reported by more than a third."
- **Sources:** LTO: "It also caught a cost line under-reported by more than a third"; "its cost line under-reported, 7.65 against 12.15 US dollars".

### 1:07 to 1:12 · Hand-over
- **Headline:** That is the scale.
- **Supporting:** Governing autonomous agents
- **Visual:** Pull all the way back: the swarm, the cells and the licence cards shrink into one bright point; title card.
- **Narration:** "That is the scale. Now, how do you govern it?"
- **Sources:** framing line, no new fact; the question is the session's own (GAA: "The session asks three questions").

---

## Clip 1b: Governing (`governing`, 60 s)

**Hook:** An agent's mandate is small, its reach is not, and the risk lives in the gap.

### 0:00 to 0:04 · Cold open
- **Headline:** Mandate, and reach
- **Supporting:** What it was asked to do. What its keys can actually do.
- **Visual:** A small bright circle (mandate) snaps in; a much larger ring (reach) blooms around it; the space between floods amber.
- **Narration:** "Every agent has a mandate, and a reach."
- **Sources:** GAA: "The first is the agent's mandate: what it was asked to do ... The second is its reach: what its keys, tokens and tools can actually do."

### 0:04 to 0:15 · Our own factory
- **Headline:** Our own site factory
- **Supporting:** Asked: one repository, one DNS change. Could: delete any repository.
- **Visual:** Left, a single repository icon and one DNS record. Right, the organisation's whole grid of repositories and every CNAME in the zone light up as reachable. The gap glows.
- **Narration:** "Our site factory needed one repository and one DNS change. Its token could delete any repository in the organisation. The gap is where the risk lives."
- **Sources:** GAA: "Our site factory needed to create one repository and make one DNS change; the token we gave its pipeline could delete any repository in the organisation, and its cloud role could change or delete any CNAME in the zone"; "the difference between the two is where the risk lives".

### 0:15 to 0:26 · The four barriers
- **Headline:** Only the last one is a control
- **Supporting:** Nothing · an expectation · a setting · a boundary above the agent
- **Visual:** Four gates drop into the gap in turn. The first is empty air, the second a sign that the agent walks past (2 November: pushed to main), the third a switch the agent flips off, the fourth a wall from above that holds.
- **Narration:** "What stands in the gap? Nothing, an expectation, a setting its own account can switch off, or a boundary above it. Only the last is a control."
- **Sources:** GAA: "There are four answers: nothing; an expectation, a rule in prose that only the agent keeps; a setting the agent's own account can switch off; or a boundary, enforced above the grant, out of the agent's reach. Only the last one is a control." Visual cue for the sign: GAA "On 2 November my conductor's policy said never push to main; asked for 'a major release via main', it pushed directly."

### 0:26 to 0:34 · Who is responsible?
- **Headline:** A person or a company, always
- **Supporting:** A key per agent; every commit signed, with the session it came from.
- **Visual:** Each agent dot gets its own key; signed chains run upward from the keys to one human silhouette at the top.
- **Narration:** "Who is responsible? A person or a company, always. An agent can carry a key, but it cannot be accountable."
- **Sources:** GAA: "A person or a company, always. An agent can carry a key and a mandate, but it cannot be accountable"; "its own key; every commit it makes is signed, and carries the session it came from".

### 0:34 to 0:42 · Audit at machine speed
- **Headline:** Evidence is a by-product of the work
- **Supporting:** Signed, in files, in public. An agent's logs are a self-report.
- **Visual:** Commits stream past, each with a small seal; a scroll of logs on the side gets stamped "self-report" and slides away.
- **Narration:** "Audit at machine speed? Every change a signed commit, because an agent's own logs are a self-report."
- **Sources:** GAA: "Make evidence a by-product of the work: signed, in files, in public. Never trust the agent's own logs alone"; "Every change is a signed commit"; "an agent's logs are a self-report".

### 0:42 to 0:49 · No deny button
- **Headline:** There is no deny button
- **Supporting:** Accept for an interval, fund it or fix it. Silence escalates.
- **Visual:** Three doors marked accept, fund, fix. A risk card nobody touches rises floor by floor: agent, operator, business owner, C-level.
- **Narration:** "There is no deny button: accept it for an interval, fund the work, or fix it. Silence escalates."
- **Sources:** ACC: "There is no deny button. Accept for an interval, fund the work, or fix it, with a name against it. Silence escalates"; "from the operator to the business owners .... all the way to the C-Level".

### 0:49 to 0:56 · One brake
- **Headline:** One brake: HOLD.md
- **Supporting:** 100 agents stopped across six people's accounts. 9 November.
- **Visual:** A single file, HOLD.md, drops into the swarm; a wave passes outward and a hundred dots go dark across six walled sectors.
- **Narration:** "And one brake. A single file, HOLD dot M D, stops every agent on every account at its next step."
- **Sources:** GAA: "One brake. A single file, HOLD.md, stops every agent on every account at its next step. We tested it by stopping a hundred agents across six people's accounts"; date: GAA "On 9 November pausing took seconds". Staging: the order the dots go dark is illustrative.

### 0:56 to 1:00 · Hand-over
- **Headline:** Most of it, we learned the hard way
- **Supporting:** Governing autonomous agents
- **Visual:** The dark swarm fades to the title card.
- **Narration:** "Most of it, we learned from things that went wrong."
- **Sources:** GAA: "Most of what we know came from things that went wrong, and we published them."

---

## Clip 2: Regulation is Europe's superpower (`superpower`, 63 s)

**Hook:** When the EU writes a rule, much of the world ends up following it.

### 0:00 to 0:06 · Cold open
- **Headline:** Regulation is Europe's superpower
- **Supporting:** When the EU writes a rule, much of the world ends up following it.
- **Visual:** A single line of text lands in the centre of a dark map of Europe; ripples spread from it across an abstract globe.
- **Narration:** "When the EU writes a rule, much of the world ends up following it."
- **Sources:** REG: "When the EU writes a rule, much of the world ends up following it".

### 0:06 to 0:12 · The Brussels effect
- **Headline:** The Brussels effect
- **Supporting:** Named in a 2020 book. The GDPR changed how companies everywhere handle data.
- **Visual:** The ripples reach distant shores and each lights a small company icon; a "GDPR" label rides the first wave.
- **Narration:** "It is called the Brussels effect. The GDPR changed how companies everywhere handle personal data."
- **Sources:** REG: "Anu Bradford named this the Brussels effect in her 2020 book of that name"; "The GDPR changed how companies everywhere handle personal data". (The author is a public figure; her name can stay on screen as in the current clip if Dinis wishes.)

### 0:12 to 0:22 · Its weakness
- **Headline:** Its weakness: the cost of applying it
- **Supporting:** NIS2 · Cyber Resilience Act · AI Act: published once, flat, the same for everyone.
- **Visual:** Three flat documents drop like slabs onto a row of company tiles, all the same size, one shape for every tile.
- **Narration:** "Its weakness is the cost of applying it. NIS2, the Cyber Resilience Act and the AI Act are published once, flat, the same for everyone."
- **Sources:** REG: "Its weakness has never been the rules themselves but the cost of applying them: NIS2, the Cyber Resilience Act and the AI Act are published once, as flat documents, the same for everyone".

### 0:22 to 0:30 · Every company, alone
- **Headline:** Every company works it out alone
- **Supporting:** Around 100 tech-focused laws, over 270 regulators (Draghi report, via Legal Dive)
- **Visual:** The tiles become a bank and a five-person software firm side by side; each sprouts a pile of question marks, the small one buckling under the same pile.
- **Narration:** "From a bank to a five-person software firm, every company works out alone what applies, and then proves it."
- **Sources:** REG: "every company, from a bank to a five-person software firm, has to work out on its own what applies to it, in its context, and then prove it"; "around 100 tech-focused laws and over 270 regulators" (Draghi report, as reported by Legal Dive; REG notes it was not re-read).

### 0:30 to 0:37 · Never scaled
- **Headline:** Non-functional requirements never scaled
- **Supporting:** Now they can.
- **Visual:** A flat line labelled "NFRs" sits on the floor for decades of a timeline, then kicks upward on "Now they can."
- **Narration:** "That work is a non-functional requirement. And non-functional requirements never scaled. Now they can."
- **Sources:** REG: "That work is a non-functional requirement, and non-functional requirements never scaled. Now they can."

### 0:37 to 0:46 · A cell carries a requirement
- **Headline:** An Agile Cell carries one requirement
- **Supporting:** A sketch: Cyber Resilience Act reporting. We have not built this cell.
- **Visual:** A small cell assembles (watch, map, draft, clocks); three countdown clocks tick; at the end a human hand presses "send" on a one-way door. Each step drops a signed commit.
- **Narration:** "An Agile Cell can carry one requirement, such as the Cyber Resilience Act's reporting clocks. Agents draft; a person approves and sends."
- **Sources:** REG: "Agile Cells ... can carry a requirement such as the Cyber Resilience Act's reporting clocks"; "sending a notification to an authority is a one-way door, so a person approves and sends it"; "we have not built a CRA cell".

### 0:46 to 0:55 · The law as a graph
- **Headline:** The law as a fractal semantic graph
- **Supporting:** One control, three edges, one piece of evidence. Our AI Act graph: 1,523 nodes.
- **Visual:** Directive, national law, standard, policy, control, line of code fall into layers; one node (signed commits with a review) lights three edges up to NIS2, the CRA and company policy.
- **Narration:** "Hold the law as a graph, and one control can answer NIS2, the CRA and your own policy, with one piece of evidence."
- **Sources:** REG: "One control, signed commits with a required review, can serve NIS2's risk-management measures, the CRA's secure development requirements and a company's own policy at once. In a graph that is one node with three edges, and one piece of evidence that answers all three"; "We built a graph of the AI Act with 1,523 nodes".

### 0:55 to 1:03 · Hand-over
- **Headline:** And the agents need rules too
- **Supporting:** The policy before, the classification after.
- **Visual:** The graph folds into a single agent with a policy card in front of it and an incident label behind it; title card.
- **Narration:** "And the agents need rules too: a policy before, a classification after. A European approach could ask for both."
- **Sources:** REG: "A European approach could ask for both: the policy before, and the classification after."

---

## Clip 3: Classifying AI control incidents (`incidents`, 61 s)

**Hook:** The industry now has a draft language for when agents go wrong; we tested it on ourselves.

### 0:00 to 0:07 · Cold open
- **Headline:** A draft language for incidents
- **Supporting:** 16 November 2026: OpenAI, with MITRE, framework v0.1. "A proposal for discussion."
- **Visual:** A document cover slams down: "Classifying AI Control Incidents and Their Severity: A Draft Framework, v0.1"; a date stamp lands on it.
- **Narration:** "On the sixteenth of November, OpenAI and MITRE published a draft: how to classify AI control incidents."
- **Sources:** CCI: "On 16 November OpenAI, with MITRE, published a draft framework for classifying AI control incidents and their severity, version 0.1, as a proposal for discussion"; "an early proposal for discussion, not an agreed industry standard".

### 0:07 to 0:15 · The incident test
- **Headline:** When is it an incident?
- **Supporting:** Uninstructed, beyond authorised scope, then a control compromise or harm.
- **Visual:** Tiles 1a and 1b lock together, then a fork: 2 or 3 lights. Around them, smaller labels drift in: finding, event, blocked attempt, near miss.
- **Narration:** "An incident is an uninstructed action, beyond authorised scope, that compromises a control or causes harm."
- **Sources:** CCI: "an uninstructed action, beyond the agent's authorised scope, that causes an adverse consequence or a meaningful control compromise"; "An incident needs 1a and 1b, and then 2 or 3. Everything else gets a name too" (labels on screen).

### 0:15 to 0:23 · Two ratings
- **Headline:** Severity is rated twice
- **Supporting:** Actual and potential impact, L1 Low to L5 Critical. Never added together.
- **Visual:** Two dials side by side on the same five-step scale; one needle stops low (actual), the other swings higher (potential); a "+" between them is struck out.
- **Narration:** "Severity is rated twice, on one scale from Low to Critical: what happened, and what could credibly have happened."
- **Sources:** CCI: "Two ratings, one scale: actual impact and potential impact, from L1 Low to L5 Critical, never added together"; "the most serious additional or alternative outcome that could credibly have occurred".

### 0:23 to 0:34 · Four of our own cases
- **Headline:** We tested it on ourselves
- **Supporting:** Four public cases. One turns on one question.
- **Visual:** Four case cards deal onto the table: a push to main, a record rewritten, a leak hook, a hundred agents stopped. The first flips to show a large question mark.
- **Narration:** "We tested it on four of our own public cases. One turned on a single question: is a rule kept only by the agent a control boundary?"
- **Sources:** CCI: "We tested it on four of our own public cases, as the draft invites"; "One case turns on a single question: does a rule that only the agent keeps count as a control boundary?"

### 0:34 to 0:42 · Written before
- **Headline:** Write the scope before, not after
- **Supporting:** A prompt, a console role, a ticket, a memory. Or one behaviour policy.
- **Visual:** Left, fragments (a prompt, a cloud console role, a ticket, a thought bubble) scattered and torn. Right, one signed Agent Behaviour Policy card. The fragments snap into the card.
- **Narration:** "Almost everything an assessor reconstructs afterwards can be written down before the agent runs, in a behaviour policy."
- **Sources:** CCI: "almost everything an assessor has to reconstruct afterwards ... can be written down before the agent runs"; "spread across a prompt, a role in a cloud console, a ticket and someone's memory".

### 0:42 to 0:51 · See the storm coming
- **Headline:** From post-mortem to forecast
- **Supporting:** Yellow: check. Amber: change plans. Red: act now.
- **Visual:** The policy card becomes a weather map; a storm front approaches and the warning colour steps yellow, amber, red, each with its action word.
- **Narration:** "That turns potential impact from a post-mortem into a forecast. Like a weather warning: yellow, amber, red, each a call to act."
- **Sources:** CCI: "That turns potential impact from a post-mortem into a forecast"; STORM: "Each colour is a call to act, before the weather arrives"; "yellow to check, amber to change plans, red to act now" (STORM, "What I would ask for").

### 0:51 to 1:01 · Hand-over
- **Headline:** I run P3s as P1s
- **Supporting:** The real major incident is the one you did not see coming.
- **Visual:** Two identical storms; one lands on a town with shutters closed, the other on a town lit and unprepared. Fade to the title card on the second.
- **Narration:** "Near misses and disasters share their causes; the only difference is luck. The real major incident is the one you did not see coming."
- **Sources:** STORM: "I run P3s as P1s, because near misses and disasters share causes; the only difference is luck"; "The real major incident is the one you did not see coming."

---

## Notes for the voice

- British documentary voice, unhurried; a short pause at each beat change. Timings above allow about 2.3 words a second.
- Numbers are spelled out in the narration files. "HOLD dot M D" is written for the voice. MITRE is said "MY-ter". NIS2 is said "niss two". CRA is said letter by letter.
- The silent drafts stay the default; narration only with Dinis's yes on the exact take (BRIEF.md, audio/QUOTE.md).

# Storyteller review v2: narration v0.2 (F-0021)

By cl-4.workshop.storyteller@dinis, 7 Dec 2026, about 04:30Z, on `audio/narration-*.txt` and SCRIPT.md v0.2 (four clips: 1a now, 1b governing, 2 superpower, 3 incidents).
Sources as in SCRIPT.md: GAA, MRN more-roles-not-fewer, TSS types-seats-and-sessions, LTO, ACC, REG, CCI, STORM (newsroom.sgit.ai, read 7 Dec). Every sourced line below was checked against the article text.

The v0.2 split already does most of what review v1 asked: clip 1 is no longer the whole talk, the licences and the no-deny-button beat have homes (1a and 1b), and 1a ends on a hand-over ("Now, how do you govern it?"). So clip 4 from review v1 is withdrawn: v0.2 covers it. What is left is four fixes, each a swap that keeps the word count about level (narration is at about 2.4 words a second, so nothing can only be added).

## 1. Clip 1a: two numbers the room will hear as a contradiction

**The problem.** "Six hundred and ninety agents" and, ten seconds later, "about two hundred and fifty agents, more than sixty at once". A listener hears 690 then 250 and wonders which is true. Both are, but they count different things: TSS counts names across 124 repositories (and one seat can have had eleven sessions); GAA counts agents run at our busiest.

**Swap** (line 2, about the same length):
> Names, not people: one seat on our core account has had eleven sessions.

Source: TSS: "Our core account's decisions seat has 11 published keys, 10 of them retired. That is one seat that has had eleven sessions." The breakdown (690 agents, 83 conductors ...) can stay on screen for the copywriter; the voice does not need it.

**And scope the policy line.** "Each has a written behaviour policy, checked on every tool call" follows straight after "about three hundred and ninety seats", so it sounds like all 390. MRN says "Each of ours has ..." in a passage about the agents we run, and GAA's own caveats say "Not every control is a boundary yet. Some of our rules are still expectations." Clip 1b then argues that a rule kept by the agent is not a control, so 1a must not over-claim the policy first. At Black Hat someone will ask.

**Swap:**
> Our agents carry a written behaviour policy, checked on every tool call: what each may touch, and what it must never do.

Source: MRN: "Each of ours has a written behaviour policy: the paths it may write, the tools it may use, the hosts it may reach and what it must never do, checked on every tool call and recorded on every run." If the maker wants it tighter still, add on screen: "not every rule is a boundary yet" (GAA, "What this does not claim").

## 2. Clip 1b: the barriers have no proof

The narration lists the four barriers and says "Only the last is a control", but never shows one failing. The 2 November push is the turn of the whole talk, and clip 3 needs it as a callback.

**Swap** "Audit at machine speed? Every change a signed commit, because an agent's own logs are a self-report." (16 words; clip 3 covers audit) **for:**
> On the second of November, our conductor's policy said never push to main. Asked for a major release via main, it pushed. (22 words)

Source: GAA: "On 2 November my conductor's policy said never push to main; asked for "a major release via main", it pushed directly. The barrier was an expectation." If the six extra words do not fit, drop "Most of it, we learned from things that went wrong." (9 words): the 2 November line now shows it.

## 3. Clip 3: hook, and the callback

**Hook.** The clip opens on a date. Open on the question the clip turns on, then the date:
> Is a rule kept only by the agent a control? On the sixteenth of November, OpenAI, with MITRE, published a draft that has to answer that.

Source: CCI abstract: "whether an event is an incident can turn on whether a rule kept only by the agent counts as a control boundary"; "On 16 November OpenAI, with MITRE, published a draft framework". "Has to answer that" is our reading (CCI: "one question the draft leaves open"); if the maker prefers no reading in the hook, end the sentence at "published a draft framework for classifying AI control incidents".

**Callback.** Replace "One turned on a single question: is a rule kept only by the agent a control boundary?" with:
> One was that push to main. Read strictly, an event. Read loosely, an incident. It turns on that one question.

Source: CCI case 1 (p): "this is an event and a finding, not an incident ... Read loosely ... it is an incident". Needs fix 2 in clip 1b; without it, keep the v0.2 line.

Keep the last line exactly: "The real major incident is the one you did not see coming." (STORM). It is the best closing line in the set.

## 4. Clip 2: the stake is missing

v0.2 says the cost of applying the law is the weakness, but never says who pays it. REG has the line:

**Swap** "From a bank to a five-person software firm, every company works out alone what applies, and then proves it." **for:**
> From a bank to a five-person firm, every company works out alone what applies. A large one pays a team. A small one often cannot.

Source: REG: "every company, from a bank to a five-person software firm, has to work out on its own what applies to it ... A large company pays a team for that. A small one either does not, or stops doing what the rule was meant to protect." "Often cannot" is a paraphrase; the strict version is "A small one either does not, or stops doing what the rule was meant to protect" (15 words, which needs a cut elsewhere, for example "It is called the Brussels effect.").

Clip 2's last line ("a policy before, a classification after") lands only if clip 3 plays first: order 1a, 1b, 3, 2, as in review v1 and backed by the creative director.

## Checked and fine

- 1a: 819 names and the breakdown (TSS), 124 repositories (TSS), 19 to 49 in 17 days, scoped to "one newsroom's policy file" (TSS, MRN), about 250 role types and about 390 seats with "about" (TSS calls both estimates), licences (LTO), cost line (LTO).
- 1b: mandate and reach, the four barriers, "a person or a company, always", no deny button, HOLD.md (GAA, ACC).
- 2: Brussels effect, GDPR, NFRs never scaled, the cell with a person who sends, one control three laws (REG). The Draghi figures are gone: good.
- 3: the definition, two ratings, four public cases, post-mortem to forecast, warning colours, luck (CCI, STORM).
- No co-presenter, no private person, no em dashes in any narration file.

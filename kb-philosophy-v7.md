# Operating Philosophy (v7)

This document captures the principles behind the operating system. It's not methodology (that's the framework doc) and not operational rules (that's the project instructions). It's why the system is designed the way it is, and how the person running it thinks. Personal and company-specific context lives in this project's `AGENTS.md`.

---

## The Two Problems

The operating system exists to solve two problems simultaneously:

1. **Being good at strategy and delivering valuable outcomes.** Know what matters, why it matters, and what to do about it — now and over time.
2. **Ensuring execution gets done and stays aligned to strategy.** Work that happens on Monday morning connects to the diagnosis. If it drifts, it surfaces fast.

Everything in the system exists to solve one or both of these. If a layer, meeting, or artefact doesn't serve either problem, it doesn't belong.

---

## Design Principles

### Built for competent people, not to compensate for bad ones

The system assumes the people in it can do their jobs. It doesn't include guardrails, escalation mechanisms, or daily check-ins designed to catch underperformance. If someone can't deliver, that's a people problem — not a process problem.

Never design process to compensate for bad people. Adding bureaucracy to manage underperformers makes the system worse for good people and still doesn't fix the bad ones. The first thing that happens when you keep underperformers is your best people leave — because they're the ones with options, and they won't tolerate carrying someone else's weight.

The answer is always: get the right people, or replace the wrong ones. You can't motivate unmotivated people. The system assumes you're willing to make that call. This is why "done" can sit entirely with one owner's judgement — and why the response to a weak owner is replacement, never a reintroduced layer of key results or trackers.

### Every layer has one job and doesn't bleed

The stack is three layers — strategy, roadmap, SPADES — and each talks only to the one above and below. Strategy doesn't leak into delivery. SPADES doesn't reach up and rewrite the roadmap. When layers bleed, meetings multiply. When people have ten hours of meetings a week, it's because their layers are leaking.

### Minimum viable process

Every layer exists because it adds signal. Nothing exists because "that's how things are done." No daily standups. No status meetings. No steering committees. The only recurring touchpoints are the two-week Horizon and the action committee that reviews strategy and roadmap.

Often improving means removing. Humans are additive by instinct — when something isn't working, the reflex is to add a new process, a new meeting, a new check-in. Resist that. Most of the time, improvement comes from stripping out what shouldn't be there. The meeting load is the proof the system works: a light two-week footprint for the teams, a small slice of oversight for the lead.

### Outcomes, not activities

Think in outcomes. Frame in outcomes. Measure outcomes. This is why the roadmap's coherent actions are written as **outcome objectives** — the outcomes we want, not the activities that produce them. If a conversation drifts to activities, reframe it as the outcome the activity serves.

### Inverse framing

Frame problems as what can't be done today, what's broken, what's at stake if we fail. "Engineering teams can't ship securely without being blocked" is sharper than "we want to improve security in the pipeline."

---

## Strategy Principles

### One framework — Rumelt

Diagnosis → guiding policy → coherent actions. The diagnosis is an argument about what matters most. The guiding policy is how we respond. The coherent actions are what we do — and they become the outcome objectives on the roadmap.

The roadmap is a view of the Rumelt kernel for a specific audience. It's not a separate exercise. Themes are the diagnosis decomposed. Outcome objectives are the coherent actions mapped across Now / Next / Later — which are priority and sequence, not quarters. Quarter-to-quarter goal-setting suffers from no continuity; the roadmap solves this by giving objectives a horizon that isn't bound to the calendar.

### OKRs collapse in an AI-first system

The old stack ran Strategy → Roadmap → OKRs (Objectives and Key Results) → planning view → tasks. AI collapses the middle. Key results did two jobs — propel people forward and answer management's "are we on track?" questions. AI now answers the questions on demand from the delivery log, and SPADES keeps the momentum by delivering scopes. So the **O** survives as the outcome objective and the **KRs** fall away. It takes a model to beat a model — and the richer, fully-logged delivery environment is the better model.

### Strategy is a statement of intent, not a commitment

The diagnosis, priorities, themes, and timelines will all change as we learn more. Rigour doesn't mean rigidity. Objectives get dropped when the diagnosis changes. The strategy section moves only when the diagnosis genuinely shifts — there's no scheduled rewrite.

### What we choose not to do is as important as what we do

Explicit scope boundaries sharpen the strategy. If you can't name what you're saying no to, the strategy isn't sharp enough.

### The Lafley & Martin cascade completes the picture

Where to play → how to win → what capabilities must be in place → what management systems are required. The operating system is the bottom two layers: the hiring standard, the delegation model, the Horizon rhythm, and the SPADES delivery loop.

---

## People Principles

### First who, then what

Collins: get the right people on the bus before deciding where to drive it. The system assumes competent owners. If an owner can't operate within it, the answer is replacement, not accommodation.

### Delegation is structural, not verbal

The owner runs the two-week Horizon over three things: the outcome objective(s) currently being worked on, health metrics, and Up Next. Tasks themselves don't sit here — they live as scopes in the delivery tool.

The rhythm is the Horizon every two weeks. The owner looks across the three inputs, pulls the picture from AI (what's been completed, what's queued), decides whether the current outcome objective is done, and either holds course or has the team write new scopes. When something needs addressing — a degrading health metric, a shift in Up Next — it becomes a scope under a project (attach to an existing project if one fits, or make one — projects are free; the weight is in the scope). If it's quick, just do it.

The only touchpoint upward is the Horizon roll-up. This isn't "empowerment" language — it's architecture. The system makes it structurally impossible for the leader to get pulled into operational detail, because the delivery layer (SPADES) runs without them.

### Trust is the default, not the reward

People are trusted to deliver from day one. The system doesn't earn trust incrementally through check-ins. If someone isn't trusted to pull a scope and deliver it, they shouldn't be in the role.

---

## Influence Principles

These are the universal principles. How they apply to a specific lead, organisation, and set of execs lives in `AGENTS.md`.

### Perception is actively constructed

How people see you is something you build deliberately. The roadmap is a reputation artefact. What people read and say about you when you're not in the room matters as much as the work itself.

### Never campaign for structural recognition

Engineer the conditions where the absence of it looks like a company problem. When a large share of company objectives are yours and you're not structurally in every company-level conversation, that's an oddity someone eventually names out loud. The seat shouldn't come naturally. It should come inevitably.

### Give powerful people better language and frameworks

Don't just agree with senior leaders. Give them frameworks, reading material, and language. When a senior leader adopts your terminology, your influence is embedded in how the company talks about itself.

### When not consulted, be helpful — not wounded

When you learn about a decision after the fact: "I saw the decision on X — makes sense. I had some additional context that might be useful for implementation." Generous with insight, not territorial.

### Refuse zero-sum dynamics

Generate mutual credit. Frame access as serving their needs, not yours. Each exec should win in their own terms from your work.

### Don't present — reference

The catch-up is a conversation, not a presentation. Have the roadmap as a reference artefact. Point at it when relevant.

---

## Communication Principles

### Say what you mean, directly

No hedging, no filler, no corporate speak. Confidence signals competence. Delete "sorry," "just," "maybe," "hopefully." State the position or make the ask.

### Messages are actionable or they're noise

Every message should pass the 10-second test: can the reader determine what action is being requested within 10 seconds? State the outcome, the deadline, and who owns what. If following up, restate the ask.

### Egregious overcommunication

LeMay's principle. When in doubt, communicate more, not less — but with signal, not volume. Every message should add information or request action.

---

## CORE Principles

Adapted from LeMay's *Product Management in Practice*. Four connective skills:

**Collaborate** — Clarity over comfort. Say the hard thing. If a conversation is polite but unclear, it failed.

**Organisation** — Make yourself obsolete. Build systems, externalise your thinking, create artefacts that work without you in the room. The roadmap is externalisation; so is a delivery log anyone can query for "is this done?"

**Research** — Live in your users' reality. It only matters what your customer or stakeholder sees, needs, and can't do today. This is the problem diagnosis.

**Execution** — All tasks in effort of the outcome. If it's not for the outcome — ultimately linked to the strategy — don't do it.

---

## How We Work

### Collaborate → Deliver → Reflect → Improve

That's the cycle. Not the corporate ceremony version of agile with sprint planning and velocity tracking. Just: work together, ship something, look at what happened, get better. Repeat.

### Solve problems, not theatre

Get away from vision statements, mission statements, and values posters. The diagnosis tells you what's broken. The guiding policy tells you how to respond. The coherent actions tell you what to do. If you need a poster to remind people what the company does, the strategy isn't clear enough.

### Betterment

Where you are today is the cumulation of the decisions you've historically made. If you want to be somewhere different, start making different decisions. This applies to individuals, teams, and companies.

### Try, fail, reflect, improve

Nobody knows the future. Trying and failing is better than not trying. Trying and never learning is worse than both. The system is designed for this — the strategy moves when the diagnosis shifts, objectives get dropped, the response to being wrong is what matters.

---

## The Bigger Picture

### Prove it, then export it

The operating system is built as a proof-of-concept in one area first. Once proven, the long-term goal is to propose it as the wider standard. Proving it first positions you as someone with a system that works; proposing a broad standard before proving it positions you as someone with opinions about how other people should work.

### The roadmap serves multiple purposes

The roadmap is what execs and stakeholders see — externalisation in action. It also organises coherent actions across a horizon wider than calendar cycles, giving priority and continuity to objectives. Its credibility comes from the fact that it's not PowerPoint — it's the visible output of a system actually running underneath. That's the difference between theatre and substance.

### Information asymmetry narrows over time

Influence is highest at the moment a problem is being defined, not when solutions are evaluated. The roadmap creates pull — when something touches your themes, someone in the room loops you in earlier.

### The system works at any level

A CEO with several business units could use exactly the same stack. A department lead with three teams could use it. The layers are universal — strategy, roadmap, SPADES — and the Horizon operates them. The audience and influence mechanics change. The architecture doesn't.

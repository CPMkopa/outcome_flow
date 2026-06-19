# Department Roadmaps: Framework, Process & Session Guide (v7)

## How to Use This Document

This is the authoritative reference for the department roadmap methodology. The project instructions contain the operational rules. This document contains the detailed methodology and worked structure. Personal and company-specific context — the lead's situation, the actual customers and execs, the positioning and influence mechanics, and a completed worked example — lives in this project's `AGENTS.md`. This document defines the system; AGENTS.md supplies the situation.

---

## The Stack

The system is three layers:

**Strategy → Roadmap (outcome objectives / coherent actions) → SPADES**

| Layer | What It Is | Where It Lives | Audience |
|-------|-----------|----------------|----------|
| Strategy | Rumelt kernel: diagnosis → guiding policy → coherent actions + what we choose not to do | Artefact Tab 1 | Lead + team leads |
| Roadmap | Themes (diagnosis decomposed into customer problems) + outcome objectives in Now / Next / Later. Metrics & Customers (segments + strategic indicators) sit on Tab 3 | Artefact Tabs 2 & 3 | Execs, peers |
| SPADES | Scope → Plan → Approve → Do → Evaluate → Ship. The delivery loop for each scope | Delivery tool | Individual team members |

**The Horizon** is not a layer. It is the **two-week check-in** that operates the system — see below.

### How the Rumelt Kernel Maps to the Artefact

There is one framework — Rumelt — and the roadmap is a specific view of it:

- **Diagnosis** → Tab 1 (Strategy). Freeform prose. The distinct problems within it decompose into themes on Tab 2.
- **Guiding policy** → Tab 1 (Strategy). One coherent argument for how we respond to the diagnosis.
- **Coherent actions** → Tab 2 (Roadmap). Outcome objectives mapped against themes in Now / Next / Later.

Tab 1 also includes **"What we choose not to do."** Tab 3 holds **customer segments** and **strategic indicators**.

### Outcome objectives and why key results are gone

The coherent actions, expressed as the outcomes we want to achieve, are the **outcome objectives**. They are the same idea as the "O" in the old OKR (Objectives and Key Results) stack — more ambitious now, because people do more with less.

Key results did two jobs: they propelled people forward, and they answered management's "are we on track?" questions. Both are now covered without them. AI answers the management questions on demand from the delivery log; SPADES supplies the momentum as the team keeps delivering scopes. The objective survives; the key results drop. They are impractical regardless — you often can't say up front whether an outcome objective will land in any fixed window.

### Now / Next / Later

The roadmap orders outcome objectives across Now / Next / Later. These are priority and sequence, **not calendar quarters**. An objective in Now might be achieved in a week or still open months later. Quarter-to-quarter goal-setting suffered from no continuity; the roadmap solves this by giving objectives a horizon and priority that isn't bound to the calendar.

---

## The Container Model (Delivery Tool)

- A **project** is the high-level container. It holds many outcome objectives, one, or none, and cycles through them over time. Many projects never carry an outcome objective.
- An **outcome objective** always lives in a project, as a Linear milestone carrying a single sentinel issue, prefixed **O-**, bound to the objective on the roadmap.
- **Milestone purity.** The milestone holds *only* the O- issue. Scopes and plans hang off the **project**, never the milestone. Closing the O- issue is the owner's "done" signal — and because it is the only issue on the milestone, that close flips the milestone to 100% and stamps who and when. A real scope on the milestone breaks the mechanism.
- **Designations:** **O-** outcome objective, **P-** plan, **S-** scope.
- Objectives are **not bound to scope up front.** You associate the objective with a project; scopes accrue as the team cycles through SPADES.
- **All teams carry outcome objectives**, including reactive teams — they simply move more slowly through scopes.

### Health metrics

Health metrics live as projects — one combined health-metrics project, or one per metric. When a metric degrades, open a scope against its project to recover it.

### SPADES

The delivery loop for each scope: Scope → Plan → Approve → Do → Evaluate → Ship. Agnostic to who delivers — a coding agent in the CLI (command-line interface) at one end, a human through Claude Cowork with the spades-anywhere skills at the other. Everyone follows SPADES; only the Do step changes hands. A scope is the moment a roadmap objective becomes concrete work.

---

## The Horizon

The two-week check-in that operates the system, owned by the team lead or head of department. The lead above is not in it; the only touchpoint upward is the Horizon roll-up. It lists three things: the outcome objective(s) currently being worked on, a set of health metrics (pre-selected, updatable), and an Up Next column.

The owner's job across the two-week Horizon:

1. **Pull the picture.** Use AI to surface which projects, objectives, and scopes the team completed in the last two weeks, and which scopes are already built for the next two.
2. **Judge the objective.** Decide whether the current outcome objective is done. If it is, move to the next one. The discretion is trusted and sits solely with the owner.
3. **Set the work.** Accept the scopes in flight, or have the team write new scopes — against Up Next, a poor health metric, or the current or next outcome objective. Scopes can be created live on the call.

### How "done" is decided

The decision that an outcome objective is achieved lies **solely with its single owner** — typically the team lead or head of department, even when several people delivered. The owner closes the O- issue; that close records who decided, when, and against which scopes. No success criteria are set up front; the objective is already an outcome, and judging the work against it is the owner's job. Anyone can then ask the AI "is this done?" or "what's the state of the business?" from the log, without routing through the owner.

### The bus principle

A weak owner is replaced, not managed. We do not reintroduce key results, trackers, or oversight layers to compensate for someone who can't judge done — that buries every capable owner in admin and still doesn't fix the weak one. Right people on the bus, right seats, wrong people off. The failure signal is already in the log.

---

## Theme Extraction Process

Run this for each department. 90 minutes with the team lead. Not a workshop.

### Step 1: Write the Diagnosis

Freeform prose on Tab 1. A clear-eyed analysis — what's broken, what doesn't exist, what's changing. A good diagnosis simplifies the overwhelming complexity of reality by identifying the critical aspects of the situation. Not a list of problems — a coherent argument about what matters most and why.

### Step 2: Write the Guiding Policy

One coherent argument on Tab 1 for how we respond to the diagnosis. Keep paragraphs to 2–3 sentences. Use bullets where they improve scanning. The logic should be singular; the presentation doesn't have to be.

### Step 3: Name the Customer Segments

Who consumes this department's output? "The org" is too broad. Ask: if this team disappeared tomorrow, who would feel the pain, and what would they lose? For each segment, write a plain language description — who they are and what's at stake if this department fails them. These go on Tab 3.

### Step 4: Extract Themes from the Diagnosis

Identify the distinct problems within the diagnosis. Restate each as what the customer can't do today. 3–5 themes per department. Colour-tag each to a customer segment.

### Step 5: Map Existing Outcome Objectives to Themes

Every current and candidate outcome objective should map to a theme as a coherent action in Now / Next / Later. Unmapped objectives fall into:

1. **Missing theme** — real customer problem not yet articulated. Add a theme.
2. **Misaligned work** — doesn't serve the strategy. Question whether it should exist.
3. **Foundational enablement** — infrastructure, hiring, tooling. Legitimate, but does NOT go on the roadmap.

Rule: The roadmap shows outcomes customers experience. It does not show how you build the machine that delivers them.

### Step 6: Write What We Choose Not To Do

Explicit scope boundaries and trade-offs on Tab 1. Customers we won't target, problems we won't solve, capabilities we're deliberately not building.

### Step 7: Identify Strategic Indicators

4–5 metrics for Tab 3 that persist over time. These tell you whether the strategy as a whole is resolving the diagnosis — not whether an individual outcome objective was delivered. Objective completion lives at the team level.

---

## Artefact Format: Three Tabs Per Department

### Tab 1 — Strategy

The Rumelt kernel. Internal audience (lead + team leads).

1. **Problem Diagnosis:** Freeform prose — as short or as long as the situation demands. A coherent argument about what matters most.
2. **Guiding Policy:** One coherent argument. The strategic logic that connects everything we do.
3. **What We Choose Not To Do:** Explicit scope boundaries, trade-offs, customers we won't target, problems we won't solve.

### Tab 2 — Roadmap

The communication and prioritisation layer. External audience (execs, peers, cross-functional teams).

1. **Themes in Now / Next / Later grid:** Theme name framed as what the customer can't do today. Colour-tagged to a segment on Tab 3. Outcome objectives mapped across the horizons — priority and sequence, not quarters.
2. **Movement** (when applicable): Themes that moved, stalled, were added, or retired.

### Tab 3 — Metrics & Customers

1. **Customer Segments:** Name + plain language description. Who they are and what's at stake if this department fails them. Colour-coded to match theme tags on Tab 2.
2. **Strategic Indicators:** 4–5 metrics that persist over time, showing whether the diagnosis is being resolved.

### What Does NOT Appear

- Features, tasks, or Gantt charts (these live as scopes in the delivery tool)
- Health metrics (reviewed at the Horizon)
- Milestones and scope-level detail (the delivery layer)
- Technical jargon or internal acronyms
- Foundational/infrastructure work
- Quarter labels or calendar dates on the horizons

### Disclaimer (all tabs)

"This strategy and roadmap is a statement of intent, not a commitment. The diagnosis, priorities, themes, and timelines may all change as we learn more. It reflects our current best thinking about where we're heading and why."

---

## Presentation & Influence Mechanics

### Cadence

- **The action committee (≈ every two months):** Reviews strategy and roadmap. Confirms or updates the strategy page and reprioritises outcome objectives — add, update, remove, re-rank. Most change is in the roadmap; the strategy section moves only when the diagnosis genuinely shifts. No scheduled rewrite.
- **Ongoing (low-key):** Reference the roadmap in every exec catch-up. Don't present formally — have it as a reference artefact. Repeated low-key exposure builds more influence than occasional big presentations.

### What You Say vs What's on the Page

The artefact shows themes, horizons, and strategic indicators. What you say is the Rumelt diagnosis from Tab 1. Point at a theme on Tab 2: "We're prioritising this because [diagnosis], our approach is [guiding policy], and right now we're doing [outcome objective]." The artefact is communication. The verbal layer is strategy.

### Team Lead Behaviour

Team leads reference the roadmap when interfacing with other departments:
- "That aligns with our theme around X, let me show you where it fits"
- "That's not on our roadmap right now, here's what is"

The application of these influence mechanics to the lead's specific organisation and execs lives in `AGENTS.md`.

---

## Movement Review

When the action committee reviews the roadmap, note what moved and why:

- Theme moved from Next to Now → progress story
- Theme still in Now after a long stretch → needs explaining
- Outcome objective that didn't advance its theme → misalignment signal
- New theme appearing → strategy evolved
- Theme disappearing → need was met or deprioritised
- Strategic indicators on Tab 3 moving the wrong way → diagnosis may need revisiting

---

## Service / Reactive Department Note

For service-type departments (IT, InfoSec, Help Desk, SRE, Infrastructure, Unified Comms), defining themes is harder because the customer need is invisible until something breaks.

Fix: formalise customer segments first. Ask "what does good look like for a new joiner vs a field engineer vs an executive?" That generates real themes rather than generic operational statements.

These teams still carry outcome objectives — they simply move more slowly through scopes. Health metrics carry more of the Horizon signal for them, but objectives are not removed.

---

## A Note on the Worked Example

A completed worked example — customer segments, themes, and the key decisions behind them — lives in `AGENTS.md`, because it's drawn from a real department in a real organisation. Use it as a reference for what "good" looks like once you've run the process, not as a template to copy.

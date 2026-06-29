# Setup Guide: Department Roadmaps Claude Project (v7)

## Architecture

The project is split into two parts, following Claude Projects best practices:

### 1. Project Instructions (the "contract")
**File:** `project-instructions-{version}.md`
**Where it goes:** Paste the contents into the **Custom Instructions** field when creating the project in Claude.

This is the operational brain — it tells Claude its role, how to behave, and what to do for each session type. It's structured as a contract: role, the three-layer stack, the container model, session types, constraints.

### 2. Knowledge Base (reference material)
**Where it goes:** Upload these as documents to the project's **Knowledge Base**.

Upload these six documents:

| Document | What It Is | Filename |
|----------|-----------|----------|
| Personal & Company Context | Who the lead is, the org, customers, execs, positioning playbook, worked example | `AGENTS.md` |
| Operating Philosophy | The principles behind the system — why it's designed the way it is | `kb-philosophy-{version}.md` |
| Full Framework Reference | The complete methodology — stack, container model, theme extraction, session guides | `kb-roadmap-framework-{version}.md` |
| Power Language Skill | Weak language detection and correction rules | `kb-power-language-{version}.md` |
| Async Communications Skill | The 5-check framework for actionable messages | `kb-async-comms-{version}.md` |
| Department Roadmap Template | JSX template defining the visual format and data structure. Three tabs: Strategy, Roadmap, Metrics & Customers | `department-roadmap-template-{version}.jsx` |

## Step-by-Step Setup

1. Go to **claude.ai/projects** → **+ New Project**
2. Name it: `Department Roadmaps`
3. Description (optional, Claude doesn't see this): `Strategic department roadmaps — creation, updates, exec prep, retrospectives`
4. Open the project → click **Set custom instructions**
5. Paste the entire contents of `project-instructions-{version}.md` into the instructions field
6. Go to the **Knowledge Base** section
7. Upload the six documents listed above
8. Start a new chat in the project

## How to Use It

Start each conversation by stating which session type you need:

- **"I want to create the roadmap for Information Security."** → Session 1
- **"Roadmap update. Here's what the owners have closed since last review..."** → Session 2
- **"I have a catch-up with the CFO next week."** → Session 3
- **"Let's do a deep retro on the roadmap system."** → Session 4

Claude will follow the corresponding process from the instructions.

## Design Decisions

**Why split instructions from knowledge base?**
The instructions field is processed every message — it's the persistent "contract." The knowledge base is reference material Claude pulls from when relevant. Keeping the instructions tight means Claude follows them reliably without degradation over long conversations. The full reference doc sits in the knowledge base where Claude can access the detail when it needs specifics.

**Why not put everything in instructions?**
Shorter, structured instructions outperform long dumps. Claude's instruction-following degrades as the instructions field grows. The critical rules (the stack, the container model, five theme tests, session processes, behavioural constraints) need to be in instructions. The supporting material (detailed examples, the worked example, the positioning playbook) works better as reference docs.

**Why include the communication skills?**
When the lead drafts channel posts after a roadmap update or prepares talking points for an exec, the power-language and async-comms frameworks should apply automatically.

**Why include the JSX template?**
The template defines the exact data structure and visual format for the three-tab artefact. Having it in the knowledge base keeps the output format consistent across sessions.

**Why a separate philosophy document?**
The instructions tell Claude *what to do*. The framework doc tells Claude *how to do it*. The philosophy tells Claude *how the lead thinks*. When Claude needs to push back, pressure-test a theme, or understand why an approach violates the system's design, the philosophy is the reference.

## Maintenance

- **When strategy changes:** Update the relevant knowledge base doc with the new Rumelt kernel. Instructions don't need changing.
- **When a new department is added:** No changes needed — the instructions handle any department.
- **When the artefact format changes:** Update the JSX template. The instructions reference the template, so they only need changing if the tab structure itself changes.
- **When the philosophy evolves:** Update the philosophy doc. This should be rare.
- **Periodically:** After a review cycle, consider whether the instructions need tightening based on how Claude performed.

## Version Note (v7)

This set supersedes the earlier mixed v3/v6 files. v7 removes the OKR (Objectives and Key Results) layer in favour of **outcome objectives**, renames the old 3Square / four-square planning view to the **Horizon** (the two-week check-in), strips all calendar-quarter language from Now / Next / Later, fixes the canonical delivery loop to **SPADES** (Scope → Plan → Approve → Do → Evaluate → Ship), and documents the container model (project / milestone + O- sentinel / scopes; designations O- P- S-). The stack is now stated as three layers: **strategy → roadmap (outcome objectives) → SPADES**, with the Horizon as the check-in that operates it.

# Performance tracker redesign: plan for approval

Source: `Gradys_Perfomance_Tracker_17_Dec_2026.xlsx`, 1 March to 17 December 2026.
Audience: Kaspar and Jess at regular reviews. Next step after approval: rebuild the xlsx.

## Goal and problem, restated

**Goal.** Prove, with numbers Kaspar and Jess trust at a glance, three things: you ship on time, you get it right first time, and you build systems that let the team scale. That record carries the case from contract designer to full-time senior.

**Problem.** The tracker logs the work well, with about 300 tasks across three quarters. The scores built on it are softer than they look. The OKR sheet is a set of status notes, so nobody can see a trend. And the log holds patterns you could act on, but nothing surfaces them.

## Top 3 findings

1. **The quality score is mostly blank cells.** A blank Revision Type counts as "no rework". Q4 shows 98.4% high quality, but only 5 of 64 done tasks carry a Revision Type. In Q3 it is 42 of 94.
2. **KR2 reads as failing on paper.** The KR asks for rework of 15% or less. The OKR sheet logs 97.8% and 100%. Those are quality scores, the inverse number. Anyone reading it literally sees a miss.
3. **Vague briefs drive rework, and the data shows it.** In Q2, 9 of 13 Partial briefs needed a revision (69%). Clear briefs needed one in 24 of 71 cases (34%). That is your strongest lever, and today it sits unused in the log.

## What the data says today

| | Q2 | Q3 | Q4 to date |
|---|---|---|---|
| Done tasks (in metrics) | 93 | 94 | 59 |
| On time, raw | 80.6% | 93.6% | 93.2% |
| On time, excl. External | 87.2% | 96.7% | 93.2% |
| Rework (Major), as calculated | 2.1% | 0% | 1.6% |
| Done tasks with a Revision Type logged | 91 of 95 | 42 of 94 | 5 of 64 |
| On Hold at quarter end | 0 | 20 | 16 |

On-time delivery improved by 13 points from Q2 to Q3 and held in Q4. That gain is real and worth leading with. The rework figure for Q3 and Q4 cannot be defended until logging is complete.

## Bugs and inconsistencies to fix

- The Q4 metrics sheet is titled "Q3 Performance Metrics".
- The formulas drop rows marked X in column U, but column U has no header. The rule is invisible.
- "Not Urgent" sits in the Delay Reason dropdown. It is a priority, not a cause of delay.
- Q4 holds tasks started in March, June and July. The 16 On Hold rows date back as far as 31 March. Carried tasks blur which quarter they count in.
- The OKR sheet mixes formats: text ("On target"), decimals (0.8), typed strings ("94,1%"), and fractions (=6/9). There are no November or December columns.
- KR1 says "90 to 95%" in the text and ">95%" in the target cell. One number only.
- KR5 shows 8 of 9, but the list under it names more than 9 items, and the social media group alone has 11.
- Brief and PIC are blank on 30 to 50% of rows. Most of these are sub-rows under a parent brief. They read as missing data.

## Recommendations

### 1. Make every number defensible (data rules)

- **A blank is not a pass.** Rework and on-time count a task only when its fields are filled. The dashboard shows a "Data complete" percentage next to each score. A score with completeness under 90% is flagged as provisional.
- **Required fields on Done:** Deadline, Deadline Origin (Agreed or Given, drop "None"), Deliver Time, Revision Type, Team, Size. Conditional formatting turns a Done row red until every one of these is filled.
- **Original Deadline column.** You set deadlines at the brief, so log that date once and never edit it. A new "Deadline (current)" column holds any renegotiated date. On-time is measured against the original. Moved deadlines are counted, not hidden. It catches the "say Monday, land Wednesday" pattern early.
- **Sub-rows inherit the parent.** Brief and PIC fill down for each line item. A new "Parent #" column keeps the grouping.
- **Carry-over rule.** A task counts in the quarter it is delivered. Open tasks move to the next tab with a "Carried from" value. On Hold tasks older than 60 days get a review flag: drop, cancel, or reschedule with Kaspar.
- **Priority column** replaces "Not Urgent" in Delay Reason. Values: High, Normal, No deadline. "No deadline" asks get their own count. These are the ones that slip.

### 2. New fields, inside the one-minute budget

| Field | Values | Why |
|---|---|---|
| Team | Marketing Digital, Field, Product, Sales, CS, Training, Leadership | Shows the 80/20 split and who loads you most |
| Asset type | Social, Ad, Web, Deck, Print/Event, Video/Motion, Document, Template | Turnaround and rework by type |
| Size | S (under 2h), M (half to 1 day), L (multi-day) | Volume without size misleads. Ten banners are not one booth |
| Rounds | 0, 1, 2, 3+ | Number of feedback rounds before sign-off. Objective, easy to log |
| From template | Yes / No | Feeds KR5 impact |
| Exclude | X (named column) | Replaces the hidden column U |

Revision Type stays, with this definition printed on the sheet: **Major** means a structural redesign after first submission. Copy tweaks and content updates the PIC requests count as **Minor**.

### 3. One Dashboard tab for Kaspar and Jess

One screen, per quarter, built from the quarter tabs:

- **Headline row:** On-time %, Rework %, First-round approval % (Rounds = 0 or 1), Data complete %. Each shows target, status, and change from last quarter.
- **Load:** done tasks by Team and by Size, so nobody reads 94 tasks as 94 equal units.
- **Brief quality:** rework and lateness split by Brief Clarity. This is the evidence for a brief template or a brief gate.
- **Risk list:** On Hold over 60 days, No-deadline asks, moved deadlines.
- **Systems:** template families live (KR5) and share of tasks served from a template.
- **Three lines of commentary** you write each month: what moved, why, and what you need from them.

### 4. Proposed OKR rewrites (for Jess)

| KR | Today | Proposed | Measure |
|---|---|---|---|
| KR1 On time | "90 to 95%", target ">95%" | 90% or more of Done tasks delivered by the original deadline. Stretch 95% | Raw %, against original deadline. External-adjusted shown as context only |
| KR2 Rework | 15% or less, logged as a quality % | Keep 15% or less Major rework. Add a first-round approval target, set after one quarter of clean data | Major ÷ Done with Revision Type logged |
| KR3 Priority pages | Narrative status | X of N priority product pages live with new imagery. Fixed list: Commerce, F&O, BC pages | Count against a named page list |
| KR4 A/B testing | "TBD", "Left out" | Run 2 documented tests per quarter on LinkedIn organic or ads, with result and decision logged | Tests run, plus CTR or engagement change from Kavinda's dashboard and LinkedIn analytics |
| KR5 Design system | "8/9" | N of N template families live in Canva, with a fixed list and a "done" definition (built, documented, handed over). Plus % of recurring requests served from a template | Count + From template % |
| KR6 On-brand | "Ongoing", eyeballed | Monthly audit of 10 assets made outside design, scored on a 5-point brand checklist. Target 90% pass | Audit score |

KR2 note, to be candid: a 2% baseline against a 15% target is too easy a target to signal anything. Once clean data exists for a quarter, propose a tighter target or lead with first-round approval instead.

Pipeline note: design is not the only driver of pipeline, so it should not be your KR. Track the CTR of design-led ads and posts from Kavinda's data as supporting evidence instead.

### 5. OKR sheet format

One row per KR per month: Value (number), Target (number), Status (formula), Note (one line). All percentages stored as numbers. KR1 and KR2 pull straight from the metrics sheets. Columns run through December 2026.

### 6. Review rhythm

- Log each task at hand-off, about one minute.
- Friday, 10 minutes: clear red rows and update On Hold.
- Monthly, 15 minutes with Kaspar: the Dashboard and your three lines of commentary.

## Risks, stated plainly

- **Self-scored rework is subjective.** Rounds (a count) is the objective backup. Consider a short stakeholder pulse once a quarter later.
- **Q3 and Q4 rework cannot be recovered with confidence.** Backfill what you remember and mark the rest as unknown. Don't mark it as None.
- **More fields means more slippage risk.** The red-row check and the Friday pass are what keep it complete.

## Next step

On approval, I rebuild the workbook: quarter tabs kept, new columns added, your existing rows migrated, blanks left blank, the Dashboard tab and the fixed OKR sheet added, and every formula checked against the raw rows.

---
name: practice-series-evolution
description: Design, diagnose, complete, or audit a multi-lesson course practice that evolves one runnable case through staged versions into a verified release. Use when work spans a practice directory and several lesson directories and must reach a measurable completion state through version evidence, artifact ownership, executable demonstrations, traceability, student submissions, validation, and release gates. Do not use for one isolated lesson or an ordinary presentation.
---

# Practice Series Evolution

Treat the practice as one delivery cycle and its lessons as staged increments. Keep practice-wide material in the existing practice directory and lesson-specific detail in the corresponding lesson directories. Link to the formal source instead of maintaining duplicate copies.

When another completed practice is the baseline, copy its completeness pattern and evidence discipline, not its business answers, lesson count, technologies, or file contents.

## Start with evidence

Read the syllabus and calendar, the current practice plan, every affected lesson plan, formal deck and update log, adjacent lesson boundaries, models, runnable artifacts, student templates, expected results, and prior validation records.

For a diagnosis request, report evidence and a proposed sequence without editing. For approved execution, preserve formal baselines and follow the backup and validation rules of the presentation workflow.

## Build the practice architecture

Define:

- one continuous case and its boundary;
- the lesson range and time budget;
- the initial baseline, staged version increments, and final release;
- one observable old-version limitation for each increment;
- the input, teaching increment, runnable output, retained evidence, and handoff for every lesson;
- practice-level artifacts versus lesson-level artifacts;
- student responsibilities, contribution evidence, review, and handover;
- final acceptance and release gates.

Read [references/practice-architecture.md](references/practice-architecture.md) when creating or restructuring the directories and artifact ownership.

Read [references/baseline-to-100-percent.md](references/baseline-to-100-percent.md) when comparing with a completed baseline, closing a completion gap, or claiming 100% completion.

## Apply the gates

Read [references/quality-gates.md](references/quality-gates.md) for a full design, execution, or final review. A valid series must pass:

1. calendar action closure;
2. version evolution evidence;
3. lesson boundary and handoff checks;
4. artifact traceability and single ownership;
5. executable demonstration and recovery;
6. student task and answer separation;
7. final regression, independent review, release, and handover.

Do not infer completion from file counts. A file is complete only when its content supplies the required decision, path, command, evidence, or ownership information and agrees with the runnable artifacts.

When PowerPoint files are changed, also apply the `courseware-evolution` workflow for formal-file selection, backup, projection review, validation, update log, and rollback.

## Prefer artifacts before slides

Make models, data, code, scripts, commands, templates, and expected results internally consistent and runnable before rebuilding slides around them. Slide claims and displayed output must come from the formal executable artifacts.

## Preserve local decisions

Parameterize the case, lesson numbers, version names, technologies, roles, and release criteria. Do not copy the sample practice's business rules or force its five-lesson shape onto another practice. Preserve approved calendars, visual systems, assessment policy, and existing repository conventions.

## Deliver

For planning, provide the practice architecture, version roadmap, lesson boundaries, artifact ownership, calendar matrix, validation plan, and ordered execution steps.

For execution, produce or update the practice entry, task brief, version roadmap, artifact index, traceability, acceptance plan, release checklist, role rules, lesson stage entries, runnable artifacts, student templates, and validation records as required by the approved scope.

Before declaring completion:

1. run every teacher demonstration and the continuous practice acceptance entry on the intended teaching system;
2. compare actual output with documented expected output;
3. check local Markdown links and formal-file paths;
4. scan formal directories for generated files, credentials, caches, and duplicate formal sources;
5. confirm that student templates contain structure without assigned answers;
6. update the validation record with environment, commands, exit status, key output, cleanup, and limitations;
7. distinguish automated checks from human checks such as teaching coherence, review quality, and oral explanation.

Use `scripts/audit_artifacts.py` for the deterministic link and generated-artifact checks. A clean script result supports completion but does not replace semantic, visual, executable, or teaching review.

Use [references/prompt-templates.md](references/prompt-templates.md) when the user asks for reusable prompts for another practice.

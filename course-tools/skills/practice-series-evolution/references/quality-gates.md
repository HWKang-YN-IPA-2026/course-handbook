# Quality gates

## Calendar closure

Map every calendar verb to a slide or teaching step, teacher action, learner action, observable evidence, and retained artifact. Check that the activities fit the allocated time.

## Version evidence

For every increment require:

```text
new fact or observed failure
→ old baseline capability
→ concrete limitation
→ affected requirements, models, data, code, and tests
→ preserved behavior
→ new and regression acceptance evidence
→ new baseline
```

A new tool, syntax, library, or diagram alone does not justify a business version.

## Boundaries

Each lesson must consume the previous formal output and leave the next lesson's assigned work untouched. Flag premature implementation, repeated agendas, unexplained abstraction jumps, and missing handoffs.

## Traceability

Trace each important decision or rule through requirement, model, database or code, executable check, classroom evidence, student submission, and version. Terms, identifiers, rule order, outcomes, and side effects must agree.

## Executability

Every important demonstration needs prerequisites, source artifact, exact command, expected result, typical failure, recovery, rerun behavior, and cleanup. Verify it on the intended teaching system.

## Student task separation

Teacher artifacts may contain complete examples. Student templates provide structure and evidence fields without embedding the assigned decision or final solution. Keep teacher-only question banks and personal assessment data outside public artifacts.

## Release closure

The final stage should freeze a candidate, reproduce from a clean environment, run the complete suite, check reliability and security where relevant, obtain an independent result, absorb a bounded live change, rerun regressions, record known limits, and fix the final version with an immutable identifier.

## Completion claim

A 100% claim requires all applicable practice-level controls, lesson-level teaching units, executable artifacts, student submissions, traceability, validation, cleanup, and release closure to pass. Record non-applicable items with a reason instead of silently omitting them.

Use actual execution and file-path evidence. Equal file counts, polished slides, or one successful demo are insufficient. After testing, remove generated outputs and repeat the generated-artifact scan.

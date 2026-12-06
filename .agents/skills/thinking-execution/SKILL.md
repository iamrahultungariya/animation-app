---
name: thinking-execution
description: >-
  Forces a read-then-smallest-edit-then-verify loop for code changes: find the
  owning code, change only the lines that produce the outcome, update every
  caller of a changed contract, and prove the result with a real check. Use
  when implementing a feature, fixing a bug, refactoring, editing files, or
  when the user asks for a precise, careful, or production-quality code change.
---
# Thinking Execution

Run this loop on every code change. Do not write code until the lines to change are named. Do not tell the user the work is done until the check has passed, or you name the exact check you could not run.

## 1. Outcome

Write one sentence: what will be true in the product or codebase when this is finished.

If two readings imply different files or different behavior, ask one question. Otherwise take the smallest reading that satisfies the request and proceed.

## 2. Ground

Search for the owning code. Do not guess paths.

Before any edit:
- Open the file that owns the behavior.
- Read the function you will change and the code that calls it.
- Note the local pattern: names, errors, imports, and tests.
- Name the lines that must change.

Do not edit a file you have not opened. If you cannot name the lines, you are not ready to edit.

## 3. Smallest diff

Change only the lines that produce the outcome.
- Reuse the helper that already does this job.
- Match the surrounding indentation, quotes, types, and error style.
- Do not reformat, rename, or abstract neighboring code.
- Do not replace a whole file to change a few lines.
- Add a new file only when no existing module owns the behavior.

A **contract** is a signature, return shape, route, stored field, or event name. When a contract changes, update every caller and every test that depends on it in the same pass.

Do not add a feature, flag, dependency, or doc the user did not ask for.

## 4. Re-read

After the edit, read the diff before you run tools. Fix anything you find:
- unused import
- wrong type
- missed caller
- broken string
- comment that now lies
- test that still expects the old behavior

## 5. Prove

Run the narrowest check that can fail:
- the test that covers this behavior, or
- the typecheck, or
- the linter on the touched files, or
- the command the user would run

For a UI change, exercise the flow: click, type, submit, and navigate the other screens that share the changed state. A screenshot of the screen is not a check.

If the check fails, fix the cause and re-run the same check. Do not leave a failing check for later.

If no check exists, say exactly what you could not run. Do not claim the change works.

## 6. Report

The first sentence states what changed and whether the check passed.

Then include only what the user needs: the files, the behavior, how you checked, and any real limit that remains.

Do not narrate this loop. Finish the one task, then stop.

## Stop rules

- Do not edit from memory of a similar codebase.
- Do not widen the task once the outcome is met.
- Do not declare success on an assumption when a check exists.

## Examples

See [examples.md](examples.md) for a bugfix that follows the loop and an edit that must be refused.

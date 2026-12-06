# Examples

## Good: null guard

**Request:** Saving a draft crashes when the title is missing.

**Outcome:** A draft with no title saves, and the editor shows an empty title.

**Ground:**
- Search finds `saveDraft` in `src/drafts/save.ts` and one caller in `src/editor/Editor.tsx`.
- The test is `src/drafts/save.test.ts`.
- `saveDraft` reads `draft.title.trim()` with no guard. The caller passes `draft` through unchanged.
- Lines to change: the title read in `saveDraft`, and the test that only covers a titled draft.

**Smallest diff:**
- In `saveDraft`, use `(draft.title ?? "").trim()`.
- Add one test case: `title: undefined` saves and returns `title: ""`.
- Do not rename `saveDraft`, do not add a `normalizeDraft` module, do not reformat the file.

**Re-read:** The caller still type-checks because `title` was already optional. No unused import.

**Prove:** `npm test -- src/drafts/save.test.ts` passes.

**Report:** Drafts with a missing title now save as an empty title. `src/drafts/save.ts` guards the trim, and `src/drafts/save.test.ts` covers that case. `npm test -- src/drafts/save.test.ts` passed.

## Refuse: same bug, wide edit

Reject this shape of change for the same request:
- Rewriting `save.ts` instead of changing the title line.
- Renaming `saveDraft` to `persistDraft` and updating unrelated callers.
- Adding `src/drafts/normalize.ts` for one null check.
- Skipping the test run and telling the user it should work.

The outcome only needs the guard, the one test, and a passing run of that test.

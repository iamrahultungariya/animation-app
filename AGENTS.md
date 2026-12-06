# Project Rules — Auto-Invoke Thinking Execution

## Mandatory: `thinking-execution` on Every Code Change
You MUST automatically invoke and follow the `thinking-execution` skill ([SKILL.md](.agents/skills/thinking-execution/SKILL.md)) on **every code change** in this repository—whether implementing a feature, fixing a bug, refactoring, or editing files—without waiting for the user to ask for it.

- Read `.agents/skills/thinking-execution/SKILL.md` before making any code edit if it is not already loaded in context.
- Follow the full 6-step loop (`Outcome` -> `Ground` -> `Smallest diff` -> `Re-read` -> `Prove` -> `Report`) and its `Stop rules`.
- Never write code until the owning file has been opened and the exact lines to change are named.
- Never claim work is done until the narrowest check that can fail has passed (or state the exact check that could not be run).

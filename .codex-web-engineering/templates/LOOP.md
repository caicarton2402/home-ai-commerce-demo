# Loop Engineering protocol

Each graph node moves through evidence-producing iterations.

## Iteration sequence

1. **Inspect** — read relevant code, product intent, architecture decisions, and previous evidence.
2. **Baseline** — reproduce the behavior or record the current measurable state.
3. **Objective** — choose one small outcome or one falsifiable hypothesis.
4. **Implement** — make the smallest coherent change that can test the objective.
5. **Narrow verify** — run the closest unit, component, or focused browser check.
6. **Broad verify** — run affected lint, type, build, integration, and regression gates.
7. **Experience verify** — inspect real browser behavior; for games, actually play the affected loop.
8. **Reflect** — compare evidence with the objective and choose continue, re-plan, revert, or finish.
9. **Record** — append the result with `iterate`; add formal evidence with `evidence`.

## Failure policy

- Never repeat the same failed action without changing the hypothesis, input, tool, or scope.
- After two materially identical failures, stop the local tactic and re-plan from evidence.
- If a dependency or external decision is missing, mark the limitation explicitly instead of simulating success.
- A passing build does not prove visual correctness, interaction correctness, touch support, frame pacing, audio behavior, storage behavior, or accessibility.

## Completion policy

Complete a node only when:

- every dependency is done;
- every `requiredOutput` exists;
- acceptance conditions have concrete evidence;
- relevant automated gates pass;
- relevant browser, accessibility, touch, playtest, and performance evidence is recorded;
- remaining limitations are documented.

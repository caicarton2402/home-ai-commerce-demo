# Project agent contract

Project: `家居电商`  
Type: `web-app`

## Required startup

Before implementation, read:

- `.codex-engineering/project.json`
- `.codex-engineering/graph.json`
- `.codex-engineering/LOOP.md`
- `docs/PRODUCT_BRIEF.md`
- `docs/ARCHITECTURE.md`
- `docs/TEST_PLAN.md`

Then locate the nearest parent `codex-web.cmd` launcher and run `doctor`, `validate`, and `ready` against this directory.

## Engineering contract

- Work only on graph nodes whose dependencies are complete.
- Keep one explicit objective per iteration.
- Establish a baseline before changing behavior.
- Make the smallest coherent change, then run the narrowest relevant check.
- Preserve unrelated user changes and never use destructive Git recovery without approval.
- Store no secrets in client code or committed files.
- Do not claim browser behavior from static inspection.
- Do not claim game quality from unit tests alone.
- Record evidence before completing graph nodes.

## Stack policy

Prefer React, TypeScript, and Vite for a new product application unless repository context requires another stack.

## Architecture rules

- Keep domain state outside presentation components.
- Put network, storage, analytics, and other side effects behind explicit adapters.
- Model loading, empty, error, offline, and recovery states.
- Use semantic DOM and keyboard-accessible interactions.

## Definition of done

A user-visible change is complete only when applicable command gates pass, required outputs exist, and browser evidence is recorded. A game change additionally requires real playtest and performance evidence when those areas are affected.

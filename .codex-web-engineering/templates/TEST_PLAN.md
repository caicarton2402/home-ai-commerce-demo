# Test plan — {{PROJECT_NAME}}

## Gate mapping

| Risk | Narrow check | Broad check | Real-browser evidence |
|---|---|---|---|
| Domain/simulation rules | Unit test | Regression suite | Scenario walkthrough |
| UI state | Component test | Build + E2E | Desktop/mobile screenshot and interaction |
| Input | Action-map test | E2E | Keyboard, pointer, touch, gamepad as applicable |
| Persistence | Serialization test | Integration test | Reload, migration, corrupt-data recovery |
| Rendering | Deterministic state fixture | Build | Visual review and frame pacing |
| Accessibility | Semantic/component checks | Automated audit | Keyboard and screen-reader smoke check |

## Required automated commands

- Lint:
- Type check:
- Unit tests:
- Build:
- End-to-end tests:

Configure these in `.codex-engineering/project.json` or expose conventional `package.json` scripts.

## Browser matrix

- [ ] Chromium desktop
- [ ] Narrow mobile viewport
- [ ] Keyboard-only navigation
- [ ] Touch controls when applicable
- [ ] Storage/reload behavior
- [ ] Error and recovery path

## Game-only playtest matrix

- [ ] Start, pause, resume, fail/win, restart
- [ ] Keyboard/pointer/touch action parity
- [ ] Ten-minute soak test
- [ ] Frame pacing and memory growth
- [ ] Audio unlock, mute, background/foreground behavior
- [ ] Save/export/import behavior when present

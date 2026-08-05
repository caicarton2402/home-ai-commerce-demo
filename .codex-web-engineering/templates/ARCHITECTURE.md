# Architecture — {{PROJECT_NAME}}

Project type: `{{PROJECT_TYPE}}`

## Stack decision

Default policy: {{STACK_POLICY}}

Selected stack and reason:

## Runtime boundaries

| Boundary | Owns | Must not own |
|---|---|---|
| Domain or simulation | Rules, state transitions, serializable state | DOM, canvas, WebGL objects |
| Renderer or presentation | Visual composition and view adaptation | Authoritative business or game rules |
| Input | Physical input to named action mapping | Gameplay or domain decisions |
| Services and adapters | Network, storage, audio, analytics, platform APIs | UI composition |
| UI overlay | Navigation, menus, HUD, settings, accessibility | Hidden authoritative state |

## State model

- Authoritative state:
- Derived state:
- Persistent state:
- Ephemeral renderer state:
- Error and recovery states:

## Data and side effects

- API contracts:
- Persistence boundary:
- Asset manifest policy:
- Retry/cancellation policy:
- Secret handling:

## Performance budgets

- Initial load:
- JavaScript bundle:
- 2D/3D asset budget:
- Target FPS and frame-time percentile:
- Memory-growth limit:

## Browser and device matrix

- Desktop:
- Mobile/touch:
- Keyboard-only:
- Reduced motion/high contrast:

## Decisions still open

- [ ] …

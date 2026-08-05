# Browser QA handoff

## Current live address

```text
http://127.0.0.1:4173/
```

Health endpoint:

```text
http://127.0.0.1:4173/api/health
```

## Automated verification already complete

- JavaScript syntax and remote-dependency check: PASS
- Route/page coverage: 50 declared routes, 49 login-required page renderers: PASS
- Shared state tests: 10/10 PASS after locale migration coverage is green
- Three-locale static coverage: 49 pages in English and Russian contain no missing CJK copy: PASS
- Generated asset validation: 12/12 PASS
- HTTP HTML/CSS/JS/image requests: PASS
- Consumer order split and merchant status synchronization: PASS

## Remaining real-browser checks

### Desktop 1440 × 900

- Login layout and hero asset are fully visible.
- Home, case, AI, shop and profile navigation have no overlap.
- Consumer AI → bundle → checkout → payment → order path works.
- Role sheet opens and closes with pointer and Escape.
- Designer, merchant, agent and operations sidebars expose all pages.
- No uncaught console errors.
- Chinese, English, and Russian switches update body copy, forms, statuses, image alt text, and role workspaces.

### Narrow viewport 390 × 844

- Four-item bottom navigation remains reachable above safe-area padding.
- Cards, tables and forms do not cause page-level horizontal overflow.
- Product detail, cart, checkout and order pages remain usable.
- Backend tables scroll within their own container where required.
- Touch targets remain at least 44px.

### Keyboard

- Skip link reaches `#main-content`.
- Tab/Shift+Tab focus order is visible and logical.
- Enter/Space activate login, navigation, favorite, add-to-cart and role actions.
- Escape closes the role sheet.
- Ctrl/Cmd + K opens the shop search.
- Forms expose readable labels and validation.

### Recovery and persistence

- Invalid upload type shows a Toast and stays on the upload page.
- Empty cart, empty favorite and empty search states have recovery actions.
- Refresh preserves role, locale, cart, orders and backend actions.
- Settings → Reset demo data returns to the clean login state.
- A seeded v2 session with `kk` migrates to `en` while preserving role, cart, and favorites.

## Reason evidence is pending

The controlled browser was not authorized to open the localhost address. No screenshot, visual, responsive or keyboard claim has been made from static checks.

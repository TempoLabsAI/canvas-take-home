# Working in this repo

These rules apply to everyone changing Storydeck, people and coding agents alike.

1. **Do not edit `src/sim/renderer.ts`.** It stands in for a renderer we do not control. Its timings and limits are the problem, not a bug.
2. **Everything on screen is a snapshot, except the open storyboard.** `render()` may be called only for the storyboard open in the inspector. Previews are drawn from snapshots returned by `capture()` or `loadCachedSnapshots()`.
3. **`data-snapshot-hash` tells the truth.** Any element that shows a snapshot carries the `hash` of the snapshot it is showing. If it shows no snapshot, it carries none.
4. **`window.__sim` is for QA.** The app does not read it.
5. **Keep the automation surface stable.** `window.__app` and the existing `data-testid` values are used by QA scripts outside this repo. Adding is fine; renaming or removing is not.
6. **Edits go through `DocStore`.**
7. **No new runtime dependencies** unless the change description says why.

There is no automated test suite in this repo. QA runs its own browser suite against the automation surface with real input. Check your work in a browser.

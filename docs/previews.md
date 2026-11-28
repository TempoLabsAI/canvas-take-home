# How previews work

## The renderer

`src/sim/renderer.ts` stands in for the real renderer, which runs in another process. Its behaviour is fixed. Read the comment at the top of that file; the short version:

| | Storyboard snapshot | Canvas preview snapshot |
| --- | --- | --- |
| Time | 1 second | 3 seconds |
| Renderer memory while in progress | 1 unit | 4 units |

- The renderer has **8 units** of memory. Starting a snapshot that takes it over 8 crashes it. The app shows a crash screen and unsaved work is gone.
- A snapshot shows the board as it was when the snapshot **started**. If the board changes during that second, the snapshot is already out of date when it arrives.
- `capture(target, { signal })` returns a promise. Aborting the signal stops the snapshot and frees its memory at once.
- Every snapshot has a `hash` of what it shows. Two snapshots of the same storyboard with the same hash look identical.
- Storyboard snapshots come in two sizes, `tile` and `small`. They cost the same. A `tile` snapshot can be drawn at any width.
- `loadCachedSnapshots()` returns the snapshots saved by the last session. It works once, at startup, which is why the app opens with every preview already in place.

## What a storyboard looks like

`render()` in the same file decides what a storyboard looks like from three things: the storyboard's own items and background, the shared component colours, and the tokens. Some components are built from others, so read `draw()` to see what each one depends on.

`render()` may be called directly only for the storyboard that is open in the inspector. Everything else on screen has to be a snapshot from `capture()`.

## What happens on an edit today

`DocStore` (`src/model/store.ts`) applies an edit and tells its subscribers what kind of change it was. Three independent systems subscribe:

- `canvasThumbnails` takes a new `tile` snapshot of every storyboard.
- `starredPreviews` takes a new `small` snapshot of every starred storyboard.
- `overviewPreview` takes a new canvas preview.

Each puts what it gets into `PreviewStore`, and the UI draws from there.

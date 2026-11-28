# Storydeck

Storydeck is a canvas of storyboards. Each storyboard is a small screen built from shared components (Button, Card, Navbar and so on) and three design tokens. This board has 100 storyboards.

Rendering a storyboard for real is expensive, so the app does not draw them live. Almost everything you see is a **snapshot**: a picture the renderer took earlier. Only the storyboard that is open in the inspector is drawn live.

## Running it

```bash
npm install
npm run dev
```

The dev server listens on port 5173 (set `PORT` to change it). `npm run typecheck` type-checks the project.

## Using it

- Click a storyboard to open it in the inspector on the right.
- In the inspector: change the storyboard's background, select an item to change its label or its component's colour, or drag an item onto another storyboard to move it there.
- In the sidebar: change a design token or a component's colour. These are shared, so one change can alter many storyboards.

## Where snapshots are shown

| Place | What it shows | Code |
| --- | --- | --- |
| Canvas | One snapshot per storyboard, 100 in total | `src/previews/canvasThumbnails.ts` |
| Starred list (sidebar) | A small snapshot of each of the 49 starred storyboards | `src/previews/starredPreviews.ts` |
| Canvas preview (sidebar) | One snapshot of the whole canvas | `src/previews/overviewPreview.ts` |

`docs/previews.md` explains how snapshots are taken and what they cost.

## Layout

```
src/sim/        The renderer stand-in. Do not edit.
src/model/      The board, the sample data, and the store that applies edits
src/previews/   The three systems that keep snapshots up to date
src/ui/         Canvas, sidebar, inspector
docs/           How previews work
```

## Automation hooks

QA drives the app from outside this repo through:

- `window.__app` (`src/debug.ts`): `getDoc()`, `getState()`, `open(id)`, and one function per kind of edit.
- `data-testid` on tiles (`tile-<id>`), starred rows (`starred-<id>`), the canvas preview (`overview`), fields and items.
- `data-snapshot-hash` on every element that shows a snapshot. It is the `hash` of the snapshot being shown.

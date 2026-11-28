import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { installDebugHandle } from './debug';
import { seedDoc, starredIds } from './model/seed';
import { DocStore } from './model/store';
import { startCanvasThumbnails } from './previews/canvasThumbnails';
import { startOverviewPreview } from './previews/overviewPreview';
import { startStarredPreviews } from './previews/starredPreviews';
import { PreviewStore } from './previews/store';
import { connectRenderer, loadCachedSnapshots, type Target } from './sim/renderer';
import { App } from './ui/App';
import { WorkspaceContext } from './ui/context';
import './styles.css';

const docs = new DocStore(seedDoc());
const previews = new PreviewStore();
connectRenderer(() => docs.doc);

const cached: Target[] = [
  ...docs.doc.storyboards.map((storyboard): Target => ({ kind: 'storyboard', id: storyboard.id, size: 'tile' })),
  ...starredIds(docs.doc).map((id): Target => ({ kind: 'storyboard', id, size: 'small' })),
  { kind: 'overview' },
];
for (const snapshot of loadCachedSnapshots(cached)) previews.put(snapshot);

startCanvasThumbnails(docs, previews);
startStarredPreviews(docs, previews);
startOverviewPreview(docs, previews);

let openId: string | null = null;
const root = createRoot(document.getElementById('root')!);

function open(id: string | null): void {
  openId = id;
  draw();
}

function draw(): void {
  root.render(
    <StrictMode>
      <WorkspaceContext.Provider value={{ docs, previews }}>
        <App openId={openId} onOpen={open} />
      </WorkspaceContext.Provider>
    </StrictMode>,
  );
}

installDebugHandle(docs, { openId: () => openId, open });
draw();

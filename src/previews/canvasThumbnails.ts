import type { DocStore } from '../model/store';
import { capture } from '../sim/renderer';
import type { PreviewStore } from './store';

export function startCanvasThumbnails(docs: DocStore, previews: PreviewStore): () => void {
  return docs.subscribe(() => {
    for (const storyboard of docs.doc.storyboards) {
      capture({ kind: 'storyboard', id: storyboard.id, size: 'tile' })
        .then((snapshot) => previews.put(snapshot))
        .catch(() => {});
    }
  });
}

import { starredIds } from '../model/seed';
import type { DocStore } from '../model/store';
import { capture } from '../sim/renderer';
import type { PreviewStore } from './store';

export function startStarredPreviews(docs: DocStore, previews: PreviewStore): () => void {
  return docs.subscribe(() => {
    for (const id of starredIds(docs.doc)) {
      capture({ kind: 'storyboard', id, size: 'small' })
        .then((snapshot) => previews.put(snapshot))
        .catch(() => {});
    }
  });
}

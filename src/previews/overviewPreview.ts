import type { DocStore } from '../model/store';
import { capture } from '../sim/renderer';
import type { PreviewStore } from './store';

export function startOverviewPreview(docs: DocStore, previews: PreviewStore): () => void {
  return docs.subscribe(() => {
    capture({ kind: 'overview' })
      .then((snapshot) => previews.put(snapshot))
      .catch(() => {});
  });
}

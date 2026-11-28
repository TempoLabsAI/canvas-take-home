import { createContext, useContext, useSyncExternalStore } from 'react';
import type { DocStore } from '../model/store';
import type { PreviewStore } from '../previews/store';

export interface Workspace {
  docs: DocStore;
  previews: PreviewStore;
}

export const WorkspaceContext = createContext<Workspace | null>(null);

function useWorkspace(): Workspace {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error('WorkspaceContext is missing');
  return workspace;
}

export function useDocs(): DocStore {
  const { docs } = useWorkspace();
  useSyncExternalStore(docs.subscribe, () => docs.version);
  return docs;
}

export function usePreviews(): PreviewStore {
  const { previews } = useWorkspace();
  useSyncExternalStore(previews.subscribe, () => previews.version);
  return previews;
}

import type { DocStore } from './model/store';
import type { ComponentName, Doc, TokenName } from './model/types';
import { isCrashed } from './sim/renderer';

export interface AppHandle {
  getDoc(): Doc;
  getState(): { openId: string | null; crashed: boolean };
  open(id: string | null): void;
  setComponentBackground(name: ComponentName, background: string): void;
  setToken(name: TokenName, value: string): void;
  setItemLabel(storyboardId: string, itemId: string, label: string): void;
  setStoryboardBackground(storyboardId: string, background: string | null): void;
  moveItem(itemId: string, from: string, to: string): void;
}

declare global {
  interface Window {
    __app: AppHandle;
  }
}

export function installDebugHandle(docs: DocStore, view: { openId: () => string | null; open: (id: string | null) => void }): void {
  window.__app = {
    getDoc: () => structuredClone(docs.doc),
    getState: () => ({ openId: view.openId(), crashed: isCrashed() }),
    open: (id) => view.open(id),
    setComponentBackground: (name, background) => docs.setComponentBackground(name, background),
    setToken: (name, value) => docs.setToken(name, value),
    setItemLabel: (storyboardId, itemId, label) => docs.setItemLabel(storyboardId, itemId, label),
    setStoryboardBackground: (storyboardId, background) => docs.setStoryboardBackground(storyboardId, background),
    moveItem: (itemId, from, to) => docs.moveItem(itemId, from, to),
  };
}

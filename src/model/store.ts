import type { Change, ComponentName, Doc, TokenName } from './types';

type Listener = (change: Change) => void;

export class DocStore {
  doc: Doc;
  version = 0;
  private listeners = new Set<Listener>();

  constructor(doc: Doc) {
    this.doc = doc;
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private commit(doc: Doc, change: Change): void {
    this.doc = doc;
    this.version += 1;
    for (const listener of this.listeners) listener(change);
  }

  setComponentBackground(name: ComponentName, background: string): void {
    if (this.doc.components[name].background === background) return;
    this.commit({ ...this.doc, components: { ...this.doc.components, [name]: { background } } }, { type: 'component', name });
  }

  setToken(name: TokenName, value: string): void {
    if (this.doc.tokens[name] === value) return;
    this.commit({ ...this.doc, tokens: { ...this.doc.tokens, [name]: value } }, { type: 'token', name });
  }

  setItemLabel(storyboardId: string, itemId: string, label: string): void {
    const storyboards = this.doc.storyboards.map((storyboard) =>
      storyboard.id !== storyboardId
        ? storyboard
        : { ...storyboard, items: storyboard.items.map((item) => (item.id === itemId ? { ...item, label } : item)) },
    );
    this.commit({ ...this.doc, storyboards }, { type: 'label', storyboardId, itemId });
  }

  setStoryboardBackground(storyboardId: string, background: string | null): void {
    const storyboards = this.doc.storyboards.map((storyboard) => (storyboard.id === storyboardId ? { ...storyboard, background } : storyboard));
    this.commit({ ...this.doc, storyboards }, { type: 'background', storyboardId });
  }

  moveItem(itemId: string, from: string, to: string): void {
    if (from === to) return;
    const item = this.doc.storyboards.find((storyboard) => storyboard.id === from)?.items.find((candidate) => candidate.id === itemId);
    if (!item || !this.doc.storyboards.some((storyboard) => storyboard.id === to)) return;
    const storyboards = this.doc.storyboards.map((storyboard) => {
      if (storyboard.id === from) return { ...storyboard, items: storyboard.items.filter((candidate) => candidate.id !== itemId) };
      if (storyboard.id === to) return { ...storyboard, items: [...storyboard.items, item] };
      return storyboard;
    });
    this.commit({ ...this.doc, storyboards }, { type: 'move', itemId, from, to });
  }
}

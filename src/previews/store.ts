import type { OverviewSnapshot, Snapshot, StoryboardSnapshot } from '../sim/renderer';

type Listener = () => void;

export class PreviewStore {
  tiles = new Map<string, StoryboardSnapshot>();
  starred = new Map<string, StoryboardSnapshot>();
  overview: OverviewSnapshot | null = null;
  version = 0;
  private listeners = new Set<Listener>();

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  put(snapshot: Snapshot): void {
    if (snapshot.kind === 'overview') this.overview = snapshot;
    else if (snapshot.size === 'tile') this.tiles.set(snapshot.id, snapshot);
    else this.starred.set(snapshot.id, snapshot);
    this.version += 1;
    for (const listener of this.listeners) listener();
  }
}

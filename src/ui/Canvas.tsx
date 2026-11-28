import { Picture } from './Picture';
import { useDocs, usePreviews } from './context';

const TILE_WIDTH = 200;

interface Props {
  openId: string | null;
  onOpen: (id: string) => void;
}

export function Canvas({ openId, onOpen }: Props) {
  const docs = useDocs();
  const previews = usePreviews();

  return (
    <main className="canvas" data-testid="canvas">
      <div className="grid">
        {docs.doc.storyboards.map((storyboard) => {
          const snapshot = previews.tiles.get(storyboard.id);
          return (
            <button
              key={storyboard.id}
              className={`tile${openId === storyboard.id ? ' open' : ''}`}
              data-testid={`tile-${storyboard.id}`}
              data-snapshot-hash={snapshot?.hash}
              onClick={() => onOpen(storyboard.id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const dragged = event.dataTransfer.getData('application/x-storydeck-item');
                if (!dragged) return;
                const { itemId, from } = JSON.parse(dragged) as { itemId: string; from: string };
                docs.moveItem(itemId, from, storyboard.id);
              }}
            >
              {snapshot ? <Picture rendering={snapshot} width={TILE_WIDTH} /> : <div className="picture empty" style={{ width: TILE_WIDTH, height: 150 }} />}
              <span className="tile-name">{storyboard.name}</span>
            </button>
          );
        })}
      </div>
    </main>
  );
}

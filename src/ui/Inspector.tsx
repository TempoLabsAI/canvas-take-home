import { useState } from 'react';
import { render } from '../sim/renderer';
import { HexField } from './HexField';
import { Picture } from './Picture';
import { useDocs } from './context';

export function Inspector({ openId }: { openId: string | null }) {
  const docs = useDocs();
  const [itemId, setItemId] = useState<string | null>(null);
  const storyboard = docs.doc.storyboards.find((candidate) => candidate.id === openId);

  if (!storyboard) {
    return (
      <aside className="inspector" data-testid="inspector">
        <p className="hint">Open a storyboard to edit it.</p>
      </aside>
    );
  }

  const item = storyboard.items.find((candidate) => candidate.id === itemId) ?? null;

  return (
    <aside className="inspector" data-testid="inspector">
      <section className="panel-section">
        <h3 data-testid="open-name">{storyboard.name}</h3>
        <div data-testid="live-view">
          <Picture rendering={render(docs.doc, storyboard.id)} width={248} />
        </div>
        <HexField
          label="Background"
          testId="storyboard-background"
          value={storyboard.background ?? docs.doc.tokens.surface}
          onChange={(value) => docs.setStoryboardBackground(storyboard.id, value)}
        />
      </section>
      <section className="panel-section">
        <h3>Items</h3>
        <p className="hint">Drag an item onto another storyboard to move it there.</p>
        <ul className="items">
          {storyboard.items.map((candidate) => (
            <li
              key={candidate.id}
              className={`item${candidate.id === itemId ? ' selected' : ''}`}
              data-testid={`item-${candidate.id}`}
              draggable
              onClick={() => setItemId(candidate.id)}
              onDragStart={(event) => {
                event.dataTransfer.setData('application/x-storydeck-item', JSON.stringify({ itemId: candidate.id, from: storyboard.id }));
                event.dataTransfer.effectAllowed = 'move';
              }}
            >
              <span className="item-kind">{candidate.component}</span>
              <span className="item-label">{candidate.label}</span>
            </li>
          ))}
        </ul>
      </section>
      {item && (
        <section className="panel-section">
          <h3>{item.component}</h3>
          <label className="field">
            <span className="field-label">Label (this item only)</span>
            <input
              className="field-input"
              data-testid="item-label"
              value={item.label}
              onChange={(event) => docs.setItemLabel(storyboard.id, item.id, event.target.value)}
            />
          </label>
          <HexField
            label={`${item.component} background (every ${item.component})`}
            testId="item-component-background"
            value={docs.doc.components[item.component].background}
            onChange={(value) => docs.setComponentBackground(item.component, value)}
          />
        </section>
      )}
    </aside>
  );
}

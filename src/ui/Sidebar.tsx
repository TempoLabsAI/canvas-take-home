import { starredIds } from '../model/seed';
import type { ComponentName, TokenName } from '../model/types';
import { HexField } from './HexField';
import { Picture } from './Picture';
import { useDocs, usePreviews } from './context';

const TOKENS: { name: TokenName; label: string }[] = [
  { name: 'brand', label: 'Brand' },
  { name: 'surface', label: 'Surface' },
  { name: 'ink', label: 'Ink' },
];

const STYLED: ComponentName[] = ['Button', 'Card', 'Navbar', 'Avatar', 'Banner', 'Input'];

export function Sidebar({ onOpen }: { onOpen: (id: string) => void }) {
  const docs = useDocs();
  const previews = usePreviews();
  const overview = previews.overview;

  return (
    <aside className="sidebar" data-testid="sidebar">
      <section className="panel-section">
        <h3>Canvas preview</h3>
        <div className="overview" data-testid="overview" data-snapshot-hash={overview?.hash}>
          {overview?.cells.map((cell) => (
            <span key={cell.id} className="overview-cell" style={{ background: cell.background }}>
              <span className="overview-accent" style={{ background: cell.accent }} />
            </span>
          ))}
        </div>
      </section>
      <section className="panel-section">
        <h3>Tokens</h3>
        {TOKENS.map((token) => (
          <HexField key={token.name} label={token.label} testId={`token-${token.name}`} value={docs.doc.tokens[token.name]} onChange={(value) => docs.setToken(token.name, value)} />
        ))}
      </section>
      <section className="panel-section">
        <h3>Components</h3>
        {STYLED.map((name) => (
          <HexField
            key={name}
            label={name}
            testId={`component-${name}`}
            value={docs.doc.components[name].background}
            onChange={(value) => docs.setComponentBackground(name, value)}
          />
        ))}
      </section>
      <section className="panel-section">
        <h3>Starred</h3>
        <div className="starred">
          {starredIds(docs.doc).map((id) => {
            const storyboard = docs.doc.storyboards.find((candidate) => candidate.id === id)!;
            const snapshot = previews.starred.get(id);
            return (
              <button key={id} className="starred-row" data-testid={`starred-${id}`} data-snapshot-hash={snapshot?.hash} onClick={() => onOpen(id)}>
                {snapshot ? <Picture rendering={snapshot} width={64} /> : <div className="picture empty" style={{ width: 64, height: 48 }} />}
                <span className="starred-name">{storyboard.name}</span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}

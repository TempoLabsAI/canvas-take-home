import { useEffect, useState } from 'react';
import { isCrashed, onCrash } from '../sim/renderer';
import { Canvas } from './Canvas';
import { Inspector } from './Inspector';
import { Sidebar } from './Sidebar';

export function App({ openId, onOpen }: { openId: string | null; onOpen: (id: string) => void }) {
  const [crashed, setCrashed] = useState(isCrashed());
  useEffect(() => onCrash(() => setCrashed(true)), []);

  return (
    <div className="app">
      <header className="topbar">
        <strong className="brand">Storydeck</strong>
        <span className="doc-name">Product flows · 100 storyboards</span>
      </header>
      <div className="workspace">
        <Sidebar onOpen={onOpen} />
        <Canvas openId={openId} onOpen={onOpen} />
        <Inspector openId={openId} />
      </div>
      {crashed && (
        <div className="crash" data-testid="crash-screen" role="alertdialog">
          <div className="crash-card">
            <h2>Storydeck stopped working</h2>
            <p>The renderer ran out of memory. Unsaved changes were lost.</p>
            <button className="button" onClick={() => window.location.reload()}>
              Reload
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

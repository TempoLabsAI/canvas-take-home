import { useState } from 'react';

const HEX = /^#[0-9a-fA-F]{6}$/;

export function HexField({ label, value, testId, onChange }: { label: string; value: string; testId: string; onChange: (value: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="field-row">
        <span className="swatch" style={{ background: value }} />
        <input
          className="field-input"
          data-testid={testId}
          value={draft ?? value}
          spellCheck={false}
          onFocus={() => setDraft(value)}
          onChange={(event) => {
            setDraft(event.target.value);
            if (HEX.test(event.target.value)) onChange(event.target.value.toUpperCase());
          }}
          onBlur={() => setDraft(null)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === 'Escape') event.currentTarget.blur();
          }}
        />
      </span>
    </label>
  );
}

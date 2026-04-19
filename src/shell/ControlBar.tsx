import { useState } from 'react';
import { usePrototypeState } from '../runtime/usePrototypeState';
import { useFeatures } from '../runtime/useFeatures';
import { useScenario } from '../runtime/useScenario';
import styles from './shell.module.css';

const PERSONAS = [
  { id: 'admin', label: 'Admin' },
  { id: 'power-user', label: 'Power user' },
  { id: 'new-rep', label: 'New rep' },
] as const;

const DATA_STATES = [
  { id: 'empty', label: 'Empty' },
  { id: 'growing', label: 'Growing' },
  { id: 'mature', label: 'Mature' },
] as const;

export default function ControlBar() {
  const { state, setPersona, setDataState, toggleDesignMode, shareURL, toggleFeature } =
    usePrototypeState();
  const { allFeatures, isActive } = useFeatures();
  const { scenario, stepIndex, totalSteps, advance, retreat } = useScenario();
  const [featureDrawerOpen, setFeatureDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(shareURL());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <header className={styles.controlBar}>
      <strong className={styles.brand} style={{ marginRight: 8 }}>Leitmotif</strong>

      <div className={styles.controlGroup}>
        <span className={styles.controlLabel}>Persona</span>
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            className={`${styles.pill} ${state.persona === p.id ? styles.pillActive : ''}`}
            onClick={() => setPersona(p.id as any)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className={styles.controlGroup}>
        <span className={styles.controlLabel}>Data</span>
        {DATA_STATES.map((d) => (
          <button
            key={d.id}
            className={`${styles.pill} ${state.dataState === d.id ? styles.pillActive : ''}`}
            onClick={() => setDataState(d.id as any)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className={styles.controlGroup}>
        <button className={styles.pill} onClick={() => setFeatureDrawerOpen((v) => !v)}>
          Features ({state.features.length})
        </button>
      </div>

      <div className={styles.controlGroup}>
        <button
          className={`${styles.pill} ${state.designMode ? styles.pillDesignActive : ''}`}
          onClick={toggleDesignMode}
        >
          Design mode
        </button>
      </div>

      {scenario && (
        <div className={styles.controlGroup}>
          <span className={styles.controlLabel}>
            {scenario.label} · step {stepIndex + 1} / {totalSteps}
          </span>
          <button className={styles.pill} onClick={retreat}>
            Prev
          </button>
          <button className={styles.pill} onClick={advance}>
            Next
          </button>
        </div>
      )}

      <div style={{ marginLeft: 'auto' }}>
        <button className={styles.shareBtn} onClick={copy}>
          {copied ? 'Copied' : 'Share'}
        </button>
      </div>

      {featureDrawerOpen && (
        <div className={styles.drawer}>
          <h3 style={{ marginTop: 0 }}>Features</h3>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 12 }}>
            Toggle which features are active in the current state.
          </p>
          {allFeatures.length === 0 && (
            <p style={{ color: 'var(--muted-foreground)' }}>No features registered yet.</p>
          )}
          {allFeatures.map((f) => (
            <label
              key={f.id}
              style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '6px 0' }}
            >
              <input
                type="checkbox"
                checked={isActive(f.id)}
                onChange={() => toggleFeature(f.id)}
              />
              <span>
                <strong>{f.label}</strong>
                <span style={{ color: 'var(--muted-foreground)', marginLeft: 8 }}>
                  {f.owner} · {f.status}
                </span>
              </span>
            </label>
          ))}
          <button
            className={styles.pill}
            style={{ marginTop: 12 }}
            onClick={() => setFeatureDrawerOpen(false)}
          >
            Close
          </button>
        </div>
      )}
    </header>
  );
}

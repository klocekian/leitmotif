import { useState } from 'react';
import { useFeatures } from '../runtime/useFeatures';
import slotsRegistry from '../registry/slots.registry.json';
import { useAssembledPrompt } from '../llm/LLMProvider';
import styles from './shell.module.css';

export default function DesignModeOverlay() {
  const { allFeatures } = useFeatures();
  const prompt = useAssembledPrompt();
  const [tab, setTab] = useState<'slots' | 'llm'>('slots');

  return (
    <aside className={styles.drawer} style={{ width: 400, borderLeft: '3px solid var(--magenta-400)' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button
          className={`${styles.pill} ${tab === 'slots' ? styles.pillDesignActive : ''}`}
          onClick={() => setTab('slots')}
        >
          Slots
        </button>
        <button
          className={`${styles.pill} ${tab === 'llm' ? styles.pillDesignActive : ''}`}
          onClick={() => setTab('llm')}
        >
          LLM inspector
        </button>
      </div>

      {tab === 'slots' && (
        <div>
          <h3 style={{ marginTop: 0, color: 'var(--magenta-500)' }}>Slot registry</h3>
          {slotsRegistry.slots.map((slot: any) => {
            const contributors = allFeatures.filter((f) =>
              (f.contributions?.slots ?? []).some((c: any) => c.slot === slot.id)
            );
            return (
              <div
                key={slot.id}
                style={{
                  border: '1px solid var(--magenta-200)',
                  borderLeft: '3px solid var(--magenta-400)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 8,
                  marginBottom: 8,
                  fontSize: 12,
                  background: 'var(--magenta-50)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--magenta-600)', fontWeight: 700 }}>
                  {slot.id}
                </div>
                <div style={{ color: 'var(--muted-foreground)', margin: '4px 0' }}>
                  {slot.description}
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>
                  surface: {slot.surface} · accepts: {slot.accepts} · max:{' '}
                  {slot.maxContributors == null ? '∞' : slot.maxContributors}
                </div>
                <div style={{ marginTop: 6, color: 'var(--magenta-500)' }}>
                  {contributors.length === 0
                    ? '(no contributors)'
                    : contributors
                        .map((c) => `${c.label} (${c.owner})`)
                        .join(', ')}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'llm' && (
        <div>
          <h3 style={{ marginTop: 0, color: 'var(--magenta-500)' }}>Assembled system prompt</h3>
          <pre
            style={{
              background: 'var(--muted)',
              padding: 8,
              borderRadius: 'var(--radius-md)',
              fontSize: 11,
              maxHeight: 420,
              overflow: 'auto',
              whiteSpace: 'pre-wrap',
            }}
          >
            {prompt}
          </pre>
        </div>
      )}
    </aside>
  );
}

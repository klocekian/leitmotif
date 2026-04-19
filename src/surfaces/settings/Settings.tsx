import { usePersona } from '../../runtime/usePersona';
import { Slot } from '../../runtime/Slot';
import styles from '../surfaces.module.css';

export function Settings() {
  const persona = usePersona();
  return (
    <section className={styles.page}>
      <h1>Settings</h1>
      <div className={styles.card}>
        <h3>Active persona</h3>
        <p>
          <strong>{persona.name}</strong> — {persona.role}
        </p>
        <p style={{ color: 'var(--muted-foreground)' }}>{persona.bio}</p>
      </div>
      <div style={{ marginTop: 12 }}>
        <Slot
          id="settings:feature-panels"
          placeholder={
            <div className={styles.card} style={{ color: 'var(--muted-foreground)' }}>
              No feature panels contributed to Settings.
            </div>
          }
        />
      </div>
    </section>
  );
}

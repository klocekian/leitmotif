import { useFlow } from '../../runtime/useFlow';
import styles from '../surfaces.module.css';

export function ContactImport() {
  const { flow, steps } = useFlow('contact-import');
  if (!flow) return <section className={styles.page}>Unknown flow.</section>;

  return (
    <section className={styles.page}>
      <h1>{flow.label}</h1>
      <div className={styles.card}>
        <ol>
          {steps.map((step) => (
            <li key={step.id} style={{ padding: '6px 0' }}>
              <strong>{step.label}</strong>
              {step.id && (
                <span style={{ color: 'var(--muted-foreground)', marginLeft: 8, fontSize: 12 }}>
                  #{step.id}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

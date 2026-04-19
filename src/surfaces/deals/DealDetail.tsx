import { useParams } from 'react-router-dom';
import { useData } from '../../runtime/useData';
import { Slot } from '../../runtime/Slot';
import styles from '../surfaces.module.css';

interface Deal {
  id: string;
  name: string;
  stage: string;
  amount: number;
  owner: string;
  closeDate: string;
}

export function DealDetail() {
  const { id } = useParams();
  const { data } = useData<{ items: Deal[] }>('deals');
  const deal = data?.items.find((d) => d.id === id) ?? null;

  if (!deal) {
    return (
      <section className={styles.page}>
        <h1>Deal not found</h1>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <h1>{deal.name}</h1>
      <div className={styles.twoCol}>
        <div className={styles.card}>
          <dl>
            <dt>Stage</dt>
            <dd>{deal.stage}</dd>
            <dt>Amount</dt>
            <dd>${deal.amount.toLocaleString()}</dd>
            <dt>Owner</dt>
            <dd>{deal.owner}</dd>
            <dt>Close date</dt>
            <dd>{deal.closeDate}</dd>
          </dl>
        </div>
        <aside>
          <Slot
            id="deal-detail:sidebar-panel"
            placeholder={
              <div className={styles.card} style={{ color: 'var(--muted-foreground)' }}>
                No sidebar panels active.
              </div>
            }
          />
        </aside>
      </div>
    </section>
  );
}

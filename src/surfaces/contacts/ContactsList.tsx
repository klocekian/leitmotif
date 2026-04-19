import { Link, useLocation } from 'react-router-dom';
import { useData } from '../../runtime/useData';
import { Slot } from '../../runtime/Slot';
import styles from '../surfaces.module.css';

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  company: string | null;
  title: string | null;
  score: number | null;
}

export function ContactsList() {
  const { data } = useData<{ items: Contact[]; totalCount: number }>('contacts');
  const location = useLocation();

  return (
    <section className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>Contacts</h1>
        <span style={{ color: 'var(--muted-foreground)' }}>{data?.totalCount ?? 0} total</span>
      </div>

      <Slot id="contacts:list-header" />

      <div className={styles.card} style={{ marginTop: 12 }}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Title</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {(data?.items ?? []).map((c) => (
              <tr key={c.id}>
                <td>
                  <Link to={{ pathname: `/contacts/${c.id}`, search: location.search }}>
                    {c.firstName} {c.lastName}
                  </Link>
                </td>
                <td>{c.company ?? '—'}</td>
                <td>{c.title ?? '—'}</td>
                <td>{c.score ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

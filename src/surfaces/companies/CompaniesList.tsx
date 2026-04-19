import { useData } from '../../runtime/useData';
import styles from '../surfaces.module.css';

interface Company {
  id: string;
  name: string;
  industry: string;
  size: number;
}

export function CompaniesList() {
  const { data } = useData<{ items: Company[]; totalCount: number }>('companies');

  return (
    <section className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>Companies</h1>
        <span style={{ color: 'var(--muted-foreground)' }}>{data?.totalCount ?? 0} total</span>
      </div>
      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Industry</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody>
            {(data?.items ?? []).map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.industry}</td>
                <td>{c.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

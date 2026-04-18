import { Link, useLocation } from 'react-router-dom';
import { useData } from '../../runtime/useData';
import styles from '../surfaces.module.css';

interface Deal {
  id: string;
  name: string;
  stage: string;
  amount: number;
  owner: string;
  closeDate: string;
}

export function DealsList() {
  const { data } = useData<{ items: Deal[]; totalCount: number }>('deals');
  const location = useLocation();

  return (
    <section className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>Deals</h1>
        <Link
          to={{ pathname: '/deals/new', search: location.search }}
          className={styles.primaryBtn}
          style={{ textDecoration: 'none' }}
        >
          New deal
        </Link>
      </div>
      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Stage</th>
              <th>Amount</th>
              <th>Close</th>
            </tr>
          </thead>
          <tbody>
            {(data?.items ?? []).map((d) => (
              <tr key={d.id}>
                <td>
                  <Link to={{ pathname: `/deals/${d.id}`, search: location.search }}>
                    {d.name}
                  </Link>
                </td>
                <td>{d.stage}</td>
                <td>${d.amount.toLocaleString()}</td>
                <td>{d.closeDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

import { NavLink, useLocation } from 'react-router-dom';
import styles from './shell.module.css';

const LINKS: Array<{ to: string; label: string }> = [
  { to: '/contacts', label: 'Contacts' },
  { to: '/deals', label: 'Deals' },
  { to: '/companies', label: 'Companies' },
  { to: '/settings', label: 'Settings' },
];

export default function AppNav() {
  const location = useLocation();
  return (
    <nav className={styles.nav}>
      {LINKS.map((l) => {
        const active = location.pathname.startsWith(l.to);
        return (
          <NavLink
            key={l.to}
            to={{ pathname: l.to, search: location.search }}
            className={active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
          >
            {l.label}
          </NavLink>
        );
      })}
    </nav>
  );
}

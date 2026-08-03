import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from './Header.module.css';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/service', label: 'Service' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoCircle}>
            <img src="/images/logo.png" alt="JD Security Logo" className={styles.logoImage} />
          </div>
          <div className={styles.logoText}>
            <div className={styles.logoName}>JD Security Private Limited</div>
            <div className={styles.logoTagline}>Trust in Security</div>
          </div>
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {navItems.map(({ href, label }) => {
            const isActive = href === '/' ? currentPath === '/' : currentPath.startsWith(href);

            return (
              <Link
                href={href}
                key={href}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

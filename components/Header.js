import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <div className={styles.logoCircle}>
            <img src="/images/logo.png" alt="JD Security Logo" className={styles.logoImage} />
          </div>
          <div className={styles.logoText}>
            <div className={styles.logoName}>JD Security</div>
            <div className={styles.logoTagline}>Trust in Security</div>
          </div>
        </div>
        
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <Link href="/service" className={styles.navLink}>
            Service
          </Link>
          <Link href="/about" className={styles.navLink}>
            About
          </Link>
          <Link href="/gallery" className={styles.navLink}>
            Gallery
          </Link>
          <Link href="/contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

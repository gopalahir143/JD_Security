import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h4>About JD Security</h4>
            <p>Professional security services provider offering trained security guards for events, corporate offices, and personal protection across the region.</p>
          </div>

          <div className={styles.section}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/service">Services</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Contact Information</h4>
            <p>Email: nayanahir2791@gmail.com</p>
            <p>Phone: +91 9999049377 / +91 7777898797</p>
            <p>Emergency: +91 9999049377</p>
            <p>Address: Shop No 01, First Floor, Agrwal Mall, Gota, Ahmedabad</p>
          </div>

          <div className={styles.section}>
            <h4>Our Services</h4>
            <p>Event Security &bull; Corporate Security &bull; VIP Protection &bull; Residential Security &bull; 24/7 Surveillance</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} JD Security. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}

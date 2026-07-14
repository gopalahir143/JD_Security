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
              <li><a href="/">Home</a></li>
              <li><a href="/service">Services</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Contact Information</h4>
            <p>Email: info@jdsecurity.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Emergency: +91 90000 11111</p>
            <p>Address: JD Security Services, India</p>
          </div>

          <div className={styles.section}>
            <h4>Our Services</h4>
            <p>Event Security &bull; Corporate Security &bull; VIP Protection &bull; Bouncer Services &bull; Night Patrol</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} JD Security. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}

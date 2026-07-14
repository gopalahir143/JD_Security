import Link from 'next/link';
import Layout from '../components/Layout';
import ImageSlider from '../components/ImageSlider';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Professional Protection Agency</p>
            <h1>Professional Security Services</h1>
            <p className={styles.heroDescription}>
              Trusted security solutions for events, businesses, and personal protection — available 24/7.
            </p>
            <Link href="/contact" className={styles.cta}>
              Get A Free Quote
            </Link>
          </div>

          <div className={styles.heroVisual}>
            <img src="/images/Media%20(8).jpg" alt="Security team protecting a property" />
            <div className={styles.heroBadge}>24/7 Rapid Response</div>
          </div>
        </div>
      </section>

      <div className={styles.trustedSection}>
        <p className={styles.trustedLabel}>Trusted by leading businesses</p>
        <div className={styles.trustedLogos}>
          <span>SecureMart</span>
          <span>BluePeak</span>
          <span>Northstone</span>
          <span>CityShield</span>
        </div>
      </div>

      <div className={styles.container}>
        <ImageSlider />

        <section className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🛡️</div>
            <h3>Event Security</h3>
            <p>Professional crowd management and guarded access for events, weddings, and public gatherings.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🏢</div>
            <h3>Corporate Patrol</h3>
            <p>On-site surveillance and mobile patrols to keep your workplace and properties secure.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>👮</div>
            <h3>VIP Protection</h3>
            <p>Discreet and reliable personal protection for executives, celebrities, and important guests.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🚨</div>
            <h3>Emergency Support</h3>
            <p>Rapid response teams ready to act immediately whenever safety concerns arise.</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}

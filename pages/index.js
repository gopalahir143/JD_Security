import Layout from '../components/Layout';
import ImageSlider from '../components/ImageSlider';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <div className={styles.hero}>
        <div className={styles.heroOverlay}>
          <h1>Professional Security Services</h1>
          <p>Trusted security solutions for events, businesses, and personal protection — available 24/7</p>
          <a href="/contact"><button className={styles.cta}>Get A Free Quote</button></a>
        </div>
      </div>

      <div className={styles.container}>
        {/* Image Slider Section */}
        <ImageSlider />

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🛡️</div>
            <h3>Trained Security Guards</h3>
            <p>Highly trained and licensed security personnel providing professional protection for your premises and events</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>⏰</div>
            <h3>24/7 Availability</h3>
            <p>Round-the-clock security coverage with rapid response teams ready to handle any situation at any time</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>✅</div>
            <h3>Trusted & Reliable</h3>
            <p>Years of proven experience delivering dependable security services to corporate clients and private events</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

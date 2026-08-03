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
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.cta}>
                Get A Free Quote
              </Link>
              <a href="tel:+919999049377" className={styles.secondaryCta}>
                Call Now
              </a>
            </div>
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

        <section className={styles.profileSection}>
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div>
                <p className={styles.sectionTag}>Company Profile</p>
                <h2>JD Security Private Limited</h2>
              </div>
              <div className={styles.profileBadge}>Licensed & Verified</div>
            </div>

            <div className={styles.profileGrid}>
              <div>
                <p><strong>Contact Person:</strong> Nilesh Gagiya</p>
                <p><strong>Mobile:</strong> +91 9909419372 / +91 7777987897</p>
                <p><strong>Email:</strong> nayanahir2791@gmail.com</p>
                <p><strong>Website:</strong> http://www.jd.security.com/</p>
              </div>
              <div>
                <p><strong>License No:</strong> PSA/L/43/GJ/2024/0CT/3/3088</p>
                <p><strong>Availability:</strong> 24/7 Surveillance & Rapid Response</p>
                <p><strong>Speciality:</strong> Event, Corporate, Residential & VIP Security</p>
              </div>
            </div>
          </div>
        </section>


        <section className={styles.locationSection}>
          <div className={styles.locationMap}>
            <div className={styles.mapPin}>📍</div>
            <div className={styles.mapLabel}>Shop No 01, First Floor, Agrwal Mall, Gota, Ahmedabad</div>
          </div>
          <div className={styles.locationCard}>
            <p className={styles.sectionTag}>Our Location</p>
            <h2>Visit Our Office</h2>
            <p>Meet our team for consultation, site assessments, and custom security plans.</p>
            <Link href="/contact" className={styles.cta}>Book A Visit</Link>
          </div>
        </section>

        <section className={styles.testimonialSection}>
          <p className={styles.sectionTag}>Client Trust</p>
          <h2>Why clients choose us</h2>
          <div className={styles.testimonialGrid}>
            <article className={styles.testimonialCard}>
              <p>“Professional, punctual, and highly disciplined team. Perfect for our event coverage.”</p>
              <strong>Event Management Client</strong>
            </article>
            <article className={styles.testimonialCard}>
              <p>“Their staff understood our premises security needs and made us feel safe immediately.”</p>
              <strong>Corporate Office</strong>
            </article>
            <article className={styles.testimonialCard}>
              <p>“Excellent response time and reliable monitoring support.”</p>
              <strong>Property Management</strong>
            </article>
          </div>
        </section>

        <section className={styles.faqSection}>
          <p className={styles.sectionTag}>Frequently Asked Questions</p>
          <h2>Get quick answers</h2>
          <div className={styles.faqList}>
            <div className={styles.faqItem}>
              <h3>Do you provide manned guarding for events?</h3>
              <p>Yes, we offer event security, entry management, and crowd control services.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Can I get security staff on urgent short notice?</h3>
              <p>Yes, we provide rapid mobilization for urgent and emergency guarding requirements.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Are your officers trained and verified?</h3>
              <p>Every team member is trained, vetted, and deployed as per the client’s requirements.</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

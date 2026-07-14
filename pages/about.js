import Layout from '../components/Layout';
import styles from '../styles/Page.module.css';

export default function About() {
  return (
    <Layout>
      <div className={styles.container}>
        <h1>About Us</h1>
        <p className={styles.description}>JD Security — Trusted name in professional security services</p>

        <div className={styles.aboutContent}>
          <div className={styles.aboutSection}>
            <h2>Our Security Company</h2>
            <p>
              JD Security Services has been providing top-tier physical security solutions to clients across
              events, corporate offices, and private venues. Our team of trained and licensed security
              professionals is committed to ensuring the safety and protection of people and property. With
              hundreds of successful deployments, we have built a strong reputation for reliability and
              professionalism.
            </p>
          </div>

          <div className={styles.aboutSection}>
            <h2>Our Mission</h2>
            <p>
              To deliver dependable, professional security services that create a safe environment for our
              clients, their guests, and their assets. We believe that every person and every event deserves
              quality protection — and we are here to provide it with integrity and dedication.
            </p>
          </div>

          <div className={styles.aboutSection}>
            <h2>Our Core Values</h2>
            <ul>
              <li><strong>Safety First:</strong> The safety of our clients is always our top priority</li>
              <li><strong>Professionalism:</strong> Our guards maintain the highest standards of conduct</li>
              <li><strong>Reliability:</strong> We show up on time, every time, no matter the situation</li>
              <li><strong>Trust:</strong> We build long-term relationships grounded in honesty and integrity</li>
              <li><strong>Discipline:</strong> All personnel are trained, licensed, and fit for duty</li>
            </ul>
          </div>

          <div className={styles.aboutSection}>
            <h2>Why Choose Us?</h2>
            <ul>
              <li><strong>Licensed Guards:</strong> All security personnel are properly licensed and trained</li>
              <li><strong>24/7 Service:</strong> We provide round-the-clock security coverage</li>
              <li><strong>Event Expertise:</strong> Experienced in managing security for large-scale events</li>
              <li><strong>Quick Deployment:</strong> Rapid mobilization of security teams when needed</li>
              <li><strong>Customised Plans:</strong> Security plans tailored to your specific requirements</li>
              <li><strong>Proven Track Record:</strong> Trusted by businesses, event organizers, and individuals</li>
            </ul>
          </div>

          <div className={styles.aboutSection}>
            <h2>Our Expertise</h2>
            <p>
              From large concerts and corporate events to personal bodyguard services and premises patrol,
              JD Security handles every security requirement with precision. Our team is trained in crowd
              management, conflict de-escalation, emergency response, and access control — ensuring a secure
              environment at all times.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

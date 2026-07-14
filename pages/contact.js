import Layout from '../components/Layout';
import styles from '../styles/Page.module.css';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', company: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h1>Contact Our Security Team</h1>
        <p className={styles.description}>Get in touch with our security experts for a consultation</p>

        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <h3>📞 Business Phone</h3>
              <p>+1 (555) 123-4567</p>
              <p className={styles.smallText}>Mon-Fri 9AM - 6PM EST</p>
            </div>
            <div className={styles.infoItem}>
              <h3>🚨 Security Emergency</h3>
              <p>+1 (555) 999-8888</p>
              <p className={styles.smallText}>24/7 Incident Response</p>
            </div>
            <div className={styles.infoItem}>
              <h3>📧 Email</h3>
              <p>security@securitypro.com</p>
              <p className={styles.smallText}>support@securitypro.com</p>
            </div>
            <div className={styles.infoItem}>
              <h3>📍 Headquarters</h3>
              <p>123 Security Lane<br/>Tech City, TC 12345<br/>United States</p>
            </div>
            <div className={styles.infoItem}>
              <h3>🕐 Business Hours</h3>
              <p>Monday - Friday: 9AM - 6PM EST<br/>Saturday: By Appointment<br/>Sunday: Closed</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.contactForm}>
            {submitted && <div className={styles.success}>Thank you! We&apos;ll contact you soon.</div>}
            
            <div className={styles.formGroup}>
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g., Security Audit, Incident Response, Compliance"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your security needs..."
                required
              ></textarea>
            </div>

            <button type="submit" className={styles.submitBtn}>Send Inquiry</button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

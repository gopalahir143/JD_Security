import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Page.module.css';

export default function Service() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        const data = await res.json();
        setServices(data.services || []);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className={styles.container}>
          <p>Loading services...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.container}>
        <h1>Our Security Services</h1>
        <p className={styles.description}>Professional security solutions tailored for events, businesses, and personal protection</p>

        <div className={styles.servicesGrid}>
          {services.length === 0 ? (
            <p>No services available at the moment.</p>
          ) : (
            services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.icon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.price && (
                  <div className={styles.price}>Starting from ${service.price}</div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Page.module.css';

const fallbackServices = [
  {
    id: 1,
    title: 'Event Security',
    icon: '🛡️',
    description: 'Professional crowd management and guarded access for events, weddings, and public gatherings.'
  },
  {
    id: 2,
    title: 'Corporate Patrol',
    icon: '🏢',
    description: 'On-site surveillance and mobile patrols to keep your workplace and properties secure.'
  },
  {
    id: 3,
    title: 'VIP Protection',
    icon: '👮',
    description: 'Discreet and reliable personal protection for executives, celebrities, and important guests.'
  },
  {
    id: 4,
    title: 'Residential Security',
    icon: '🏠',
    description: 'Dedicated physical guarding and perimeter surveillance for gated communities and residences.'
  }
];

export default function Service() {
  const [services, setServices] = useState(fallbackServices);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        if (!res.ok) {
          throw new Error('Failed to fetch services');
        }
        const data = await res.json();
        if (Array.isArray(data.services) && data.services.length > 0) {
          setServices(data.services);
        }
      } catch (error) {
        console.error('Failed to fetch services:', error);
        setServices(fallbackServices);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <Layout>
      <div className={styles.container}>
        <h1>Our Security Services</h1>
        <p className={styles.description}>Professional security solutions tailored for events, businesses, and personal protection</p>

        {loading ? (
          <p>Loading services...</p>
        ) : (
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.icon}>{service.icon || '🛡️'}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Page.module.css';

const fallbackGallery = [
  {
    id: 1,
    title: 'Premium Event Security',
    description: 'Professional staff deployed for event access control and crowd movement.',
    category: 'Event Security',
    image: '/images/Media (8).jpg'
  },
  {
    id: 2,
    title: 'Corporate Premises Guarding',
    description: 'Visible and disciplined guard coverage for commercial properties.',
    category: 'Corporate Security',
    image: '/images/Media (6).jpg'
  },
  {
    id: 3,
    title: 'Residential Monitoring',
    description: 'Security presence focused on calm, controlled residential protection.',
    category: 'Residential Security',
    image: '/images/Media (7).jpg'
  }
];

export default function Gallery() {
  const [images, setImages] = useState(fallbackGallery);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (!res.ok) {
          throw new Error('Failed to fetch gallery');
        }
        const data = await res.json();
        if (Array.isArray(data.images) && data.images.length > 0) {
          setImages(data.images);
        }
      } catch (error) {
        console.error('Failed to fetch gallery images:', error);
        setImages(fallbackGallery);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <Layout>
      <div className={styles.container}>
        <h1>Our Gallery</h1>
        <p className={styles.description}>A glimpse into our security services and deployments</p>

        {loading ? (
          <p>Loading gallery...</p>
        ) : (
          <div className={styles.gallery}>
            {images.map((item) => (
              <div key={item.id} className={styles.galleryItem}>
                {item.image ? (
                  <div className={styles.imageWrapper}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles.galleryImage}
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setModalImage(item.image);
                        setShowModal(true);
                      }}
                    />
                  </div>
                ) : (
                  <div className={styles.imagePlaceholder}>
                    <span>🖼️</span>
                  </div>
                )}
                <div className={styles.galleryInfo}>
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  {item.category && <span className={styles.category}>{item.category}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
        {showModal && (
          <div
            onClick={() => setShowModal(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2000
            }}
          >
            <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: '90%', maxHeight: '90%' }}>
              <img src={modalImage} alt="Full" style={{ width: '100%', height: 'auto', borderRadius: 6 }} />
              <div style={{ textAlign: 'right', marginTop: 8 }}>
                <button onClick={() => setShowModal(false)} style={{ padding: '6px 12px', borderRadius: 4, border: 'none', background: '#333', color: '#fff' }}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

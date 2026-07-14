import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../../styles/AdminDashboard.module.css';

export default function AdminDashboard() {
  const { isLoggedIn, logout, loading } = useAdmin();
  const router = useRouter();
  const [stats, setStats] = useState({
    services: 0,
    slider: 0,
    gallery: 0,
    messages: 0
  });

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, loading, router]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [servicesRes, sliderRes, galleryRes, messagesRes] = await Promise.all([
          fetch('/api/services'),
          fetch('/api/slider'),
          fetch('/api/admin/gallery'),
          fetch('/api/admin/messages')
        ]);

        const servicesData = await servicesRes.json();
        const sliderData = await sliderRes.json();
        const galleryData = await galleryRes.json();
        const messagesData = await messagesRes.json();

        setStats({
          services: servicesData.services?.length || 0,
          slider: sliderData.sliders?.length || 0,
          gallery: galleryData.gallery?.length || 0,
          messages: messagesData.count || 0
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    if (isLoggedIn) {
      fetchStats();
    }
  }, [isLoggedIn]);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>🛡️ Admin Dashboard</h1>
          <button onClick={logout} className={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <nav className={styles.sidebar}>
        <div className={styles.menu}>
          <h3>Management</h3>
          <Link href="/admin/dashboard" className={styles.menuItem + ' ' + styles.active}>
            📊 Dashboard
          </Link>
          <Link href="/admin/services" className={styles.menuItem}>
            🛡️ Services
          </Link>
          <Link href="/admin/gallery" className={styles.menuItem}>
            🖼️ Gallery Images
          </Link>
          <Link href="/admin/images" className={styles.menuItem}>
            🎠 Slider Images
          </Link>
          <Link href="/admin/messages" className={styles.menuItem}>
            💬 Contact Messages
          </Link>
        </div>
      </nav>

      <main className={styles.mainContent}>
        <section className={styles.welcomeBox}>
          <h2>Welcome to Admin Panel</h2>
          <p>Manage your security company website from here</p>
        </section>

        <section className={styles.statsGrid}>
          <div className={`${styles.statCard} ${styles.serviceStat}`}>
            <div className={styles.statIcon}>🛡️</div>
            <div className={styles.statContent}>
              <h3>Services</h3>
              <p className={styles.statNumber}>{stats.services}</p>
              <Link href="/admin/services" className={styles.statLink}>
                Manage Services →
              </Link>
            </div>
          </div>
          
          <div className={`${styles.statCard} ${styles.galleryStat}`}>
            <div className={styles.statIcon}>🖼️</div>
            <div className={styles.statContent}>
              <h3>Gallery Images</h3>
              <p className={styles.statNumber}>{stats.gallery}</p>
              <Link href="/admin/gallery" className={styles.statLink}>
                Manage Gallery →
              </Link>
            </div>
          </div>
          <div className={`${styles.statCard} ${styles.sliderStat}`}>
            <div className={styles.statIcon}>🎠</div>
            <div className={styles.statContent}>
              <h3>Slider Images</h3>
              <p className={styles.statNumber}>{stats.slider}</p>
              <Link href="/admin/images" className={styles.statLink}>
                Manage Slider →
              </Link>
            </div>
          </div>

         

          <div className={`${styles.statCard} ${styles.messagesStat}`}>
            <div className={styles.statIcon}>💬</div>
            <div className={styles.statContent}>
              <h3>Messages</h3>
              <p className={styles.statNumber}>{stats.messages}</p>
              <Link href="/admin/messages" className={styles.statLink}>
                View Messages →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.quickActions}>
          <h2>Quick Actions</h2>
          <div className={styles.actionButtons}>
            <Link href="/admin/services" className={styles.actionBtn + ' ' + styles.addService}>
              ➕ Add New Service
            </Link>
            <Link href="/admin/gallery" className={styles.actionBtn + ' ' + styles.addGallery}>
              ➕ Add Gallery Image
            </Link>
            <Link href="/admin/images" className={styles.actionBtn + ' ' + styles.addImage}>
              ➕ Add Slider Image
            </Link>
            <Link href="/admin/messages" className={styles.actionBtn + ' ' + styles.viewMessages}>
              👁️ View Messages
            </Link>
          </div>
        </section>

        <section className={styles.infoBox}>
          <h3>📝 Admin Panel Information</h3>
          <ul>
            <li>Manage all services offered by your company</li>
            <li>Add and manage gallery images with file uploads</li>
            <li>Upload and organize slider/carousel images</li>
            <li>View and respond to contact messages</li>
            <li>Update website content directly from this panel</li>
            <li>All changes are stored in the database</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

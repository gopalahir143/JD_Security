import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../../styles/AdminManage.module.css';

export default function AdminServices() {
  const { isLoggedIn, loading } = useAdmin();
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    icon: '',
    description: '',
    detailed_description: '',
    price: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, loading, router]);

  useEffect(() => {
    fetchServices();
  }, [isLoggedIn]);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data.services || []);
    } catch (error) {
      console.error('Failed to fetch services:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = editingId ? `/api/admin/services/${editingId}` : '/api/admin/services';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(editingId ? 'Service updated successfully!' : 'Service added successfully!');
        setMessageType('success');
        setFormData({ title: '', icon: '', description: '', detailed_description: '', price: '' });
        setEditingId(null);
        fetchServices();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.error || 'Error saving service');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Error saving service');
      setMessageType('error');
    }
  };

  const handleEdit = (service) => {
    setFormData(service);
    setEditingId(service.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this service?')) {
      try {
        const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setMessage('Service deleted successfully!');
          setMessageType('success');
          fetchServices();
          setTimeout(() => setMessage(''), 3000);
        }
      } catch (error) {
        setMessage('Error deleting service');
        setMessageType('error');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', icon: '', description: '', detailed_description: '', price: '' });
    setEditingId(null);
  };

  if (!isLoggedIn && !loading) {
    return null;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/admin/dashboard">← Back</Link>
        <h1>🛡️ Manage Services</h1>
      </header>

      <div className={styles.content}>
        <section className={styles.formSection}>
          <h2>{editingId ? 'Edit Service' : 'Add New Service'}</h2>
          {message && <div className={`${styles.message} ${styles[messageType]}`}>{message}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Cybersecurity Solutions"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Icon Emoji *</label>
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                placeholder="e.g. 🔐"
                maxLength="5"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Short Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Brief description"
                rows="3"
                required
              ></textarea>
            </div>

            <div className={styles.formGroup}>
              <label>Detailed Description</label>
              <textarea
                name="detailed_description"
                value={formData.detailed_description}
                onChange={handleChange}
                placeholder="Detailed information"
                rows="4"
              ></textarea>
            </div>

            <div className={styles.formGroup}>
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="5000"
                step="100"
              />
            </div>

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.submitBtn}>
                {editingId ? 'Update Service' : 'Add Service'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className={styles.cancelBtn}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className={styles.listSection}>
          <h2>Services List ({services.length})</h2>
          <div className={styles.servicesList}>
            {services.length === 0 ? (
              <p className={styles.noData}>No services found</p>
            ) : (
              services.map(service => (
                <div key={service.id} className={styles.serviceCard}>
                  <div className={styles.serviceHeader}>
                    <div className={styles.serviceTitle}>
                      <span className={styles.icon}>{service.icon}</span>
                      <h3>{service.title}</h3>
                    </div>
                    {service.price && <div className={styles.price}>${service.price}</div>}
                  </div>
                  <p className={styles.description}>{service.description}</p>
                  <div className={styles.actions}>
                    <button
                      onClick={() => handleEdit(service)}
                      className={styles.editBtn}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className={styles.deleteBtn}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

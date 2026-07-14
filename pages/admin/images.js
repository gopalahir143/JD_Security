import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../../styles/AdminManage.module.css';

export default function AdminImages() {
  const { isLoggedIn, loading } = useAdmin();
  const router = useRouter();
  const [sliders, setSliders] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: null,
    imagePreview: '',
    color_gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
    order_num: ''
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
    fetchSliders();
  }, [isLoggedIn]);

  const fetchSliders = async () => {
    try {
      const res = await fetch('/api/slider');
      const data = await res.json();
      setSliders(data.sliders || []);
    } catch (error) {
      console.error('Failed to fetch sliders:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file' && files) {
      const file = files[0];
      const preview = URL.createObjectURL(file);
      setFormData(prev => ({
        ...prev,
        image: file,
        imagePreview: preview
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      let imageUrl = formData.imageUrl || '';
      
      // Upload image if a new one was selected
      if (formData.image && typeof formData.image === 'object') {
        const uploadFormData = new FormData();
        uploadFormData.append('file', formData.image);
        
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData
        });
        
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          setMessage('Error uploading image');
          setMessageType('error');
          return;
        }
        imageUrl = uploadData.filepath;
      }
      
      const endpoint = editingId ? `/api/admin/slider/${editingId}` : '/api/admin/slider';
      const method = editingId ? 'PUT' : 'POST';
      
      const submitData = {
        title: formData.title,
        subtitle: formData.subtitle,
        image_url: imageUrl,
        color_gradient: formData.color_gradient,
        order_num: formData.order_num
      };

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(editingId ? 'Slider image updated!' : 'Slider image added!');
        setMessageType('success');
        setFormData({
          title: '',
          subtitle: '',
          image: null,
          imagePreview: '',
          color_gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
          order_num: ''
        });
        setEditingId(null);
        fetchSliders();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.error || 'Error saving slider');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error saving slider');
      setMessageType('error');
    }
  };

  const handleEdit = (slider) => {
    setFormData({
      title: slider.title,
      subtitle: slider.subtitle,
      image: null,
      imagePreview: slider.image_url || '',
      imageUrl: slider.image_url,
      color_gradient: slider.color_gradient,
      order_num: slider.order_num
    });
    setEditingId(slider.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this slider?')) {
      try {
        const res = await fetch(`/api/admin/slider/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setMessage('Slider deleted successfully!');
          setMessageType('success');
          fetchSliders();
          setTimeout(() => setMessage(''), 3000);
        }
      } catch (error) {
        setMessage('Error deleting slider');
        setMessageType('error');
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      subtitle: '',
      image: null,
      imagePreview: '',
      color_gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      order_num: ''
    });
    setEditingId(null);
  };

  if (!isLoggedIn && !loading) {
    return null;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/admin/dashboard">← Back</Link>
        <h1>🖼️ Manage Slider Images</h1>
      </header>

      <div className={styles.content}>
        <section className={styles.formSection}>
          <h2>{editingId ? 'Edit Slider Image' : 'Add New Slider Image'}</h2>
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
              <label>Subtitle</label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                placeholder="e.g. Advanced Protection Against Digital Threats"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Slider Image *</label>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                accept="image/*"
                required={!editingId}
              />
              {formData.imagePreview && (
                <div style={{ marginTop: '10px' }}>
                  <img 
                    src={formData.imagePreview} 
                    alt="Preview" 
                    style={{ maxWidth: '200px', maxHeight: '150px', borderRadius: '4px' }}
                  />
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>Color Gradient</label>
              <input
                type="text"
                name="color_gradient"
                value={formData.color_gradient}
                onChange={handleChange}
                placeholder="linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)"
              />
              <small>Example: linear-gradient(135deg, #667eea 0%, #764ba2 100%)</small>
            </div>

            <div className={styles.formGroup}>
              <label>Display Order</label>
              <input
                type="number"
                name="order_num"
                value={formData.order_num}
                onChange={handleChange}
                placeholder="1"
                min="1"
              />
            </div>

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.submitBtn}>
                {editingId ? 'Update Slider' : 'Add Slider'}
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
          <h2>Slider Images List ({sliders.length})</h2>
          <div className={styles.sliderList}>
            {sliders.length === 0 ? (
              <p className={styles.noData}>No slider images found</p>
            ) : (
              sliders.map(slider => (
                <div key={slider.id} className={styles.sliderCard}>
                  <div
                    className={styles.sliderPreview}
                    style={{ 
                      background: slider.image_url ? `url(${slider.image_url})` : slider.color_gradient || '#ccc',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    {!slider.image_url && <span>{slider.icon || '📷'}</span>}
                  </div>
                  <div className={styles.sliderInfo}>
                    <h3>{slider.title}</h3>
                    {slider.subtitle && <p>{slider.subtitle}</p>}
                    <small>Order: {slider.order_num}</small>
                  </div>
                  <div className={styles.actions}>
                    <button
                      onClick={() => handleEdit(slider)}
                      className={styles.editBtn}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(slider.id)}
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

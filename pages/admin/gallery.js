import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../../styles/AdminManage.module.css';

export default function AdminGallery() {
  const { isLoggedIn, loading } = useAdmin();
  const router = useRouter();
  const [gallery, setGallery] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    image: null,
    imagePreview: '',
    imageFileName: '',
    existingImage: null
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showForm, setShowForm] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, loading, router]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchGallery();
    }
  }, [isLoggedIn]);

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      setGallery(data.gallery || []);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
      setMessage('Failed to fetch gallery');
      setMessageType('error');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === 'file' && files && files[0]) {
      const file = files[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result,
          imagePreview: reader.result,
          imageFileName: file.name
        }));
      };

      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const openModal = (img) => {
    if (!img) return;
    setModalImage(img);
    setShowModal(true);
  };

  const closeModal = () => {
    setModalImage(null);
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const endpoint = editingId ? `/api/admin/gallery?id=${editingId}` : '/api/admin/gallery';
      const method = editingId ? 'PUT' : 'POST';
      
      if (!formData.title.trim() || !formData.description.trim()) {
        setMessage('Title and description are required');
        setMessageType('error');
        return;
      }

      if (!formData.image && !editingId && !formData.existingImage) {
        setMessage('Please choose an image file');
        setMessageType('error');
        return;
      }

      const submitData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        image: formData.image,
        imageFileName: formData.imageFileName || (formData.image ? 'gallery_image.jpg' : null),
        existingImage: formData.existingImage
      };

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(editingId ? 'Gallery image updated successfully!' : 'Gallery image added successfully!');
        setMessageType('success');
        
        setFormData({
          title: '',
          description: '',
          category: '',
          image: null,
          imagePreview: '',
          imageFileName: '',
          existingImage: null
        });
        setEditingId(null);
        
        fetchGallery();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.error || 'Operation failed');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('An error occurred. Please try again.');
      setMessageType('error');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      description: item.description,
      category: item.category || '',
      image: null,
      imagePreview: item.image ? item.image : '',
      imageFileName: item.image ? item.image.split('/').pop() : '',
      existingImage: item.image || null
    });
    setEditingId(item.id);
    setShowForm(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this gallery image?')) {
      try {
        const res = await fetch(`/api/admin/gallery?id=${id}`, {
          method: 'DELETE'
        });

        if (res.ok) {
          setMessage('Gallery image deleted successfully!');
          setMessageType('success');
          fetchGallery();
          setTimeout(() => setMessage(''), 3000);
        } else {
          const data = await res.json();
          setMessage(data.error || 'Failed to delete gallery image');
          setMessageType('error');
        }
      } catch (error) {
        console.error('Error:', error);
        setMessage('An error occurred. Please try again.');
        setMessageType('error');
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      image: null,
      imagePreview: '',
      imageFileName: '',
      existingImage: null
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (!isLoggedIn && !loading) {
    return null;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/admin/dashboard">← Back</Link>
        <h1>🖼️ Gallery Images</h1>
      </header>

      <div className={styles.content}>
        <section className={styles.formSection}>
          <h2>{editingId ? 'Edit Gallery Image' : 'Add New Gallery Image'}</h2>
          {message && <div className={`${styles.message} ${styles[messageType]}`}>{message}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Image Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Enterprise Defense"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Image description"
                rows="3"
                required
              ></textarea>
            </div>

            <div className={styles.formGroup}>
              <label>Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Enterprise"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Choose Image File *</label>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                accept="image/*"
                required={!editingId || !formData.existingImage}
              />
              <small>Supported formats: JPG, PNG, GIF, WebP (Max 10MB)</small>
            </div>

            {formData.imagePreview && (
              <div style={{ marginTop: '10px' }}>
                <img 
                  src={formData.imagePreview} 
                  alt="Preview" 
                  style={{ maxWidth: '150px', maxHeight: '150px', borderRadius: '4px', cursor: 'pointer' }}
                  onClick={() => openModal(formData.imagePreview)}
                />
              </div>
            )}

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.submitBtn}>
                {editingId ? 'Update Image' : 'Add Image'}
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
          <h2>Gallery Images ({gallery.length})</h2>
          {gallery.length === 0 ? (
            <p className={styles.noData}>No gallery images yet. Add your first image to get started!</p>
          ) : (
            <div className={styles.galleryList}>
              {gallery.map(item => (
                <div key={item.id} className={styles.sliderCard}>
                  <div className={styles.cardContent}>
                    {item.image && (
                      <div style={{
                        width: '100%',
                        height: '100px',
                        overflow: 'hidden',
                        borderRadius: '4px',
                        marginBottom: '10px'
                      }}>
                        <img 
                          src={item.image} 
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                          onClick={() => openModal(item.image)}
                        />
                      </div>
                    )}
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {item.category && <span className={styles.badge}>{item.category}</span>}
                  </div>
                  <div className={styles.cardActions}>
                    <button
                      onClick={() => handleEdit(item)}
                      className={styles.editBtn}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className={styles.deleteBtn}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      {showModal && (
        <div
          onClick={closeModal}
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
              <button onClick={closeModal} style={{ padding: '6px 12px', borderRadius: 4, border: 'none', background: '#333', color: '#fff' }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

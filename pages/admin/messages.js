import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../../styles/AdminManage.module.css';

export default function AdminMessages() {
  const { isLoggedIn, loading } = useAdmin();
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, loading, router]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchMessages();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    applyFilter();
  }, [messages, filter]);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/admin/contact-messages');
      const data = await res.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
      setMessage('Failed to fetch messages');
      setMessageType('error');
    }
  };

  const applyFilter = () => {
    if (filter === 'all') {
      setFilteredMessages(messages);
    } else if (filter === 'unread') {
      setFilteredMessages(messages.filter(m => m.status === 'new'));
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      const res = await fetch(`/api/admin/contact-messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({  })
      });

      if (res.ok) {
        setMessage('Message marked as read');
        setMessageType('success');
        fetchMessages();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Failed to update message:', error);
      setMessage('Failed to update message');
      setMessageType('error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/contact-messages/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setMessage('Message deleted successfully');
        setMessageType('success');
        fetchMessages();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Failed to delete message:', error);
      setMessage('Failed to delete message');
      setMessageType('error');
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>📧 Contact Messages</h1>
        <Link href="/admin/dashboard" className={styles.backLink}>
          ← Back to Dashboard
        </Link>
      </div>

      {message && (
        <div className={`${styles.messageAlert} ${styles[messageType]}`}>
          {message}
        </div>
      )}

      <div className={styles.listSection}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>All Messages</h2>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            <option value="all">All Messages</option>
            <option value="unread">Unread Only</option>
          </select>
        </div>

        <div className={styles.listContainer}>
          {filteredMessages.length === 0 ? (
            <div className={styles.noData}>No messages found</div>
          ) : (
            filteredMessages.map(msg => (
              <div 
                key={msg.id} 
                className={styles.serviceCard}
                style={{
                  opacity: msg.read_status ? 0.7 : 1,
                  backgroundColor: msg.read_status ? '#f5f5f5' : '#fff'
                }}
              >
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.cardTitle}>
                      {msg.read_status && '✓ '}{msg.name}
                      {!msg.read_status && ' (New)'}
                    </h3>
                    <div className={styles.cardMeta}>
                      <span>📧 {msg.email}</span>
                      <span>📞 {msg.phone}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.cardDescription}>
                  <strong>Subject:</strong> General Inquiry
                </div>

                <div className={styles.cardDescription}>
                  <strong>Message:</strong><br/>
                  {msg.message}
                </div>

                <div className={styles.cardMeta}>
                  <span>📅 {new Date(msg.created_at).toLocaleDateString()}</span>
                  <span>🕐 {new Date(msg.created_at).toLocaleTimeString()}</span>
                </div>

                <div className={styles.cardActions}>
                  {!msg.read_status && (
                    <button
                      onClick={() => handleMarkAsRead(msg.id)}
                      style={{
                        padding: '8px 12px',
                        backgroundColor: '#2196F3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '600',
                        flex: 1
                      }}
                    >
                      ✓ Mark as Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className={styles.deleteBtn}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

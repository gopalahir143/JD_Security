// Admin authentication context
import { createContext, useState, useContext, useEffect } from 'react';
import { useRouter } from 'next/router';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/admin/session', {
          method: 'GET',
          credentials: 'include'
        });

        if (!res.ok) {
          setAdmin(null);
          return;
        }

        const data = await res.json();
        if (data.loggedIn) {
          setAdmin({
            id: data.id,
            username: data.username,
            loggedIn: true
          });
        } else {
          setAdmin(null);
        }
      } catch (error) {
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (username, password) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Invalid credentials' };
      }

      const adminData = {
        id: data.id,
        username: data.username,
        loggedIn: true
      };

      setAdmin(adminData);
      return { success: true, admin: adminData };
    } catch (error) {
      return { success: false, error: 'Failed to login' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      // Ignore logout errors and continue to clear local state
    }

    setAdmin(null);
    router.push('/admin/login');
  };

  const isLoggedIn = admin?.loggedIn === true;

  return (
    <AdminContext.Provider value={{ admin, loading, login, logout, isLoggedIn }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
}

// Admin authentication context
import { createContext, useState, useContext, useEffect } from 'react';
import { useRouter } from 'next/router';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if admin is logged in (check localStorage or session)
    const adminData = localStorage.getItem('admin');
    if (adminData) {
      try {
        setAdmin(JSON.parse(adminData));
      } catch (error) {
        localStorage.removeItem('admin');
      }
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Simple admin authentication (for production, use proper authentication)
    if (username === 'admin' && password === 'Admin@123') {
      const adminData = { username, loggedIn: true, loginTime: new Date() };
      localStorage.setItem('admin', JSON.stringify(adminData));
      setAdmin(adminData);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    localStorage.removeItem('admin');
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

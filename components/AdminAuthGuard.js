import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAdmin } from '../context/AdminContext';

export default function AdminAuthGuard({ children }) {
  const { isLoggedIn, loading } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn && router.pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
  }, [loading, isLoggedIn, router]);

  if (loading) {
    return <div style={{ padding: '24px', textAlign: 'center' }}>Checking access...</div>;
  }

  if (!isLoggedIn) {
    return null;
  }

  return <>{children}</>;
}

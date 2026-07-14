import '../styles/globals.css';
import { AdminProvider } from '../context/AdminContext';

function MyApp({ Component, pageProps }) {
  return (
    <AdminProvider>
      <Component {...pageProps} />
    </AdminProvider>
  );
}

export default MyApp;

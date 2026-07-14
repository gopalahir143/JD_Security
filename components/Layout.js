import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="whatsappFloat"
        aria-label="Chat on WhatsApp"
      >
        <span>💬</span>
      </a>
      <Footer />
    </>
  );
}

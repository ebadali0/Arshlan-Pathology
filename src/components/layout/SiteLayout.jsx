import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import WhatsAppButton from '../ui/WhatsAppButton.jsx';

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { siteInfo } from '../../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand"><span className="brand-mark"><span>AP</span></span><span><strong>arshlan<span>pathology</span></strong><small>DIAGNOSTIC • PATHOLOGY • HEALTH CARE</small></span></Link>
          <p className="footer-copy">Thoughtful diagnostic services with a focus on accuracy, care and convenience.</p>
        </div>
        <div><h4>Explore</h4><Link to="/tests">Our Tests</Link><Link to="/about">About Us</Link><Link to="/book-appointment">Book Appointment</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Get in touch</h4><p><Phone size={16} /> {siteInfo.phone}</p><p><MapPin size={16} /> {siteInfo.address}</p><p><Mail size={16} /> {siteInfo.email}</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Arshlan Pathology. All rights reserved.</span><Link to="/admin">Admin demo <ArrowUpRight size={14}/></Link></div>
    </footer>
  );
}

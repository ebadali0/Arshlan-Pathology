import { MapPin, Phone, MessageCircle, Clock3 } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { siteInfo } from '../data/site.js';

export default function ContactPage() {
  const message = encodeURIComponent('Hello Arshlan Pathology, I have an enquiry.');
  return <section className="page-section"><div className="container"><SectionHeading eyebrow="CONTACT" title="We’re here to help" description="For test availability, preparation instructions and appointment confirmation, contact the laboratory team." centered/><div className="contact-grid"><article className="contact-card"><span><Phone/></span><h3>Call us</h3><p>Speak with the team for enquiries.</p><a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a></article><article className="contact-card"><span><MessageCircle/></span><h3>WhatsApp</h3><p>Send a message directly to the team.</p><a href={`https://wa.me/${siteInfo.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">Start a chat</a></article><article className="contact-card"><span><MapPin/></span><h3>Visit us</h3><p>{siteInfo.address}</p><span className="contact-placeholder">Add verified map location</span></article><article className="contact-card"><span><Clock3/></span><h3>Working hours</h3><p>Contact the laboratory to confirm current operating hours.</p><span className="contact-placeholder">Hours to be confirmed</span></article></div></div></section>;
}

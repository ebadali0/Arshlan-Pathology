import { MessageCircle } from 'lucide-react';
import { siteInfo } from '../../data/site.js';

export default function WhatsAppButton() {
  const message = encodeURIComponent('Hello Arshlan Pathology, I would like to enquire about your tests.');
  return <a className="whatsapp-float" href={`https://wa.me/${siteInfo.whatsapp}?text=${message}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>;
}

import { ArrowUpRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookingBanner() {
  return <section className="container booking-banner" data-reveal><div className="banner-icon"><Home size={28}/></div><div><span className="eyebrow">AT-HOME CONVENIENCE</span><h2>Prefer to get tested at home?</h2><p>Send a collection request and our team can contact you to confirm the details.</p></div><Link to="/book-appointment" className="button button-white">Request home collection <ArrowUpRight size={17}/></Link></section>;
}

import { BadgeCheck, Clock3, Home, Headset } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';

const points = [
  { icon: BadgeCheck, title: 'Quality-focused process', text: 'A commitment to careful sample handling and dependable processes.' },
  { icon: Home, title: 'Home sample collection', text: 'Request sample collection from the comfort of your home.' },
  { icon: Clock3, title: 'Convenient scheduling', text: 'Choose a preferred date and time when submitting a request.' },
  { icon: Headset, title: 'Helpful support', text: 'Get in touch with our team for test-related enquiries.' }
];

export default function WhyChooseUs() {
  return <section className="section"><div className="container why-grid"><div><SectionHeading eyebrow="WHY ARSHLAN PATHOLOGY" title="A more thoughtful testing experience" description="From your first enquiry to your sample collection request, we aim to make the process simple and clear."/></div><div className="why-list">{points.map(({icon:Icon,title,text})=><div className="why-item" key={title} data-reveal><span><Icon size={21}/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>;
}

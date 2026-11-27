import { Activity, HeartPulse, Droplets, FlaskConical, Microscope, Dna } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';

const services = [
  { icon: Droplets, title: 'Blood Tests', text: 'Routine and specialized blood investigations.' },
  { icon: Activity, title: 'Diabetes Profile', text: 'Tests that help monitor blood glucose markers.' },
  { icon: HeartPulse, title: 'Health Packages', text: 'Curated test combinations for wellness checks.' },
  { icon: FlaskConical, title: 'Urine & Stool Tests', text: 'Laboratory analysis for common sample types.' },
  { icon: Microscope, title: 'Thyroid Profile', text: 'Assessment of key thyroid hormone markers.' },
  { icon: Dna, title: 'Specialized Tests', text: 'A range of additional diagnostic investigations.' }
];

export default function ServicesSection() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHeading eyebrow="OUR SERVICES" title="Testing services for everyday health" description="Explore a selection of diagnostic services. Contact our team to confirm availability, preparation and current pricing." centered/>
        <div className="services-grid">{services.map(({icon:Icon,title,text},i)=><article className="service-card" key={title} data-reveal><span className="service-icon"><Icon size={23}/></span><span className="service-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  );
}

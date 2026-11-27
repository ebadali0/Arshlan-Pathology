import { HeartHandshake, Microscope, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function AboutPage() {
  return <section className="page-section"><div className="container about-layout"><div><SectionHeading eyebrow="ABOUT US" title="Care, clarity and confidence in diagnostics" description="Arshlan Pathology is presented here as a patient-focused diagnostic laboratory brand. This page can be updated with the laboratory’s verified history, certifications, team and facilities."/><div className="about-points"><p><ShieldCheck/> A quality-focused approach</p><p><HeartHandshake/> Helpful patient communication</p><p><Microscope/> Diagnostic testing services</p></div></div><div className="about-photo"><img src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=85" alt="Modern laboratory workspace"/></div></div></section>;
}

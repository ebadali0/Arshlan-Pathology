import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, ShieldCheck, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="container hero-grid">
        <div className="hero-content">
          <motion.span className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.6}}>CARE THAT STARTS WITH CLARITY</motion.span>
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.1}}>Your health deserves <span>accurate answers.</span></motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}}>Reliable diagnostic testing, clear information and convenient sample collection — with care at every step.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.35}}><Link to="/book-appointment" className="button button-primary">Book an appointment <ArrowUpRight size={17}/></Link><Link to="/tests" className="button button-outline">Explore tests</Link></motion.div>
          <div className="hero-trust"><span><ShieldCheck size={17}/> Patient-first care</span><span><CalendarDays size={17}/> Convenient booking</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}}>
          <div className="visual-glow"/>
          <div className="lab-image"><img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=85" alt="Scientist working in a diagnostic laboratory"/></div>
          <div className="floating-card floating-card-top"><span className="floating-icon"><Microscope size={19}/></span><span><strong>Diagnostic care</strong><small>Focused on accuracy</small></span></div>
          <div className="floating-card floating-card-bottom"><span className="status-dot"/><span><strong>Home collection</strong><small>Request a convenient visit</small></span></div>
          <div className="hero-visual-caption">SCIENCE WITH A HUMAN TOUCH</div>
        </motion.div>
      </div>
      <div className="hero-bottom-line"/>
    </section>
  );
}

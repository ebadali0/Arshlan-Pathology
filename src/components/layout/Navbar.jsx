import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Microscope, ArrowUpRight } from 'lucide-react';

const links = [
  ['Home', '/'], ['Our Tests', '/tests'], ['About Us', '/about'], ['Contact', '/contact']
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Microscope size={25} /></span>
          <span><strong>arshlan<span>pathology</span></strong><small>DIAGNOSTIC • PATHOLOGY • HEALTH CARE</small></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link className="button button-primary nav-cta" to="/book-appointment" onClick={() => setOpen(false)}>
            Book a test <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

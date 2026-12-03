import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaAward, FaBars, FaBriefcase, FaGamepad, FaGraduationCap, FaHouse, FaLayerGroup, FaPaperPlane, FaRocket, FaUserAstronaut, FaXmark } from 'react-icons/fa6';

const links = [
  ['/', 'Home', FaHouse], ['/about', 'About', FaUserAstronaut], ['/experience', 'Experience', FaBriefcase],
  ['/projects', 'Projects', FaRocket], ['/education', 'Education', FaGraduationCap], ['/skills', 'Skills', FaLayerGroup],
  ['/achievements', 'Achievements', FaAward], ['/interests', 'Interests', FaGamepad], ['/contact', 'Contact', FaPaperPlane],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const items = (prefix) =>
    links.map(([to, label, Icon]) => (
      <li key={to}>
        <NavLink to={to} end className="nav-link" onClick={() => setOpen(false)}>
          {({ isActive }) => (
            <>
              <Icon className="nav-icon" aria-hidden="true" />
              <span>{label}</span>
              {isActive && <motion.i layoutId={`${prefix}-indicator`} className="nav-indicator" />}
            </>
          )}
        </NavLink>
      </li>
    ));

  return (
    <header className="navbar">
      <nav className="nav-bar" aria-label="Main">
        <Link to="/" className="brand" aria-label="Tushar Meshram, home">TM</Link>
        <ul className="nav-desktop">{items('desk')}</ul>
        <Link to="/contact" className="btn btn-primary btn-small nav-cta">Contact Me</Link>
        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="nav-mobile" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <ul>{items('mob')}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

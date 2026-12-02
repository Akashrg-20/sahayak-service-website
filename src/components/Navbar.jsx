import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE } from '../config/site';

export default function Navbar({ dark = false }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  const links = SITE.nav.map((l) => (
    <li key={l.to}>
      <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link${isActive ? ' active' : ''}`}>
        {l.label}
      </NavLink>
    </li>
  ));

  return (
    <header className={`nav${dark ? ' nav--dark' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Sahayak Services home">
          <img src={SITE.logos.sahayak} alt="Sahayak, Need Help? Find Sahayak." />
        </Link>
        <nav aria-label="Main">
          <ul className="nav__links">{links}</ul>
        </nav>
        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="nav__mobile"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul>{links}</ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

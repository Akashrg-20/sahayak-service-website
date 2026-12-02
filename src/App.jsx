import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ComingSoon from './pages/ComingSoon';
import NotFound from './pages/NotFound';

const wrap = (el) => <PageTransition>{el}</PageTransition>;

export default function App() {
  const location = useLocation();
  const dark = location.pathname === '/coming-soon';

  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <div className={`app${dark ? ' app--dark' : ''}`}>
      <Navbar dark={dark} />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={wrap(<Home />)} />
          <Route path="/about" element={wrap(<About />)} />
          <Route path="/services" element={wrap(<Services />)} />
          <Route path="/coming-soon" element={wrap(<ComingSoon />)} />
          <Route path="*" element={wrap(<NotFound />)} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

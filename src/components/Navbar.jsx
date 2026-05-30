import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMenu, IoClose } from 'react-icons/io5';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-dark-950/80 backdrop-blur-md border-b border-white/5 py-4 shadow-glass-glow' 
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple-600 to-brand-orange-500 flex items-center justify-center shadow-md shadow-brand-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-xl font-bold text-white tracking-tighter">H</span>
            </div>
            <span className="text-xl font-display font-bold tracking-wide">
              Happy<span className="gradient-text-purple-orange"> Ads Works</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-sm font-medium tracking-wide transition-colors duration-300 py-2 hover:text-white ${
                    isActive ? 'text-white' : 'text-gray-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-purple-500 to-brand-orange-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden group px-6 py-2.5 rounded-full border border-white/10 hover:border-transparent text-sm font-semibold tracking-wide transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                <span className="relative text-white">Let's Talk</span>
              </motion.button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-dark-950/95 backdrop-blur-lg flex flex-col justify-center items-center md:hidden"
          >
            {/* Background glowing rings for luxury feel */}
            <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full glow-blur-purple opacity-20 -z-10" />
            <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full glow-blur-orange opacity-20 -z-10" />

            <div className="flex flex-col items-center gap-6 text-center">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl font-display font-bold hover:text-white transition-colors py-2 block relative group"
                  >
                    <span className="hover:gradient-text-purple-orange transition-all">{link.label}</span>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-6"
              >
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  <button className="px-8 py-3 rounded-full bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 text-white font-bold tracking-wide shadow-lg shadow-brand-purple-500/20 hover:scale-105 transition-transform duration-300">
                    Get Free Audit
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

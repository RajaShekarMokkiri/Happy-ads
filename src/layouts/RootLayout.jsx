import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MouseFollowGlow from '../components/MouseFollowGlow';
import { IoLogoWhatsapp } from 'react-icons/io5';

// Helper component to scroll to top on page navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const RootLayout = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-brand-purple-500 selection:text-white">
      {/* Scroll manager */}
      <ScrollToTop />

      {/* Global abstract subtle noise overlay */}
      <div className="fixed inset-0 pointer-events-none noise-overlay z-50" />

      {/* Interactive mouse follow glow effect */}
      <MouseFollowGlow />

      {/* Shared Header Navigation */}
      <Navbar />

      {/* Main Pages Content */}
      <main className="flex-grow pt-24">
        <Outlet />
      </main>

      {/* Shared Footer Navigation */}
      <Footer />

      {/* Floating WhatsApp Widget */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi%20Happy%20Ads%20Works!%20I'm%20interested%20in%20your%20digital%20marketing%20and%20ad%20production%20services."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-2xl shadow-xl shadow-[#25D366]/20 flex items-center justify-center cursor-pointer border border-[#44E382]/20 hover:shadow-[#25D366]/40 transition-shadow duration-300"
        aria-label="Chat on WhatsApp"
      >
        <IoLogoWhatsapp size={26} />
      </motion.a>
    </div>
  );
};

export default RootLayout;

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, portfolioCategories } from '../data/portfolioData';
import { IoPlay, IoCloseOutline } from 'react-icons/io5';

const PortfolioGrid = ({ limit = null }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxVideo, setLightboxVideo] = useState(null);
  const hoverTimeoutRef = useRef({});

  const filteredItems = activeFilter === 'all'
    ? portfolioData
    : portfolioData.filter(item => item.category === activeFilter);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const handleMouseEnter = (itemId, videoEl) => {
    if (videoEl) {
      hoverTimeoutRef.current[itemId] = setTimeout(() => {
        videoEl.play().catch(() => {});
      }, 300);
    }
  };

  const handleMouseLeave = (itemId, videoEl) => {
    if (hoverTimeoutRef.current[itemId]) {
      clearTimeout(hoverTimeoutRef.current[itemId]);
    }
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-12">
      
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-3 p-2 bg-dark-900 border border-white/5 rounded-2xl max-w-4xl w-full">
        {portfolioCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
              activeFilter === cat.id
                ? 'bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-dark-800'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Masonry-Style Responsive Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full auto-rows-[280px] md:auto-rows-[340px]"
      >
        <AnimatePresence mode="popLayout">
          {displayedItems.map((item, index) => {
            // Mapping sizing keywords for grid structure
            let gridClasses = 'col-span-1 row-span-1';
            if (item.size === 'tall') gridClasses = 'col-span-1 row-span-2';
            if (item.size === 'wide') gridClasses = 'col-span-1 md:col-span-2 row-span-1';

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`group relative rounded-[28px] overflow-hidden bg-dark-900 border border-white/5 shadow-lg ${gridClasses}`}
              >
                {/* Visual Video Elements */}
                <video
                  src={item.videoUrl}
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 -z-10"
                  ref={(el) => {
                    item.videoEl = el;
                  }}
                />

                {/* Cover Image Element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Premium Gradient Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 cursor-pointer"
                  onMouseEnter={() => handleMouseEnter(item.id, item.videoEl)}
                  onMouseLeave={() => handleMouseLeave(item.id, item.videoEl)}
                  onClick={() => setLightboxVideo(item)}
                />

                {/* Corner Glow Accent */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple-950/10 via-transparent to-brand-orange-950/10 mix-blend-color-dodge pointer-events-none" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between pointer-events-none">
                  {/* Top Level: Floating Media Tags */}
                  <div className="flex justify-between items-start">
                    <span className="text-xs px-3 py-1 rounded-full bg-dark-950/80 backdrop-blur-md border border-white/5 text-gray-400 font-medium">
                      {item.year}
                    </span>
                    <button 
                      onClick={() => setLightboxVideo(item)}
                      className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white border border-white/20 hover:border-transparent flex items-center justify-center text-white hover:text-dark-950 shadow-md transform scale-90 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                    >
                      <IoPlay size={16} className="ml-0.5" />
                    </button>
                  </div>

                  {/* Bottom Level: Titles and Tags */}
                  <div>
                    <span className="text-xs text-brand-orange-400 font-semibold tracking-widest uppercase mb-1.5 block">
                      {item.client}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight mb-3">
                      {item.title}
                    </h3>
                    {/* Integrated services badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.services.map((serv, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] sm:text-xs text-gray-400 border border-white/5 bg-dark-900/60 px-2.5 py-0.5 rounded-full backdrop-blur-sm"
                        >
                          {serv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Video Modal Lightbox Overlay */}
      <AnimatePresence>
        {lightboxVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark-950/90 backdrop-blur-lg flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setLightboxVideo(null)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxVideo(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-950/80 border border-white/10 hover:border-brand-purple-500 hover:text-white flex items-center justify-center text-gray-400 transition-colors z-20 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <IoCloseOutline size={26} />
              </button>

              {/* HD video player */}
              <video
                src={lightboxVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default PortfolioGrid;

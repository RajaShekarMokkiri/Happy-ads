import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../data/testimonialsData';
import { IoStar, IoChevronBack, IoChevronForward } from 'react-icons/io5';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [activeIdx]);

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const current = testimonialsData[activeIdx];

  return (
    <div className="w-full max-w-4xl mx-auto relative px-6 md:px-12 py-10">
      
      {/* Decorative quotes background badge */}
      <div className="absolute top-0 left-0 text-brand-purple-500/10 pointer-events-none transform -translate-y-4">
        <FaQuoteLeft size={120} />
      </div>

      <div className="relative glass-card rounded-[32px] p-8 sm:p-12 border border-white/5 shadow-2xl overflow-hidden min-h-[340px] flex flex-col justify-between">
        
        {/* Glow behind testimonial card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />

        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between h-full"
          >
            {/* Top Row: Stars and Feedback Text */}
            <div>
              {/* Rating stars */}
              <div className="flex items-center gap-1 mb-6 text-brand-orange-400">
                {[...Array(current.rating)].map((_, i) => (
                  <IoStar key={i} size={18} />
                ))}
              </div>

              {/* Review Quote text */}
              <blockquote className="text-lg sm:text-xl md:text-2xl font-light text-white leading-relaxed mb-8 italic">
                "{current.content}"
              </blockquote>
            </div>

            {/* Bottom Row: Client info */}
            <div className="flex items-center gap-4">
              <img 
                src={current.avatar} 
                alt={current.name} 
                className="w-14 h-14 rounded-2xl object-cover border border-white/10 shadow-md"
              />
              <div>
                <cite className="not-italic text-base font-display font-bold text-white block">
                  {current.name}
                </cite>
                <span className="text-xs text-brand-orange-400 font-semibold tracking-wider block mt-0.5">
                  {current.role}
                </span>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Sliding Chevron Buttons */}
      <div className="absolute top-1/2 -translate-y-1/2 left-[-20px] md:left-[-40px]">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-2xl bg-dark-900 hover:bg-dark-800 border border-white/5 hover:border-brand-purple-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow-md cursor-pointer"
          aria-label="Previous testimonial"
        >
          <IoChevronBack size={22} />
        </button>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] md:right-[-40px]">
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-2xl bg-dark-900 hover:bg-dark-800 border border-white/5 hover:border-brand-purple-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all shadow-md cursor-pointer"
          aria-label="Next testimonial"
        >
          <IoChevronForward size={22} />
        </button>
      </div>

      {/* Slider Pagination Dots */}
      <div className="flex justify-center items-center gap-2 mt-8">
        {testimonialsData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > activeIdx ? 1 : -1);
              setActiveIdx(idx);
            }}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIdx 
                ? 'w-6 bg-gradient-to-r from-brand-purple-600 to-brand-orange-500' 
                : 'w-2 bg-dark-800 hover:bg-dark-700'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
};

export default Testimonials;

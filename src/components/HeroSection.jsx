import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IoPlayOutline, IoArrowForwardOutline } from 'react-icons/io5';

const HeroSection = () => {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] lg:h-[calc(100vh-6rem)] flex items-center justify-center overflow-hidden bg-dark-950 py-10 lg:py-0">
      {/* Background glowing rings and decorative vector grids */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full glow-blur-purple opacity-20 animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full glow-blur-orange opacity-20 animate-pulse-slow pointer-events-none" />
      
      {/* Luxury futuristic dotted matrix background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 w-full">
        
        {/* Left Column: Heading and Description */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5 lg:gap-6 relative">
          
          {/* Subtle purple/orange radial blur directly behind text for cinematic depth */}
          <div className="absolute top-[40%] left-[25%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-gradient-to-tr from-brand-purple-600/20 to-brand-orange-500/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-800/80 border border-white/5 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-brand-orange-500 animate-ping" />
            <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-widest">
              Cinematic Ad Agency & Digital Growth
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-display font-extrabold tracking-tight leading-[1.1] text-white"
          >
            We Write, Shoot, <br />
            & Scale Your <br />
            <span className="gradient-text-purple-orange">Brand Legacy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed font-light"
          >
            Happy Ads Works is an elite creative studio crafting prime TVC ads, viral brand campaigns, custom script coaching, and high-impact digital promotions that capture mass authority.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 hover:from-brand-purple-500 hover:to-brand-orange-400 text-white font-bold tracking-wide shadow-lg shadow-brand-purple-500/20 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm">
                <span>Start Your Campaign</span>
                <IoArrowForwardOutline size={16} />
              </button>
            </Link>

            <Link to="/portfolio" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-dark-800/80 hover:bg-dark-800 border border-white/5 hover:border-white/10 text-white font-bold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer text-sm">
                <span>View Case Studies</span>
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Premium Widescreen Cinematic Preview Card */}
        <div className="lg:col-span-5 relative flex justify-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[500px] aspect-video rounded-[24px] overflow-hidden glass-card shadow-2xl border border-white/10 group"
          >
            {/* Visual Stock/Artwork mimicking high-end reel */}
            <img 
              src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80" 
              alt="Cinematic production preview"
              className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
            />
            
            {/* Dark overlays and border highlights */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple-950/10 via-transparent to-brand-orange-950/5 mix-blend-color-dodge pointer-events-none" />

            {/* Play Button Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer shadow-lg hover:bg-white hover:text-dark-950 transition-all duration-300"
              >
                <IoPlayOutline size={28} className="ml-1" />
              </motion.div>
            </div>

            {/* Floating details badge */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-card border border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-brand-orange-400 font-semibold tracking-widest uppercase">Latest Release</p>
                <h4 className="text-sm font-display font-bold text-white mt-0.5">AURA Perfume TVC</h4>
              </div>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-white font-medium">
                2026
              </span>
            </div>
          </motion.div>

          {/* Abstract floating shapes behind mock */}
          <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-brand-orange-500/10 blur-xl -z-10 animate-float" />
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-brand-purple-500/10 blur-xl -z-10 animate-float-delayed" />
        </div>

      </div>

      {/* Mouse Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
        >
          <div className="w-1 h-1 rounded-full bg-white/60" />
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;

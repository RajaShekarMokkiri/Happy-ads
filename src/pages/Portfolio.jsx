import { motion } from 'framer-motion';
import PortfolioGrid from '../components/PortfolioGrid';
import PageTransition from '../components/PageTransition';

const Portfolio = () => {
  return (
    <PageTransition>
      {/* 1. Header Banner */}
      <section className="relative py-24 bg-dark-950 overflow-hidden">
        {/* Glow node */}
        <div className="absolute top-[10%] left-[20%] w-[450px] h-[450px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
            Our Masterpieces
          </span>
          <h1 className="text-4xl sm:text-7xl font-display font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            Cinematic Campaigns <br />
            <span className="gradient-text-purple-orange">& Brand Shoots</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed font-light mt-4">
            Browse through our portfolio of television commercials, digital campaigns, aesthetic packaging designs, viral reels, and script-written brand films.
          </p>
        </div>
      </section>

      {/* 2. Masonry Portfolio Showcase */}
      <section className="bg-dark-950 pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <PortfolioGrid />
        </div>
      </section>

      {/* 3. Short Tagline / Quote section */}
      <section className="bg-dark-950 py-20 border-t border-white/5 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight italic">
            "An ad is only as good as the attention it commands. We command legacies."
          </h2>
          <p className="text-xs text-brand-orange-500 font-semibold tracking-widest uppercase mt-6">
            — HAPPY ADS WORKS CREATIVE DIRECTOR
          </p>
        </div>
      </section>

    </PageTransition>
  );
};

export default Portfolio;

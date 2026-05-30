import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import ServiceCards from '../components/ServiceCards';
import PortfolioGrid from '../components/PortfolioGrid';
import Testimonials from '../components/Testimonials';
import PageTransition from '../components/PageTransition';
import { IoBarChartOutline, IoPeopleOutline, IoRocketOutline, IoHappyOutline } from 'react-icons/io5';

// Mock brands list for ticker
const BRANDS = [
  'AURA FRAGRANCES', 'BOLT ELECTRIC', 'APEX SPORTSWEAR', 'SPARK ENERGY',
  'VELVET LOUNGE', 'LUNA CINEMAS', 'ZENITH CHRONOS', 'GLITCH STREETWEAR'
];

// Stats data mapping
const STATS = [
  { value: '4.8x', label: 'Average ROAS Scaling', icon: IoBarChartOutline, color: 'text-brand-purple-400' },
  { value: '15M+', label: 'Organic Video Reach', icon: IoPeopleOutline, color: 'text-brand-orange-400' },
  { value: '250+', label: 'Commercials Directed', icon: IoRocketOutline, color: 'text-brand-purple-400' },
  { value: '99%', label: 'Satisfied Partner Brands', icon: IoHappyOutline, color: 'text-brand-orange-400' }
];

const Home = () => {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero Section */}
      <HeroSection />

      {/* 2. Trusted Clients Ticker */}
      <section className="bg-dark-950 py-10 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-4">
          <p className="text-center text-xs font-semibold text-gray-500 uppercase tracking-widest">
            TRUSTED BY DISRUPTIVE BRANDS GLOBALWIDE
          </p>
        </div>
        <div className="flex w-[200%] gap-12 select-none overflow-hidden relative">
          <div className="flex items-center justify-around gap-16 min-w-full animate-ticker py-4">
            {/* Direct List */}
            {BRANDS.concat(BRANDS).map((brand, index) => (
              <span 
                key={index} 
                className="text-lg sm:text-2xl font-display font-extrabold text-gray-600/40 hover:text-white transition-colors duration-300 tracking-wider whitespace-nowrap cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Animated Statistics Counter */}
      <section className="bg-dark-950 py-24 relative overflow-hidden">
        {/* Glow node */}
        <div className="absolute top-1/2 left-[5%] w-[400px] h-[400px] rounded-full glow-blur-purple opacity-10 pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest">Our Direct Impact</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              We Scale Numbers That Matter
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 relative overflow-hidden group text-center"
                >
                  {/* Icon header */}
                  <div className={`w-12 h-12 rounded-xl bg-dark-800 border border-white/5 flex items-center justify-center mx-auto mb-4 ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} />
                  </div>
                  
                  {/* Large Metrics */}
                  <div className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 mt-2 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Services Preview Catalog */}
      <section className="bg-dark-950 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs font-bold text-brand-purple-400 uppercase tracking-widest">Our Capabilities</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
                Full-Service Solutions
              </h2>
            </div>
            <Link to="/services">
              <button className="px-6 py-3 rounded-xl border border-white/10 hover:border-brand-purple-500 hover:text-white transition-colors duration-300 text-sm font-semibold text-gray-400 cursor-pointer">
                View All 22 Services
              </button>
            </Link>
          </div>

          {/* Service Cards limit to 6 for index page preview */}
          <ServiceCards limit={6} />
        </div>
      </section>

      {/* 5. Portfolio Showcase Preview */}
      <section className="bg-dark-950 py-24 border-t border-white/5 relative overflow-hidden">
        {/* Glow node */}
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full glow-blur-orange opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest">Case Studies</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
                Featured Ad Campaigns
              </h2>
            </div>
            <Link to="/portfolio">
              <button className="px-6 py-3 rounded-xl border border-white/10 hover:border-brand-orange-500 hover:text-white transition-colors duration-300 text-sm font-semibold text-gray-400 cursor-pointer">
                Explore Full Gallery
              </button>
            </Link>
          </div>

          {/* Showcase grid limit to 4 for index page preview */}
          <PortfolioGrid limit={4} />
        </div>
      </section>

      {/* 6. Partner Testimonials */}
      <section className="bg-dark-950 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-brand-purple-400 uppercase tracking-widest">Strategic Alliances</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              Words From Our Partners
            </h2>
          </div>

          <Testimonials />
        </div>
      </section>

      {/* 7. Contact CTA Banner */}
      <section className="bg-dark-950 py-24 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="glass-card rounded-[40px] p-8 sm:p-16 border border-white/5 overflow-hidden relative text-center flex flex-col items-center gap-8">
            {/* Visual background glows */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-brand-purple-950/20 via-transparent to-brand-orange-950/20 -z-10" />
            <div className="absolute top-[-50%] left-[-20%] w-[350px] h-[350px] rounded-full glow-blur-purple opacity-20 -z-10 animate-float" />
            <div className="absolute bottom-[-50%] right-[-20%] w-[350px] h-[350px] rounded-full glow-blur-orange opacity-20 -z-10 animate-float-delayed" />

            <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
              Let's Build Something Legendary
            </span>

            <h2 className="text-3xl sm:text-6xl font-display font-extrabold text-white tracking-tight max-w-3xl leading-tight">
              Ready to Write Your Brand's Next Chapter?
            </h2>

            <p className="text-gray-400 max-w-lg leading-relaxed text-sm sm:text-base font-light">
              Don't settle for average ads. Collaborate with our creative directors to script, shoot, and scale high-conversion campaigns that capture mass attention.
            </p>

            <Link to="/contact">
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 hover:scale-105 transition-transform duration-300 text-white font-bold tracking-wide shadow-lg shadow-brand-purple-500/20 cursor-pointer">
                Schedule a Free Growth Audit
              </button>
            </Link>
          </div>
        </div>
      </section>

    </PageTransition>
  );
};

export default Home;

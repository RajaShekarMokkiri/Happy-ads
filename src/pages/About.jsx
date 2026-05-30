import { motion } from 'framer-motion';
import { teamData } from '../data/teamData';
import PageTransition from '../components/PageTransition';
import { 
  IoLogoLinkedin, 
  IoLogoTwitter, 
  IoLogoInstagram, 
  IoEyeOutline, 
  IoCompassOutline,
  IoFilmOutline,
  IoDocumentTextOutline,
  IoTrendingUpOutline,
  IoSparklesOutline
} from 'react-icons/io5';

const ADVANTAGES = [
  {
    icon: IoFilmOutline,
    title: 'Cinematic Precision',
    description: 'We don\'t make simple slideshows. We utilize premium camera packages, DaVinci Resolve color, and broadcast-grade post-production for every single TVC and brand shoot.'
  },
  {
    icon: IoDocumentTextOutline,
    title: 'Hook-Driven Scripting',
    description: 'Our scriptwriters focus heavily on the critical first 3 seconds of video, crafting custom story arcs and training actors to deliver speech outlines that drive virality.'
  },
  {
    icon: IoTrendingUpOutline,
    title: 'ROAS Accountability',
    description: 'We match creative flair with strict analytical performance. Every graphic template and promotional funnel is measured against clicks, acquisition costs, and actual returns.'
  },
  {
    icon: IoSparklesOutline,
    title: 'Omnichannel Synergy',
    description: 'From theatrical movie promotions and PR works to Meta campaigns, Google search ads, and offline experiential activations, we unify your entire message seamlessly.'
  }
];

const About = () => {
  return (
    <PageTransition>
      {/* 1. Styled Header Banner */}
      <section className="relative py-24 overflow-hidden bg-dark-950">
        <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
            The Mindset Behind The Impact
          </span>
          <h1 className="text-4xl sm:text-7xl font-display font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            We Build Visual Authority <br />
            <span className="gradient-text-purple-orange">Without Compromise</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed font-light mt-4">
            Happy Ads Works is a disruptive creative studio and data-led digital marketing agency. We assemble premium writers, directors, and search growth engineers under one unified agency structure.
          </p>
        </div>
      </section>

      {/* 2. Brand Story / Intro Grid */}
      <section className="bg-dark-950 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Redefining Modern Production
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              Founded on the belief that premium cinematic visuals should not be locked behind massive corporate barriers, Happy Ads Works bridged the gap. We merged traditional TV commercial standards with direct-response social media funnel setups.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              Today, we provide start-to-finish production scopes. We outline scripts, coach actors, direct brand shoots, structure premium landing pages, write SEO blogs, execute Meta ads, and launch theatrical promotions.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-card border border-white/10 relative">
              <img 
                src="https://images.unsplash.com/photo-1542204172-e7052809f852?auto=format&fit=crop&w=800&q=80" 
                alt="Behind the scenes production"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
            </div>
            {/* Glowing blur decorations */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-brand-orange-500/10 blur-xl -z-10 animate-float" />
          </div>

        </div>
      </section>

      {/* 3. Vision & Mission Grid */}
      <section className="bg-dark-950 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-[32px] p-8 sm:p-10 border border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-[-10%] right-[-10%] w-[150px] h-[150px] rounded-full glow-blur-purple opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/10 flex items-center justify-center text-brand-purple-400 mb-6">
              <IoCompassOutline size={26} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">Our Core Mission</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              To empower visual and direct-response brands globally with cinematic-grade commercial media, high-intent targeting parameters, and custom narrative writing that drives absolute market share growth.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-[32px] p-8 sm:p-10 border border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-[-10%] right-[-10%] w-[150px] h-[150px] rounded-full glow-blur-orange opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/10 flex items-center justify-center text-brand-orange-400 mb-6">
              <IoEyeOutline size={26} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">Our Legacy Vision</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              To stand as the absolute global gold standard for hybrid visual agencies—where cinematic artistry and quantitative marketing algorithms thrive together to script and scale brands.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 4. Strategic Advantages */}
      <section className="bg-dark-950 py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full glow-blur-orange opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              Strategic Growth Advantage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ADVANTAGES.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-[28px] p-6 sm:p-8 border border-white/5 relative overflow-hidden flex gap-5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-dark-800 border border-white/5 text-brand-purple-400 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-purple-950/10 group-hover:text-brand-orange-400 group-hover:border-brand-orange-500/20 transition-all duration-300">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="bg-dark-950 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-purple-400 uppercase tracking-widest">Creative Minds</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              Our Executive Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamData.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-dark-900 border border-white/5 aspect-[3/4]"
              >
                {/* Visual Headshot */}
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
                />

                {/* Ambient dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Custom Slide-up Glassmorphic details panel */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[10px] text-brand-orange-400 font-bold tracking-widest uppercase mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {member.bio}
                  </p>
                  
                  {/* Social links */}
                  <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                    {[
                      { icon: IoLogoLinkedin, link: member.socials.linkedin },
                      { icon: IoLogoTwitter, link: member.socials.twitter },
                      { icon: IoLogoInstagram, link: member.socials.instagram }
                    ].map((s, idx) => (
                      <a 
                        key={idx} 
                        href={s.link} 
                        className="w-8 h-8 rounded-lg bg-white/10 hover:bg-brand-purple-600 border border-white/10 hover:border-transparent flex items-center justify-center text-white text-sm transition-colors duration-300"
                      >
                        <s.icon />
                      </a>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </PageTransition>
  );
};

export default About;

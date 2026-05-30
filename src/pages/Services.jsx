import { motion } from 'framer-motion';
import ServiceCards from '../components/ServiceCards';
import PageTransition from '../components/PageTransition';
import { 
  IoChatbubblesOutline, 
  IoCreateOutline, 
  IoVideocamOutline, 
  IoTrendingUpOutline 
} from 'react-icons/io5';

const WORKFLOW = [
  {
    step: '01',
    icon: IoChatbubblesOutline,
    title: 'Strategic Onboarding',
    description: 'We host collaborative discovery sessions to align on core business objectives, targeted audience parameters, and visual guidelines.'
  },
  {
    step: '02',
    icon: IoCreateOutline,
    title: 'Concept & Scripting',
    description: 'Our writers draft three conceptual directions, writing story outlines, ad copies, hooks, and vocal guidelines.'
  },
  {
    step: '03',
    icon: IoVideocamOutline,
    title: 'Production & Post',
    description: 'We orchestrate professional shoots using high-spec cinema packages, following up with color grading and dynamic audio design.'
  },
  {
    step: '04',
    icon: IoTrendingUpOutline,
    title: 'Deployment & Scaling',
    description: 'We launch campaigns via Meta, YouTube, and Google algorithms, optimizing daily budgets to capture maximum conversion yields.'
  }
];

const Services = () => {
  return (
    <PageTransition>
      {/* 1. Header Banner */}
      <section className="relative py-24 bg-dark-950 overflow-hidden">
        {/* Glow node */}
        <div className="absolute top-[10%] left-[-10%] w-[450px] h-[450px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <span className="text-xs font-bold text-brand-purple-400 uppercase tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
            Full-Spectrum Services
          </span>
          <h1 className="text-4xl sm:text-7xl font-display font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            Our Creative & Growth <br />
            <span className="gradient-text-purple-orange">Capability Grid</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed font-light mt-4">
            We provide all 22 core advertising, digital marketing, storyboards, and PR services under one roof—eliminating vendor friction to build unified brand momentum.
          </p>
        </div>
      </section>

      {/* 2. Interactive Services Card Grid */}
      <section className="bg-dark-950 pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <ServiceCards />
        </div>
      </section>

      {/* 3. Creative Production Process Workflow */}
      <section className="bg-dark-950 py-24 border-t border-white/5 relative overflow-hidden">
        {/* Glow blur */}
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full glow-blur-orange opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest">Our Methodology</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              How We Create Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Visual connector bar for desktop */}
            <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-brand-purple-500/20 to-brand-orange-500/20 -z-10" />

            {WORKFLOW.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 relative group"
                >
                  {/* Floating steps marker */}
                  <span className="absolute top-4 right-6 text-3xl font-display font-black text-gray-800/30 group-hover:text-brand-orange-500/20 transition-colors duration-300">
                    {item.step}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/5 text-brand-purple-400 flex items-center justify-center mb-6 group-hover:text-brand-orange-400 group-hover:border-brand-orange-500/20 group-hover:bg-brand-purple-950/10 transition-all duration-300">
                    <Icon size={24} />
                  </div>

                  {/* Step Title & Details */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

    </PageTransition>
  );
};

export default Services;

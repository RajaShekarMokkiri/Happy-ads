import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesData, servicesCategories } from '../data/servicesData';
import { IoCheckmarkOutline } from 'react-icons/io5';

const ServiceCards = ({ limit = null }) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredServices = activeTab === 'all'
    ? servicesData
    : servicesData.filter(service => service.category === activeTab);

  // Apply visual limits for homepage preview if required
  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <div className="w-full flex flex-col items-center gap-12">
      {/* Category Tabs Swapper */}
      <div className="flex flex-wrap justify-center items-center gap-3 p-2 bg-dark-900 border border-white/5 rounded-2xl max-w-4xl w-full">
        {servicesCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
              activeTab === category.id
                ? 'bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-dark-800'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
      >
        <AnimatePresence mode="popLayout">
          {displayedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative glass-card glass-card-hover rounded-3xl p-6 border border-white/5 overflow-hidden flex flex-col justify-between"
              >
                {/* Floating subtle hover gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-purple-600/5 to-brand-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute top-[-20%] right-[-20%] w-[120px] h-[120px] rounded-full glow-blur-purple opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Glowing Icon Header */}
                  <div className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/10 flex items-center justify-center text-brand-purple-400 group-hover:text-brand-orange-400 group-hover:border-brand-orange-500/20 group-hover:bg-brand-purple-950/10 transition-all duration-500 mb-6 shadow-md">
                    <Icon size={26} />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-brand-orange-400 transition-colors duration-300 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>

                  {/* Bullet Key Features */}
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-gray-500 group-hover:text-gray-300 transition-colors duration-300">
                        <IoCheckmarkOutline className="text-brand-purple-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow Action Trigger */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs font-semibold text-brand-purple-400 group-hover:text-brand-orange-400 transition-colors duration-300">
                  <span>Explore Work Scope</span>
                  <span className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">
                    ➔
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ServiceCards;

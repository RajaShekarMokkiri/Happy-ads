import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  IoLogoFacebook, 
  IoLogoInstagram, 
  IoLogoLinkedin, 
  IoLogoTwitter, 
  IoLogoYoutube,
  IoMailOutline,
  IoCallOutline,
  IoLocationOutline,
  IoArrowUpOutline
} from 'react-icons/io5';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-950 border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-[50%] -translate-x-[50%] w-[600px] h-[300px] rounded-full glow-blur-purple opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple-600 to-brand-orange-500 flex items-center justify-center">
                <span className="text-xl font-bold text-white tracking-tighter">H</span>
              </div>
              <span className="text-xl font-display font-bold tracking-wide">
                Happy<span className="gradient-text-purple-orange"> Ads Works</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting premium visual campaigns, television commercials, and high-impact digital solutions that elevate modern brands to legacy status.
            </p>
            {/* Social Icons with custom glows */}
            <div className="flex items-center gap-4">
              {[
                { icon: IoLogoFacebook, color: 'hover:bg-[#1877F2]' },
                { icon: IoLogoInstagram, color: 'hover:bg-gradient-to-tr hover:from-orange-500 hover:to-purple-600' },
                { icon: IoLogoLinkedin, color: 'hover:bg-[#0A66C2]' },
                { icon: IoLogoTwitter, color: 'hover:bg-[#1DA1F2]' },
                { icon: IoLogoYoutube, color: 'hover:bg-[#FF0000]' }
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className={`w-10 h-10 rounded-xl bg-dark-800 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${item.color}`}
                >
                  <item.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Services', path: '/services' },
                { label: 'Portfolio Gallery', path: '/portfolio' },
                { label: 'Contact', path: '/contact' }
              ].map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.path} 
                    className="text-gray-400 hover:text-brand-orange-400 text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Specialities */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display">Specialities</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Cinematic TVC Ads', path: '/services?tab=ads' },
                { label: 'Corporate Brand Shoots', path: '/services?tab=ads' },
                { label: 'Growth Digital Marketing', path: '/services?tab=marketing' },
                { label: 'Influencer & Celeb Pairing', path: '/services?tab=marketing' },
                { label: 'Script Writing & Storyboarding', path: '/services?tab=scripts' }
              ].map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.path} 
                    className="text-gray-400 hover:text-brand-purple-400 text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Address / Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-display">Contact Info</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <IoLocationOutline size={18} className="text-brand-purple-400 mt-0.5 flex-shrink-0" />
                <span>102 Premium Avenue, Creative District, Chennai, TN, India</span>
              </li>
              <li className="flex items-center gap-3">
                <IoCallOutline size={18} className="text-brand-orange-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <IoMailOutline size={18} className="text-brand-purple-400 flex-shrink-0" />
                <a href="mailto:hello@happyadsworks.com" className="hover:text-white transition-colors">hello@happyadsworks.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Happy Ads Works. All Rights Reserved. Designed for premium impacts.
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">Terms of Service</a>
            
            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              className="w-10 h-10 rounded-full bg-dark-800 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-purple-500 transition-colors duration-300"
              aria-label="Back to Top"
            >
              <IoArrowUpOutline size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

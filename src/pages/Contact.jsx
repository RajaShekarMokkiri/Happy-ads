import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import PageTransition from '../components/PageTransition';
import { 
  IoCallOutline, 
  IoMailOutline, 
  IoLocationOutline, 
  IoTimeOutline,
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoTwitter,
  IoLogoWhatsapp
} from 'react-icons/io5';

const SOCIAL_LINKS = [
  { icon: IoLogoFacebook, label: 'Facebook', url: '#', color: 'hover:border-[#1877F2] hover:text-[#1877F2]' },
  { icon: IoLogoInstagram, label: 'Instagram', url: '#', color: 'hover:border-pink-500 hover:text-pink-500' },
  { icon: IoLogoLinkedin, label: 'LinkedIn', url: '#', color: 'hover:border-[#0A66C2] hover:text-[#0A66C2]' },
  { icon: IoLogoTwitter, label: 'Twitter', url: '#', color: 'hover:border-[#1DA1F2] hover:text-[#1DA1F2]' }
];

const Contact = () => {
  return (
    <PageTransition>
      {/* 1. Header Banner */}
      <section className="relative py-20 bg-dark-950 overflow-hidden">
        {/* Glow node */}
        <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <span className="text-xs font-bold text-brand-orange-500 uppercase tracking-widest px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
            Collaborate With Us
          </span>
          <h1 className="text-4xl sm:text-7xl font-display font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            Let's Pitch, Plan, <br />
            <span className="gradient-text-purple-orange">& Scale Together</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed font-light mt-4">
            Have a project in mind? Fill out our creative brief form, or reach out to us directly via phone or WhatsApp. We respond in under 2 hours.
          </p>
        </div>
      </section>

      {/* 2. Form & Contacts Grid */}
      <section className="bg-dark-950 pb-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info Grid */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Contact Information
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Stop by our creative headquarters for coffee, or drop us a line. We are always excited to discuss new scripts, campaigns, and commercial scopes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Office Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-dark-800 border border-white/5 text-brand-purple-400 flex items-center justify-center flex-shrink-0">
                  <IoLocationOutline size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase font-display">Creative HQ</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                    102 Premium Avenue, Creative District, Chennai, TN, India
                  </p>
                </div>
              </div>

              {/* Call Lines */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-dark-800 border border-white/5 text-brand-orange-400 flex items-center justify-center flex-shrink-0">
                  <IoCallOutline size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase font-display">Direct Phone</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                    <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
                  </p>
                </div>
              </div>

              {/* Email Addresses */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-dark-800 border border-white/5 text-brand-purple-400 flex items-center justify-center flex-shrink-0">
                  <IoMailOutline size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase font-display">Email Queries</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                    <a href="mailto:hello@happyadsworks.com" className="hover:text-white transition-colors">hello@happyadsworks.com</a>
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-dark-800 border border-white/5 text-brand-orange-400 flex items-center justify-center flex-shrink-0">
                  <IoTimeOutline size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase font-display">Business Hours</h4>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM <br />
                    Saturday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout Card */}
            <a 
              href="https://wa.me/919876543210?text=Hi%20Happy%20Ads%20Works!%20I'm%20interested%20in%20your%20digital%20marketing%20and%20ad%20production%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-[24px] p-6 border border-white/5 relative overflow-hidden flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                  <IoLogoWhatsapp size={24} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white group-hover:text-[#25D366] transition-colors">Chat Instantly</h4>
                  <p className="text-xs text-gray-500">Average response time: 2 mins</p>
                </div>
              </div>
              <span className="text-gray-400 group-hover:translate-x-1.5 transition-transform duration-300">➔</span>
            </a>

            {/* Social Grid */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-display">Follow Us</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {SOCIAL_LINKS.map((s, index) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={index}
                      href={s.url}
                      className={`h-12 rounded-xl bg-dark-800 border border-white/5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 transition-all duration-300 ${s.color}`}
                    >
                      <Icon size={16} />
                      <span>{s.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* 3. Google Maps Embed styled with glassmorphic borders */}
      <section className="bg-dark-950 pb-24 border-t border-white/5 pt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-brand-purple-400 uppercase tracking-widest">Find Us On Map</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-3">
              Visit Creative HQ
            </h2>
          </div>

          <div className="glass-card rounded-[32px] overflow-hidden p-2 border border-white/10 shadow-2xl h-[450px] w-full">
            <iframe
              title="Happy Ads Works Chennai HQ"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.284792623348!2d80.24589997424164!3d13.049361687273934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52665b6ecf6e37%3A0xc346a3628e37d5d2!2sCreative%20District%20Chennai!5e0!3m2!1sen!2sin!4v1716982468202!5m2!1sen!2sin"
              className="w-full h-full rounded-[24px] border-0 opacity-80 hover:opacity-100 transition-opacity duration-500"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </PageTransition>
  );
};

export default Contact;

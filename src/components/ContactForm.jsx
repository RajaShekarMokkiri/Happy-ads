import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoSendOutline, IoCheckmarkCircleOutline, IoAlertCircleOutline } from 'react-icons/io5';

const SERVICES_OPTIONS = [
  'TVC Ads',
  'Brand Shoots',
  'Promotional Ads',
  'Digital Marketing',
  'Page Designs',
  'UI/UX Designs',
  'Page Promotions',
  'Web Page Works',
  'Editing',
  'Graphic Design',
  'Influencer Marketing',
  'Google Ads',
  'Meta Ads',
  'Celebrity Marketing',
  'Story Writing',
  'Content Writing',
  'Script Writing',
  'Script Training',
  'Movie Promotions',
  'PR Works',
  'Offline & Online Marketing'
];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Please provide a valid phone number';
    }
    if (!formData.service) tempErrors.service = 'Please select a service';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    /* 
      EmailJS Integration Template:
      To fully activate, run `npm install @emailjs/browser` and configure:
      
      import emailjs from '@emailjs/browser';
      
      emailjs.send(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        {
          from_name: formData.name,
          reply_to: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message
        },
        'YOUR_PUBLIC_KEY'
      )
      .then(() => { setStatus('success'); })
      .catch(() => { setStatus('error'); });
    */

    // Simulating API Call for flawless demo
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 1800);
  };

  return (
    <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/5 relative overflow-hidden">
      {/* Visual background glows inside form card */}
      <div className="absolute top-[-50%] right-[-50%] w-[250px] h-[250px] rounded-full glow-blur-purple opacity-10 pointer-events-none" />

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-purple-600 to-brand-orange-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-brand-purple-500/20"
            >
              <IoCheckmarkCircleOutline size={45} />
            </motion.div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">Message Sent Successfully!</h3>
            <p className="text-gray-400 max-w-sm">
              Our marketing specialists will review your requirements and reach out to you within the next 2 hours. Let's make magic!
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-8 px-6 py-2.5 rounded-full border border-white/10 hover:border-brand-purple-500 hover:text-white transition-colors duration-300 text-sm font-semibold text-gray-300"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={`w-full bg-dark-800 border ${
                    errors.name ? 'border-red-500/50' : 'border-white/5'
                  } focus:border-brand-purple-500/70 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-colors`}
                />
                {errors.name && (
                  <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                    <IoAlertCircleOutline /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@company.com"
                  className={`w-full bg-dark-800 border ${
                    errors.email ? 'border-red-500/50' : 'border-white/5'
                  } focus:border-brand-purple-500/70 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-colors`}
                />
                {errors.email && (
                  <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                    <IoAlertCircleOutline /> {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Phone Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 98765 43210"
                  className={`w-full bg-dark-800 border ${
                    errors.phone ? 'border-red-500/50' : 'border-white/5'
                  } focus:border-brand-purple-500/70 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-colors`}
                />
                {errors.phone && (
                  <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                    <IoAlertCircleOutline /> {errors.phone}
                  </span>
                )}
              </div>

              {/* Service Select */}
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Requested Service</label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full bg-dark-800 border ${
                      errors.service ? 'border-red-500/50' : 'border-white/5'
                    } focus:border-brand-purple-500/70 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-colors appearance-none cursor-pointer`}
                  >
                    <option value="" disabled className="text-gray-600">Select a service...</option>
                    {SERVICES_OPTIONS.map((service, index) => (
                      <option key={index} value={service} className="bg-dark-900 text-white">
                        {service}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    ▼
                  </div>
                </div>
                {errors.service && (
                  <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                    <IoAlertCircleOutline /> {errors.service}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Project Details</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us about your brand, timeline, goals, and budget constraints..."
                className={`w-full bg-dark-800 border ${
                  errors.message ? 'border-red-500/50' : 'border-white/5'
                } focus:border-brand-purple-500/70 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-colors resize-none`}
              />
              {errors.message && (
                <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                  <IoAlertCircleOutline /> {errors.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 bg-gradient-to-r from-brand-purple-600 to-brand-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-purple-500/10 hover:shadow-brand-purple-500/20 hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50"
            >
              {status === 'sending' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting Proposal...</span>
                </>
              ) : (
                <>
                  <span>Send Brief</span>
                  <IoSendOutline />
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;

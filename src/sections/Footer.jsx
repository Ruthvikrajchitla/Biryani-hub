import { motion } from 'framer-motion';
import { Phone, MessageCircle, Calendar, Instagram, Facebook, Globe, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate 8 floating gold particles
  const particles = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    size: Math.random() * 2 + 1,
    left: `${10 + Math.random() * 80}%`,
    delay: Math.random() * 4,
    duration: Math.random() * 5 + 5
  }));

  const socialLinks = [
    { icon: <Instagram className="w-4 h-4" />, href: "#" },
    { icon: <Facebook className="w-4 h-4" />, href: "#" },
    { icon: <Globe className="w-4 h-4" />, href: "#" }
  ];

  return (
    <footer className="relative bg-[#0A0A08] pt-10 pb-24 md:py-24 overflow-hidden border-t border-white/5">
      {/* Soft Animated Background Glow */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/[0.025] blur-[100px] animate-pulse duration-3000 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#D4AF37]/[0.02] blur-[120px] pointer-events-none" />

      {/* Floating Micro Particles (CTA Area) */}
      <div className="absolute inset-0 h-[60%] overflow-hidden pointer-events-none z-0 select-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "120%", opacity: 0 }}
            whileInView={{
              y: "-10%",
              opacity: [0, 0.45, 0]
            }}
            viewport={{ once: true }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeOut"
            }}
            style={{ 
              left: p.left,
              width: p.size,
              height: p.size
            }}
            className="absolute rounded-full bg-[#D4AF37] shadow-[0_0_5px_rgba(212,175,55,0.3)]"
          />
        ))}
      </div>

      {/* Final CTA Container */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-center mb-12 md:mb-24 relative z-10">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs uppercase tracking-[0.3em] md:tracking-[0.4em] text-[#D4AF37] font-semibold font-sans block mb-2 md:mb-4"
        >
          Reserve Your Table
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl md:text-6xl font-serif text-[#F9F8F6] tracking-wide mb-4 md:mb-6 max-w-3xl mx-auto leading-tight"
        >
          Your Next Favourite Biryani Experience Awaits
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-xs md:text-base text-[#E6DFD5]/70 max-w-xl mx-auto leading-relaxed mb-6 md:mb-10 font-sans font-light"
        >
          Whether you're dining with family, celebrating with friends, or ordering from home, Biryani Hub brings authentic Nizami flavor to every table.
        </motion.p>

        {/* Buttons (Stronger hover scale & glow) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto relative z-10"
        >
          <a
            href="https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20order%20some%20biryani."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-gold-gradient text-[#0A0A08] px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-bold shadow-md hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all duration-300 transform hover:scale-105 active:scale-98"
          >
            <MessageCircle className="w-4 h-4 md:w-4.5 md:h-4.5" />
            <span>Order WhatsApp</span>
          </a>

          <a
            href="tel:+919999999999"
            className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-white/[0.02] border border-white/10 hover:border-white/20 text-[#E6DFD5] px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-semibold transition-all duration-300 hover:bg-white/[0.04] transform hover:scale-105 active:scale-98"
          >
            <Phone className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span>Call Now</span>
          </a>

          <button
            onClick={() => scrollToSection('#location')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#D4AF37] px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105 active:scale-98 shadow-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.15)]"
          >
            <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span>Book Table</span>
          </button>
        </motion.div>
      </div>

      {/* Footer Info Columns */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 border-t border-white/5 pt-10 md:pt-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 pb-10 md:pb-16">
          
          {/* Logo & Social Column */}
          <div className="md:col-span-5 text-center md:text-left">
            <a href="#" className="flex flex-col group inline-block">
              <span className="text-xl font-serif text-[#F9F8F6] tracking-[0.15em] font-semibold group-hover:text-[#D4AF37] transition-colors duration-300">
                BIRYANI HUB
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] -mt-1 font-semibold">
                by food fusion
              </span>
            </a>
            <p className="text-xs text-[#E6DFD5]/50 mt-4 max-w-xs mx-auto md:mx-0 leading-relaxed font-sans font-light">
              Bringing authentic Hyderabadi culinary heritage, cooked over charcoal dum pots, to Tada and Sri City.
            </p>
            {/* Social Icons with subtle gold hover */}
            <div className="flex justify-center md:justify-start space-x-4 mt-6">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-2.5 bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 rounded-full text-[#E6DFD5]/70 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all duration-300 hover:scale-105"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 text-center md:text-left">
            <h4 className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold font-sans mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Our Process', href: '#process' },
                { name: 'Menu', href: '#menu' },
                { name: 'Why Us', href: '#why-us' },
                { name: 'Community', href: '#community' },
                { name: 'Location', href: '#location' }
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => scrollToSection(link.href)} 
                    className="text-xs text-[#E6DFD5]/60 hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer font-sans"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings & Contact Column */}
          <div className="md:col-span-4 text-center md:text-left space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold font-sans mb-4">
              Timings & Contact
            </h4>
            
            <div className="flex items-center justify-center md:justify-start space-x-3 text-xs text-[#E6DFD5]/60 font-sans font-light">
              <Clock className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>11:30 AM - 11:00 PM (Mon - Sun)</span>
            </div>

            <div className="flex items-start justify-center md:justify-start space-x-3 text-xs text-[#E6DFD5]/60 font-sans font-light">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <span>Tada, Sri City, Nellore, Andhra Pradesh 524401</span>
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-3 text-xs text-[#E6DFD5]/60 font-sans font-light">
              <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>+91 99999 99999</span>
            </div>
          </div>

        </div>
      </div>

      {/* Copyrights */}
      <div className="max-w-7xl mx-auto px-6 mt-6 pt-8 border-t border-white/[0.02] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 font-sans relative z-10">
        <span>&copy; {new Date().getFullYear()} Biryani Hub Tada. All rights reserved.</span>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

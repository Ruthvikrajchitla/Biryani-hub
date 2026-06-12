import { motion } from 'framer-motion';
import { MapPin, Clock, Car, Compass } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-10 md:py-24 bg-[#121210] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/1 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            Visit Us
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-2">
            Location & Hours
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-3 md:mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch max-w-6xl mx-auto">
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 md:space-y-6 text-left">
            <div className="space-y-4 md:space-y-6">
              
              {/* Address card */}
              <motion.div 
                whileHover={{ 
                  scale: 1.02,
                  borderColor: "rgba(212, 175, 55, 0.35)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                }}
                className="glass-card p-5 md:p-6 rounded-xl md:rounded-2xl border border-white/5 flex items-start space-x-4 transition-all duration-300 cursor-default group"
              >
                <div className="p-2 md:p-3 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg md:rounded-xl mt-1 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                  <MapPin className="w-4.5 h-4.5 md:w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-serif text-[#F9F8F6] font-semibold tracking-wide">
                    Our Address
                  </h3>
                  <p className="text-xs md:text-sm text-[#E6DFD5]/70 mt-1 font-sans font-light leading-relaxed">
                    Biryani Hub By Food Fusion,<br />
                    Tada (near Sri City), Nellore District,<br />
                    Andhra Pradesh - 524401
                  </p>
                  
                  {/* Direction button animation */}
                  <a
                    href="https://maps.app.goo.gl/r6WfC23bB8c98c13"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-[#D4AF37] hover:underline uppercase tracking-wider font-semibold font-sans mt-3.5 group/btn"
                  >
                    <Compass className="w-4 h-4 group-hover/btn:rotate-45 transition-transform duration-300" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </motion.div>

              {/* Hours card */}
              <motion.div 
                whileHover={{ 
                  scale: 1.02,
                  borderColor: "rgba(212, 175, 55, 0.35)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                }}
                className="glass-card p-5 md:p-6 rounded-xl md:rounded-2xl border border-white/5 flex items-start space-x-4 transition-all duration-300 cursor-default group"
              >
                <div className="p-2 md:p-3 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg md:rounded-xl mt-1 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                  <Clock className="w-4.5 h-4.5 md:w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-serif text-[#F9F8F6] font-semibold tracking-wide">
                    Operating Hours
                  </h3>
                  <p className="text-xs md:text-sm text-[#E6DFD5]/70 mt-1 font-sans font-light leading-relaxed">
                    Monday - Sunday:<br />
                    11:30 AM - 11:00 PM
                  </p>
                  <span className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] tracking-widest uppercase font-bold px-2.5 py-1 rounded-full font-sans mt-3">
                    Open Holidays
                  </span>
                </div>
              </motion.div>

              {/* Parking card */}
              <motion.div 
                whileHover={{ 
                  scale: 1.02,
                  borderColor: "rgba(212, 175, 55, 0.35)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                }}
                className="glass-card p-5 md:p-6 rounded-xl md:rounded-2xl border border-white/5 flex items-start space-x-4 transition-all duration-300 cursor-default group"
              >
                <div className="p-2 md:p-3 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg md:rounded-xl mt-1 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                  <Car className="w-4.5 h-4.5 md:w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-serif text-[#F9F8F6] font-semibold tracking-wide">
                    Parking & Valet
                  </h3>
                  <p className="text-xs md:text-sm text-[#E6DFD5]/70 mt-1 font-sans font-light leading-relaxed">
                    Spacious dedicated parking lot for guests. Valet parking assistance is available on weekend evenings.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 h-[280px] lg:h-auto min-h-[280px] lg:min-h-0 rounded-xl md:rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative group">
            {/* Dark Mode Map Layer */}
            <div className="absolute inset-0 w-full h-full filter invert-[92%] hue-rotate-[180deg] contrast-[95%] grayscale-[40%] group-hover:grayscale-[0%] transition-all duration-750">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3873.344464539121!2d80.02102167448834!3d13.879288286523912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4cf273d45cc429%3A0xc3b092289c09c313!2sBiryani%20Hub!5e0!3m2!1sen!2sin!4v1718167812345!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Biryani Hub Google Map Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

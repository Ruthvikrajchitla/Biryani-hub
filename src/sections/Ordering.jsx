import { motion } from 'framer-motion';
import { Phone, MessageCircle, Clock, MapPin, Sparkles } from 'lucide-react';

export default function Ordering() {
  const steps = [
    {
      step: "01",
      title: "Select Your Feast",
      description: "Browse our dynamic signature menu and choose your favorite Biryanis, starters, or family packs."
    },
    {
      step: "02",
      title: "Place Your Order",
      description: "Click to chat via WhatsApp with your items list or call us directly to confirm details in seconds."
    },
    {
      step: "03",
      title: "Doorstep Delivery",
      description: "Relax while our kitchen prepares your order fresh and delivers it steaming hot to Tada or Sri City."
    }
  ];

  return (
    <section className="py-10 md:py-24 bg-[#0A0A08] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[20%] right-[-15%] w-[400px] h-[400px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-2">
            Frictionless Ordering
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-3 md:mt-5" />
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 md:gap-8 md:mb-20 max-w-5xl mx-auto">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-5 md:p-8 rounded-xl md:rounded-2xl border border-white/5 relative text-left group hover:border-[#D4AF37]/20 transition-all duration-300"
            >
              <span className="text-3xl font-serif text-[#D4AF37]/10 font-bold block mb-2 md:text-4xl md:mb-4 group-hover:text-[#D4AF37]/25 transition-colors">
                {item.step}
              </span>
              <h3 className="text-lg md:text-xl font-serif text-[#F9F8F6] tracking-wide font-semibold mb-2 group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-[#E6DFD5]/70 font-sans font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Delivery Details Block */}
        <div className="glass-card rounded-2xl md:rounded-3xl border border-white/5 max-w-5xl mx-auto p-5 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left info column */}
          <div className="lg:col-span-7 text-left">
            <span className="text-[10px] md:text-xs uppercase tracking-wider md:tracking-widest text-[#D4AF37] font-semibold font-sans flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5" />
              <span>Hot & Fresh Delivery</span>
            </span>
            
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#F9F8F6] tracking-wide mt-2 mb-4">
              Straight From Our Charcoal Handis To Your Table
            </h3>
            
            <p className="text-xs md:text-sm text-[#E6DFD5]/75 font-sans font-light leading-relaxed mb-5">
              We understand that Biryani is best enjoyed when it's steaming hot. That is why we pack all delivery orders in custom thermal insulating wrappers to lock in moisture and flavor. 
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex items-start space-x-3 text-left">
                <MapPin className="w-4.5 h-4.5 md:w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F9F8F6] font-sans">Coverage Areas</h4>
                  <p className="text-[11px] md:text-xs text-[#E6DFD5]/60 mt-1 font-sans font-light">Tada Local, Sri City Industrial Park, and neighboring areas.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 text-left">
                <Clock className="w-4.5 h-4.5 md:w-5 h-5 text-[#D4AF37] mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F9F8F6] font-sans">Average Delivery Time</h4>
                  <p className="text-[11px] md:text-xs text-[#E6DFD5]/60 mt-1 font-sans font-light">30 - 45 Minutes (Prepared fresh after order confirmation).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action buttons column */}
          <div className="lg:col-span-5 bg-white/[0.01] border border-white/5 p-4 md:p-8 rounded-xl md:rounded-2xl flex flex-col space-y-4">
            <h4 className="text-xs md:text-sm tracking-widest uppercase text-[#F9F8F6] font-bold font-sans text-center mb-1.5 md:mb-2">
              Ready to Taste?
            </h4>
            
            <a
              href="https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20order%20some%20biryani."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-gold-gradient text-[#0A0A08] py-3 md:py-4 rounded-lg md:rounded-xl font-sans text-xs md:text-sm tracking-widest uppercase font-bold hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-[1.02]"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href="tel:+919999999999"
              className="flex items-center justify-center space-x-3 bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 text-[#E6DFD5] py-3 md:py-4 rounded-lg md:rounded-xl font-sans text-xs md:text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:bg-white/[0.04]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call +91 99999 99999</span>
            </a>
            
            <p className="text-[10px] text-white/30 text-center font-sans tracking-wide">
              *Minimum delivery order of ₹250. Standard delivery fees apply based on distance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

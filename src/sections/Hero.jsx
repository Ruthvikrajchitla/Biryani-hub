import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, MessageCircle, UtensilsCrossed } from 'lucide-react';

export default function Hero() {
  // Mouse Parallax coordinates
  const xVal = useMotionValue(0);
  const yVal = useMotionValue(0);
  
  const springConfig = { damping: 30, stiffness: 120 };
  const x = useSpring(xVal, springConfig);
  const y = useSpring(yVal, springConfig);

  // Translate mouse movements to subtle background offsets (-2% to 2%)
  const bgX = useTransform(x, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(y, [-0.5, 0.5], ["-2%", "2%"]);

  const handleMouseMove = (event) => {
    const { clientX, clientY } = event;
    const { innerWidth, innerHeight } = window;
    const relativeX = (clientX / innerWidth) - 0.5;
    const relativeY = (clientY / innerHeight) - 0.5;
    xVal.set(relativeX);
    yVal.set(relativeY);
  };

  const handleMouseLeave = () => {
    xVal.set(0);
    yVal.set(0);
  };

  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate 15 persistent spice particles
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1.5,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 6,
    duration: Math.random() * 6 + 6
  }));

  // Generate 4 steam strands
  const steamStrands = Array.from({ length: 4 }).map((_, i) => ({
    id: i,
    left: `${25 + i * 18 + Math.random() * 8}%`,
    delay: i * 2.2,
    duration: Math.random() * 4 + 8
  }));

  return (
    <section 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0A0A08]"
    >
      {/* Background Image Container with Parallax & Cinematic Zoom */}
      <motion.div 
        animate={{ scale: [1.02, 1.06, 1.02] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 filter brightness-[0.55] contrast-[1.08]"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1800')`,
          x: bgX,
          y: bgY
        }}
      />
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A08] via-transparent to-[#0A0A08]/85 z-0" />

      {/* Subtle Rising Steam Effect */}
      <div className="absolute inset-x-0 bottom-0 top-[20%] overflow-hidden pointer-events-none z-10 select-none opacity-40">
        {steamStrands.map((strand) => (
          <motion.div
            key={strand.id}
            initial={{ y: "100%", x: 0, opacity: 0, scale: 0.8 }}
            animate={{
              y: "-120%",
              x: [0, 40, -40, 20, 0],
              opacity: [0, 0.35, 0.4, 0.15, 0],
              scale: [0.8, 1.2, 1.5, 1.8]
            }}
            transition={{
              duration: strand.duration,
              repeat: Infinity,
              delay: strand.delay,
              ease: "easeInOut"
            }}
            style={{ left: strand.left }}
            className="absolute bottom-0 w-24 h-96 bg-gradient-to-t from-transparent via-[#D4AF37]/5 to-transparent rounded-full blur-[45px]"
          />
        ))}
      </div>

      {/* Floating Gold Spice Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 select-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "105vh", x: 0, opacity: 0 }}
            animate={{
              y: "-10vh",
              x: [0, Math.sin(p.id) * 30, Math.cos(p.id) * 40, 0],
              opacity: [0, 0.65, 0.5, 0]
            }}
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
            className="absolute rounded-full bg-gradient-to-b from-[#F3E5AB] to-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.4)]"
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Restaurant Mini-Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-3 mb-4 md:mb-6"
        >
          <div className="h-[1px] w-8 bg-[#D4AF37]/40" />
          <span className="text-xs md:text-sm tracking-[0.3em] md:tracking-[0.45em] uppercase text-[#D4AF37] font-semibold font-sans">
            A Premium Culinary Landmark
          </span>
          <div className="h-[1px] w-8 bg-[#D4AF37]/40" />
        </motion.div>

        {/* Brand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="text-3xl sm:text-5xl md:text-8xl font-serif text-[#F9F8F6] tracking-wide leading-tight mb-4 md:mb-6"
        >
          The Art of <br />
          <span className="text-gold-gradient italic font-light">Authentic Dum</span> Biryani
        </motion.h1>

        {/* Sub-headline / Copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs sm:text-base md:text-xl text-[#E6DFD5]/80 max-w-2xl font-light tracking-wide leading-relaxed mb-6 md:mb-10 font-sans"
        >
          Savor the legendary flavors of Hyderabad crafted with hand-ground spices and time-honored slow-cooking traditions, served right here in Tada.
        </motion.p>

        {/* Call-to-Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 w-full sm:w-auto px-4"
        >
          <button
            onClick={() => scrollToSection('#menu')}
            className="flex items-center justify-center space-x-2 bg-transparent text-[#D4AF37] border-2 border-[#D4AF37]/80 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A08] px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-semibold font-sans transition-all duration-300 transform hover:scale-105 active:scale-98 cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.03)] hover:shadow-[0_0_25px_rgba(212,175,55,0.2)]"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>View Menu</span>
          </button>
          
          <a
            href="https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-gold-gradient text-[#0A0A08] px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-bold font-sans transition-all duration-300 transform hover:scale-105 active:scale-98 shadow-md hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order Now</span>
          </a>

          <button
            onClick={() => scrollToSection('#location')}
            className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 text-[#E6DFD5] border border-white/10 hover:border-white/20 px-6 py-2.5 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-sans transition-all duration-300 transform hover:scale-105 active:scale-98 cursor-pointer"
          >
            <span>Book Table</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
        onClick={() => scrollToSection('#trust')}
      >
        <span className="text-[10px] tracking-[0.3em] text-[#E6DFD5]/50 uppercase font-sans mb-2">
          Discover More
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
        </motion.div>
      </motion.div>
    </section>
  );
}

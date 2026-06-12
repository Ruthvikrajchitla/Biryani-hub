import { motion } from 'framer-motion';

export default function ArtOfBiryani() {
  const steps = [
    {
      number: "01",
      title: "Handpicked Ingredients",
      tagline: "The Foundation of Flavor",
      description: "We source only premium long-grain Basmati rice, fresh hand-plucked herbs, and organic saffron threads. Every single ingredient is vetted for purity to ensure that the aroma remains authentic.",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800",
    },
    {
      number: "02",
      title: "Traditional Spice Blending",
      tagline: "Hand-Ground Daily",
      description: "Our secret spice blends are never pre-packaged. We roast whole spices—cardamom, cinnamon, cloves, mace, and star anise—and grind them in-house daily to preserve volatile oils and deliver a rich, layered fragrance.",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800",
    },
    {
      number: "03",
      title: "Slow Marination Process",
      tagline: "Deep Infusion of Spices",
      description: "The meat is massaged with our signature spices, fresh yogurt, garlic, ginger, and mint, then left to marinate for hours. This tenderizes the meat, allowing flavors to penetrate to the bone.",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
    },
    {
      number: "04",
      title: "Authentic Dum Cooking",
      tagline: "The Magic of Slow Steam",
      description: "Using the traditional Nizami method, we alternate layers of parboiled rice and marinated meat in copper handis. The pots are sealed with fresh wheat dough ('dum') to lock in every ounce of steam, slow-cooking it to perfection.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
    },
    {
      number: "05",
      title: "Served Fresh to You",
      tagline: "Unsealing the Scent",
      description: "Every handi is unsealed right before serving, releasing a burst of aromatic steam that triggers instant hunger. From our kitchen to your table, it is an experience of pure culinary bliss.",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    }
  ];

  return (
    <section id="process" className="py-10 md:py-24 bg-[#0A0A08] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#D4AF37]/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        
        {/* Central Vertical Connector Line (Desktop) */}
        <div className="absolute top-[280px] bottom-[100px] left-1/2 -translate-x-1/2 w-[1.5px] border-l border-dashed border-[#D4AF37]/20 hidden lg:block pointer-events-none" />
        
        {/* Left Vertical Connector Line (Mobile) */}
        <div className="absolute top-[220px] bottom-[80px] left-6 w-[1.5px] border-l border-dashed border-[#D4AF37]/15 lg:hidden pointer-events-none" />

        {/* Section Header */}
        <div className="text-center mb-10 md:mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans"
          >
            The Culinary Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-6xl font-serif text-[#F9F8F6] tracking-wide mt-2"
          >
            The Art of Authentic Dum Cooking
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-24 h-[1.5px] bg-[#D4AF37] mx-auto mt-4 md:mt-6 origin-center"
          />
        </div>

        {/* Timeline Blocks */}
        <div className="space-y-12 md:space-y-32">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={step.number} 
                className={`flex flex-col lg:flex-row items-stretch gap-4 lg:gap-20 relative ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Visual Image Block */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
                  className="flex-1 w-full relative group"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] border border-white/5 shadow-2xl">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-75" />
                  </div>
                  {/* Decorative Frame */}
                  <div className={`absolute -inset-2 md:-inset-3 border border-[#D4AF37]/10 rounded-xl md:rounded-2xl pointer-events-none -z-10 group-hover:border-[#D4AF37]/30 transition-all duration-500 transform ${
                    isEven ? 'translate-x-1 translate-y-1' : '-translate-x-1 translate-y-1'
                  }`} />
                </motion.div>

                {/* Vertical Timeline Pin / Number (Desktop) */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center pointer-events-none">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-12 h-12 rounded-full bg-[#121210] border border-[#D4AF37]/40 text-[#D4AF37] font-serif text-sm font-bold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.15)] group-hover:border-[#D4AF37] transition-colors duration-300"
                  >
                    {step.number}
                  </motion.div>
                </div>

                {/* Text Description Block */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className="flex-1 text-left flex flex-col justify-center pl-10 lg:pl-0"
                >
                  {/* Mobile Left Pin (aligns with left connector) */}
                  <div className="absolute left-3 top-[6px] z-10 lg:hidden flex items-center justify-center pointer-events-none">
                    <div className="w-6 h-6 rounded-full bg-[#121210] border border-[#D4AF37]/35 text-[#D4AF37] font-serif text-[10px] font-bold flex items-center justify-center shadow-lg">
                      {step.number}
                    </div>
                  </div>

                  {/* Tagline */}
                  <span className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.25em] text-[#D4AF37] uppercase font-semibold font-sans">
                    {step.tagline}
                  </span>
                  
                  {/* Step Title */}
                  <h3 className="text-xl md:text-4xl font-serif text-[#F9F8F6] tracking-wide mt-1 mb-2">
                    {step.title}
                  </h3>
                  
                  {/* Step Description */}
                  <p className="text-xs md:text-base text-[#E6DFD5]/75 font-sans font-light leading-relaxed tracking-wide">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

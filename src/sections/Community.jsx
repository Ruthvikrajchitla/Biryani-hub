import { motion } from 'framer-motion';
import { Building2, GraduationCap, Heart, CheckCircle2 } from 'lucide-react';

export default function Community() {
  const highlights = [
    {
      icon: <Building2 className="w-6 h-6 text-[#D4AF37]" />,
      title: "Sri City Corporates",
      tagline: "Fueling the Business Hub",
      description: "From corporate lunches to large team celebrations, we are Sri City's absolute favorite destination. We deliver pre-packaged bulk meals and catering platters right to manufacturing units and offices.",
      stat: "450+ Corporate Orders Monthly"
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-[#D4AF37]" />,
      title: "Students & Youth",
      tagline: "The Weekend Hangout",
      description: "Providing college students with a taste of home. Our generous portions, special discounts, and casual vibe make us the default destination for birthday parties and group celebrations in Tada.",
      stat: "Popular Student Combos"
    },
    {
      icon: <Heart className="w-6 h-6 text-[#D4AF37]" />,
      title: "Family Gatherings",
      tagline: "Creating Cherished Memories",
      description: "Our spacious fine-dining hall is built for sharing. We host multiple generations under one roof, serving family packs that bring children, parents, and grandparents together over steaming clay pots.",
      stat: "150+ Family Celebrations Hosted"
    }
  ];

  return (
    <section id="community" className="py-16 md:py-24 bg-[#0A0A08] relative overflow-hidden">
      {/* Background Dot Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.018)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none opacity-80" />
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/[0.015] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-sm tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            The Local Pulse
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-3">
            Why Tada Loves Biryani Hub
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-5" />
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Brand narrative block */}
          <div className="lg:col-span-5 text-left">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold font-sans">
              A Beloved Destination
            </span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#F9F8F6] tracking-wide mt-3 mb-6">
              More than a Restaurant. <br />
              <span className="italic text-gold-gradient font-light">A Local Tradition.</span>
            </h3>
            <p className="text-base text-[#E6DFD5]/80 font-sans font-light leading-relaxed tracking-wide mb-6">
              Located at the intersection of local culture and industrial progress in Tada, Biryani Hub by Food Fusion has grown into a community pillar. 
            </p>
            <p className="text-base text-[#E6DFD5]/80 font-sans font-light leading-relaxed tracking-wide mb-8">
              We aren't just selling food; we feed late-night cravings, host corporate milestones, and provide a welcoming table for weekend travelers. Every plate we serve represents our dedication to Tada's diverse community.
            </p>

            {/* Quick Stats list */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-[#F9F8F6] font-sans">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-medium tracking-wide">92% Repeat Customer Rate</span>
              </div>
              <div className="flex items-center space-x-3 text-[#F9F8F6] font-sans">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-medium tracking-wide">Daily Fresh Spices Prepared In-House</span>
              </div>
              <div className="flex items-center space-x-3 text-[#F9F8F6] font-sans">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-medium tracking-wide">Open 7 Days a Week for Dine-in & Delivery</span>
              </div>
            </div>
          </div>

          {/* Cards Grid Block */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-1 gap-6 w-full">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -4, 
                  borderColor: "rgba(212, 175, 55, 0.35)",
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)" 
                }}
                className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between text-left gap-6 group transition-all duration-300 cursor-default"
              >
                <div className="flex items-start space-x-5">
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl group-hover:bg-[#D4AF37]/5 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-semibold font-sans">
                      {item.tagline}
                    </span>
                    <h4 className="text-xl font-serif text-[#F9F8F6] tracking-wide mt-1 mb-2 font-semibold">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#E6DFD5]/70 font-sans font-light leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                {/* Stats Pill */}
                <div className="flex-shrink-0 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full whitespace-nowrap text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-sans group-hover:bg-[#D4AF37] group-hover:text-[#0A0A08] transition-all duration-300">
                  {item.stat}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

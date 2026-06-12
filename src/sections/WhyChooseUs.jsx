import { motion } from 'framer-motion';
import { Flame, Leaf, Users, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Flame className="w-6 h-6 text-[#D4AF37]" />,
      title: "Authentic Dum Biryani",
      description: "Cooked slowly in sealed copper handis using seasoned charcoal, letting natural juices steam the rice to fluffiness."
    },
    {
      icon: <Leaf className="w-6 h-6 text-[#D4AF37]" />,
      title: "Fresh Ingredients Daily",
      description: "We source our vegetables, farm-fresh meat, and dairy products every morning. No frozen meat, no artificial coloring."
    },
    {
      icon: <Users className="w-6 h-6 text-[#D4AF37]" />,
      title: "Family Friendly Dining",
      description: "A warm, spacious, and inviting environment perfect for family gatherings, group celebrations, and social dinners."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
      title: "Hygienic Kitchen Standards",
      description: "Our kitchen maintains five-star cleanliness standards. Regular sanitization and clean food handling are our topmost priorities."
    },
    {
      icon: <Zap className="w-6 h-6 text-[#D4AF37]" />,
      title: "Quick Delivery & Takeaway",
      description: "Enjoy hot, steaming biryani in the comfort of your home. Lightning-fast deliveries across Tada & Sri City."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
      title: "Affordable Premium Experience",
      description: "We believe fine taste shouldn't cost a fortune. High-end brand dining experiences priced logically."
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="why-us" className="py-16 md:py-24 bg-[#121210] relative overflow-hidden">
      {/* Decorative background light */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.02),transparent_65%)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            Our Commitments
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-3">
            Why Customers Choose Us
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-5" />
        </div>

        {/* Reason Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                scale: 1.02,
                borderColor: "rgba(212, 175, 55, 0.45)",
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.5), 0 0 25px rgba(212, 175, 55, 0.05)"
              }}
              className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col items-start text-left relative overflow-hidden group transition-all duration-500 cursor-default"
            >
              {/* Highlight background on hover */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#D4AF37] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
              
              {/* Icon Container */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl mb-6 group-hover:bg-[#D4AF37]/5 group-hover:border-[#D4AF37]/20 transition-all duration-500">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif text-[#F9F8F6] tracking-wide mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#E6DFD5]/70 leading-relaxed font-sans font-light">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

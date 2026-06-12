import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function SocialProof() {
  const reviews = [
    {
      name: "Rohit K.",
      category: "Local Resident",
      review: "The Nizami Chicken Biryani is hands down the best in the Tada/Sri City region. Aromatic rice, tender chicken, and consistent taste every week.",
      rating: 5,
      initials: "RK"
    },
    {
      name: "Priya M.",
      category: "Sri City Corporate Partner",
      review: "Perfect option for team lunch boxes. We order tandoori platters and family packs for our office gatherings in Sri City. Quick delivery and hygienic packaging.",
      rating: 5,
      initials: "PM"
    },
    {
      name: "Aarav S.",
      category: "IIT Sri City Student",
      review: "A hot, massive chicken biryani at a highly affordable price. My friends and I hangout here almost every Saturday. Great portions and student-friendly prices!",
      rating: 5,
      initials: "AS"
    },
    {
      name: "Venkatesh R.",
      category: "Family Diner",
      review: "Our default weekend family dinner destination. The dining hall is spacious, clean, and child-friendly. Highly recommend their saffron lassi and desserts.",
      rating: 5,
      initials: "VR"
    },
    {
      name: "Deepa T.",
      category: "Sri City IT Professional",
      review: "Extremely hygienic kitchen and prompt delivery. The food arrives steaming hot in thermal wrapping. A lifesaver for late-night project deliveries.",
      rating: 5,
      initials: "DT"
    },
    {
      name: "Karthik J.",
      category: "Local Food Blogger",
      review: "Absolutely delicious food and gracious staff. The spice level is authentic Nizami Hyderabadi, not just artificial color. A true local landmark!",
      rating: 5,
      initials: "KJ"
    }
  ];

  return (
    <section className="py-10 md:py-24 bg-[#121210] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[10%] left-[-15%] w-[450px] h-[450px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[450px] h-[450px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-2">
            Loved By Our Customers
          </h2>
          <p className="text-xs md:text-sm text-[#E6DFD5]/60 max-w-xl mx-auto mt-2 font-sans font-light">
            Discover verified reviews from local families, college students, and Sri City business professionals.
          </p>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-3 md:mt-5" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
              whileHover={{ 
                y: -5,
                borderColor: "rgba(212, 175, 55, 0.35)",
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.45)"
              }}
              className="glass-card p-5 md:p-8 rounded-xl md:rounded-2xl border border-white/5 relative flex flex-col justify-between text-left group hover:border-[#D4AF37]/25 transition-all duration-300 cursor-default"
            >
              <Quote className="absolute top-6 right-8 w-8 h-8 text-white/[0.015] group-hover:text-[#D4AF37]/5 transition-colors duration-300" />
              
              <div>
                {/* Header Rating & Verification */}
                <div className="flex justify-between items-center mb-4 md:mb-5">
                  <div className="flex space-x-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 md:w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                    ))}
                  </div>
                  <div className="flex items-center space-x-1 text-[9px] md:text-[10px] text-white/40 tracking-wider font-sans uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Verified Review</span>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-xs md:text-sm text-[#E6DFD5]/80 leading-relaxed font-sans font-light tracking-wide italic mb-4 md:mb-6">
                  "{rev.review}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-white/5 pt-3 md:pt-4 flex items-center space-x-2.5 md:space-x-3.5">
                {/* Initials Avatar */}
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold-gradient text-[#0A0A08] font-bold text-[10px] md:text-xs flex items-center justify-center font-sans tracking-wider shadow-sm flex-shrink-0 select-none">
                  {rev.initials}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-sans font-semibold text-[#F9F8F6] tracking-wide">
                    {rev.name}
                  </h4>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold font-sans block mt-0.5">
                    {rev.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Award, Users, Truck } from 'lucide-react';

// Count-up helper component
function CountUp({ value }) {
  const [count, setCount] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    // Extract numerical part and non-numerical suffixes
    const numericMatch = value.match(/[0-9.]+/);
    if (!numericMatch) {
      setCount(value);
      return;
    }

    const numericValue = parseFloat(numericMatch[0]);
    const suffix = value.replace(numericMatch[0], "");
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();
    const isFloat = value.includes('.');

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const current = easeProgress * numericValue;
      
      const formattedNumber = isFloat 
        ? current.toFixed(1) 
        : Math.floor(current).toLocaleString();

      setCount(formattedNumber + suffix);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return <span ref={ref}>{count || "0"}</span>;
}

export default function TrustStrip() {
  const stats = [
    {
      icon: <Star className="w-4 h-4 md:w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />,
      value: "4.8 Rating",
      label: "Google & Customer Reviews"
    },
    {
      icon: <Award className="w-4 h-4 md:w-5 h-5 text-[#D4AF37]" />,
      value: "5000+ Orders",
      label: "Served in Tada"
    },
    {
      icon: <Users className="w-4 h-4 md:w-5 h-5 text-[#D4AF37]" />,
      value: "1000+ Customers",
      label: "Happy & Returning Diners"
    },
    {
      icon: <Truck className="w-4 h-4 md:w-5 h-5 text-[#D4AF37]" />,
      value: "Fast Delivery",
      label: "Serving Tada & Sri City"
    }
  ];

  return (
    <section id="trust" className="relative z-20 py-6 md:py-10 bg-[#0F0F0D] border-y border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.025,
                borderColor: "rgba(212, 175, 55, 0.35)",
                boxShadow: "0 0 20px rgba(212, 175, 55, 0.05)"
              }}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 md:gap-4 p-3.5 md:p-6 rounded-xl md:rounded-2xl bg-white/[0.01] border border-white/[0.03] lg:bg-transparent lg:border-transparent lg:p-4 justify-center lg:justify-start transition-all duration-300 cursor-default"
            >
              <div className="flex-shrink-0 p-2 md:p-3 bg-white/[0.02] border border-white/5 rounded-full group-hover:bg-[#D4AF37]/5 transition-colors duration-300">
                {stat.icon}
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-sm sm:text-lg md:text-xl font-semibold text-[#F9F8F6] tracking-wide font-sans">
                  {/* Count Up Animation applied to value */}
                  <CountUp value={stat.value} />
                </div>
                <div className="text-[9px] sm:text-[10px] md:text-xs text-[#E6DFD5]/60 tracking-widest font-light uppercase font-sans mt-1 md:mt-0.5">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const whatsappUrl = "https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20place%20an%20order%20for%20delivery%20to%20Tada%2FSri%20City.";
  const callUrl = "tel:+919999999999";

  return (
    <>
      {/* Desktop Floating Actions (Fades in on scroll) */}
      <div className={`hidden md:flex flex-col space-y-3 fixed bottom-8 right-8 z-40 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
      }`}>
        {/* Call Button */}
        <a
          href={callUrl}
          className="flex items-center justify-center w-14 h-14 bg-[#1A1A17] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0A0A08] rounded-full border border-white/10 hover:border-[#D4AF37] shadow-2xl transition-all duration-300 hover:scale-110 group relative"
          title="Call Biryani Hub"
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-16 scale-0 group-hover:scale-100 bg-[#121210] text-[#E6DFD5] text-xs px-3 py-1.5 rounded-md border border-[#D4AF37]/30 whitespace-nowrap tracking-wider font-sans transition-all duration-250 uppercase">
            Call Restaurant
          </span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 relative group hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]"
          title="Order on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75"></span>
          <MessageCircle className="w-7 h-7 relative z-10" />
          
          <span className="absolute right-16 scale-0 group-hover:scale-100 bg-[#121210] text-[#E6DFD5] text-xs px-3 py-1.5 rounded-md border border-[#25D366]/30 whitespace-nowrap tracking-wider font-sans transition-all duration-250 uppercase">
            Order via WhatsApp
          </span>
        </a>
      </div>

      {/* Sticky Mobile Bottom Bar (Always visible on mobile) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121210]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex space-x-3 shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
        <a
          href={callUrl}
          className="flex-1 flex items-center justify-center space-x-2 bg-[#1A1A18] border border-white/10 text-[#E6DFD5] py-3 rounded-xl font-sans text-xs tracking-wider uppercase font-semibold active:bg-white/5"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[2] flex items-center justify-center space-x-2 bg-gold-gradient text-[#0A0A08] py-3 rounded-xl font-sans text-xs tracking-wider uppercase font-bold shadow-lg active:scale-98 transition-transform"
        >
          <MessageCircle className="w-5 h-5" />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </>
  );
}

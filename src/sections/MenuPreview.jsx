import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Flame, RefreshCw } from 'lucide-react';
import { getMenuItems, logOrder } from '../firebase';

export default function MenuPreview() {
  const categories = [
    "Signature Biryanis",
    "Chicken Specials",
    "Mutton Specials",
    "Starters",
    "Family Packs",
    "Desserts",
    "Beverages"
  ];

  const [menuItemsList, setMenuItemsList] = useState([]);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [isLoading, setIsLoading] = useState(true);

  // Real-time Database Subscription
  useEffect(() => {
    const unsubscribe = getMenuItems((items) => {
      setMenuItemsList(items);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Group database items dynamically by category
  const menuItems = {};
  categories.forEach(cat => {
    menuItems[cat] = menuItemsList.filter(item => item.category === cat);
  });

  const handleOrderClick = async (item) => {
    // Log analytics order record
    await logOrder([{ ...item, quantity: 1 }], item.price);
    
    // Redirect to WhatsApp
    const text = `Hello Biryani Hub, I would like to order "${item.name}" (₹${item.price}). Please confirm availability.`;
    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="menu" className="py-10 md:py-24 bg-[#121210] relative overflow-hidden">
      <div className="absolute top-[30%] left-[-15%] w-[450px] h-[450px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-[#D4AF37] font-semibold uppercase font-sans">
            Culinary Menu
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-[#F9F8F6] tracking-wide mt-2">
            Explore Our Signature Dishes
          </h2>
          <p className="text-xs md:text-sm text-[#E6DFD5]/60 max-w-xl mx-auto mt-2 font-sans font-light">
            Indulge in our carefully curated menu, featuring authentic Hyderabadi classics, rich starters, and homemade desserts.
          </p>
          <div className="w-16 h-[1.5px] bg-[#D4AF37] mx-auto mt-3 md:mt-5" />
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto pb-2 md:pb-4 mb-8 md:mb-16 justify-start lg:justify-center border-b border-white/5 no-scrollbar space-x-2 md:space-x-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-[10px] sm:text-xs md:text-sm tracking-widest uppercase py-2 md:py-3 px-3 md:px-6 whitespace-nowrap transition-all duration-300 font-sans cursor-pointer ${
                activeTab === cat
                  ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] font-semibold'
                  : 'text-[#E6DFD5]/60 hover:text-[#E6DFD5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Card Display */}
        <div className="max-w-5xl mx-auto overflow-hidden">
          {isLoading ? (
            <div className="h-48 flex items-center justify-center text-[#D4AF37] font-sans text-xs tracking-widest uppercase font-semibold">
              <RefreshCw className="w-5 h-5 animate-spin mr-2" />
              <span>Loading Menu...</span>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8"
              >
                {menuItems[activeTab] && menuItems[activeTab].map((item) => (
                  <div
                    key={item.id}
                    className={`glass-card rounded-xl sm:rounded-2xl overflow-hidden border flex flex-col sm:flex-row transition-all duration-500 group relative ${
                      item.isAvailable 
                        ? 'border-white/5 hover:border-[#D4AF37]/35 hover:shadow-[0_15px_35px_rgba(0,0,0,0.4)]'
                        : 'border-white/[0.02] opacity-50'
                    }`}
                  >
                    {/* Image panel */}
                    <div className="w-full sm:w-[45%] h-44 sm:h-auto relative overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`w-full h-full object-cover transition-transform duration-700 ${
                          item.isAvailable ? 'group-hover:scale-108' : 'filter grayscale'
                        }`}
                        loading="lazy"
                      />
                      
                      {/* Out of Stock Overlay */}
                      {!item.isAvailable && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[1px]">
                          <span className="text-[10px] tracking-widest uppercase font-bold text-[#D4AF37] border border-[#D4AF37]/30 px-3 py-1 bg-[#0A0A08]/90 rounded-md shadow-lg">
                            Out of Stock
                          </span>
                        </div>
                      )}
                      
                      {/* Badge Overlay */}
                      {item.isAvailable && item.badge && (
                        <div className="absolute top-4 left-4 bg-gold-gradient text-[#0A0A08] text-[8px] md:text-[9px] tracking-widest uppercase font-bold py-0.5 md:py-1 px-2.5 md:px-3 rounded-full flex items-center space-x-1 shadow-md border border-[#D4AF37]/20">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{item.badge}</span>
                        </div>
                      )}
                      
                      {/* Spicy Level Indicator (Overlay bottom left) */}
                      {item.isAvailable && item.spicy > 0 && (
                        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center space-x-0.5 border border-white/5">
                          {Array.from({ length: item.spicy }).map((_, i) => (
                            <Flame key={i} className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                          ))}
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent sm:hidden" />
                    </div>

                    {/* Content Panel */}
                    <div className="flex-1 p-4 sm:p-6 md:p-7 flex flex-col justify-between text-left">
                      <div>
                        {/* Dish Title & Price */}
                        <div className="flex justify-between items-start mb-2 md:mb-3 gap-2">
                          <h3 className={`text-base sm:text-lg md:text-2xl font-serif tracking-wide font-semibold transition-colors duration-300 leading-snug ${
                            item.isAvailable ? 'text-[#F9F8F6] group-hover:text-[#D4AF37]' : 'text-white/40'
                          }`}>
                            {item.name}
                          </h3>
                          <span className={`text-sm sm:text-base md:text-xl font-sans font-bold whitespace-nowrap pt-0.5 ${
                            item.isAvailable ? 'text-[#D4AF37]' : 'text-[#D4AF37]/40'
                          }`}>
                            ₹{item.price}
                          </span>
                        </div>
                        <p className={`text-xs sm:text-sm font-sans font-light leading-relaxed mb-4 md:mb-6 ${
                          item.isAvailable ? 'text-[#E6DFD5]/75' : 'text-white/20'
                        }`}>
                          {item.description}
                        </p>
                      </div>

                      {/* WhatsApp Action */}
                      {item.isAvailable ? (
                        <button
                          onClick={() => handleOrderClick(item)}
                          className="w-full sm:w-auto self-start flex items-center justify-center space-x-2 text-[10px] md:text-xs uppercase tracking-widest border border-[#D4AF37]/35 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-gold-gradient hover:text-[#0A0A08] py-2 px-4 md:py-2.5 md:px-5 rounded-full transition-all duration-300 font-semibold shadow-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Order on WhatsApp</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full sm:w-auto self-start flex items-center justify-center space-x-2 text-[10px] md:text-xs uppercase tracking-widest border border-white/5 text-white/20 py-2 px-4 md:py-2.5 md:px-5 rounded-full font-semibold cursor-not-allowed bg-white/[0.01]"
                        >
                          <span>Unavailable</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}

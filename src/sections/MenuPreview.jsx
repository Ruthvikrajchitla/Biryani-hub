import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Flame } from 'lucide-react';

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

  const menuItems = {
    "Signature Biryanis": [
      {
        name: "Nizami Chicken Dum Biryani",
        price: "₹290",
        description: "Classic Hyderabadi cooking style. Aged Basmati rice and tender chicken marinated in spices, slow-steamed over charcoal.",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800",
        badge: "Bestseller",
        spicy: 2
      },
      {
        name: "Zafrani Mutton Dum Biryani",
        price: "₹380",
        description: "Rich premium recipe with tender local mutton slow-cooked in pure Kashmiri saffron-infused steamed Basmati rice.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
        badge: "Chef Special",
        spicy: 2
      },
      {
        name: "Paneer Tikka Dum Biryani",
        price: "₹260",
        description: "Soft clay-oven grilled paneer cubes layered with aromatic spiced masala rice and caramelized onions.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
        badge: "Customer Favorite",
        spicy: 1
      },
      {
        name: "Special Egg Dum Biryani",
        price: "₹220",
        description: "Spiced hard-boiled eggs layered with our signature slow-steamed basmati rice and fresh mint herbs.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
        badge: null,
        spicy: 1
      }
    ],
    "Chicken Specials": [
      {
        name: "Mughlai Chicken Gravy",
        price: "₹280",
        description: "A rich, velvety chicken curry cooked in an onion-cashew paste base and garnished with fresh cream.",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
        badge: "Most Ordered",
        spicy: 1
      },
      {
        name: "Chicken Tikka Masala",
        price: "₹290",
        description: "Smoky tandoori chicken chunks tossed in a spiced, vibrant bell pepper tomato gravy.",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
        badge: "Chef Special",
        spicy: 2
      }
    ],
    "Mutton Specials": [
      {
        name: "Mutton Rogan Josh",
        price: "₹390",
        description: "A traditional Kashmiri mutton curry cooked in aromatics, fennel seed powder, and red chilies.",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
        badge: "Customer Favorite",
        spicy: 2
      },
      {
        name: "Handi Mutton Masala",
        price: "₹410",
        description: "Tender goat mutton cooked in a heavy clay pot with fresh tomatoes, green chilies, and ground spices.",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
        badge: "Most Ordered",
        spicy: 3
      }
    ],
    "Starters": [
      {
        name: "Tandoori Chicken Platter",
        price: "₹360",
        description: "Whole chicken marinated in yogurt and tandoori spices, cooked inside our traditional clay oven until charred.",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
        badge: "Bestseller",
        spicy: 2
      },
      {
        name: "Hariyali Chicken Kebab",
        price: "₹260",
        description: "Boneless chicken breast pieces marinated in coriander, mint, cream, and grilled to soft perfection.",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
        badge: "Customer Favorite",
        spicy: 1
      },
      {
        name: "Achari Paneer Tikka",
        price: "₹240",
        description: "Cottage cheese chunks flavored with pickling spices and mustard oil, grilled in tandoor.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
        badge: null,
        spicy: 1
      }
    ],
    "Family Packs": [
      {
        name: "Royal Chicken Biryani Pack",
        price: "₹650",
        description: "Serves 3-4. Includes heavy double portion of Nizami Chicken Biryani, 1 Starter, Gravy, and 2 desserts.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
        badge: "Bestseller",
        spicy: 2
      },
      {
        name: "Nizami Mutton Feast Pack",
        price: "₹850",
        description: "Serves 3-4. Heavy double portion of Zafrani Mutton Biryani, 1 Chicken Starter, Gravy, and Sweet.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
        badge: "Chef Special",
        spicy: 2
      }
    ],
    "Desserts": [
      {
        name: "Elaneer Payasam",
        price: "₹120",
        description: "A coastal delicacy of tender coconut pulp and milk sweetened with organic cardamom and condensed milk.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
        badge: "Bestseller",
        spicy: 0
      },
      {
        name: "Double Ka Meetha",
        price: "₹100",
        description: "Crispy fried bread slices soaked in saffron sugar syrup and cooked with thick milk reduction.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
        badge: "Chef Special",
        spicy: 0
      }
    ],
    "Beverages": [
      {
        name: "Royal Saffron Lassi",
        price: "₹90",
        description: "Thick hand-churned sweet yogurt beverage infused with genuine saffron threads and nuts.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
        badge: "Customer Favorite",
        spicy: 0
      },
      {
        name: "Mint Lemon Cooler",
        price: "₹70",
        description: "Refreshing cold cooler with freshly squeezed lemon juice, mint sprigs, and soda to digest spices.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
        badge: null,
        spicy: 0
      }
    ]
  };

  const [activeTab, setActiveTab] = useState(categories[0]);

  const getWhatsAppLink = (itemName, itemPrice) => {
    const text = `Hello Biryani Hub, I would like to order "${itemName}" (${itemPrice}). Please confirm availability.`;
    return `https://wa.me/919999999999?text=${encodeURIComponent(text)}`;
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
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8"
            >
              {menuItems[activeTab].map((item) => (
                <div
                  key={item.name}
                  className="glass-card rounded-xl sm:rounded-2xl overflow-hidden border border-white/5 flex flex-col sm:flex-row hover:border-[#D4AF37]/35 transition-all duration-500 hover:shadow-[0_15px_35px_rgba(0,0,0,0.4)] group"
                >
                  {/* Image panel (Increased from 40% to 45%) */}
                  <div className="w-full sm:w-[45%] h-44 sm:h-auto relative overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                    
                    {/* Badge Overlay */}
                    {item.badge && (
                      <div className="absolute top-4 left-4 bg-gold-gradient text-[#0A0A08] text-[8px] md:text-[9px] tracking-widest uppercase font-bold py-0.5 md:py-1 px-2.5 md:px-3 rounded-full flex items-center space-x-1 shadow-md border border-[#D4AF37]/20">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>{item.badge}</span>
                      </div>
                    )}
                    
                    {/* Spicy Level Indicator (Overlay bottom left) */}
                    {item.spicy > 0 && (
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
                      {/* Dish Title & Price (Stronger hierarchy) */}
                      <div className="flex justify-between items-start mb-2 md:mb-3 gap-2">
                        <h3 className="text-base sm:text-lg md:text-2xl font-serif text-[#F9F8F6] tracking-wide font-semibold group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm sm:text-base md:text-xl font-sans font-bold text-[#D4AF37] whitespace-nowrap pt-0.5">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#E6DFD5]/75 font-sans font-light leading-relaxed mb-4 md:mb-6">
                        {item.description}
                      </p>
                    </div>

                    {/* WhatsApp Action */}
                    <a
                      href={getWhatsAppLink(item.name, item.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto self-start flex items-center justify-center space-x-2 text-[10px] md:text-xs uppercase tracking-widest border border-[#D4AF37]/35 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-gold-gradient hover:text-[#0A0A08] py-2 px-4 md:py-2.5 md:px-5 rounded-full transition-all duration-300 font-semibold shadow-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Process', href: '#process' },
    { name: 'Menu', href: '#menu' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Community', href: '#community' },
    { name: 'Location', href: '#location' },
  ];

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-nav py-3 md:py-4 shadow-lg' : 'bg-transparent py-4 md:py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex flex-col group">
          <span className="text-xl md:text-2xl font-semibold tracking-[0.15em] text-[#F9F8F6] font-serif group-hover:text-[#D4AF37] transition-colors duration-300">
            BIRYANI HUB
          </span>
          <span className="text-[8px] md:text-[10px] tracking-[0.25em] md:tracking-[0.3em] text-[#D4AF37] -mt-1 font-sans font-medium uppercase">
            by food fusion
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScrollTo(link.href)}
              className="text-sm tracking-widest uppercase text-[#E6DFD5] hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer font-sans"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="tel:+919999999999"
            className="flex items-center space-x-2 text-sm uppercase tracking-widest text-[#E6DFD5] hover:text-[#D4AF37] transition-all duration-300 px-4 py-2 border border-white/10 rounded-full hover:border-[#D4AF37]/50"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
          <a
            href="https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-sm uppercase tracking-widest bg-gold-gradient text-[#0A0A08] font-semibold px-6 py-2.5 rounded-full hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Online</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#E6DFD5] hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`md:hidden fixed inset-0 bg-[#0A0A08]/98 backdrop-blur-lg z-40 transition-transform duration-500 flex flex-col justify-center items-center space-y-8 px-6 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`} style={{ 
        top: isScrolled ? '56px' : '64px', 
        height: isScrolled ? 'calc(100vh - 56px)' : 'calc(100vh - 64px)' 
      }}>
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => handleScrollTo(link.href)}
            className="text-xl tracking-widest uppercase text-[#E6DFD5] hover:text-[#D4AF37] transition-colors duration-300 font-serif"
          >
            {link.name}
          </button>
        ))}

        <div className="flex flex-col w-full max-w-xs space-y-4 pt-6">
          <a
            href="tel:+919999999999"
            className="flex items-center justify-center space-x-2 text-sm uppercase tracking-widest text-[#E6DFD5] py-3.5 border border-white/10 rounded-full"
          >
            <Phone className="w-4 h-4" />
            <span>Call +91 99999 99999</span>
          </a>
          <a
            href="https://wa.me/919999999999?text=Hello%20Biryani%20Hub%2C%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 text-sm uppercase tracking-widest bg-gold-gradient text-[#0A0A08] font-bold py-3.5 rounded-full shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

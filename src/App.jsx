import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FloatingActions from './components/FloatingActions';
import Hero from './sections/Hero';
import TrustStrip from './sections/TrustStrip';
import ArtOfBiryani from './sections/ArtOfBiryani';
import WhyChooseUs from './sections/WhyChooseUs';
import MenuPreview from './sections/MenuPreview';
import Community from './sections/Community';
import SocialProof from './sections/SocialProof';
import Ordering from './sections/Ordering';
import Location from './sections/Location';
import Footer from './sections/Footer';
import AdminConsole from './sections/AdminConsole';

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(window.location.hash === '#admin');

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A08] text-[#E6DFD5] overflow-x-hidden selection:bg-[#D4AF37] selection:text-[#0A0A08]">
      {isAdminRoute ? (
        <AdminConsole />
      ) : (
        <>
          {/* Floating Action Buttons (WhatsApp & Calls) */}
          <FloatingActions />

          {/* Premium Sticky Navigation Bar */}
          <Navbar />

          {/* Full-Screen Cinematic Hero */}
          <Hero />

          {/* Google Ratings & Local Trust Bar */}
          <TrustStrip />

          {/* Why Customers Choose Us (Our Commitments) */}
          <WhyChooseUs />

          {/* Menu Section */}
          <MenuPreview />

          {/* Social Proof (Client Testimonials) */}
          <SocialProof />

          {/* The Art of Authentic Dum Cooking Timeline (Culinary Journey) */}
          <ArtOfBiryani />

          {/* Community Section */}
          <Community />

          {/* How to Order: WhatsApp Ordering & Delivery Info */}
          <Ordering />

          {/* Location Section */}
          <Location />

          {/* Final CTA & Footer */}
          <Footer />
        </>
      )}
    </div>
  );
}

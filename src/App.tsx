/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import PromoBanner from './components/PromoBanner';
import ProductSection from './components/ProductSection';
import ComboSection from './components/ComboSection';
import HowToBuy from './components/HowToBuy';
import AboutSection from './components/AboutSection';
import CallToAction from './components/CallToAction';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import WhatsAppBubble from './components/WhatsAppBubble';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-red-600 selection:text-white scroll-smooth overflow-x-hidden" id="app-root">
      
      {/* 1. Navbar Header */}
      <Header />

      {/* Main Content Body Container */}
      <main className="flex-grow">
        
        {/* 2. Hero Presentation section */}
        <Hero />

        {/* 3. Scrolling text Highlight Banner (Faixa de Destaque) */}
        <PromoBanner />

        {/* 4. Filterable Products Grid & Categories Section */}
        <ProductSection />

        {/* 5. Special Combo / Economic Kits Section */}
        <ComboSection />

        {/* 6. Step by step Order Guide (Como comprar) */}
        <HowToBuy />

        {/* 7. About/Narrative Story Section (Sobre o mercado) */}
        <AboutSection />

        {/* 8. Large WhatsApp Conversion CTA Section */}
        <CallToAction />

        {/* 9. Map, Address and Hours Details (Horário e Localização) */}
        <LocationSection />

      </main>

      {/* 10. Footer Quick Navigation Block */}
      <Footer />

      {/* 11. Sticky WhatsApp bubble in bottom-right anchor */}
      <WhatsAppBubble />

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Phone, Menu, X, Tag } from 'lucide-react';
import { MARKET_CONFIG, getWhatsappLink } from '../types';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Ofertas', href: '#ofertas' },
    { name: 'Como comprar', href: '#como-comprar' },
    { name: 'Combos', href: '#combos' },
    { name: 'Quem somos', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleWhatsappClick = () => {
    const textMsg = "Olá! Vi as ofertas do Super Baratinho e gostaria de saber quais produtos estão disponíveis hoje.";
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-white shadow-lg border-b-4 border-secondary font-sans" id="header">
      {/* Top Banner Accent */}
      <div className="hidden sm:flex bg-dark/80 text-secondary py-1.5 px-4 text-center text-xs font-semibold tracking-wide items-center justify-center gap-1.5 border-b border-primary/20">
        <Tag className="w-3.5 h-3.5 animate-pulse" />
        <span>O MERCADINHO MAIS BARATO DA REGIÃO! ECONOMIA DE VERDADE TODO DIA.</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Small Badge */}
          <div className="flex items-center gap-3">
            <a href="#inicio" className="flex flex-col">
              <span className="font-display text-2.5xl sm:text-3xl font-black tracking-tight text-white leading-none flex items-center gap-1">
                SUPER <span className="bg-secondary text-dark px-1.5 py-0.5 rounded italic">BARATINHO</span>
              </span>
              <span className="text-[11px] font-bold uppercase bg-secondary text-dark px-1.5 py-0.5 rounded mt-1.5 leading-none tracking-wider w-fit flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></span>
                OFERTAS DO BAIRRO
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 uppercase font-bold text-xs tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:text-secondary transition-colors duration-150 py-2 border-b-2 border-transparent hover:border-secondary"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden sm:flex items-center">
            <button
              onClick={handleWhatsappClick}
              className="bg-white hover:bg-secondary text-primary hover:text-dark font-black py-2.5 px-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-150 flex items-center gap-2 text-sm uppercase tracking-wider active:scale-95"
              id="header-cta-btn"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Pedir pelo WhatsApp</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Quick Mobile Whatsapp Call */}
            <button
              onClick={handleWhatsappClick}
              className="bg-secondary p-2.5 rounded-lg text-dark hover:bg-white"
              aria-label="Pedir pelo WhatsApp"
            >
              <Phone className="w-5 h-5 fill-current" />
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white hover:text-secondary focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6.5 h-6.5" /> : <Menu className="w-6.5 h-6.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary-dark bg-red-800 border-t border-red-700">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-sm font-black uppercase tracking-wider text-white hover:bg-red-900 hover:text-secondary transition-colors"
                id={`mobile-nav-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 px-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleWhatsappClick();
                }}
                className="w-full bg-white text-primary hover:text-dark hover:bg-secondary font-black py-3 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 uppercase tracking-wide text-xs"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Pedir pelo WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

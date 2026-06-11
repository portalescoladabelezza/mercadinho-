/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Instagram, Facebook, ArrowUp, ShoppingBasket } from 'lucide-react';
import { MARKET_CONFIG, getWhatsappLink } from '../types';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsappClick = () => {
    const textMsg = "Olá! Vi as ofertas do Super Baratinho e gostaria de saber quais produtos estão disponíveis hoje.";
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 font-sans border-t-4 border-primary">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Store Intro */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-1">
              <span className="font-display text-2.5xl font-black tracking-tight text-white leading-none">
                SUPER <span className="bg-secondary text-dark px-1.5 py-0.5 rounded italic">BARATINHO</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-semibold">
              Ofertas populares, hortifruti fresquinho, mercado, mercearia, bebidas geladas, produtos de limpeza e atendimento premium direto pelo WhatsApp. Economia real perto de você!
            </p>

            {/* Local social handles buttons */}
            <div className="flex gap-2.5 pt-2">
              <a 
                href={`https://instagram.com/${MARKET_CONFIG.instagramHandle}`}
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-pink-500 hover:border-pink-500 hover:bg-slate-800 transition-colors"
                id="footer-social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a 
                href={`https://facebook.com/${MARKET_CONFIG.facebookHandle}`}
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500 hover:bg-slate-800 transition-colors"
                id="footer-social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <button 
                onClick={handleWhatsappClick}
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-green-500 hover:border-green-500 hover:bg-slate-800 transition-colors cursor-pointer"
                id="footer-social-whatsapp"
              >
                <Phone className="w-4.5 h-4.5 fill-current" />
              </button>
            </div>
          </div>

          {/* Column 2: Navigation column Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-display border-b border-white/15 pb-1">Navegação</h4>
            <div className="grid grid-cols-1 gap-2.5 text-sm uppercase tracking-wider font-bold">
              <a href="#inicio" className="text-slate-400 hover:text-secondary transition-colors">Início</a>
              <a href="#ofertas" className="text-slate-400 hover:text-secondary transition-colors">Ofertas em Destaque</a>
              <a href="#como-comprar" className="text-slate-400 hover:text-secondary transition-colors">Como comprar</a>
              <a href="#combos" className="text-slate-400 hover:text-secondary transition-colors">Combos de economia</a>
              <a href="#sobre" className="text-slate-400 hover:text-secondary transition-colors">Quem Somos</a>
              <a href="#contato" className="text-slate-400 hover:text-secondary transition-colors">Funcionamento</a>
            </div>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-display border-b border-white/15 pb-1">Fale Conosco</h4>
            <div className="text-sm space-y-2.5 text-slate-400 font-semibold">
              <p className="flex items-start gap-1.5">
                <span className="font-bold text-white uppercase text-[11px]">Endereço:</span> 
                <span>{MARKET_CONFIG.address}, {MARKET_CONFIG.city}</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="font-bold text-white uppercase text-[11px]">WhatsApp:</span>
                <span className="text-green-400 font-extrabold hover:underline cursor-pointer" onClick={handleWhatsappClick}>(21) 96906-0505</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="font-bold text-white uppercase text-[11px]">Horário:</span>
                <span>Seg a Sáb: 8h às 20h / Dom: 8h às 13h</span>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Footer section */}
      <div className="bg-slate-900 border-t border-slate-800/80 text-xs text-slate-500 py-6 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Slogan */}
          <div className="text-center sm:text-left">
            <p>© {currentYear} {MARKET_CONFIG.name}. Todos os direitos reservados.</p>
            <p className="mt-1 text-slate-600">Fotos ilustrativas de encarte • Ofertas válidas enquanto durarem os nossos estoques.</p>
          </div>

          {/* Scroll to top button */}
          <div>
            <button
              onClick={scrollToTop}
              className="bg-slate-850 hover:bg-slate-800 border border-slate-700/80 p-2.5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Voltar ao Topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}

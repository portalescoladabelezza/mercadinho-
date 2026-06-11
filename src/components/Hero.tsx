/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, MessageSquareCode, Percent, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsappLink } from '../types';

export default function Hero() {
  const handlePedirAgora = () => {
    const textMsg = "Olá! Vi as ofertas do Super Baratinho e gostaria de fazer um pedido agora!";
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary to-amber-400 text-dark font-sans py-12 md:py-20 lg:py-24" id="inicio">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(225,29,72,0.12),transparent_60%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(26,26,26,0.08),transparent_60%)]"></div>
      
      {/* Visual decorative grids */}
      <div className="absolute opacity-5 top-0 left-0 right-0 bottom-0 pointer-events-none bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      {/* Embedded visual emoji icon as mentioned in the template */}
      <div className="absolute right-10 bottom-4 font-black opacity-10 text-[180px] select-none pointer-events-none hidden xl:block">
        🛒
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
        
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 self-center lg:self-start bg-dark text-white text-xs md:text-sm font-black px-4 py-1.5 rounded-full uppercase tracking-wider mb-6 shadow-md border-2 border-white animate-bounce"
          >
            <Percent className="w-4 h-4 text-secondary fill-current" />
            <span>Preço Baixo e Qualidade de Verdade</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-dark"
          >
            Ofertas baratinhas para <br />
            <span className="text-secondary bg-primary px-3 py-1 rounded inline-block transform -rotate-1 shadow-lg mt-1 border-2 border-white">
              Economizar
            </span> <br className="hidden sm:inline" />
            no dia a dia.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-dark font-bold text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Produtos de mercado, hortifruti, limpeza, bebidas e utilidades com preços populares. Veja as ofertas e fale direto pelo WhatsApp.
          </motion.p>

          {/* Core Highlights */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center lg:justify-start gap-y-3 gap-x-6 text-sm text-dark bg-white/40 border border-amber-300 p-4 rounded-xl max-w-lg font-bold"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
              <span>Hortifruti Fresquinho</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
              <span>Pedidos Rápidos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
              <span>Preços Imbatíveis</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a 
              href="#ofertas"
              className="w-full sm:w-auto bg-primary hover:bg-rose-700 text-white font-extrabold text-center py-4 px-8 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 text-base border-b-4 border-rose-900 uppercase tracking-wide"
              id="hero-view-offers-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Ver ofertas</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </a>

            <button 
              onClick={handlePedirAgora}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-extrabold text-center py-4 px-8 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 text-base border-b-4 border-green-800 uppercase tracking-wide"
              id="hero-order-now-btn"
            >
              <MessageSquareCode className="w-5 h-5 fill-current" />
              <span>Pedir agora</span>
            </button>
          </motion.div>
        </div>

        {/* Right column: Image Showcase & Promo Cards */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-sm sm:max-w-md bg-gradient-to-br from-primary to-rose-700 rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-white"
          >
            {/* Stamp decoration */}
            <div className="absolute -top-6 -right-6 z-20 bg-secondary text-dark rounded-full w-20 h-20 flex flex-col justify-center items-center font-display font-black text-center shadow-lg border-2 border-primary transform rotate-12 animate-pulse leading-none">
              <span className="text-[10px] uppercase font-black">Economia</span>
              <span className="text-xl">100%</span>
              <span className="text-[10px] uppercase font-black">Garantida</span>
            </div>

            {/* Base Image Container */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-inner bg-slate-800 border-2 border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                alt="Encarte Super Baratinho" 
                className="w-full h-full object-cover select-none scale-105 hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
              
              {/* Image banner title */}
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="bg-secondary text-dark text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">Sacola Cheia</span>
                <h3 className="text-white font-extrabold text-sm sm:text-base leading-tight mt-1">Hortifruti fresquinho e mercearia de qualidade!</h3>
              </div>
            </div>

            {/* Flyer Items Highlights inside the block */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between bg-secondary text-dark p-3 rounded-xl border border-white shadow-md">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-primary text-white rounded font-extrabold text-xs">Arroz 5kg</div>
                  <span className="text-sm font-bold max-w-[120px] truncate">Arroz Nobre Tipo 1</span>
                </div>
                <div className="text-right leading-none">
                  <span className="text-[10px] line-through text-slate-700 block">De R$ 32,90</span>
                  <span className="text-base font-black text-primary">R$ 27,99</span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-white text-dark p-3 rounded-xl border border-slate-100 shadow-md">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-green-600 text-white rounded font-extrabold text-xs">Banana Prata</div>
                  <span className="text-sm font-bold">Preço do kg</span>
                </div>
                <div className="text-right leading-none">
                  <span className="text-[10px] line-through text-slate-400 block">De R$ 6,99</span>
                  <span className="text-base font-black text-green-600">R$ 4,99</span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-white/10 text-white p-2.5 rounded-xl border border-white/20">
                <span className="text-xs font-bold text-center w-full uppercase tracking-wider flex items-center justify-center gap-1.5 text-secondary">
                  <Sparkles className="w-3.5 h-3.5 fill-current text-secondary animate-spin" />
                  CONFIRA AS NOVAS OFERTAS DIÁRIAS ABAIXO!
                </span>
              </div>
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

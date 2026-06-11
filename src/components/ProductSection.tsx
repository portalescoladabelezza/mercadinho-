/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Phone, CheckCircle, Flame, Sparkles, Star, Zap, ShoppingBag } from 'lucide-react';
import { PRODUCTS, CATEGORIES, getWhatsappLink } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  // Filter products based on selected tab
  const filteredProducts = selectedCategory === "Todos"
    ? PRODUCTS
    : selectedCategory === "Promoções"
      ? PRODUCTS.filter(p => p.badge === "Oferta" || p.badge === "Baratinho" || p.oldPrice !== undefined)
      : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleProductOrder = (productName: string) => {
    const textMsg = `Olá! Tenho interesse no produto ${productName} que vi no site do Super Baratinho. Ainda está disponível?`;
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  // Helper to render category icons
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "Todos": return <ShoppingBag className="w-4 h-4" />;
      case "Alimentos": return <Flame className="w-4 h-4 text-emerald-500" />;
      case "Hortifruti": return <Sparkles className="w-4 h-4 text-orange-500" />;
      case "Limpeza": return <Zap className="w-4 h-4 text-blue-500" />;
      case "Bebidas": return <Star className="w-4 h-4 text-indigo-500" />;
      case "Higiene": return <CheckCircle className="w-4 h-4 text-pink-500" />;
      case "Utilidades": return <Sparkles className="w-4 h-4 text-purple-500" />;
      case "Promoções": return <Flame className="w-4 h-4 text-primary animate-pulse" />;
      default: return <ShoppingBag className="w-4 h-4" />;
    }
  };

  // Badge styles
  const getBadgeStyle = (badge: string) => {
    switch(badge) {
      case "Oferta": return "bg-primary text-white border-rose-400";
      case "Baratinho": return "bg-secondary text-dark border-amber-300";
      case "Mais vendido": return "bg-blue-600 text-white border-blue-400";
      case "Leve hoje": return "bg-green-600 text-white border-green-400";
      default: return "bg-dark text-white";
    }
  };

  return (
    <section className="bg-slate-50 py-16 px-4 md:px-6 lg:px-8 font-sans" id="ofertas">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-primary font-black text-xs uppercase tracking-widest block mb-2">Compre sem sair de casa</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark tracking-tight leading-none uppercase">
            Ofertas em destaque
          </h2>
          <p className="mt-3 text-slate-650 text-base font-medium">
            Confira produtos selecionados com preço especial. É preço baixo de verdade, direto do bairro para sua mesa.
          </p>
        </div>

        {/* Category Filters */}
        <div id="categorias" className="mb-12">
          <p className="text-center font-bold text-dark/80 mb-4 text-sm flex items-center justify-center gap-1.5 uppercase tracking-wide">
            <span>Filtre as ofertas por setor:</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-4xl mx-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-3 sm:px-4.5 rounded-lg font-black uppercase text-xs tracking-wider transition-all flex items-center gap-1.5 border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white scale-105 shadow-md border-rose-750 ring-2 ring-rose-400'
                    : 'bg-white text-dark border-slate-250 hover:bg-slate-100 hover:text-primary shadow-xs'
                }`}
                id={`cat-btn-${cat.toLowerCase().replace('ç', 'c').replace('õ', 'o')}`}
              >
                {getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="relative">
          <AnimatePresence mode="popLayout">
            <motion.div 
              layout
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
              id="ofertas-grid"
            >
              {filteredProducts.map((p) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={p.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border-2 border-slate-250 transition-all flex flex-col relative"
                  id={`product-card-${p.id}`}
                >
                  
                  {/* Image & Custom badges */}
                  <div className="relative aspect-square overflow-hidden bg-slate-100 group">
                    <img 
                      src={p.imageUrl} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Sector Tag bottom-right */}
                    <span className="absolute bottom-2 right-2 bg-dark/80 border border-slate-700 text-slate-100 font-semibold text-[10px] px-2 py-0.5 rounded-md uppercase backdrop-blur-xs">
                      {p.category}
                    </span>

                    {/* Flyer Style Main Badge top-left */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                      <span className={`text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg border uppercase shadow-md tracking-wider flex items-center gap-1 ${getBadgeStyle(p.badge)}`}>
                        <Sparkles className="w-3 h-3 fill-current shrink-0" />
                        <span>{p.badge}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name */}
                      <h3 className="font-sans text-sm sm:text-base font-extrabold text-dark group-hover:text-primary transition-colors line-clamp-2 leading-tight uppercase">
                        {p.name}
                      </h3>
                      
                      {/* Price Section */}
                      <div className="mt-3 mb-2 flex flex-col justify-end min-h-[48px]">
                        {p.oldPrice && (
                          <span className="text-xs text-slate-400 line-through leading-none block">
                            De R$ {p.oldPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        )}
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-xs font-bold text-primary uppercase">Por</span>
                          <span className="text-xl sm:text-[22px] font-black text-primary tracking-tight leading-none">
                            R$ {p.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* CTA Button - Full width, bold */}
                    <button
                      onClick={() => handleProductOrder(p.name)}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-3 px-2 rounded-lg text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all outline-none border-b-4 border-green-800 hover:border-green-900 shadow-md active:scale-95 cursor-pointer select-none"
                      id={`product-order-btn-${p.id}`}
                    >
                      <Phone className="w-4 h-4 fill-current shrink-0" />
                      <span className="truncate">Pedir pelo WhatsApp</span>
                    </button>
                    
                  </div>

                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              Nenhum produto em destaque nesta categoria no momento. Por favor selecione outra categoria ou nos pergunte no WhatsApp!
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

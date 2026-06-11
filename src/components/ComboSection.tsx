/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Gift, Phone, Sparkles } from 'lucide-react';
import { COMBOS, getWhatsappLink } from '../types';

export default function ComboSection() {
  const handleComboOrder = (comboName: string) => {
    const textMsg = `Olá! Gostaria de pedir o ${comboName} que vi no site do Super Baratinho. Está disponível?`;
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  return (
    <section className="bg-slate-900 text-white py-16 px-4 md:px-6 lg:px-8 font-sans relative overflow-hidden" id="combos">
      {/* Decorative accent background gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-secondary text-dark text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Gift className="w-3.5 h-3.5 fill-current" />
            <span>Mais por menos</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight leading-none">
            Combos de economia
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Opções práticas para comprar mais gastando menos. Perfeito para a semana render e sobrar dinheiro!
          </p>
        </div>

        {/* Combo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto" id="combos-grid">
          {COMBOS.map((combo) => (
            <div 
              key={combo.id}
              className="bg-slate-800 rounded-3xl overflow-hidden border-2 border-slate-700/80 hover:border-secondary p-5 flex flex-col justify-between shadow-lg transition-all duration-300 group hover:-translate-y-1.5"
              id={`combo-card-${combo.id}`}
            >
              
              <div>
                {/* Image layout */}
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner bg-slate-700 mb-5 border border-slate-700">
                  <img 
                    src={combo.imageUrl} 
                    alt={combo.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                  
                  {/* Badge */}
                  <span className="absolute top-3 left-3 bg-primary border border-rose-400 text-white font-black text-[10px] sm:text-xs py-1 px-2.5 rounded-lg uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-current animate-spin" />
                    <span>Kit Especial</span>
                  </span>
                </div>

                {/* Name */}
                <h3 className="font-display text-xl font-bold text-secondary leading-tight uppercase">
                  {combo.name}
                </h3>

                {/* Description / Content List */}
                <p className="text-slate-300 text-sm mt-2 leading-relaxed min-h-[44px]">
                  {combo.description}
                </p>

                {/* Divider */}
                <div className="h-px bg-slate-700/60 my-4"></div>
              </div>

              {/* Price and Action Grid */}
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-xs font-semibold text-slate-400 uppercase">Preço Fechado</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-bold text-secondary">R$</span>
                    <span className="text-3xl font-black text-secondary tracking-tight">
                      {combo.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Button */}
                <button
                  onClick={() => handleComboOrder(combo.name)}
                  className="w-full bg-secondary hover:bg-amber-450 text-dark font-black py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all outline-none border-b-4 border-amber-600 hover:border-amber-700 active:scale-95 cursor-pointer shadow-md text-xs uppercase tracking-wider font-display"
                  id={`combo-order-btn-${combo.id}`}
                >
                  <Phone className="w-4 h-4 fill-current shrink-0" />
                  <span>Pedir kit</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

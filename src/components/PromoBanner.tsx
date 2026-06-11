/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingCart, HeartHandshake, CheckCircle2 } from 'lucide-react';

export default function PromoBanner() {
  const items = [
    "Ofertas da semana",
    "Hortifruti fresquinho",
    "Alimentos básicos",
    "Limpeza pesada",
    "Bebidas geladas",
    "Higiene e cuidado",
    "Pedido pelo WhatsApp",
    "Preço baixo de verdade",
  ];

  return (
    <div className="bg-secondary text-dark overflow-hidden py-3 font-sans border-y-4 border-primary shadow-md">
      <div className="relative w-full flex overflow-x-hidden">
        {/* Banner track with loop */}
        <div className="animate-marquee whitespace-nowrap flex items-center gap-10 text-sm md:text-base font-black uppercase tracking-wider select-none">
          {Array(4).fill(items).flat().map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 shrink-0">
              {idx % 3 === 0 ? (
                <ShoppingCart className="w-4 h-4 text-primary shrink-0" />
              ) : idx % 3 === 1 ? (
                <HeartHandshake className="w-4 h-4 text-primary shrink-0" />
              ) : (
                <CheckCircle2 className="w-4.5 h-4.5 text-green-700 shrink-0" />
              )}
              <span>{item}</span>
              <span className="text-primary font-extrabold ml-1">★</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Adding custom animations in style tags since Tailwind CSS is imported as css */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}

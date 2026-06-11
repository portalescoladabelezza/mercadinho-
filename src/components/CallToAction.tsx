/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, CheckCircle, Smartphone } from 'lucide-react';
import { getWhatsappLink } from '../types';

export default function CallToAction() {
  const handleWhatsappClick = () => {
    const textMsg = "Olá! Vi as ofertas do Super Baratinho e gostaria de saber quais produtos estão disponíveis hoje.";
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  return (
    <section className="bg-primary text-white py-14 px-4 md:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* Visual background badges */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,rgba(250,204,21,0.3),transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Visual elements */}
        <div className="inline-flex p-3 bg-secondary rounded-2xl text-dark shadow-md mb-5 animate-pulse">
          <Smartphone className="w-8 h-8 font-bold" />
        </div>

        {/* Title */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-none text-secondary">
          Quer aproveitar as ofertas?
        </h2>

        {/* Text */}
        <p className="mt-4 text-slate-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-semibold">
          Fale agora pelo WhatsApp e consulte disponibilidade de estoque, formas de pagamento convenientes, retirada rápida no local ou entrega na sua região.
        </p>

        {/* Big Action button */}
        <div className="mt-8">
          <button
            onClick={handleWhatsappClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-black text-lg py-4.5 px-10 rounded-xl transition-all shadow-xl active:scale-95 border-b-4 border-green-800 hover:border-green-900 cursor-pointer select-none"
            id="global-cta-whatsapp-btn"
          >
            <Phone className="w-5.5 h-5.5 fill-current shrink-0 animate-bounce" />
            <span>Pedir pelo WhatsApp</span>
          </button>
        </div>

        {/* Small Trust badging */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-secondary">
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 shrink-0 text-white fill-primary" /> Sem taxas de app
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 shrink-0 text-white fill-primary" /> Preços de encarte real
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 shrink-0 text-white fill-primary" /> Atendimento ágil de verdade
          </span>
        </div>

      </div>
    </section>
  );
}

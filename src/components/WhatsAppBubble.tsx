/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone } from 'lucide-react';
import { getWhatsappLink } from '../types';

export default function WhatsAppBubble() {
  const handleWhatsappClick = () => {
    const textMsg = "Olá! Vi as ofertas do Super Baratinho e gostaria de saber quais produtos estão disponíveis hoje.";
    window.open(getWhatsappLink(textMsg), '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 group font-sans">
      
      {/* Decorative pulse glow */}
      <span className="absolute inset-0 rounded-full bg-green-500/45 animate-ping opacity-75"></span>
      
      {/* Tooltip text on hover on desktop */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-800 text-white font-bold text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none select-none">
        Fale Conosco no WhatsApp!
      </div>

      <button
        onClick={handleWhatsappClick}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white relative cursor-pointer outline-none"
        aria-label="Fazer Pedido pelo WhatsApp"
        id="floating-whatsapp-bubble"
      >
        <Phone className="w-7 h-7 fill-current shrink-0" />
      </button>

    </div>
  );
}

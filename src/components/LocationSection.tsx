/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Clock, Truck, Navigation, ExternalLink } from 'lucide-react';
import { MARKET_CONFIG } from '../types';

export default function LocationSection() {
  const handleMapRedirect = () => {
    window.open(MARKET_CONFIG.googleMapsUrl, '_blank');
  };

  return (
    <section className="bg-white py-16 px-4 md:px-6 lg:px-8 font-sans" id="contato">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Business Info Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-primary font-black text-xs uppercase tracking-widest block mb-1">Venha nos Visitar</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark uppercase tracking-tight leading-none mb-4">
                Horário e localização
              </h2>
              <p className="text-slate-650 text-base font-semibold leading-relaxed mb-8">
                Estamos localizados em uma área central de fácil acesso em Nova Iguaçu. Venha conferir as ofertas de perto ou faça sua encomenda para retirada no local com total segurança.
              </p>
            </div>

            {/* Visual breakdown details of business parameters */}
            <div className="space-y-4 flex-1">
              {/* Address card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border-2 border-slate-250">
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-primary shrink-0 self-start">
                  <MapPin className="w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h3 className="font-black text-dark text-sm uppercase">Nosso Endereço</h3>
                  <p className="text-slate-650 text-sm mt-1 font-semibold">{MARKET_CONFIG.address}</p>
                  <p className="text-slate-650 text-sm font-bold">{MARKET_CONFIG.city}</p>
                </div>
              </div>

              {/* Working Hours card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border-2 border-slate-250">
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 shrink-0 self-start">
                  <Clock className="w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h3 className="font-black text-dark text-sm uppercase">Horário de Funcionamento</h3>
                  <p className="text-slate-650 text-sm mt-1.5 flex justify-between gap-6 font-semibold">
                    <span className="font-bold text-dark uppercase text-[11px]">Segunda a Sábado:</span>
                    <span>{MARKET_CONFIG.hoursSegSab}</span>
                  </p>
                  <p className="text-slate-650 text-sm mt-1 flex justify-between gap-6 font-semibold">
                    <span className="font-bold text-dark uppercase text-[11px]">Domingo:</span>
                    <span>{MARKET_CONFIG.hoursDom}</span>
                  </p>
                </div>
              </div>

              {/* Delivery info card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border-2 border-slate-250">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 shrink-0 self-start">
                  <Truck className="w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h3 className="font-black text-dark text-sm uppercase">Forma de Consumo</h3>
                  <p className="text-slate-650 text-sm mt-1 font-semibold">{MARKET_CONFIG.deliveryTerms}</p>
                  <p className="text-slate-450 text-xs mt-1 font-medium">(Sujeito a taxa de entrega sob consulta via WhatsApp)</p>
                </div>
              </div>
            </div>

            {/* Directions Action Button */}
            <div className="mt-8">
              <button
                onClick={handleMapRedirect}
                className="w-full bg-dark hover:bg-zinc-800 text-white font-black py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 text-xs uppercase tracking-wider border-b-4 border-slate-900 cursor-pointer select-none"
                id="maps-get-directions-btn"
              >
                <Navigation className="w-5 h-5 shrink-0" />
                <span>Como chegar</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column: Fake Styled High Quality Maps Static Showcase and overlay */}
          <div className="lg:col-span-6 min-h-[350px] lg:min-h-full rounded-3xl overflow-hidden relative border-4 border-slate-100 shadow-lg flex flex-col justify-end bg-slate-100">
            {/* Realistically styled map image overlay representing Centro of Nova Iguaçu */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
              alt="Mapa do Centro de Nova Iguaçu" 
              className="absolute inset-0 w-full h-full object-cover brightness-95 opacity-85 selection:bg-transparent"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient for visual contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none"></div>

            {/* Pin indicator on the graphic center */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none z-10 animate-bounce">
              <div className="bg-primary text-white p-3 rounded-full shadow-xl border-2 border-white ring-4 ring-rose-600/30">
                <MapPin className="w-8 h-8 fill-rose-200" />
              </div>
              <div className="bg-secondary text-dark text-xs font-black px-3 py-1 rounded-lg shadow-lg mt-2 border border-slate-900 uppercase">
                {MARKET_CONFIG.name}
              </div>
            </div>

            {/* Card Overlay over map */}
            <div className="relative p-6 sm:p-8 m-4 sm:m-6 bg-slate-900/95 text-white rounded-2xl border border-slate-800 backdrop-blur-md">
              <h3 className="font-display text-lg font-bold text-secondary">Nova Iguaçu — RJ</h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">Nossa mercearia fica no coração do Centro. Atendemos toda a vizinhança com os melhores prazos e capricho.</p>
              
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Rua Exemplo, 123</span>
                <span className="text-green-400 font-bold">● Aberto Hoje</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

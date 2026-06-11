/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, MessageSquareCode, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

export default function HowToBuy() {
  const steps = [
    {
      num: "01",
      title: "Escolha os produtos",
      desc: "Veja as ofertas disponíveis no site e clique no botão de WhatsApp do produto desejado.",
      icon: <ShoppingBag className="w-6 h-6 text-primary" />
    },
    {
      num: "02",
      title: "Clique no WhatsApp",
      desc: "O sistema abrirá uma conversa automática no seu celular ou computador já com o produto escolhido escrito na mensagem.",
      icon: <MessageSquareCode className="w-6 h-6 text-green-600" />
    },
    {
      num: "03",
      title: "Confirme estoque",
      desc: "Nossa equipe irá confirmar o preço, a disponibilidade de estoque e a forma de pagamento de maneira instantânea.",
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />
    },
    {
      num: "04",
      title: "Retire ou receba",
      desc: "Combine a opções de retirada no local física ou entrega diretamente na sua região com nossos atendentes.",
      icon: <MapPin className="w-6 h-6 text-purple-600" />
    }
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-6 lg:px-8 font-sans relative" id="como-comprar">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-black text-xs uppercase tracking-widest block mb-2">Simples, prático e rápido</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark uppercase tracking-tight leading-none">
            Como comprar pelo WhatsApp
          </h2>
          <p className="mt-3 text-slate-650 text-base font-medium">
            Sem cadastro longo, sem complicação ou taxas extras de aplicativos. Aqui você negocia direto com a gente!
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative" id="steps-container">
          
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-1 bg-slate-100 -z-10 bg-gradient-to-r from-rose-200 via-yellow-200 to-amber-200"></div>

          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-slate-50 rounded-2xl p-6 border-2 border-slate-250 shadow-xs relative hover:shadow-md transition-shadow flex flex-col items-center text-center group"
              id={`step-${idx + 1}`}
            >
              {/* Floating numeric badge */}
              <div className="absolute top-4 right-4 text-3xl font-black text-slate-200 group-hover:text-rose-100 transition-colors pointer-events-none select-none">
                {step.num}
              </div>

              {/* Icon Container rounded circle */}
              <div className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center p-3 shadow-sm mb-5 relative z-10 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-black text-dark uppercase group-hover:text-primary transition-colors mb-2.5">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-slate-650 text-sm leading-relaxed font-semibold">
                {step.desc}
              </p>

              {/* Mobile next arrows */}
              {idx < 3 && (
                <div className="hidden sm:max-lg:flex absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 bg-white ring-4 ring-slate-100 p-1.5 rounded-full text-slate-400 rotate-90">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

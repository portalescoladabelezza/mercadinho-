/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tag, Heart, Smartphone, Truck, BadgePercent, MapPin, Check } from 'lucide-react';

export default function AboutSection() {
  const differentials = [
    {
      title: "Ofertas da semana",
      desc: "Preços reduzidos atualizados constantemente para você economizar.",
      icon: <Tag className="w-5 h-5 text-primary" />
    },
    {
      title: "Produtos populares",
      desc: "Trabalhamos com as marcas mais consumidas e queridas do mercado.",
      icon: <Heart className="w-5 h-5 text-pink-600" />
    },
    {
      title: "Pedido via WhatsApp",
      desc: "Atendimento direto e prático e sem taxas adicionais de aplicativos.",
      icon: <Smartphone className="w-5 h-5 text-green-600" />
    },
    {
      title: "Retirada ou entrega",
      desc: "Passe aqui para retirar rápido ou agende entrega na sua rua.",
      icon: <Truck className="w-5 h-5 text-blue-600" />
    },
    {
      title: "Preços acessíveis",
      desc: "Foco total na economia familiar do seu bairro de Nova Iguaçu.",
      icon: <BadgePercent className="w-5 h-5 text-amber-600" />
    },
    {
      title: "Localização fácil",
      desc: "Acesso descomplicado no Centro para sua excelente conveniência.",
      icon: <MapPin className="w-5 h-5 text-purple-600" />
    }
  ];

  return (
    <section className="bg-slate-50 py-16 px-4 md:px-6 lg:px-8 font-sans" id="sobre">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Narrative text */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="text-primary font-black text-xs uppercase tracking-widest block mb-1">Quem Somos</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark uppercase tracking-tight leading-none">
              Sobre o Super Baratinho
            </h2>
            <p className="mt-5 text-slate-650 text-base font-semibold leading-relaxed">
              O <strong>Super Baratinho</strong> é um mercadinho de bairro criado para quem busca economia de verdade, praticidade máxima e os melhores produtos do dia a dia com preços plenamente populares.
            </p>
            <p className="mt-3 text-slate-650 text-base leading-relaxed font-semibold">
              Trabalhamos duro para ter produtos sempre frescos no setor de hortifruti, mantimentos de mercearia de alta qualidade, cervejas e refrigerantes gelados, material de higiene de confiança, e utilidades domésticas úteis para facilitar inteiramente a sua jornada de compras diárias.
            </p>
            
            {/* Short bullet checklist to fill space elegantly */}
            <div className="mt-6 flex flex-col gap-2 max-w-sm mx-auto lg:mx-0">
              {["Orgulho de abastecer nossa vizinhança", "Atendimento humanitário de excelência", "Preço garantido mais baixo do bairro"].map((item, id) => (
                <div key={id} className="flex items-center gap-2 text-dark text-sm font-black uppercase tracking-wider">
                  <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center p-0.5 text-white">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Bento Grid Differentials list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" id="differentials-grid">
            {differentials.map((diff, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-5 border-2 border-slate-250 shadow-xs flex gap-4 items-start hover:shadow-md hover:border-primary/25 transition-all duration-200"
                id={`diff-item-${index + 1}`}
              >
                {/* Differential bubble */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 shrink-0 group-hover:bg-red-50">
                  {diff.icon}
                </div>
                <div>
                  <h3 className="font-sans text-base font-black text-dark uppercase leading-tight">
                    {diff.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed font-semibold">
                    {diff.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: number;
  name: string;
  category: string;
  oldPrice?: number;
  currentPrice: number;
  badge: "Oferta" | "Baratinho" | "Mais vendido" | "Leve hoje";
  imageUrl: string;
}

export interface Combo {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface MarketConfig {
  name: string;
  domain: string;
  whatsappNumber: string;
  instagramHandle: string;
  facebookHandle: string;
  address: string;
  city: string;
  hoursSegSab: string;
  hoursDom: string;
  deliveryTerms: string;
  googleMapsUrl: string;
}

export const MARKET_CONFIG: MarketConfig = {
  name: "Super Baratinho",
  domain: "superbaratinho.topbiolink.com.br",
  whatsappNumber: "5521969060505",
  instagramHandle: "superbaratinho",
  facebookHandle: "superbaratinhoofertas",
  address: "Rua Exemplo, 123 — Centro",
  city: "Nova Iguaçu — RJ",
  hoursSegSab: "8h às 20h",
  hoursDom: "8h às 13h",
  deliveryTerms: "Retirada no local e entrega na região",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Exemplo%2C+123+-+Centro%2C+Nova+Iguaçu+-+RJ",
};

export const CATEGORIES = [
  "Todos",
  "Alimentos",
  "Hortifruti",
  "Limpeza",
  "Bebidas",
  "Higiene",
  "Utilidades",
  "Promoções"
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Arroz Tipo 1 — 5kg",
    category: "Alimentos",
    oldPrice: 32.90,
    currentPrice: 27.99,
    badge: "Oferta",
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Feijão Carioca — 1kg",
    category: "Alimentos",
    oldPrice: 9.99,
    currentPrice: 7.99,
    badge: "Baratinho",
    imageUrl: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Óleo de Soja — 900ml",
    category: "Alimentos",
    oldPrice: 8.99,
    currentPrice: 6.99,
    badge: "Mais vendido",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Banana Prata — kg",
    category: "Hortifruti",
    oldPrice: 6.99,
    currentPrice: 4.99,
    badge: "Leve hoje",
    imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Tomate — kg",
    category: "Hortifruti",
    oldPrice: 8.99,
    currentPrice: 5.99,
    badge: "Oferta",
    imageUrl: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Café Tradicional — 500g",
    category: "Alimentos",
    oldPrice: 22.90,
    currentPrice: 18.99,
    badge: "Oferta",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Leite Integral — 1L",
    category: "Bebidas",
    oldPrice: 6.49,
    currentPrice: 5.29,
    badge: "Baratinho",
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Sabão em Pó — 800g",
    category: "Limpeza",
    oldPrice: 13.99,
    currentPrice: 10.99,
    badge: "Oferta",
    imageUrl: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Detergente — 500ml",
    category: "Limpeza",
    oldPrice: 3.49,
    currentPrice: 2.49,
    badge: "Baratinho",
    imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "Papel Higiênico — 12 rolos",
    category: "Higiene",
    oldPrice: 24.90,
    currentPrice: 19.99,
    badge: "Mais vendido",
    imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    name: "Refrigerante — 2L",
    category: "Bebidas",
    oldPrice: 9.99,
    currentPrice: 7.49,
    badge: "Leve hoje",
    imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Esponja Multiuso — 4 unidades",
    category: "Utilidades",
    oldPrice: 5.99,
    currentPrice: 3.99,
    badge: "Oferta",
    imageUrl: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80",
  },
];

export const COMBOS: Combo[] = [
  {
    id: 1,
    name: "Kit Café da Manhã",
    description: "Café, leite, açúcar e pão de forma.",
    price: 39.90,
    imageUrl: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Kit Limpeza",
    description: "Sabão em pó, detergente, esponja e desinfetante.",
    price: 29.90,
    imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Kit Básico",
    description: "Arroz, feijão, óleo, açúcar e café.",
    price: 64.90,
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
  },
];

export function getWhatsappLink(message: string): string {
  return `https://wa.me/${MARKET_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

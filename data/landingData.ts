// src/data/landingData.ts

export interface MenuItem {
  id: string;
  tag?: string;
  name: string;
  desc: string;
  price: string;
  img: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  sub: string;
  text: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'la-boycott',
    tag: 'LA MÁS PEDIDA',
    name: 'LA BOYCOTT',
    desc: 'Doble carne 120g, doble cheddar y salsa secreta.',
    price: 'S/ 26',
    img: 'https://unsplash.com',
  },
  {
    id: 'oklahoma',
    name: 'OKLAHOMA',
    desc: 'Doble smash con cebolla fina planchada y cheddar.',
    price: 'S/ 28',
    img: 'https://unsplash.com',
  },
  {
    id: 'baconazo',
    tag: 'NUEVA',
    name: 'BACONAZO',
    desc: 'Doble burger, tocino crocante, cheddar y BBQ.',
    price: 'S/ 30',
    img: 'https://unsplash.com',
  },
  {
    id: 'triple-rebel',
    tag: 'BESTIAL',
    name: 'TRIPLE REBEL',
    desc: 'Triple medallón 120g, triple cheddar y crispy onion.',
    price: 'S/ 35',
    img: 'https://unsplash.com',
  },
  {
    id: 'clasica',
    name: 'CLÁSICA',
    desc: 'Doble carne, cheddar, lechuga, tomate y salsa.',
    price: 'S/ 24',
    img: 'https://unsplash.com',
  },
  {
    id: 'rocoto-smash',
    tag: 'PICANTE',
    name: 'ROCOTO SMASH',
    desc: 'Doble carne, cheddar, jalapeños y mayo de rocoto.',
    price: 'S/ 28',
    img: 'https://unsplash.com',
  },
  {
    id: 'papas-boycott',
    name: 'PAPAS BOYCOTT',
    desc: 'Papas fritas crocantes con cheddar fundido y bacon.',
    price: 'S/ 16',
    img: 'https://unsplash.com',
  },
];

export const REVIEWS_ROW_1: ReviewItem[] = [
  { id: 'r1', name: 'Tomás G.', sub: 'Pedido verificado', text: '“La mejor smash de Miraflores y no hay discusión. El cheddar viene en serio.”' },
  { id: 'r2', name: 'Juli M.', sub: 'Pedido verificado', text: '“Vine por un TikTok, volví 4 veces en una semana. Ayuda.”' },
  { id: 'r3', name: 'Martín R.', sub: 'Local Berlín', text: '“La Oklahoma con la cebolla caramelizada en la plancha es arte.”' },
  { id: 'r4', name: 'Sofi P.', sub: 'Pedido verificado', text: '“Pedí la Triple Rebel. Salí rodando. Felicidad pura con bordes crocantes.”' },
  { id: 'r5', name: 'Lucas D.', sub: 'Pedido verificado', text: '“Llega caliente, crocante y chorreando. No se puede pedir más.”' },
  { id: 'r6', name: 'Camila V.', sub: 'Local Berlín', text: '“El pan de papa es una nube y la carne tiene esa costra perfecta.”' },
];

export const REVIEWS_ROW_2: ReviewItem[] = [
  { id: 'r7', name: 'Nico F.', sub: 'Pedido verificado', text: '“Salsa BOYCOTT = adicción. Quiero un frasco para mi casa.”' },
  { id: 'r8', name: 'Pau S.', sub: 'Local Berlín', text: '“Lugar brutal, buena música, burger perfecta. Exactamente lo que buscaba.”' },
  { id: 'r9', name: 'Lucho M.', sub: 'Pedido verificado', text: '“Papas con cheddar y bacon a la 1 AM. No necesito nada más en la vida.”' },
  { id: 'r10', name: 'Dani R.', sub: 'Pedido verificado', text: '“La Rocoto Smash tiene el picante justo sin tapar el sabor de la carne.”' },
  { id: 'r11', name: 'Valen C.', sub: 'Local Berlín', text: '“La Baconazo tiene el tocino más crocante que probé en mi vida.”' },
  { id: 'r12', name: 'Fede T.', sub: 'Pedido verificado', text: '“Precio-calidad imbatible. Te llenás en serio con la doble.”' },
];

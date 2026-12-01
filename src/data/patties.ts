export interface GalleryPhoto {
  id: string;
  tag: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  tiltClass: string;
}

export interface BurgerItem {
  id: string;
  name: string;
  tag: string;
  tagColor: "mustard" | "red" | "blue";
  description: string;
  highlights: string[];
}

export interface PortinhaUnit {
  id: string;
  name: string;
  category: "portinha" | "shopping" | "delivery";
  neighborhood: string;
  address: string;
  hours: string[];
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
  orderUrl: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "fachada-brooklin",
    tag: "Portinha Brooklin",
    title: "Toldo Azul & Branco",
    caption: "A fachada clássica de rua com cara de lanchonete antiga.",
    imageSrc: "/patties-burguer-frente-loja-brooklin.jpg",
    imageAlt:
      "Fachada da Portinha Patties no Brooklin com toldo listrado azul e branco",
    tiltClass: "lg:-rotate-1",
  },
  {
    id: "equipe-chapa",
    tag: "Chapa Pelando",
    title: "Bastidores do Balcão",
    caption: "Burgers saindo quentinhos direto pro saquinho branco.",
    imageSrc: "/patties-burguer-hamburguers.jpg",
    imageAlt:
      "Equipe do Patties preparando pedidos e embalando hambúrgueres no balcão",
    tiltClass: "lg:rotate-1",
  },
  {
    id: "maquina-retro",
    tag: "Clima de Diner",
    title: "Máquina Retrô",
    caption: "Refri gelado servido com amor no estilo clássico.",
    imageSrc: "/patties-burguer-dispenser-de-bebida.jpg",
    imageAlt:
      "Máquina retrô de refrigerante com detalhes clássicos de diner no Patties",
    tiltClass: "lg:-rotate-1",
  },
  {
    id: "burger-batata",
    tag: "Ultra-Smashed",
    title: "Burger & Batatas",
    caption: "Borda rendada crocante, queijo derretido e fritas sequinhas.",
    imageSrc: "/atties-burguer-bebida-lanche-batata.jpg",
    imageAlt:
      "Hambúrguer ultra-smashed do Patties acompanhado de batatas fritas e copo",
    tiltClass: "lg:rotate-1",
  },
  {
    id: "clima-praca",
    tag: "Vida de Rua",
    title: "Na Praça com Amigos",
    caption: "Pediu na portinha, sentou no banco e foi ser feliz.",
    imageSrc: "/comendo-burger-na-praca-1.jpg",
    imageAlt:
      "Cliente saboreando hambúrguer e bebida do Patties em banco de praça",
    tiltClass: "lg:-rotate-1",
  },
];

export const CLASSIC_ITEMS: BurgerItem[] = [
  {
    id: "original-cheese",
    name: "Original Cheese",
    tag: "O Pai de Todos",
    tagColor: "blue",
    description:
      "Carne prensada na chapa pelando até virar renda crocante, queijo americano derretendo nos cantinhos, picles, cebola e aquele pão fofinho que abraça tudo.",
    highlights: ["Ultra-Smashed 45g", "Crosta Rendada", "Pão Chapeado"],
  },
  {
    id: "double-ultrasmash",
    name: "Double Ultrasmash",
    tag: "Mais Pedido",
    tagColor: "mustard",
    description:
      "Duas carnes ultra-smashed empilhadas com dobro de queijo derretido e nosso molho especial da casa com maionese feita com ovos 100% livres de gaiolas.",
    highlights: ["2x Carne na Chapa", "2x Queijo Americano", "Molho Patties"],
  },
  {
    id: "chicken-crispy",
    name: "Patties Chicken",
    tag: "Crocância Máxima",
    tagColor: "red",
    description:
      "Sobrecoxa empanada na hora, super crocante por fora e suculenta por dentro, alface fresquinha e maionese da casa. Zero frescura, 100% vício.",
    highlights: ["Empanado na Hora", "Maionese Cage-Free", "Pão Macio"],
  },
  {
    id: "crinkle-fries",
    name: "Batatas Clássicas",
    tag: "Clássico de Diner",
    tagColor: "mustard",
    description:
      "Batatinhas sequinhas, douradas na medida certa e com tempero especial da casa para acompanhar cada mordida no balcão ou na praça.",
    highlights: ["Super Sequinha", "Tempero Secreto", "Sempre Quentinha"],
  },
];

export const PORTINHAS_DATA: PortinhaUnit[] = [
  {
    id: "brooklin",
    name: "Portinha Brooklin",
    category: "portinha",
    neighborhood: "Brooklin • SP",
    address: "Rua Flórida, 1420B — Cidade Monções, São Paulo - SP",
    hours: ["Seg a Qui: 11h30 às 22h", "Sex a Dom: 11h30 às 23h"],
    note: "Toldo azul listrado clássico no coração do Brooklin para almoço rápido ou larica noturna.",
    imageSrc: "/patties-burguer-frente-loja-brooklin.jpg",
    imageAlt: "Foto real da unidade Portinha Brooklin",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "pinheiros",
    name: "Portinha Pinheiros",
    category: "portinha",
    neighborhood: "Pinheiros • SP",
    address: "Rua dos Pinheiros, 476 — Pinheiros, São Paulo - SP",
    hours: ["Seg a Qui: 12h às 22h", "Sex a Dom: 12h às 23h"],
    note: "A nossa primeira portinha de rua: pediu no balcão, pegou o saquinho e foi ser feliz.",
    imageSrc: "/patties-pinheiros.jpg",
    imageAlt: "Foto real da unidade Portinha Pinheiros",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "eldorado",
    name: "Shopping Eldorado",
    category: "shopping",
    neighborhood: "Pinheiros • SP",
    address: "Av. Rebouças, 3970 — 3º Piso (Praça de Alimentação)",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
    note: "Chapa quente no meio do rolê com retirada rápida no balcão.",
    imageSrc: "/patties-eldorado.jpg",
    imageAlt: "Foto real da unidade Shopping Eldorado",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "sp-market",
    name: "Shopping SP Market",
    category: "shopping",
    neighborhood: "Jurubatuba • SP",
    address: "Av. das Nações Unidas, 22540 – Jurubatuba, São Paulo – SP",
    hours: [
      "Segunda a sábado: 10h às 22h",
      "Domingos: 11h às 22h",
    ],
    imageSrc: "/patties-sp.jpg",
    imageAlt: "Foto real da unidade Shopping SP Market em Jurubatuba",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "taboao",
    name: "Shopping Taboão",
    category: "shopping",
    neighborhood: "Taboão da Serra • SP",
    address: "Rodovia Régis Bittencourt, km 271,5 (Av. Taboão da Serra, 2643)",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
    imageSrc: "/patties-taboao.jpg",
    imageAlt: "Foto real da unidade Shopping Taboão",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "tambore",
    name: "Shopping Tamboré",
    category: "shopping",
    neighborhood: "Barueri • Grande SP",
    address: "Av. Piracema, 669 — Tamboré, Barueri - SP",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
    imageSrc: "/patties-tambore.jpg",
    imageAlt: "Foto real da unidade Shopping Tamboré",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "gru-t2",
    name: "Aeroporto de Guarulhos (T2)",
    category: "shopping",
    neighborhood: "Cumbica • Guarulhos",
    address: "Terminal 2 — Área de Embarque (pós-raio-X)",
    hours: ["Todos os dias: conforme voos do Terminal 2"],
    note: "Para embarcar com um ultrasmash quentinho na mão.",
    imageSrc: "/patties-guarulhos.jpg",
    imageAlt: "Foto real da unidade Aeroporto de Guarulhos Terminal 2",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "delivery-hubs",
    name: "Hubs Exclusivos de Delivery",
    category: "delivery",
    neighborhood: "Vários bairros de SP",
    address: "Rebouças • Santana • Tatuapé • Vila Mariana • Bandeirantes",
    hours: ["Todos os dias: 11h às 23h (horário estendido nos fins de semana)"],
    note: "Cozinhas focadas 100% em entrega rápida pelo iFood para o burger chegar crocante na sua porta.",
    orderUrl: "https://ifoodbr.onelink.me/F4X4/Patties",
  },
];

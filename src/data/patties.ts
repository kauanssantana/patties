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

export interface CollabItem {
  id: string;
  edition: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  badgeColor: "mustard" | "red" | "blue";
  collectibles: string[];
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

export const COLLABS_DATA: CollabItem[] = [
  {
    id: "bob-esponja",
    edition: "Collab Histórica",
    year: "2021",
    title: "Bikini Combo • Bob Esponja",
    subtitle: "Fenda do Biquíni em SP",
    description:
      "Uma das collabs mais lembradas do Brasil: sanduíche temático, batatas hash brown quadradinhas, copos do Balde de Lixo do Plankton e boné + meias do Siri Cascudo.",
    badgeColor: "mustard",
    collectibles: ["Hash Brown Quadrada", "Copo Chum Bucket", "Boné Siri Cascudo"],
  },
  {
    id: "lendas-paulistanas",
    edition: "Edição Especial SP",
    year: "Sazonal",
    title: "Lendas Paulistanas",
    subtitle: "Homenagem à nossa cidade",
    description:
      "Uma declaração de amor a São Paulo celebrando ícones clássicos da gastronomia de rua e botecos tradicionais paulistanos, reinterpretados no jeito ultra-smashed.",
    badgeColor: "red",
    collectibles: ["Receitas de SP", "Embalagem Colecionável", "Tiragem Limitada"],
  },
  {
    id: "patties-legends",
    edition: "Série Internacional",
    year: "Sazonal",
    title: "Patties Legends",
    subtitle: "Tributo aos Diners Clássicos",
    description:
      "Mergulho profundo nas lanchonetes lendárias dos Estados Unidos para trazer técnicas históricas de chapa, cebola caramelizada na pressão e pães clássicos.",
    badgeColor: "blue",
    collectibles: ["Chapa Old School", "Selos Exclusivos", "Alma Retrô"],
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
    imageAlt: "Fachada real da Portinha Patties Brooklin",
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
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "sp-market",
    name: "Shopping SP Market",
    category: "shopping",
    neighborhood: "Zona Sul • SP",
    address: "Av. das Nações Unidas, 22.540 — Térreo (em frente ao Parque da Mônica)",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "taboao-tambore",
    name: "Taboão & Tamboré",
    category: "shopping",
    neighborhood: "Grande São Paulo",
    address:
      "Shopping Taboão (Av. Taboão da Serra, 2643) & Shopping Tamboré (Av. Piracema, 669)",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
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
    orderUrl: "https://www.ifood.com.br/",
  },
];

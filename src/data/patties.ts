export interface HeroPhotoSlot {
  id: string;
  index: string;
  title: string;
  caption: string;
  aspectHint: string;
  /** Preencher com o caminho em /public quando a foto real for adicionada (ex.: "/photos/fachada.jpg") */
  imageSrc?: string;
  imageAlt: string;
}

export interface CraftPillar {
  number: string;
  title: string;
  description: string;
}

export interface PortinhaUnit {
  id: string;
  name: string;
  category: "portinha" | "shopping" | "delivery";
  neighborhood: string;
  address: string;
  hours: string[];
  note?: string;
  orderUrl: string;
}

export const HERO_PHOTO_SLOTS: HeroPhotoSlot[] = [
  {
    id: "fachada-toldo",
    index: "01",
    title: "A Fachada",
    caption: "Toldo listrado azul e branco na porta de rua",
    aspectHint: "Foto Vertical • Fachada",
    imageAlt: "Fachada de uma Portinha do Patties com toldo listrado azul e branco",
  },
  {
    id: "balcao-chapa",
    index: "02",
    title: "Balcão & Chapa",
    caption: "Carne prensada na hora no aço pelando",
    aspectHint: "Foto Vertical • Chapa",
    imageAlt: "Chapa quente e balcão de atendimento do Patties",
  },
  {
    id: "maquina-refri",
    index: "03",
    title: "Máquina Retrô",
    caption: "Clima clássico das antigas lanchonetes",
    aspectHint: "Foto Vertical • Máquina Retrô",
    imageAlt: "Máquina retrô de refrigerante no salão do Patties",
  },
  {
    id: "burger-batatas",
    index: "04",
    title: "Burger & Batatas",
    caption: "Ultra-smashed rendado com crinkle fries",
    aspectHint: "Foto Vertical • Burger & Fritas",
    imageAlt: "Hambúrguer ultra-smashed do Patties acompanhado de batatas onduladas",
  },
  {
    id: "clima-de-rua",
    index: "05",
    title: "Clima de Rua",
    caption: "Pediu na portinha, pegou o saquinho e foi",
    aspectHint: "Foto Vertical • Calçada",
    imageAlt: "Pessoas na calçada em frente à portinha do Patties em São Paulo",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: "01",
    title: "Ultra-Smashed 45g",
    description:
      "Bolinha de carne fresca prensada com força na chapa quente até formar aquela borda fina, caramelizada e crocante.",
  },
  {
    number: "02",
    title: "Pão, Queijo & Zero Frescura",
    description:
      "Pão fofinho chapeado, queijo americano derretendo nos cantinhos, picles e nossa maionese clássica sem inventar moda.",
  },
  {
    number: "03",
    title: "Feito por Pessoas (CPF, não CNPJ)",
    description:
      "Da primeira portinha em São Paulo aos hubs de delivery, cada pedido sai com cuidado artesanal e conversa olho no olho.",
  },
];

export const PORTINHAS_DATA: PortinhaUnit[] = [
  {
    id: "pinheiros",
    name: "Portinha Pinheiros",
    category: "portinha",
    neighborhood: "Pinheiros • SP",
    address: "Rua dos Pinheiros, 476 — Pinheiros, São Paulo - SP",
    hours: ["Seg a Qui: 12h às 22h", "Sex a Dom: 12h às 23h"],
    note: "Nossa primeira portinha de rua: pediu no balcão, pegou o saquinho e foi ser feliz.",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "brooklin",
    name: "Portinha Brooklin",
    category: "portinha",
    neighborhood: "Brooklin • SP",
    address: "Rua Flórida, 1420 — Cidade Monções, São Paulo - SP",
    hours: ["Seg a Qui: 11h30 às 22h", "Sex a Dom: 11h30 às 23h"],
    note: "Toldo listrado azul e branco no coração do Brooklin.",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "eldorado",
    name: "Shopping Eldorado",
    category: "shopping",
    neighborhood: "Pinheiros • SP",
    address: "Av. Rebouças, 3970 — 3º Piso (Praça de Alimentação)",
    hours: ["Seg a Sáb: 10h às 22h", "Dom e Feriados: 12h às 22h"],
    note: "Chapa quente com retirada rápida no balcão.",
    orderUrl: "https://www.ifood.com.br/",
  },
  {
    id: "sp-market",
    name: "Shopping SP Market",
    category: "shopping",
    neighborhood: "Zona Sul • SP",
    address: "Av. das Nações Unidas, 22.540 — Térreo",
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
    neighborhood: "Entregas com Amor • SP",
    address: "Rebouças • Santana • Tatuapé • Vila Mariana • Bandeirantes",
    hours: ["Todos os dias: 11h às 23h (estendido nos fins de semana)"],
    note: "Cozinhas dedicadas para o seu pedido chegar quentinho e com a borda crocante em casa.",
    orderUrl: "https://www.ifood.com.br/",
  },
];

export const DELIVERY_CHANNELS = [
  {
    name: "iFood Oficial Patties",
    description: "Peça direto da Portinha ou Hub de Delivery mais perto de você.",
    href: "https://www.ifood.com.br/",
    cta: "Pedir no iFood",
  },
  {
    name: "Retirada na Portinha",
    description: "Chegou na calçada, pediu no balcão e saiu com o saquinho na mão.",
    href: "#portinhas",
    cta: "Ver endereços",
  },
];

export type MenuCategoryId =
  | "burgers"
  | "combos"
  | "frango-bites"
  | "bebidas"
  | "sobremesas";

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  title: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  comboPrice?: number;
  secondaryPriceLabel?: string;
  description: string;
  note?: string;
  tag?: string;
  tagColor?: "mustard" | "red" | "blue";
  highlights?: string[];
  featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: "burgers",
    label: "Burgers",
    title: "Burgers Ultra-Smashed",
    subtitle:
      "Carne prensada bem fininha na chapa pelando até formar crostinha rendada, pão fofinho e queijo derretido.",
  },
  {
    id: "combos",
    label: "Combos",
    title: "Combo = Burger + Fritas + Bebidas",
    subtitle:
      "Acompanha batata frita e refri (refil + R$ 3,50) ou refresco (refil). Por + R$ 4,00 entra cerveja.",
  },
  {
    id: "frango-bites",
    label: "Frango & Bites",
    title: "Frango, Bites, Fritas & Molhos",
    subtitle:
      "Frango crocante no pão de batata, bites estilo tempurá, skinny fries e os molhos da casa.",
  },
  {
    id: "bebidas",
    label: "Bebidas",
    title: "Bebidas Geladas",
    subtitle:
      "Refrescos da casa, refrigerantes clássicos, água e cerveja gelada para acompanhar o saquinho.",
  },
  {
    id: "sobremesas",
    label: "Sobremesas",
    title: "Sorvetes & Milk-Shakes",
    subtitle:
      "Cascões artesanais com opção de 1 ou 2 bolas e milk-shakes cremosos de 300 ml.",
  },
];

export const COMBO_UPGRADE_NOTE =
  "Refri (Refil + R$ 3,50) ou Refresco (Refil). Por + R$ 4,00 entra cerveja.";

export const REFILL_OFFICIAL_NOTICE =
  "Não vendemos refil avulso, somente no combo!";

export const MENU_ITEMS: MenuItem[] = [
  // === BURGERS ULTRA-SMASHED ===
  {
    id: "cheese-burger",
    name: "Cheese Burger",
    category: "burgers",
    price: 19,
    description: "Pão + Carne ultra-smashed na chapa + Queijo derretido.",
    tag: "O Pai de Todos",
    tagColor: "blue",
    highlights: ["Ultra-Smashed", "Crosta Rendada", "Pão Fofinho"],
    featured: true,
  },
  {
    id: "original",
    name: "Original",
    category: "burgers",
    price: 20,
    description:
      "Pão + Carne + Queijo, cebola picadinha, picles, ketchup e mostarda.",
    tag: "Clássico Patties",
    tagColor: "mustard",
    highlights: ["Receita Raiz", "Picles & Cebola", "Ketchup & Mostarda"],
    featured: true,
  },
  {
    id: "cheese-salada",
    name: "Cheese Salada",
    category: "burgers",
    price: 21,
    description: "Pão + Carne + Queijo, alface, tomate, cebola e picles.",
    tag: "Fresquinho",
    tagColor: "blue",
    highlights: ["Alface & Tomate", "Cebola & Picles", "Chapa Pelando"],
  },
  {
    id: "cheese-onion",
    name: "Cheese Onion",
    category: "burgers",
    price: 22,
    description: "Pão + Carne + Queijo e cebola na chapa.",
    highlights: ["Carne & Queijo", "Cebola", "Pão Macio"],
  },
  {
    id: "cheese-bacon",
    name: "Cheese Bacon",
    category: "burgers",
    price: 23,
    description: "Pão + Carne + Queijo + Bacon crocante.",
    tag: "Com Bacon",
    tagColor: "red",
    highlights: ["Bacon Crocante", "Queijo Derretido", "Ultra-Smashed"],
  },
  {
    id: "patties-vege",
    name: "Patties Vegê",
    category: "burgers",
    price: 18,
    description:
      "Pão + Duas fatias de Ultrarice + Queijo, pasta de cebola, picles, ketchup e mostarda.",
    tag: "Vegetariano",
    tagColor: "blue",
    highlights: ["2x Ultrarice", "Pasta de Cebola", "Picles & Molhos"],
  },
  {
    id: "4up-cheese-burger",
    name: "4UP Cheese Burger",
    category: "burgers",
    price: 33,
    description: "Pão + 4 Carnes ultra-smashed + Queijo derretido.",
    tag: "4 Carnes",
    tagColor: "red",
    highlights: ["4x Ultra-Smashed", "Muito Queijo", "Peso Pesado"],
  },
  {
    id: "4up-original",
    name: "4UP Original",
    category: "burgers",
    price: 34,
    description:
      "Pão + 4 Carnes + Queijo, cebolinha picadinha, picles, ketchup e mostarda.",
    tag: "Mais Pedido",
    tagColor: "mustard",
    highlights: ["4x Carne na Chapa", "Molhos Clássicos", "Picles & Cebola"],
    featured: true,
  },
  {
    id: "4up-cheese-salada",
    name: "4UP Cheese Salada",
    category: "burgers",
    price: 35,
    description:
      "Pão + 4 Carnes + Queijo, cebolinha picadinha, picles, ketchup e mostarda.",
    highlights: ["4x Ultra-Smashed", "Queijo & Picles", "Clássico 4UP"],
  },
  {
    id: "4up-cheese-onion",
    name: "4UP Cheese Onion",
    category: "burgers",
    price: 36,
    description: "Pão + 4 Carnes + Queijo + Cebola.",
    highlights: ["4x Ultra-Smashed", "Cebola", "Queijo Derretido"],
  },
  {
    id: "4up-cheese-bacon",
    name: "4UP Cheese Bacon",
    category: "burgers",
    price: 37,
    description: "Pão + 4 Carnes + Queijo + Bacon.",
    tag: "Gigante",
    tagColor: "red",
    highlights: ["4x Ultra-Smashed", "Bacon Crocante", "Queijo"],
  },
  {
    id: "4up-patties-vege",
    name: "4UP Patties Vegê",
    category: "burgers",
    price: 27,
    description:
      "Pão + Quatro fatias de Ultrarice + Queijo, pasta de cebola, picles, ketchup e mostarda.",
    tag: "Vegetariano 4UP",
    tagColor: "blue",
    highlights: ["4x Ultrarice", "Pasta de Cebola", "Molhos Clássicos"],
  },

  // === COMBOS (BURGER + FRITAS + BEBIDAS) ===
  {
    id: "combo-cheese-burger",
    name: "Combo Cheese Burger",
    category: "combos",
    price: 39,
    description: "Cheese Burger + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Combo Clássico",
    tagColor: "blue",
  },
  {
    id: "combo-original",
    name: "Combo Original",
    category: "combos",
    price: 40,
    description: "Original + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Mais Pedido",
    tagColor: "mustard",
  },
  {
    id: "combo-cheese-salada",
    name: "Combo Cheese Salada",
    category: "combos",
    price: 41,
    description: "Cheese Salada + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
  },
  {
    id: "combo-cheese-onion",
    name: "Combo Cheese Onion",
    category: "combos",
    price: 42,
    description: "Cheese Onion + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
  },
  {
    id: "combo-cheese-bacon",
    name: "Combo Cheese Bacon",
    category: "combos",
    price: 43,
    description: "Cheese Bacon + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Com Bacon",
    tagColor: "red",
  },
  {
    id: "combo-patties-vege",
    name: "Combo Patties Vegê",
    category: "combos",
    price: 38,
    description: "Patties Vegê + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Vegetariano",
    tagColor: "blue",
  },
  {
    id: "combo-4up-cheese-burger",
    name: "Combo 4UP Cheese Burger",
    category: "combos",
    price: 52,
    description: "4UP Cheese Burger + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
  },
  {
    id: "combo-4up-original",
    name: "Combo 4UP Original",
    category: "combos",
    price: 53,
    description: "4UP Original + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "4UP Favorito",
    tagColor: "mustard",
  },
  {
    id: "combo-4up-cheese-salada",
    name: "Combo 4UP Cheese Salada",
    category: "combos",
    price: 54,
    description: "4UP Cheese Salada + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
  },
  {
    id: "combo-4up-cheese-onion",
    name: "Combo 4UP Cheese Onion",
    category: "combos",
    price: 55,
    description: "4UP Cheese Onion + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
  },
  {
    id: "combo-4up-cheese-bacon",
    name: "Combo 4UP Cheese Bacon",
    category: "combos",
    price: 56,
    description: "4UP Cheese Bacon + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "4UP + Bacon",
    tagColor: "red",
  },
  {
    id: "combo-4up-patties-vege",
    name: "Combo 4UP Patties Vegê",
    category: "combos",
    price: 45,
    description: "4UP Patties Vegê + Fritas + Refri ou Refresco.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Vegetariano",
    tagColor: "blue",
  },

  // === FRANGO, BITES, FRITAS & MOLHOS ===
  {
    id: "supreme-classic",
    name: "Supreme Classic",
    category: "frango-bites",
    price: 19,
    comboPrice: 40,
    description: "Pão de batata + Frango empanado crocante, picles e Molho Classic.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Frango Crocante",
    tagColor: "red",
    highlights: ["Pão de Batata", "Picles", "Molho Classic"],
  },
  {
    id: "supreme-salad",
    name: "Supreme Salad",
    category: "frango-bites",
    price: 19,
    comboPrice: 40,
    description:
      "Pão de batata + Frango empanado crocante, salada fresquinha e maionese da casa.",
    note: COMBO_UPGRADE_NOTE,
    tag: "Crocância Máxima",
    tagColor: "red",
    highlights: ["Pão de Batata", "Salada Fresca", "Maionese Cage-Free"],
    featured: true,
  },
  {
    id: "bite-4",
    name: "Bite 4",
    category: "frango-bites",
    price: 10,
    description: "4 pedaços de frango empanados no estilo tempurá.",
    tag: "Tempurá",
    tagColor: "mustard",
  },
  {
    id: "bite-8",
    name: "Bite 8",
    category: "frango-bites",
    price: 18,
    description: "8 pedaços de frango empanados no estilo tempurá.",
    tag: "Pra Dividir",
    tagColor: "mustard",
  },
  {
    id: "skinny-classic-fries",
    name: "Skinny Classic Fries",
    category: "frango-bites",
    price: 16,
    description: "Fritas fininhas e sequinhas no estilo clássico Patties.",
    tag: "Fritas",
    tagColor: "blue",
  },
  {
    id: "skinny-perfect-fries",
    name: "Skinny Perfect Fries",
    category: "frango-bites",
    price: 16,
    description: "Fritas fininhas com tempero especial da casa.",
    tag: "Fritas",
    tagColor: "mustard",
  },
  {
    id: "molho-classic",
    name: "Molho Classic",
    category: "frango-bites",
    price: 4,
    description: "Potinho extra do nosso molho especial da casa.",
  },
  {
    id: "nhonhonese",
    name: "Nhonhonese",
    category: "frango-bites",
    price: 4.5,
    description: "Maionese especial da casa feita com ovos 100% livres de gaiolas.",
  },

  // === BEBIDAS ===
  {
    id: "refresco-groselha-hibiscus",
    name: "Refresco de Groselha com Hibiscus",
    category: "bebidas",
    price: 12,
    description: "Refresco artesanal gelado de groselha com hibiscus.",
    tag: "Refresco da Casa",
    tagColor: "red",
  },
  {
    id: "refresco-tamarindo",
    name: "Refresco de Tamarindo",
    category: "bebidas",
    price: 12,
    description: "Refresco artesanal gelado de tamarindo.",
    tag: "Refresco da Casa",
    tagColor: "mustard",
  },
  {
    id: "coca-ks",
    name: "Refrigerante Coca KS",
    category: "bebidas",
    price: 8.5,
    description: "Garrafinha retrô nas opções Normal e Sem Açúcar.",
    tag: "Clássica",
    tagColor: "blue",
  },
  {
    id: "lata-refri-350ml",
    name: "Lata de Refri 350ml",
    category: "bebidas",
    price: 8.5,
    description: "Consulte as opções e sabores disponíveis no balcão.",
  },
  {
    id: "agua",
    name: "Água",
    category: "bebidas",
    price: 5.5,
    description: "Água mineral sem gás bem gelada.",
  },
  {
    id: "agua-com-gas",
    name: "Água com Gás",
    category: "bebidas",
    price: 5.5,
    description: "Água mineral com gás bem gelada.",
  },
  {
    id: "cerveja-heineken",
    name: "Cerveja Heineken",
    category: "bebidas",
    price: 12.5,
    description: "Long neck gelada (+ R$ 4,00 para trocar a bebida do combo).",
    tag: "Gelada",
    tagColor: "blue",
  },

  // === SOBREMESAS (SORVETE & MILK-SHAKE) ===
  {
    id: "cascao-frosted",
    name: "Cascão Frosted",
    category: "sobremesas",
    price: 9.5,
    secondaryPriceLabel: "2 bolas: R$ 14,00",
    description:
      "Cascão de sucrilhos e sorvete Frosted de sucrilhos com marshmallow tostado.",
    tag: "1 ou 2 Bolas",
    tagColor: "mustard",
  },
  {
    id: "cascao-pink",
    name: "Cascão Pink",
    category: "sobremesas",
    price: 9.5,
    secondaryPriceLabel: "2 bolas: R$ 14,00",
    description:
      "Cascão de chocolate e sorvete Pink de morango com leite condensado e Nesquik.",
    tag: "1 ou 2 Bolas",
    tagColor: "red",
  },
  {
    id: "cascao-blue",
    name: "Cascão Blue",
    category: "sobremesas",
    price: 9.5,
    secondaryPriceLabel: "2 bolas: R$ 14,00",
    description:
      "Cascão de chocolate e sorvete Blue com leite condensado e corante natural.",
    tag: "Clássico Azul",
    tagColor: "blue",
  },
  {
    id: "milkshake-frosted",
    name: "Milk-Shake Frosted",
    category: "sobremesas",
    price: 19,
    description:
      "Milk-shake de 300 ml de sorvete Frosted, sabor sucrilhos com marshmallow tostado.",
    tag: "300 ml",
    tagColor: "mustard",
  },
  {
    id: "milkshake-pink",
    name: "Milkshake Pink",
    category: "sobremesas",
    price: 20,
    description:
      "Milkshake de 300 ml de sorvete Pink, sabor morango com Nesquik.",
    tag: "300 ml",
    tagColor: "red",
  },
  {
    id: "milkshake-blue",
    name: "Milkshake Blue",
    category: "sobremesas",
    price: 21,
    description:
      "Milkshake de 300 ml de sorvete Blue, sabor leite condensado com corante natural.",
    tag: "300 ml",
    tagColor: "blue",
  },
];

export const FEATURED_MENU_ITEMS = MENU_ITEMS.filter((item) => item.featured);

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

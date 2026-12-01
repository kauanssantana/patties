export interface DeliveryHub {
  id: string;
  name: string;
  region: string;
  hours: string[];
  ifoodUrl: string;
}

export const IFOOD_APP_URL =
  "https://www.ifood.com.br/busca?q=Patties%20Burger";

export const DELIVERY_HUBS: DeliveryHub[] = [
  {
    id: "alphaville",
    name: "Delivery Alphaville",
    region: "Barueri • Alphaville / Tamboré",
    hours: ["Seg à Sáb e Feriados: 11h às 22h", "Domingos: até às 21h30"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/barueri-sp/patties-burger---alphaville-tambore/f391f439-3eaa-459c-911d-e043ec5d7cb5",
  },
  {
    id: "reboucas",
    name: "Delivery Rebouças",
    region: "Pinheiros • Zona Oeste SP",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-paulo-sp/patties-reboucas-pinheiros/8571aa71-1edf-49a6-b57b-1ecb12fbc851",
  },
  {
    id: "bandeirantes",
    name: "Delivery Bandeirantes",
    region: "Vila Olímpia • Zona Sul SP",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-paulo-sp/patties-burger---bandeirantes-vila-olimpia/435f05b5-c104-4eee-8c27-4731ab071d2e",
  },
  {
    id: "tatuape",
    name: "Delivery Tatuapé",
    region: "Vila Gomes Cardim • Zona Leste SP",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-paulo-sp/patties-tatuape-vila-gomes-cardim/638094f1-5a37-43f3-97a0-dc422af6200b",
  },
  {
    id: "vila-mariana",
    name: "Delivery Vila Mariana",
    region: "Vila Mariana • Zona Sul SP",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-paulo-sp/patties-vila-mariana-jardim-aurelia/d278271e-3524-429f-9f69-6f3e5167b263",
  },
  {
    id: "santana",
    name: "Delivery Santana",
    region: "Jardim São Bento • Zona Norte SP",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-paulo-sp/patties-santana-jardim-sao-bento/f2c34ad5-14a9-42dd-bc59-0c36836e0324",
  },
  {
    id: "abc",
    name: "Delivery ABC",
    region: "Santo André / São Caetano • ABC",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/sao-caetano-do-sul-sp/patties-santo-andre-santa-maria/caa9a2a2-ef37-4083-9357-8d6b6efae0ba",
  },
  {
    id: "campinas",
    name: "Delivery Campinas",
    region: "Jardim Nossa Sra. Auxiliadora • Campinas",
    hours: ["Seg a Sex: 11h às 23h", "Sáb, Dom e Feriados: 12h às 23h"],
    ifoodUrl:
      "https://www.ifood.com.br/delivery/campinas-sp/patties-campinas-jardim-nossa-senhora-auxiliadora/b1821575-20a6-40b5-8a0f-ff53324752d8",
  },
];

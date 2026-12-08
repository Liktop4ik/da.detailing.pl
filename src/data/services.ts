export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  pricePrefix?: string;
  priceNote?: string;
};

export const services: Service[] = [
  {
    id: 'kompleksowy-detailing-wnetrza',
    name: 'Kompleksowy detailing wnętrza (z praniem)',
    description:
      'Pełne, dogłębne czyszczenie całego wnętrza pojazdu wraz z praniem ekstrakcyjnym foteli, kanapy oraz dywaników, czyszczeniem i zabezpieczeniem plastików (dressing) oraz myciem szyb.',
    price: 250,
    pricePrefix: 'od',
    priceNote: '(cena zależy od stopnia zabrudzenia)',
  },
  {
    id: 'odswiezenie-wnetrza-na-sucho',
    name: 'Odświeżenie wnętrza (na sucho)',
    description:
      'Dokładne odkurzanie całego wnętrza i bagażnika na sucho (bez użycia odkurzacza piorącego), czyszczenie kokpitu i elementów plastikowych oraz mycie szyb od wewnątrz.',
    price: 150,
  },
];

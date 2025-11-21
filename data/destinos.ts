// data/destinos.ts
export interface Destination {
  slug: string;
  name: string;
  country: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export const destinations: Destination[] = [
  {
    slug: "joao-pessoa-pb",
    name: "João Pessoa",
    country: "Brasil",
    shortDescription: "Praias calmas, pôr do sol famoso e clima gostoso o ano todo.",
    description:
      "João Pessoa é conhecida por suas praias urbanas bonitas, o pôr do sol na Praia do Jacaré ao som de bolero de Ravel e um clima mais tranquilo em relação a outras capitais do Nordeste.",
    imageUrl:
      "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg",
    tags: ["Praia", "Nordeste", "Brasil"],
  },
  {
    slug: "gramado-rs",
    name: "Gramado",
    country: "Brasil",
    shortDescription:
      "Clima de serra, arquitetura europeia e atrações o ano todo.",
    description:
      "Gramado é um destino muito procurado na Serra Gaúcha, com eventos como o Natal Luz, restaurantes aconchegantes e um clima que lembra cidades europeias.",
    imageUrl:
      "https://images.pexels.com/photos/22809319/pexels-photo-22809319.jpeg",
    tags: ["Serra", "Inverno", "Brasil"],
  },
  {
    slug: "buenos-aires-ar",
    name: "Buenos Aires",
    country: "Argentina",
    shortDescription: "Cafés, tango, arquitetura clássica e vida urbana intensa.",
    description:
      "Buenos Aires mistura tradição e modernidade, com bairros como San Telmo, Palermo e Recoleta, além de muita cultura, gastronomia e vida noturna.",
    imageUrl:
      "https://images.pexels.com/photos/2438323/pexels-photo-2438323.jpeg",
    tags: ["Cidade", "Internacional", "Cultura"],
  },
];

export const featuredDestinations = destinations.slice(0, 3);

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((dest) => dest.slug === slug);
}

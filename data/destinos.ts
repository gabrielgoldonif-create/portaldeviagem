export type Destination = {
  slug: string;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  tags: string[];
};

export const destinations: Destination[] = [
  {
    slug: "joao-pessoa-pb",
    name: "João Pessoa",
    country: "Brasil",
    description:
      "João Pessoa é uma cidade litorânea no estado da Paraíba, conhecida por suas praias tranquilas, o pôr do sol na Praia do Jacaré e o charme histórico do centro antigo.",
    imageUrl:
      "https://images.pexels.com/photos/4606722/pexels-photo-4606722.jpeg",
    tags: ["praia", "história", "Nordeste"],
  },
  {
    slug: "gramado-rs",
    name: "Gramado",
    country: "Brasil",
    description:
      "Gramado é um destino na Serra Gaúcha famoso pelo clima europeu, arquitetura charmosa, eventos sazonais como o Natal Luz e sua rica gastronomia.",
    imageUrl:
      "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg",
    tags: ["serra", "frio", "gastronomia"],
  },
  {
    slug: "buenos-aires-ar",
    name: "Buenos Aires",
    country: "Argentina",
    description:
      "Buenos Aires é a capital da Argentina, marcada por sua arquitetura imponente, bairros tradicionais como San Telmo e La Boca, e uma forte cultura de tango.",
    imageUrl:
      "https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg",
    tags: ["cultura", "tango", "cidade grande"],
  },
  {
    slug: "lisboa-pt",
    name: "Lisboa",
    country: "Portugal",
    description:
      "Lisboa é a capital de Portugal, com miradouros incríveis, bairros históricos como Alfama e Belém, e uma combinação de tradição e modernidade.",
    imageUrl:
      "https://images.pexels.com/photos/1534560/pexels-photo-1534560.jpeg",
    tags: ["história", "Europa", "mirantes"],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export const featuredDestinations = destinations.slice(0, 3);

// app/destinos/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getDestinationBySlug } from "@/data/destinos";

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // 👇 aqui é o ponto importante: params é um Promise
  const { slug } = await params;

  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <div className="destination-detail">
      <div
        className="destination-detail__image"
        style={{ backgroundImage: `url(${destination.imageUrl})` }}
      />
      <div className="destination-detail__info">
        <h1>{destination.name}</h1>
        <div className="destination-detail__meta">
          {destination.country} · {destination.tags.join(" · ")}
        </div>
        <p className="destination-detail__description">
          {destination.description}
        </p>
        <p className="destination-detail__description">
          (Conteúdo fictício, usado apenas para estudo do Next.js.)
        </p>
      </div>
    </div>
  );
}

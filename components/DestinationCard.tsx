// components/DestinationCard.tsx
import Link from "next/link";
import type { Destination } from "../data/destinos";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="destination-card">
      <div
        className="destination-card__image"
        style={{ backgroundImage: `url(${destination.imageUrl})` }}
      />
      <div className="destination-card__body">
        <h3 className="destination-card__title">{destination.name}</h3>
        <p className="destination-card__subtitle">{destination.country}</p>
        <p>{destination.shortDescription}</p>
        <div className="destination-card__tags">
          {destination.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <p style={{ marginTop: 10 }}>
          <Link href={`/destinos/${destination.slug}`} className="header__link">
            Ver detalhes →
          </Link>
        </p>
      </div>
    </article>
  );
}

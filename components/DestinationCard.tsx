import Link from "next/link";
import type { Destination } from "@/data/destinos";
import styles from "./DestinationCard.module.css";

type DestinationCardProps = {
  destination: Destination;
};

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className={styles.card}>
      <div
        className={styles.cardImage}
        style={{ backgroundImage: `url(${destination.imageUrl})` }}
      />
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{destination.name}</h3>
        <p className={styles.cardCountry}>{destination.country}</p>

        <div className={styles.cardTags}>
          {destination.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/destinos/${destination.slug}`}
          className={styles.cardLink}
        >
          Ver detalhes →
        </Link>
      </div>
    </article>
  );
}

import type { Destination } from "@/data/destinos";
import DestinationCard from "./DestinationCard";
import styles from "./DestinationGrid.module.css";

type DestinationGridProps = {
  destinations: Destination[];
};

export default function DestinationGrid({ destinations }: DestinationGridProps) {
  return (
    <div className={styles.grid}>
      {destinations.map((destination) => (
        <DestinationCard key={destination.slug} destination={destination} />
      ))}
    </div>
  );
}

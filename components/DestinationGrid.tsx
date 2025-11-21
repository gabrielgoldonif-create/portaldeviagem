// components/DestinationGrid.tsx
import type { Destination } from "../data/destinos";
import DestinationCard from "./DestinationCard";

interface DestinationGridProps {
  destinations: Destination[];
}

export default function DestinationGrid({ destinations }: DestinationGridProps) {
  return (
    <div className="destinations-grid">
      {destinations.map((dest) => (
        <DestinationCard key={dest.slug} destination={dest} />
      ))}
    </div>
  );
}

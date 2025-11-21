// app/destinos/page.tsx
import DestinationGrid from "../../components/DestinationGrid";
import { destinations } from "../../data/destinos";

export default function DestinosPage() {
  return (
    <div>
      <header className="destinations-page__header">
        <h1 className="destinations-page__title">Destinos</h1>
        <p className="destinations-page__subtitle">
          Veja alguns destinos de exemplo. Esta lista pode ser substituída depois
          por dados dinâmicos vindos de uma API real.
        </p>
      </header>

      <DestinationGrid destinations={destinations} />
    </div>
  );
}

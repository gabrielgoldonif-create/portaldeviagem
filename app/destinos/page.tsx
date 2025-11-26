// app/destinos/page.tsx
import DestinationGrid from "../../components/DestinationGrid";
import { destinations } from "../../data/destinos";
import styles from "./Destinos.module.css";

export default function DestinosPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Destinos</h1>
        <p className={styles.subtitle}>
          Veja alguns destinos de exemplo. Esta lista pode ser substituída depois
          por dados dinâmicos vindos de uma API real.
        </p>
      </header>

      <DestinationGrid destinations={destinations} />
    </div>
  );
}

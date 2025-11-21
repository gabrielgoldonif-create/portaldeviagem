// app/page.tsx
import Link from "next/link";
import DestinationGrid from "@/components/DestinationGrid";
import { featuredDestinations } from "@/data/destinos";

export default function HomePage() {
  return (
    <div className="home">
      <header className="home__header">
        <h1 className="home__title">Portal de Viagens</h1>
        <p className="home__subtitle">
          Inspiração para sua próxima viagem: descubra destinos, tipos de roteiros e
          ideias para planejar com calma.
        </p>
        <p>
          <span className="badge">Beta</span> Projeto de estudo em Next.js com rotas de
          destinos.
        </p>
      </header>

      <section>
        <h2 className="home__section-title">Destinos em destaque</h2>
        <DestinationGrid destinations={featuredDestinations} />
      </section>

      <section>
        <p>
          Quer ver todos os destinos?{" "}
          <Link href="/destinos" className="header__link">
            Acesse a página de destinos →
          </Link>
        </p>
      </section>
    </div>
  );
}

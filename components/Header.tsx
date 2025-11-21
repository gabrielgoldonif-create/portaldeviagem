// components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__logo">Portal de Viagens</div>
        <nav className="header__nav">
          <Link href="/" className="header__link">
            Início
          </Link>
          <Link href="/destinos" className="header__link">
            Destinos
          </Link>
        </nav>
      </div>
    </header>
  );
}

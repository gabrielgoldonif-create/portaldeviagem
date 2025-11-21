// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} Portal de Viagens.</span>
        <span>Projeto de estudo em Next.js.</span>
      </div>
    </footer>
  );
}

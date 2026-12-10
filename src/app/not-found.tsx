import Link from "next/link";

export default function NotFound() {
  return (
    <main className="band">
      <div className="shell section-heading">
        <p className="eyebrow">Error 404</p>
        <h1>Página no encontrada</h1>
        <p>La dirección que buscás ya no está disponible o se escribió incorrectamente.</p>
        <div><Link className="button button-accent" href="/">Volver al inicio</Link></div>
      </div>
    </main>
  );
}

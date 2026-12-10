import Link from "next/link";
import es from "@/messages/es";

export default function NotFound() {
  const t = es.notFound;

  return (
    <main className="band">
      <div className="shell section-heading">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p>{t.body}</p>
        <div><Link className="button button-accent" href="/">{t.home}</Link></div>
      </div>
    </main>
  );
}

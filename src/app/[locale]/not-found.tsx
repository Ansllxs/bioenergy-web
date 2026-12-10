import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="band">
      <div className="shell section-heading">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p>{t("body")}</p>
        <div><Link className="button button-accent" href="/">{t("home")}</Link></div>
      </div>
    </main>
  );
}

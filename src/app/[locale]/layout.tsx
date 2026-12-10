import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProjectAssistant } from "@/components/assistant/project-assistant";
import { LocaleHtmlLang } from "@/components/layout/locale-html-lang";
import { JsonLd, siteGraph } from "@/i18n/structured-data";
import { routing } from "@/i18n/routing";

export const instant = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(locale === "en" ? "en" : "es-CR")}` }} />
      <LocaleHtmlLang locale={locale} />
      <JsonLd data={siteGraph()} />
      {children}
      <ProjectAssistant />
    </NextIntlClientProvider>
  );
}
